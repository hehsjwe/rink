import * as THREE from 'three';
import { PROFILE, INDEX_CENTER_Y, INDEX_RADIUS, SEEKER, COLORS } from '../../config';
import { damp } from '../camera/CameraRig';

/** Actual shaft wall radius at depth y (for analytic light targeting — no per-frame mesh raycast against 100k triangles). */
export function wallRadiusAt(y: number): number {
  if (y > 0) return 400;
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [r0, y0] = PROFILE[i], [r1, y1] = PROFILE[i + 1];
    if (y <= y0 && y >= y1) return y0 === y1 ? Math.max(r0, r1) : r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
  }
  const dy = y - INDEX_CENTER_Y;
  return Math.sqrt(Math.max(0, INDEX_RADIUS * INDEX_RADIUS - dy * dy));
}

/**
 * SEEKER LIGHT — a real SpotLight held at the lower right of the view (camera space), aimed where the pointer ray
 * meets the world. It lights surfaces by their real normal, roughness and distance. Record "waking" is a separate
 * state computed from this light (see RecordSet), never a substitute for it.
 */
export class SeekerLight {
  readonly light: THREE.SpotLight;
  readonly aim = new THREE.Vector3();
  readonly hit = new THREE.Vector3();
  hitValid = false;
  hitObject: string | null = null;
  enabled = true;
  capture = false;
  private ray = new THREE.Raycaster();
  private hand = new THREE.Vector3(...SEEKER.handOffset);
  private tmp = new THREE.Vector3();
  private initialised = false;

  constructor(scene: THREE.Scene, private camera: THREE.PerspectiveCamera, private proxies: () => THREE.Object3D[]) {
    this.light = new THREE.SpotLight(COLORS.seeker, SEEKER.intensity, SEEKER.distance, THREE.MathUtils.degToRad(SEEKER.angleDeg), SEEKER.penumbra, 2);
    this.light.shadow.mapSize.set(1024, 1024);
    this.light.shadow.camera.near = 0.3; this.light.shadow.camera.far = SEEKER.distance;
    this.light.shadow.bias = -0.0008;
    scene.add(this.light, this.light.target);
  }

  /** March along the pointer ray until it meets the shaft wall; also test small proxies (the CODEX). */
  private pick(ndc: { x: number; y: number }) {
    this.ray.setFromCamera(new THREE.Vector2(ndc.x, ndc.y), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    let best = Infinity; this.hitObject = null;
    for (let t = 0.5; t < 90; t += 0.75) {
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (Math.hypot(x, z) >= wallRadiusAt(y) - 0.4 || y < INDEX_CENTER_Y - INDEX_RADIUS + 1) { best = t; this.hitObject = 'wall'; break; }
    }
    const hits = this.ray.intersectObjects(this.proxies(), false);
    if (hits.length && hits[0].distance < best) { best = hits[0].distance; this.hitObject = hits[0].object.name; }
    this.hitValid = best < Infinity;
    this.hit.copy(o).addScaledVector(d, this.hitValid ? best : 30);
  }

  update(dt: number, ndc: { x: number; y: number }, focused: boolean, intensityScale: number) {
    this.pick(ndc);
    // hand position in camera space
    this.tmp.copy(this.hand).applyQuaternion(this.camera.quaternion).add(this.camera.position);
    this.light.position.copy(this.tmp);
    if (!this.initialised || this.capture) { this.aim.copy(this.hit); this.initialised = true; }
    else this.aim.lerp(this.hit, damp(1 / SEEKER.followTime, dt));
    this.light.target.position.copy(this.aim);
    this.light.target.updateMatrixWorld();
    const ang = THREE.MathUtils.degToRad(focused ? SEEKER.focusAngleDeg : SEEKER.angleDeg);
    this.light.angle += (ang - this.light.angle) * (this.capture ? 1 : damp(4, dt));
    // Lamp calibration: the beam is tuned for surfaces ~20 m away. Closer than that, inverse-square makes the
    // lit patch clip to white, so intensity follows (distance / 20)^2 (floor 0.12). Light stays physical in shape.
    const d = this.light.position.distanceTo(this.aim);
    const near = THREE.MathUtils.clamp((d / SEEKER.calibratedDistance) ** 2, 0.12, 1);
    this.light.intensity = this.enabled ? SEEKER.intensity * intensityScale * near : 0;
  }
}
