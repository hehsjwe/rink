import * as THREE from 'three';
import type { RecordInfo } from './world/layout';
import { HALL, wallFrame } from './world/layout';
import type { SeekerLight } from './seeker';
import { SEEKER } from './seeker';
import type { FocusTarget } from './engine/state/InteractionFSM';

export const AFTERGLOW = 1.7; // seconds the grooves keep glowing after the beam leaves

/**
 * Per-record state, uploaded each frame into a 64×64 float texture read by the rock shader:
 * R = glow level (exposure with rise and afterglow), G = selected (0..1), B/A = record width/height.
 * Exposure is the real Seeker illuminance at the record (cone × facing × distance), not a screen effect.
 */
export class RecordState {
  readonly tex: THREE.DataTexture;
  private data: Float32Array;
  readonly level: Float32Array; private peak: Float32Array; private left: Float32Array; private target: Float32Array;
  selected = -1; selT = 0;
  activeCount = 0;
  private tmp = new THREE.Vector3();
  constructor(readonly recs: RecordInfo[]) {
    const n = recs.length;
    // 64 records per row (the shader fetches texel (id % 64, id / 64)); S3 alone fills 63 rows, STEP 4 adds a few more
    const rows = Math.max(64, Math.ceil(n / 64));
    this.data = new Float32Array(64 * rows * 4);
    recs.forEach((r, i) => { this.data[i * 4 + 2] = r.w; this.data[i * 4 + 3] = r.h; });
    this.tex = new THREE.DataTexture(this.data, 64, rows, THREE.RGBAFormat, THREE.FloatType);
    this.tex.magFilter = this.tex.minFilter = THREE.NearestFilter; this.tex.needsUpdate = true;
    this.level = new Float32Array(n); this.peak = new Float32Array(n); this.left = new Float32Array(n).fill(99); this.target = new Float32Array(n);
  }
  /** Seeker exposure for one record (0..~1.2). */
  exposure(r: RecordInfo, s: SeekerLight) {
    if (s.effIntensity <= 0 || r.kind !== 0) return 0;
    const lp = s.light.position, v = this.tmp.subVectors(r.center, lp);
    const d = v.length(); v.divideScalar(d);
    const c = v.dot(s.dir);
    const cone = s.profileAt(v); // 1 on the axis
    if (cone <= 0) return 0;
    const facing = Math.max(0, -v.dot(r.normal));
    // occluded if the record is clearly behind whatever the beam hits first (a pier, a bridge)
    if (s.hitName && !s.hitName.startsWith('wall') && d * c > s.hitDist + 1.2) return 0;
    const E = s.effIntensity / Math.max(d * d, 0.5), Eref = SEEKER.intensity / (SEEKER.calib * SEEKER.calib);
    return Math.min(1.15, Math.sqrt(Math.min(1, cone)) * Math.sqrt(facing) * Math.min(1, 1.25 * E / Eref));
  }
  update(dt: number, s: SeekerLight, capture = false) {
    let active = 0, dirty = false;
    for (let i = 0; i < this.recs.length; i++) {
      const r = this.recs[i];
      // cheap reject: far from the beam's hit and the light
      const t = (Math.abs(r.center.z - s.aim.z) < 30 && Math.abs(r.center.x - s.aim.x) < 30) ? this.exposure(r, s) : 0;
      this.target[i] = t;
      let L = this.level[i];
      if (t >= L - 1e-3) {
        // rising: about 0.6 s to fill
        L = capture ? t : L + (t - L) * (1 - Math.exp(-dt * 3.2));
        this.peak[i] = L; this.left[i] = 0;
      } else {
        this.left[i] += dt;
        const k = Math.min(1, this.left[i] / AFTERGLOW);
        L = Math.max(t, this.peak[i] * (1 - k * k * (3 - 2 * k)));
      }
      if (Math.abs(L - this.level[i]) > 1e-4 || (L > 0 && this.data[i * 4] !== L)) { this.data[i * 4] = L; dirty = true; }
      this.level[i] = L;
      if (L > 0.02) active++;
    }
    // selection fades in/out
    const prevSel = this.selT;
    this.selT = this.selected >= 0 ? Math.min(1, this.selT + dt / 0.6) : Math.max(0, this.selT - dt / 0.5);
    if (this.selT !== prevSel) dirty = true;
    for (let i = 0; i < this.recs.length; i++) { const v = i === this.lastSel ? this.selT : 0; if (this.data[i * 4 + 1] !== v) { this.data[i * 4 + 1] = v; dirty = true; } }
    if (this.selected >= 0) this.lastSel = this.selected;
    if (dirty) this.tex.needsUpdate = true;
    this.activeCount = active;
  }
  private lastSel = -1;
  /** Hold a record at least at level L this frame (scripted light, e.g. the STEP 4 ending); call after update(). */
  raise(id: number, L: number) {
    if (L <= this.level[id]) return;
    this.level[id] = L; this.peak[id] = L; this.left[id] = 0; this.data[id * 4] = L; this.tex.needsUpdate = true;
  }
  /** Which record is under a world ray? Walls are the planes x = ±24 (niches recessed behind). */
  pick(ray: THREE.Ray, maxDist: number, firstHitDist: number, firstHitName: string): RecordInfo | null {
    if (!firstHitName.startsWith('wall')) return null;
    const side = firstHitName === 'wallR' ? 1 : -1;
    const x = side * HALL.hw;
    if (Math.abs(ray.direction.x) < 1e-4) return null;
    const t = (x - ray.origin.x) / ray.direction.x;
    if (t < 0 || t > maxDist || t > firstHitDist + 0.5) return null;
    const y = ray.origin.y + ray.direction.y * t, z = ray.origin.z + ray.direction.z * t;
    const s = -z;
    let best: RecordInfo | null = null;
    for (const r of this.recs) {
      if (r.side !== side) continue;
      if (s >= r.s0 - 0.08 && s <= r.s1 + 0.08 && y >= r.y0 - 0.08 && y <= r.y1 + 0.08) { best = r.kind === 4 ? this.recs[r.master] : r; break; }
    }
    return best && best.kind === 0 ? best : null;
  }
  focusFor(r: RecordInfo, portrait: boolean): FocusTarget {
    const f = wallFrame(r.side);
    const back = r.center.clone();
    // a joined panel is larger: step back a little and widen (the walkway edge limits how far back)
    const big = Math.max(r.w / 1.7, r.h / 1.1, 1);
    const dist = Math.min(portrait ? 2.6 : 2.5, (portrait ? 2.0 : 1.85) + 0.3 * (big - 1));
    const pos = back.clone().addScaledVector(f.h, dist);
    return {
      id: `rec-${r.id}`, kind: 'record', title: recordTitle(r), meta: recordMeta(r), body: recordBody(r),
      pos: [pos.x, pos.y, pos.z], target: [back.x, back.y, back.z], fov: Math.min(54, 40 + 6 * (big - 1)),
    };
  }
}

const BAND_NAMES = ['D', 'C', 'B', 'A'];
export function recordTitle(r: RecordInfo) { return `Record S3-${r.side > 0 ? 'E' : 'W'}${String(r.id).padStart(4, '0')}`; }
export function recordMeta(r: RecordInfo) {
  const where = r.span ? `panel of ${(r.span[1] - r.span[0] + 1) * (r.span[3] - r.span[2] + 1)} niches, ${r.w.toFixed(1)} × ${r.h.toFixed(1)} m` : `row ${r.row + 1}, niche ${r.col + 1}`;
  return `Band ${BAND_NAMES[r.band]} · segment ${r.seg + 1} · ${where} · cut ${r.depth.toFixed(2)} m deep`;
}
/** What the engraving holds, read from the same seed the shader uses (no invented lore). */
export function recordBody(r: RecordInfo) {
  const fr = (x: number) => x - Math.floor(x);
  const s3 = fr(r.seed * 29.3), s4 = fr(r.seed * 51.1);
  const parts: string[] = [];
  parts.push(`${Math.round(7 + s3 * 9)} contour grooves per metre, broken into runs`);
  if (s4 >= 0.3) parts.push(s3 >= 0.55 ? 'two sets of partial rings' : 'one set of partial rings');
  parts.push('scattered drill points');
  if (s3 >= 0.25) parts.push('a chiselled border');
  return `Cut into the face: ${parts.join(', ')}. Weathering has worn part of it away, most of all toward the bottom.${s4 < 0.35 ? ' The grooves are cut unusually fine.' : ''}`;
}
