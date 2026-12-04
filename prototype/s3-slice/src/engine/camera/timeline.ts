import * as THREE from 'three';

/**
 * Camera timeline: keyframes on scroll progress p ∈ [0,1].
 * Position and look-at target each run on a centripetal Catmull-Rom spline through the keys.
 * The spline parameter u is mapped piecewise-linearly from p, so key spacing in p sets the speed:
 * keys far apart in space but close in p = fast flight; keys close in space but far apart in p = slow dwell.
 */
export interface CameraKey {
  p: number;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number; // desktop vertical FOV (degrees)
  /** Optional portrait (mobile) look-at override — mobile frames favour looking down/up the vertical drop. */
  mTarget?: [number, number, number];
  /** Optional portrait position: the phone gets its own vantage (closer to an edge, a wall or a drop), not a crop. */
  mPos?: [number, number, number];
  label?: string;
}

const v3 = (a: [number, number, number]) => new THREE.Vector3(a[0], a[1], a[2]);

/**
 * View direction is NOT taken from a target spline (a target passing close to the camera whips the view) and NOT from
 * full quaternions (a near-vertical look-at can flip and roll the image). Each key stores yaw and pitch only; between
 * keys both ease in-out, yaw along the shorter way. There is never any roll, and pitch is clamped to ±82°.
 */
export class CameraTimeline {
  readonly posCurve: THREE.CatmullRomCurve3;
  readonly mPosCurve: THREE.CatmullRomCurve3;
  private ps: number[];
  private fovs: number[];
  private yp: { yaw: number; pitch: number; dist: number }[];
  private myp: { yaw: number; pitch: number; dist: number }[];
  constructor(readonly keys: CameraKey[]) {
    this.posCurve = new THREE.CatmullRomCurve3(keys.map((k) => v3(k.pos)), false, 'centripetal');
    this.mPosCurve = new THREE.CatmullRomCurve3(keys.map((k) => v3(k.mPos ?? k.pos)), false, 'centripetal');
    this.ps = keys.map((k) => k.p);
    this.fovs = keys.map((k) => k.fov);
    const lim = THREE.MathUtils.degToRad(82);
    const toYP = (pos: [number, number, number], t: [number, number, number]) => {
      const d = v3(t).sub(v3(pos)); const dist = d.length(); d.normalize();
      return { yaw: Math.atan2(d.x, d.z), pitch: THREE.MathUtils.clamp(Math.asin(d.y), -lim, lim), dist };
    };
    this.yp = keys.map((k) => toYP(k.pos, k.target));
    this.myp = keys.map((k) => toYP(k.mPos ?? k.pos, k.mTarget ?? k.target));
    // unwrap yaw so each step takes the shorter way round
    for (const arr of [this.yp, this.myp]) for (let i = 1; i < arr.length; i++) {
      let dy = arr[i].yaw - arr[i - 1].yaw;
      while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      arr[i].yaw = arr[i - 1].yaw + dy;
    }
  }
  private static dir(y: number, p: number, out = new THREE.Vector3()) { return out.set(Math.cos(p) * Math.sin(y), Math.sin(p), Math.cos(p) * Math.cos(y)); }
  /** Angle (degrees) the view direction turns between key i and i+1, and the yaw change (image spin when looking down). */
  turnBetween(i: number, portrait = false) {
    const a = portrait ? this.myp : this.yp;
    return THREE.MathUtils.radToDeg(CameraTimeline.dir(a[i].yaw, a[i].pitch).angleTo(CameraTimeline.dir(a[i + 1].yaw, a[i + 1].pitch)));
  }
  yawBetween(i: number, portrait = false) { const a = portrait ? this.myp : this.yp; return THREE.MathUtils.radToDeg(Math.abs(a[i + 1].yaw - a[i].yaw)); }
  pitchAt(i: number) { return THREE.MathUtils.radToDeg(this.yp[i].pitch); }
  /** Map p to the spline parameter u (uniform per key). */
  private u(p: number): { u: number; i: number; t: number } {
    const n = this.ps.length;
    const pc = Math.min(1, Math.max(0, p));
    let i = 0;
    while (i < n - 2 && pc > this.ps[i + 1]) i++;
    const span = this.ps[i + 1] - this.ps[i];
    const t = span > 0 ? (pc - this.ps[i]) / span : 0;
    return { u: (i + t) / (n - 1), i, t };
  }
  private fwd = new THREE.Vector3();
  sample(p: number, portrait: boolean, out: { pos: THREE.Vector3; target: THREE.Vector3; fov: number }) {
    const { u, i, t } = this.u(p);
    (portrait ? this.mPosCurve : this.posCurve).getPoint(u, out.pos);
    const s = t * t * (3 - 2 * t);
    const a = portrait ? this.myp : this.yp;
    const yaw = a[i].yaw + (a[i + 1].yaw - a[i].yaw) * s;
    const pitch = a[i].pitch + (a[i + 1].pitch - a[i].pitch) * s;
    CameraTimeline.dir(yaw, pitch, this.fwd);
    out.target.copy(out.pos).addScaledVector(this.fwd, a[i].dist + (a[i + 1].dist - a[i].dist) * s);
    out.fov = this.fovs[i] + (this.fovs[i + 1] - this.fovs[i]) * s;
    return out;
  }
}
