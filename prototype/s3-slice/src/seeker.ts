import * as THREE from 'three';
import { damp } from './engine/camera/CameraRig';
import { rayBoxes, type Box } from './world/layout';

export const SEEKER = {
  color: new THREE.Color(1.0, 0.85, 0.66),
  intensity: 150, // candela on the beam axis; see calibration below
  calib: 9, // metres
  angleDeg: 24, focusAngleDeg: 28, penumbra: 0, distance: 70,
  hand: [0.42, -0.36, -0.05] as [number, number, number],
  followTime: 0.16,
};

/**
 * Beam profile across the cone (r = angle / cone angle): a hot core, a broad soft spill and a faint reflector
 * ring. The same function drives the light cookie, the record exposure, the haze and the dust.
 */
export function beamProfile(r: number) {
  if (r >= 1) return 0;
  const core = Math.exp(-((r / 0.33) ** 2)) * 0.62;
  const t = Math.min(1, Math.max(0, (r - 0.15) / 0.85)), sp = 1 - t * t * (3 - 2 * t), spill = sp * sp * 0.38;
  const ring = 0.035 * Math.exp(-(((r - 0.55) / 0.06) ** 2));
  return core + spill + ring;
}
export const BEAM_GLSL = `float beamProfile(float r) {
  if (r >= 1.0) return 0.0;
  float core = exp(-pow(r / 0.33, 2.0)) * 0.62;
  float sp = 1.0 - smoothstep(0.15, 1.0, r); float spill = sp * sp * 0.38;
  float ring = 0.035 * exp(-pow((r - 0.55) / 0.06, 2.0));
  return core + spill + ring;
}`;
function makeCookie(n = 256) {
  const cv = document.createElement('canvas'); cv.width = cv.height = n;
  const g = cv.getContext('2d')!; const img = g.createImageData(n, n);
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const wob = Array.from({ length: 64 }, () => rnd());
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (x + 0.5) / n - 0.5, dy = (y + 0.5) / n - 0.5;
    const r = Math.hypot(dx, dy) / 0.5, a = Math.atan2(dy, dx);
    // a slightly uneven reflector: tiny angular variation in the spill
    const k = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 64) % 64;
    const v = beamProfile(r) * (1 + (wob[k] - 0.5) * 0.06 * Math.min(1, r * 2));
    const i = (y * n + x) * 4; const c = Math.max(0, Math.min(255, v * 255));
    img.data[i] = c; img.data[i + 1] = c; img.data[i + 2] = c; img.data[i + 3] = 255;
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
    this.bounce = new THREE.PointLight(new THREE.Color(1.0, 0.8, 0.6), 0, 9, 2);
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
    this.effIntensity = this.enabled ? SEEKER.intensity * near : 0;
    this.light.intensity = this.effIntensity;
    // bounce sits a little in front of the lit patch
    this.bounce.position.copy(this.aim).lerp(this.camera.position, 0.22);
    const E = this.effIntensity * 0.62 / Math.max(d * d, 1); // illuminance at the centre of the patch
    this.bounce.intensity = this.enabled ? Math.min(E, 6) * 0.22 : 0;
  }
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
    }
    return THREE.MathUtils.clamp((m / SEEKER.calib) ** 2 / 0.22, 0.025, 1);
  }
  /** Exposure-relevant illuminance factor (0..1) of the beam profile for a direction. */
  profileAt(dirToPoint: THREE.Vector3) {
    const c = THREE.MathUtils.clamp(dirToPoint.dot(this.dir), -1, 1);
    return beamProfile(Math.acos(c) / this.light.angle);
  }
}
