import * as THREE from 'three';
import type { CameraKey } from '@s3/engine/camera/timeline';

/**
 * STEP 6 camera timeline for the whole descent.
 *
 * Keys live on "world progress" u (the old p, so every scene range, light key and record stays where it was).
 * The page scroll gives "scroll progress" s; this class owns the mapping s <-> u.
 *
 *  1. Positions: centripetal Catmull-Rom through the key positions. The spline parameter is driven from u by a
 *     monotone cubic (PCHIP), not piecewise-linearly, so speed has no jump at a key (velocity continuity).
 *  2. View: yaw and pitch per key (never roll, pitch clamped), interpolated with PCHIP across all keys, so the view
 *     does not stop dead at every key (the old smoothstep per segment made each key a stop-and-go point and peaked at
 *     1.5x the mean turn rate). A short look-ahead blends the view toward the direction of travel on fast flights.
 *  3. Turn budget: the turn rate (degrees per 1 % of u) is measured on a dense table; the scroll is re-timed so that
 *     no stretch turns faster than CAP degrees per 1 % of scroll. Weights are smoothed, so the camera eases into and
 *     out of a slow turn instead of braking. The page grows by the same factor, so straight stretches keep their
 *     speed in pixels and only the turns get more scroll.
 *  4. Everything is a pure function of s, so reverse scrolling replays exactly.
 */
export const TURN_CAP = 29; // degrees per 1 % of scroll (1 under the 30 target: the table and the finite-difference check add ~0.8)
/** Page height in screens: 1 % of scroll = 0.96 screens, so the cap is also ~31 degrees per screen height. */
export const PAGES = 96;
const SPEED_CAP = 60; // metres per 1 % of scroll (flights stay fast but not a blur)
const N = 12000;

type V3 = [number, number, number];
const v3 = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

/** Fritsch–Carlson monotone cubic through (x_i, y_i). */
function pchip(xs: number[], ys: number[]) {
  const n = xs.length, d: number[] = [], m: number[] = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / Math.max(1e-9, xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else { const h0 = xs[i] - xs[i - 1], h1 = xs[i + 1] - xs[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
  }
  return (x: number) => {
    let i = 0; while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = h > 0 ? THREE.MathUtils.clamp((x - xs[i]) / h, 0, 1) : 0;
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
const gauss = (a: Float32Array, sigma: number) => {
  const r = Math.ceil(sigma * 3), k: number[] = []; let ks = 0;
  for (let i = -r; i <= r; i++) { const w = Math.exp(-(i * i) / (2 * sigma * sigma)); k.push(w); ks += w; }
  const o = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) { let s = 0; for (let j = -r; j <= r; j++) s += a[Math.min(a.length - 1, Math.max(0, i + j))] * k[j + r]; o[i] = s / ks; }
  return o;
};

interface Table { pos: Float32Array; dir: Float32Array; fov: Float32Array }

export class StrataTimeline {
  readonly keys: CameraKey[];
  private tab: [Table, Table]; // desktop, portrait
  private sOfUTab = new Float32Array(N + 1);
  private uOfSTab = new Float32Array(N + 1);
  /** Total scroll length relative to the un-timed path (page height multiplier). */
  readonly stretch: number;
  lookAheadMax = 0;
  /** Scroll share left for the base pace (straight stretches) and the share the turns and travel need. */
  basePace = 0; needShare = 0;
  readonly rate = { turnU: new Float32Array(N + 1), speedU: new Float32Array(N + 1) };

  constructor(keys: CameraKey[]) {
    this.keys = keys;
    this.tab = [this.build(false), this.build(true)];
    // turn and speed per 1 % of u, worst of desktop / portrait
    const w = new Float32Array(N + 1);
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 1; i <= N; i++) {
      let turn = 0, speed = 0;
      for (const t of this.tab) {
        a.fromArray(t.dir, (i - 1) * 3); b.fromArray(t.dir, i * 3);
        turn = Math.max(turn, THREE.MathUtils.radToDeg(a.angleTo(b)) * N / 100);
        a.fromArray(t.pos, (i - 1) * 3); b.fromArray(t.pos, i * 3);
        speed = Math.max(speed, a.distanceTo(b) * N / 100);
      }
      this.rate.turnU[i] = turn; this.rate.speedU[i] = speed;
    }
    this.rate.turnU[0] = this.rate.turnU[1]; this.rate.speedU[0] = this.rate.speedU[1];
    // exact allocation (STEP 6 final): every cell of u gets at least the scroll share its turn needs at TURN_CAP degrees
    // per 1 % of scroll (and its travel at SPEED_CAP metres per 1 %); what is left is spread evenly as the base pace.
    // The need is smoothed first (max with itself) so the camera eases into a slow turn instead of braking at its edge.
    const need = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) need[i] = Math.max(this.rate.turnU[i] / TURN_CAP, this.rate.speedU[i] / SPEED_CAP) / N; // share of the whole scroll
    let ns = need; for (let it = 0; it < 2; it++) { ns = gauss(ns, N * 0.0008); for (let i = 0; i <= N; i++) ns[i] = Math.max(ns[i], need[i]); }
    let sumNeed = 0; for (let i = 0; i <= N; i++) sumNeed += ns[i];
    let lo = 0, hi = 4;
    // dwell: the first frame (S1, the poster) and the ending (S6) get more base pace than the transit strata
    const dwell = (u: number) => 1 + 1.3 * THREE.MathUtils.smoothstep(0.12 - u, 0, 0.02) + 2.2 * THREE.MathUtils.smoothstep(u - 0.935, 0, 0.02);
    const dw = new Float32Array(N + 1); for (let i = 0; i <= N; i++) dw[i] = dwell(i / N);
    for (let it = 0; it < 60; it++) { const b = (lo + hi) / 2; let t = 0; for (let i = 0; i <= N; i++) t += Math.max(ns[i], (b * dw[i]) / N); if (t > 1) hi = b; else lo = b; }
    this.basePace = lo; this.needShare = sumNeed;
    for (let i = 0; i <= N; i++) w[i] = Math.max(ns[i], (lo * dw[i]) / N);
    let acc = 0; this.sOfUTab[0] = 0;
    for (let i = 1; i <= N; i++) { acc += (w[i - 1] + w[i]) / 2; this.sOfUTab[i] = acc; }
    for (let i = 0; i <= N; i++) this.sOfUTab[i] /= acc;
    this.stretch = PAGES / 60;
    // invert
    let j = 0;
    for (let i = 0; i <= N; i++) {
      const s = i / N; while (j < N - 1 && this.sOfUTab[j + 1] < s) j++;
      const s0 = this.sOfUTab[j], s1 = this.sOfUTab[j + 1];
      this.uOfSTab[i] = (j + (s1 > s0 ? THREE.MathUtils.clamp((s - s0) / (s1 - s0), 0, 1) : 0)) / N;
    }
  }

  private build(portrait: boolean): Table {
    const ks = this.keys, ps = ks.map((k) => k.p);
    const curve = new THREE.CatmullRomCurve3(ks.map((k) => v3((portrait ? k.mPos : undefined) ?? k.pos)), false, 'centripetal');
    const uParam = pchip(ps, ks.map((_, i) => i / (ks.length - 1)));
    const lim = THREE.MathUtils.degToRad(82);
    const yp = ks.map((k) => {
      const pos = v3((portrait ? k.mPos : undefined) ?? k.pos), t = v3((portrait ? k.mTarget : undefined) ?? k.target);
      const d = t.sub(pos).normalize();
      return { yaw: Math.atan2(d.x, d.z), pitch: THREE.MathUtils.clamp(Math.asin(d.y), -lim, lim) };
    });
    for (let i = 1; i < yp.length; i++) { let dy = yp[i].yaw - yp[i - 1].yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; yp[i].yaw = yp[i - 1].yaw + dy; }
    const yawF = pchip(ps, yp.map((y) => y.yaw)), pitchF = pchip(ps, yp.map((y) => y.pitch)), fovF = pchip(ps, ks.map((k) => k.fov));
    const pos = new Float32Array((N + 1) * 3), dir = new Float32Array((N + 1) * 3), fov = new Float32Array(N + 1);
    const p = new THREE.Vector3();
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      curve.getPoint(THREE.MathUtils.clamp(uParam(u), 0, 1), p); p.toArray(pos, i * 3);
      const y = yawF(u), pi = THREE.MathUtils.clamp(pitchF(u), -lim, lim);
      dir[i * 3] = Math.cos(pi) * Math.sin(y); dir[i * 3 + 1] = Math.sin(pi); dir[i * 3 + 2] = Math.cos(pi) * Math.cos(y);
      fov[i] = fovF(u);
    }
    // look-ahead: on fast flights (shaft descents, the Bore drop) the view leans a little toward the direction of
    // travel, the way an operator anticipates; at walking speed (< 30 m per 1 % of u) the composed targets are untouched
    {
      const vx = new Float32Array(N + 1), vy = new Float32Array(N + 1), vz = new Float32Array(N + 1), sp = new Float32Array(N + 1);
      for (let i = 0; i <= N; i++) {
        const a = Math.max(0, i - 1), b = Math.min(N, i + 1);
        vx[i] = pos[b * 3] - pos[a * 3]; vy[i] = pos[b * 3 + 1] - pos[a * 3 + 1]; vz[i] = pos[b * 3 + 2] - pos[a * 3 + 2];
        sp[i] = Math.hypot(vx[i], vy[i], vz[i]) / ((b - a) / N) / 100;
      }
      const gx = gauss(vx, N * 0.002), gy = gauss(vy, N * 0.002), gz = gauss(vz, N * 0.002), gs = gauss(sp, N * 0.002);
      for (let i = 0; i <= N; i++) {
        const k = 0.22 * THREE.MathUtils.smoothstep(gs[i], 30, 80), l = Math.hypot(gx[i], gy[i], gz[i]);
        if (k <= 0 || l < 1e-9) continue;
        dir[i * 3] += (gx[i] / l) * k; dir[i * 3 + 1] += (gy[i] / l) * k; dir[i * 3 + 2] += (gz[i] / l) * k;
      }
      this.lookAheadMax = Math.max(this.lookAheadMax, gs.reduce((m, v) => Math.max(m, v), 0));
    }
    // light smoothing of the view (removes the kink a PCHIP slope reset leaves at a key) without moving the framing
    const sm = (arr: Float32Array, c: number) => { const ch = new Float32Array(N + 1); for (let i = 0; i <= N; i++) ch[i] = arr[i * 3 + c]; return gauss(ch, N * 0.0005); };
    const dx = sm(dir, 0), dy = sm(dir, 1), dz = sm(dir, 2);
    for (let i = 0; i <= N; i++) { const l = Math.hypot(dx[i], dy[i], dz[i]) || 1; dir[i * 3] = dx[i] / l; dir[i * 3 + 1] = dy[i] / l; dir[i * 3 + 2] = dz[i] / l; }
    return { pos, dir, fov };
  }

  private lerpTab(tab: Float32Array, x: number) {
    const f = THREE.MathUtils.clamp(x, 0, 1) * N, i = Math.min(N - 1, Math.floor(f)), t = f - i;
    return tab[i] + (tab[i + 1] - tab[i]) * t;
  }
  uOfS(s: number) { return this.lerpTab(this.uOfSTab, s); }
  sOfU(u: number) { return this.lerpTab(this.sOfUTab, u); }

  private tmp = new THREE.Vector3();
  /** Pose at world progress u (same signature as the S3 slice timeline, so CameraRig can use it). */
  sample(u: number, portrait: boolean, out: { pos: THREE.Vector3; target: THREE.Vector3; fov: number }) {
    const t = this.tab[portrait ? 1 : 0];
    const f = THREE.MathUtils.clamp(u, 0, 1) * N, i = Math.min(N - 1, Math.floor(f)), a = f - i;
    out.pos.fromArray(t.pos, i * 3).lerp(this.tmp.fromArray(t.pos, i * 3 + 3), a);
    const d = this.tmp.fromArray(t.dir, i * 3).lerp(new THREE.Vector3().fromArray(t.dir, i * 3 + 3), a).normalize();
    out.target.copy(out.pos).addScaledVector(d, 30);
    out.fov = t.fov[i] + (t.fov[i + 1] - t.fov[i]) * a;
    return out;
  }
}
