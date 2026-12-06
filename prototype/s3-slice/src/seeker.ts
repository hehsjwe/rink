import * as THREE from 'three';
import { damp } from './engine/camera/CameraRig';
import { rayBoxes, type Box } from './world/layout';

export const SEEKER = {
  color: new THREE.Color(1.0, 0.68, 0.38),
  intensity: 175, // candela on the beam axis; see calibration below
  calib: 9, // metres
  angleDeg: 27, focusAngleDeg: 30, penumbra: 0, distance: 48, // windowed to zero at 48 m (≈1/30 of the illuminance at calib)
  hand: [0.42, -0.36, -0.05] as [number, number, number],
  followTime: 0.16,
};

/**
 * Beam profile across the cone (r = angle / cone angle). A hand lamp, not a torch: a warm core that melts into a
 * long soft spill and reaches zero at the cone edge with zero slope, so there is no hard circle and no reflector
 * ring on the rock. The same function drives the light cookie, the record exposure, the haze and the dust.
 */
export function beamProfile(r: number) {
  if (r >= 1) return 0;
  const core = Math.exp(-((r / 0.27) ** 2)) * 0.48;
  const t = Math.min(1, Math.max(0, r)), sp = 1 - t * t * (3 - 2 * t), spill = Math.pow(sp, 1.7) * 0.52;
  return core + spill;
}
export const BEAM_GLSL = `float beamProfile(float r) {
  if (r >= 1.0) return 0.0;
  float core = exp(-pow(r / 0.27, 2.0)) * 0.48;
  float sp = 1.0 - smoothstep(0.0, 1.0, r);
  return core + pow(sp, 1.7) * 0.52;
}`;
/**
 * The cookie adds what a real lamp has and a profile function lacks: a pool that is not a perfect circle (two broad
 * lobes from an uneven reflector, a slightly off-centre core) and colour temperature that drops toward the edge
 * (near-white core, amber spill). Low-frequency only, so it never reads as a pattern.
 */
function makeCookie(n = 256) {
  const cv = document.createElement('canvas'); cv.width = cv.height = n;
  const g = cv.getContext('2d')!; const img = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (x + 0.5) / n - 0.5, dy = (y + 0.5) / n - 0.5;
    const a = Math.atan2(dy, dx);
    // uneven reflector: the edge radius breathes with angle (±6 %), the core sits 3 % off-axis
    const rr = Math.hypot(dx, dy) / 0.5 / (1 + 0.04 * Math.sin(2 * a + 0.7) + 0.025 * Math.sin(3 * a + 2.1));
    const rc = Math.hypot(dx - 0.012, dy + 0.008) / 0.5;
    const r = Math.min(rr, 1.0);
    let v = rr >= 1 ? 0 : Math.exp(-((rc / 0.27) ** 2)) * 0.48 + Math.pow(1 - r * r * (3 - 2 * r), 1.7) * 0.52;
    v *= 1 + 0.05 * Math.sin(rc * 9.0 + a) * Math.min(1, rc * 3); // faint smudge in the spill, very low frequency
    // colour: white-gold core → amber spill (the light colour itself stays the warm Seeker gold)
    const w = Math.min(1, rc / 0.55);
    const cr = 1.0, cg = 1.0 - 0.16 * w, cb = 1.0 - 0.4 * w;
    const i = (y * n + x) * 4;
    img.data[i] = Math.max(0, Math.min(255, v * cr * 255)); img.data[i + 1] = Math.max(0, Math.min(255, v * cg * 255));
    img.data[i + 2] = Math.max(0, Math.min(255, v * cb * 255)); img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

/**
 * SEEKER LIGHT: a real SpotLight held at the lower right of the view, aimed where the pointer ray meets
 * the world (analytic boxes, no per-frame mesh raycast). It lights surfaces by their real normals and
 * casts real shadows (high profile). Its intensity is calibrated so a surface closer than `calib`
 * receives the same illuminance as one at `calib`: no white blow-out at arm's length.
 * The record glow is computed from this light (RecordState) but is a separate emissive effect.
 */
export class SeekerLight {
  readonly light: THREE.SpotLight;
  readonly bounce: THREE.PointLight;
  readonly aim = new THREE.Vector3();
  readonly hit = new THREE.Vector3();
  readonly dir = new THREE.Vector3(0, 0, -1);
  hitDist = 30; hitName = '';
  enabled = true; capture = false;
  effIntensity = 0;
  private ray = new THREE.Raycaster();
  private hand = new THREE.Vector3(...SEEKER.hand);
  private init = false;
  constructor(scene: THREE.Scene, private camera: THREE.PerspectiveCamera, private boxes: Box[]) {
    this.light = new THREE.SpotLight(SEEKER.color, SEEKER.intensity, SEEKER.distance, THREE.MathUtils.degToRad(SEEKER.angleDeg), SEEKER.penumbra, 2);
    this.light.shadow.mapSize.set(1024, 1024);
    this.light.shadow.camera.near = 0.25; this.light.shadow.camera.far = SEEKER.distance;
    this.light.shadow.bias = -0.0006; this.light.shadow.normalBias = 0.02;
    this.light.map = makeCookie(); // needs castShadow (three only projects the map with a shadow camera)
    // bounce: the lit patch throws a little warm light back into the niche and onto the walkway
    this.bounce = new THREE.PointLight(new THREE.Color(1.0, 0.66, 0.38), 0, 11, 2);
    scene.add(this.light, this.light.target, this.bounce);
  }
  pick(ndc: { x: number; y: number }) {
    this.ray.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), this.camera);
    const r = rayBoxes(this.boxes, this.ray.ray.origin, this.ray.ray.direction, 200);
    this.hitDist = r.t; this.hitName = r.box?.name ?? '';
    this.hit.copy(this.ray.ray.origin).addScaledVector(this.ray.ray.direction, Math.min(r.t, 120));
    return r;
  }
  update(dt: number, ndc: { x: number; y: number }, focused: boolean) {
    this.pick(ndc);
    this.light.position.copy(this.hand).applyQuaternion(this.camera.quaternion).add(this.camera.position);
    if (!this.init || this.capture) { this.aim.copy(this.hit); this.init = true; }
    else this.aim.lerp(this.hit, damp(1 / SEEKER.followTime, dt));
    this.light.target.position.copy(this.aim); this.light.target.updateMatrixWorld();
    this.dir.subVectors(this.aim, this.light.position).normalize();
    const ang = THREE.MathUtils.degToRad(focused ? SEEKER.focusAngleDeg : SEEKER.angleDeg);
    this.light.angle += (ang - this.light.angle) * (this.capture ? 1 : damp(4, dt));
    const d = this.light.position.distanceTo(this.aim);
    let near = THREE.MathUtils.clamp((d / SEEKER.calib) ** 2, 0.025, 1);
    // anything else inside the cone close to the hand (a railing, a pier edge) also caps the intensity:
    // eight rim rays at half the cone angle, where the profile is ~0.22 of the axis
    near = Math.min(near, this.rimNear());
    if (this.nearOnly.length) near = Math.min(near, THREE.MathUtils.clamp((rayBoxes(this.nearOnly, this.light.position, this.dir, 12).t / SEEKER.calib) ** 2, 0.025, 1));
    this.effIntensity = this.enabled ? SEEKER.intensity * near : 0;
    this.light.intensity = this.effIntensity;
    // bounce sits a little in front of the lit patch
    this.bounce.position.copy(this.aim).lerp(this.camera.position, 0.22);
    const E = this.effIntensity * 0.62 / Math.max(d * d, 1); // illuminance at the centre of the patch
    this.bounce.intensity = this.enabled ? Math.min(E, 6) * 0.34 : 0;
  }
  /** Thin things (railings) that cap the intensity when close inside the cone but never take the aim. */
  nearOnly: Box[] = [];
  private rim = new THREE.Vector3(); private u = new THREE.Vector3(); private v = new THREE.Vector3();
  private rimNear() {
    const a = this.light.angle * 0.5, ca = Math.cos(a), sa = Math.sin(a);
    this.u.set(0, 1, 0).cross(this.dir); if (this.u.lengthSq() < 1e-4) this.u.set(1, 0, 0); this.u.normalize();
    this.v.crossVectors(this.dir, this.u);
    let m = Infinity;
    for (let k = 0; k < 8; k++) {
      const t = (k / 8) * Math.PI * 2;
      this.rim.copy(this.dir).multiplyScalar(ca).addScaledVector(this.u, Math.cos(t) * sa).addScaledVector(this.v, Math.sin(t) * sa);
      m = Math.min(m, rayBoxes(this.boxes, this.light.position, this.rim, 12).t);
      if (this.nearOnly.length) m = Math.min(m, rayBoxes(this.nearOnly, this.light.position, this.rim, 12).t);
    }
    return THREE.MathUtils.clamp((m / SEEKER.calib) ** 2 / 0.22, 0.025, 1);
  }
  /** Exposure-relevant illuminance factor (0..1) of the beam profile for a direction. */
  profileAt(dirToPoint: THREE.Vector3) {
    const c = THREE.MathUtils.clamp(dirToPoint.dot(this.dir), -1, 1);
    return beamProfile(Math.acos(c) / this.light.angle);
  }
}
