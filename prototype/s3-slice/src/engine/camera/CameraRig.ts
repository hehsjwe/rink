import * as THREE from 'three';
import { CameraTimeline } from './timeline';

/** Exponential smoothing factor that is frame-rate independent. */
export const damp = (k: number, dt: number) => 1 - Math.exp(-k * dt);
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export interface Pose { pos: THREE.Vector3; target: THREE.Vector3; fov: number }

/**
 * The ONLY writer of the camera.
 * final = blend( timeline(p), focusPose, focusWeight ) ⊕ pointerOffset × pointerWeight
 * then a critically-damped-like smoothing so no input combination can teleport the camera.
 */
export class CameraRig {
  readonly base: Pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 45 };
  readonly focus: Pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 38 };
  focusWeight = 0; // 0..1, tweened by the FSM
  pointerWeight = 1;
  readonly smoothed: Pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 45 };
  private initialised = false;
  private tmpDir = new THREE.Vector3();
  private tmpRight = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);
  capture = false; // deterministic mode: no smoothing
  /** Test hook: a fixed pose that replaces the computed one (same-pose before/after comparisons). */
  override: { pos: THREE.Vector3; target: THREE.Vector3; fov: number } | null = null;

  constructor(readonly camera: THREE.PerspectiveCamera, readonly timeline: CameraTimeline) {}

  update(dt: number, p: number, portrait: boolean, pointer: { x: number; y: number }) {
    this.timeline.sample(p, portrait, this.base);
    const w = this.focusWeight;
    const pos = this.base.pos.clone().lerp(this.focus.pos, w);
    const target = this.base.target.clone().lerp(this.focus.target, w);
    let fov = THREE.MathUtils.lerp(this.base.fov, this.focus.fov, w);

    // Pointer: tiny yaw/pitch of the view direction plus a tiny positional offset (desktop only; weight set by FSM).
    const pw = this.pointerWeight;
    if (pw > 0) {
      this.tmpDir.subVectors(target, pos);
      const dist = this.tmpDir.length();
      this.tmpDir.normalize();
      this.tmpRight.crossVectors(this.tmpDir, this.up).normalize();
      const yaw = THREE.MathUtils.degToRad(-2.5 * pointer.x * pw);
      const pitch = THREE.MathUtils.degToRad(1.5 * pointer.y * pw);
      this.tmpDir.applyAxisAngle(this.up, yaw).applyAxisAngle(this.tmpRight, pitch);
      target.copy(pos).addScaledVector(this.tmpDir, dist);
      pos.addScaledVector(this.tmpRight, 0.12 * pointer.x * pw);
      pos.y += 0.08 * pointer.y * pw;
    }

    // Portrait: keep the horizontal field of a 16:10 frame where possible, clamp the vertical FOV.
    if (portrait) {
      const aspect = this.camera.aspect;
      const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * 1.6);
      // while approaching a record, allow a taller frame so the whole record width still fits
      fov = Math.min(74 + 14 * w, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hfov / 2) / aspect)));
    }

    if (this.override) { pos.copy(this.override.pos); target.copy(this.override.target); fov = this.override.fov; }
    if (!this.initialised || this.capture) {
      this.smoothed.pos.copy(pos); this.smoothed.target.copy(target); this.smoothed.fov = fov;
      this.initialised = true;
    } else {
      const a = damp(7, dt);
      this.smoothed.pos.lerp(pos, a);
      this.smoothed.target.lerp(target, a);
      this.smoothed.fov += (fov - this.smoothed.fov) * a;
    }
    this.camera.position.copy(this.smoothed.pos);
    this.camera.lookAt(this.smoothed.target);
    if (Math.abs(this.camera.fov - this.smoothed.fov) > 1e-3) {
      this.camera.fov = this.smoothed.fov;
      this.camera.updateProjectionMatrix();
    }
  }
}
