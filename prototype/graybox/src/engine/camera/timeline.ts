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
  label?: string;
}

export const CAMERA_KEYS: CameraKey[] = [
  // Generated layout notes: after each record dwell the view keeps its compass direction and only tilts down, so the
  // descent never spins the image; the Codex orbit is limited to ~115° around the spine.
  { p: 0.0, pos: [-86, 26, 62], target: [0, -110, 0], fov: 40, mTarget: [-40, -120, 30], label: 'S1 start · rim reveal (lamp in foreground)' },
  { p: 0.06, pos: [-66, 7, 50], target: [0, -150, 0], fov: 41, mTarget: [-6, -190, 0], label: 'S1 mid · push to the edge' },
  { p: 0.12, pos: [-48, -16, 36], target: [10, -130, 0], fov: 42, mTarget: [0, -190, 0], label: 'S1 · over the edge' },
  { p: 0.15, pos: [-40, -52, 26], target: [34, -82, -22], fov: 44, mTarget: [20, -120, -10], label: 'S1→S2 · into the Iron Stratum' },
  { p: 0.19, pos: [-52, -82, 8], target: [40, -96, -30], fov: 44, mTarget: [30, -130, -20], label: 'S2 start · scaffold rings' },
  { p: 0.235, pos: [-30, -116, -40], target: [52, -122, 10], fov: 43, mTarget: [40, -150, 10], label: 'S2 mid · crane platform' },
  { p: 0.27, pos: [-46, -146, 26], target: [-50, -166, 66], fov: 43, mTarget: [-48, -176, 62], label: 'S2 · turn toward record wall I (far)' },
  { p: 0.295, pos: [-38, -164, 50], target: [-48, -172, 64], fov: 42, mTarget: [-46, -178, 62], label: 'S2 · record wall I (dwell)' },
  { p: 0.312, pos: [-24, -176, 34], target: [-41.8, -201.7, 58.9], fov: 44, mTarget: [-37.3, -208.8, 52.7], label: 'S2 · step back, keep facing the wall, tilt down' },
  { p: 0.332, pos: [10, -194, -14], target: [0.2, -261.9, -0.2], fov: 46, mTarget: [1.9, -272.8, -2.7], label: 'S2 end · look into Throat 1' },
  { p: 0.35, pos: [5, -236, -5], target: [-1.5, -299, 4], fov: 50, mTarget: [-1.5, -315.2, 4.1], label: 'Throat 1 · fast drop' },
  { p: 0.39, pos: [0, -272, 2], target: [34.8, -300.1, 62.2], fov: 52, mTarget: [28.7, -320.2, 51.8], label: 'S3 start · scale reveal' },
  { p: 0.44, pos: [15, -322, 33], target: [92, -334, -18], fov: 46, mTarget: [70, -360, -10], label: 'S3 · above the bridges, between two spans' },
  { p: 0.47, pos: [58, -360, 42], target: [102, -372, 44], fov: 42, mTarget: [100, -382, 44], label: 'S3 · approach gallery' },
  { p: 0.49, pos: [70, -368, 40], target: [101, -376, 43], fov: 41, mTarget: [101, -381, 43], label: 'S3 · settle in front of the gallery' },
  { p: 0.508, pos: [80, -372, 39], target: [101, -376.5, 43], fov: 40, mTarget: [101, -380, 43], label: 'S3 dwell · Seeker + record II' },
  { p: 0.535, pos: [64, -392, 36], target: [93.4, -444, 41.7], fov: 44, mTarget: [86.1, -447.6, 40.3], label: 'S3 · lean back and look down' },
  { p: 0.55, pos: [8, -560, 6], target: [21.6, -638.8, 8.7], fov: 48, mTarget: [18.9, -639.2, 8.1], label: 'S3 end · drop to Throat 2' },
  { p: 0.58, pos: [2, -612, 2], target: [15.3, -688.8, 4.6], fov: 52, mTarget: [12.9, -691.2, 4.1], label: 'Throat 2' },
  { p: 0.62, pos: [-15, -668, 10], target: [32, -700, -22], fov: 46, mTarget: [26, -720, -18], label: 'S4 · emerge among crystals' },
  { p: 0.665, pos: [20, -728, -20], target: [54.3, -770.4, -44.9], fov: 44, mTarget: [47.8, -777.1, -40.2], label: 'S4 · down past the alloy rings' },
  { p: 0.69, pos: [27, -798, -12], target: [46, -826, -33], fov: 43, mTarget: [45, -830, -32], label: 'S4 · turn toward the seam (far)' },
  { p: 0.705, pos: [30, -820, -20], target: [46, -828, -33], fov: 42, mTarget: [45, -832, -32], label: 'S4 · record III on the seam (dwell)' },
  { p: 0.735, pos: [20, -846, -12], target: [32.9, -903.7, -22.4], fov: 46, mTarget: [29.7, -904.7, -19.9], label: 'S4 · back off, look into Throat 3' },
  { p: 0.756, pos: [0, -880, 0], target: [8.8, -944, -7.1], fov: 50, mTarget: [7, -944.4, -5.7], label: 'S4 end · Throat 3' },
  { p: 0.78, pos: [0, -926, 0.5], target: [8.6, -989, -6.5], fov: 54, mTarget: [6.9, -989.4, -5.1], label: 'Throat 3 · narrow' },
  { p: 0.82, pos: [1, -958, 4], target: [12.6, -1028.4, -5.4], fov: 50, mTarget: [8.8, -1029.3, -2.3], label: 'S5 · reveal from above' },
  { p: 0.86, pos: [-30.3, -992, 24.5], target: [0, -1012, 0], fov: 44, mTarget: [0, -1020, 0], label: 'S5 · down to the observation ring' },
  { p: 0.9, pos: [6.1, -997, 38.5], target: [0, -1008, 0], fov: 42, mTarget: [0, -1004, 0], label: 'S5 · limited orbit inside the ring' },
  { p: 0.95, pos: [34.7, -1030, 30.2], target: [0, -992, 0], fov: 44, mTarget: [0, -985, 0], label: 'S5 end · low, looking up' },
  { p: 0.975, pos: [37.7, -1036, 22.7], target: [0, -960, 0], fov: 48, mTarget: [0, -950, 0], label: 'S6 · energy rises' },
  { p: 1.0, pos: [37.7, -1040, 18.4], target: [0, -840, 0], fov: 52, mTarget: [0, -820, 0], label: 'S6 end · look up the Bore' },
];

const v3 = (a: [number, number, number]) => new THREE.Vector3(a[0], a[1], a[2]);

/**
 * View direction is NOT taken from a target spline (a target passing close to the camera whips the view) and NOT from
 * full quaternions (a near-vertical look-at can flip and roll the image). Each key stores yaw and pitch only; between
 * keys both ease in-out, yaw along the shorter way. There is never any roll, and pitch is clamped to ±82°.
 */
export class CameraTimeline {
  readonly posCurve: THREE.CatmullRomCurve3;
  private ps: number[];
  private fovs: number[];
  private yp: { yaw: number; pitch: number; dist: number }[];
  private myp: { yaw: number; pitch: number; dist: number }[];
  constructor(readonly keys: CameraKey[] = CAMERA_KEYS) {
    this.posCurve = new THREE.CatmullRomCurve3(keys.map((k) => v3(k.pos)), false, 'centripetal');
    this.ps = keys.map((k) => k.p);
    this.fovs = keys.map((k) => k.fov);
    const lim = THREE.MathUtils.degToRad(82);
    const toYP = (pos: [number, number, number], t: [number, number, number]) => {
      const d = v3(t).sub(v3(pos)); const dist = d.length(); d.normalize();
      return { yaw: Math.atan2(d.x, d.z), pitch: THREE.MathUtils.clamp(Math.asin(d.y), -lim, lim), dist };
    };
    this.yp = keys.map((k) => toYP(k.pos, k.target));
    this.myp = keys.map((k) => toYP(k.pos, k.mTarget ?? k.target));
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
    this.posCurve.getPoint(u, out.pos);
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
