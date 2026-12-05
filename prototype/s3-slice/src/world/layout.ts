import * as THREE from 'three';
import { hash1, mulberry, noise3 } from './noise';

/**
 * S3 THE CARVED STRATUM: one rectilinear gallery cut beside the round main Bore.
 * Units are metres. The hall runs along -Z. Walkway decks are at y = -18, 0, +16.
 * Everything here is data; geometry builders and the analytic collision/ray world both read it,
 * so the camera tests check against the same numbers the meshes are built from.
 */
export const HALL = { hw: 24, zNear: 0, zFar: -180, ceil: 46, floor: -120 };
export const LEVELS = [-18, 0, 16];
export const LEDGE = { depth: 2.8, thick: 0.62 };
export const PIL = { every: 20, half: 1.5, out: 1.2, door: { half: 0.55, h: 2.3, depth: 2.6 } };
export const SEG = 20; // wall segment length along the hall
export const SEGMENTS = 9;
/** Niche bands: first row bottom y and row count. Rows are ~1.8 m; widths vary per column. */
export const BANDS = [
  { y0: -34.2, rows: 8 },
  { y0: -17.3, rows: 9 },
  { y0: 0.45, rows: 8 },
  { y0: 16.45, rows: 7 },
];
export const CARVED = { yMin: -34.8, yMax: 29.8 };
export const CELL = { w: 2.4, h: 1.8, chamfer: 0.07, e: 0.025 };
export const FIELD = { s0: 1.6, cols: 7 }; // field inside a segment: s ∈ [1.6, 18.4]
export const PIERS = { xs: [-12, 12], zs: [-34, -74, -114, -154], half: 2.25 };
export const BRIDGES = [
  { z: -37.85, y: 16 },
  { z: -77.85, y: 0 },
  { z: -117.85, y: -18 },
  { z: -157.85, y: 0 },
].map((b) => ({ ...b, half: 1.6, thick: 0.95 }));
export const PASSAGE = { hw: 1.6, h: 4.2, z0: 0, z1: 36 };
export const LANDING = { hw: 6, z1: -7.5, thick: 0.85 };
export const SLOT = { hw: 2.3 };
/** Skylight wells along the ceiling's centre line: the only openings the cold light comes through. */
// placed so each shaft lands on a bridge deck (or, the first one, falls past the landing into the abyss)
export const SKYLIGHTS = [-14, -41, -83, -125, -163].map((z) => ({ z0: z + 3.5, z1: z - 3.5, depth: 5, hw: 3.4 }));
export const THROAT = { hw: 7, y0: -10, y1: 24, z1: -196 };
export const BORE = { cx: 0, cz: -246, r: 50, y0: -160, y1: 140 };
export const RAIL = { h: 1.08, inset: 0.18, post: 2.0 };

/** Column width and row height jitter per segment, so the grid reads hand-cut, not tiled. */
export function columnLayout(side: number, seg: number) {
  const r = mulberry(7000 + seg * 31 + (side > 0 ? 1 : 0));
  const cols: { s0: number; s1: number; m0: number; m1: number }[] = [];
  for (let c = 0; c < FIELD.cols; c++) {
    const s0 = FIELD.s0 + c * CELL.w, s1 = s0 + CELL.w;
    const mw = 1.58 + r() * 0.26, off = (r() - 0.5) * 0.06;
    const mid = (s0 + s1) / 2 + off;
    cols.push({ s0, s1, m0: mid - mw / 2, m1: mid + mw / 2 });
  }
  return cols;
}
/** Rows are shared along a whole wall (continuous courses, and identical grid lines at segment joins). */
export function rowLayout(side: number, band: number) {
  const r = mulberry(9100 + band * 5 + (side > 0 ? 3 : 0));
  const B = BANDS[band];
  const rows: { y0: number; y1: number; m0: number; m1: number }[] = [];
  for (let i = 0; i < B.rows; i++) {
    const y0 = B.y0 + i * CELL.h, y1 = y0 + CELL.h;
    const mh = 1.0 + r() * 0.2, off = 0.05 + (r() - 0.5) * 0.06;
    const mid = (y0 + y1) / 2 + off;
    rows.push({ y0, y1, m0: mid - mh / 2, m1: mid + mh / 2 });
  }
  return rows;
}

/** Wall frame: local (s along the hall, y up, h out of the wall into the hall) → world. */
export function wallFrame(side: number) {
  return {
    origin: new THREE.Vector3(side * HALL.hw, 0, 0),
    a: new THREE.Vector3(0, 0, -1),
    b: new THREE.Vector3(0, 1, 0),
    h: new THREE.Vector3(-side, 0, 0),
  };
}

export const BAND_ROW0 = [0, 8, 17, 25];
export const PER_SEG = 32 * FIELD.cols;
export const recordId = (side: number, seg: number, band: number, row: number, col: number) =>
  (side > 0 ? 0 : SEGMENTS * PER_SEG) + seg * PER_SEG + (BAND_ROW0[band] + row) * FIELD.cols + col;
/** Doors cut through some pilasters at walkway level (scale cue: 1.1 × 2.3 m). */
export const hasDoor = (side: number, k: number, level: number) => k > 0 && k < SEGMENTS && hash1(k * 7 + (side > 0 ? 1 : 2) * 131 + level * 3) < 0.45;

export type RecordKind = 0 | 1 | 2 | 3 | 4; // 0 engraved, 1 empty niche, 2 collapsed, 3 never cut (plain face), 4 part of a larger panel
export interface RecordInfo {
  id: number; side: number; seg: number; band: number; row: number; col: number;
  kind: RecordKind; seed: number; depth: number;
  center: THREE.Vector3; normal: THREE.Vector3; w: number; h: number;
  s0: number; s1: number; y0: number; y1: number; // back face rect in wall-local coords
  pin: boolean; // a small bronze sill pin (limited metal)
  /** empty niche joined to its right-hand neighbour: a long alcove (the mullion between them was cut away) */
  mergeNext: boolean;
  /** back face tilt (m per m along s, along y): no two niches were cut square to the wall */
  tilt: [number, number];
  /** P5: id of the panel this cell belongs to (its own id when single) */
  master: number;
  /** P5: a panel master's cells, [col0, col1, row0, row1] in its segment and band (null for single niches) */
  span: [number, number, number, number] | null;
}

/** Every niche in the hall, built once and shared by geometry, picking, exposure and tests. */
export function buildRecords(): RecordInfo[] {
  const out: RecordInfo[] = [];
  for (const side of [1, -1]) for (let seg = 0; seg < SEGMENTS; seg++) {
    const cols = columnLayout(side, seg);
    for (let band = 0; band < BANDS.length; band++) {
      const rows = rowLayout(side, band);
      rows.forEach((rw, row) => cols.forEach((cl, col) => {
        const id = out.length;
        const hsh = hash1(id * 7 + 3), h2 = hash1(id * 13 + 11);
        // clustered variation, so the grid reads as an archive cut over time, not a facade:
        // patches never cut, patches of collapse, and scattered empty niches
        const sMid = seg * SEG + (cl.s0 + cl.s1) / 2, yMid = (rw.y0 + rw.y1) / 2;
        // unworked courses: long horizontal runs the cutters never reached, so the wall reads as strata first, grid second
        const course = noise3(sMid * 0.012 + side * 40, yMid * 0.3, 3.3) + 0.25 * noise3(sMid * 0.06, yMid * 0.5, 9.1);
        // collapse in irregular patches that cross rows, and clusters of niches cut but never filled
        const coll = noise3(sMid * 0.07 + side * 17, yMid * 0.1, 7.7) + 0.35 * noise3(sMid * 0.3, yMid * 0.3, 2.2);
        const emptyZ = noise3(sMid * 0.05 + side * 5, yMid * 0.22, 4.4);
        const kind: RecordKind = course > 0.1 ? 3 : coll > 0.66 ? 2 : (emptyZ > 0.42 && hsh < 0.55) ? 1 : hsh < 0.02 ? 2 : hsh < 0.06 ? 1 : 0;
        const depth = kind === 2 ? 0.75 : 0.3 + h2 * 0.26;
        const e = CELL.e;
        const s0 = seg * SEG + cl.m0 + e, s1 = seg * SEG + cl.m1 - e, y0 = rw.m0 + e, y1 = rw.m1 - e;
        const f = wallFrame(side);
        const center = f.origin.clone().addScaledVector(f.a, (s0 + s1) / 2).addScaledVector(f.b, (y0 + y1) / 2).addScaledVector(f.h, -depth);
        out.push({
          id, side, seg, band, row, col, kind, seed: hash1(id * 101 + 5), depth, center, normal: f.h.clone(),
          w: s1 - s0, h: y1 - y0, s0, s1, y0, y1, pin: kind === 0 && hash1(id * 29 + 1) < 0.14, mergeNext: false, master: id, span: null,
          tilt: [(hash1(id * 41 + 7) - 0.5) * 0.05, (hash1(id * 43 + 9) - 0.5) * 0.04],
        });
      }));
    }
  }
  mergePanels(out);
  // join pairs of empty niches in the same course into long alcoves (same depth, same segment)
  for (let i = 0; i < out.length - 1; i++) {
    const a = out[i], b = out[i + 1];
    if (a.kind === 1 && b.kind === 1 && !a.span && !b.span && a.col < FIELD.cols - 1 && b.seg === a.seg && b.row === a.row && b.band === a.band && !out[i - 1]?.mergeNext && hash1(a.id * 59 + 3) < 0.7) {
      a.mergeNext = true; b.depth = a.depth; b.tilt = [0, a.tilt[1]]; a.tilt = [0, a.tilt[1]];
    }
  }
  return out;
}

/**
 * P5 architecture: the wall must read as an archive cut over centuries, not a facade of windows. Some cells are
 * joined into larger record panels (cut across the mullions and sills between them: KB-04's wide panels at eye
 * height), some blocks of a band were never worked (plain bedded rock), and a few large panels have broken out.
 * Every cell keeps its record id; joined cells point at their panel (kind 4), so ids and state stay consistent.
 */
const SHAPES: [number, number, number][] = [[3, 2, 1.0], [2, 2, 1.6], [2, 1, 2.2], [1, 2, 1.4], [3, 1, 1.2], [4, 2, 0.5]];
function mergePanels(out: RecordInfo[]) {
  const PER = FIELD.cols;
  for (const side of [1, -1]) for (let seg = 0; seg < SEGMENTS; seg++) for (let band = 0; band < BANDS.length; band++) {
    const R = BANDS[band].rows, base = recordId(side, seg, band, 0, 0);
    const at = (row: number, col: number) => out[base + row * PER + col];
    const hb = hash1(seg * 131 + band * 17 + (side > 0 ? 5 : 9));
    // a whole block of this band left as bedded rock
    if (hb < 0.11) { for (let i = 0; i < R * PER; i++) if (out[base + i].kind !== 2) out[base + i].kind = 3; continue; }
    const cn = noise3(seg * 0.53 + side * 7.1, band * 0.77 + 0.3, 2.9);
    const p = clampN((band === 2 ? 0.62 : band === 1 ? 0.55 : 0.36) + cn * 0.35, 0.08, 0.9);
    const r = mulberry(4400 + seg * 97 + band * 13 + (side > 0 ? 1 : 0));
    const used = new Uint8Array(R * PER);
    const wsum = SHAPES.reduce((a, s) => a + s[2], 0);
    for (let row = 0; row < R; row++) for (let col = 0; col < PER; col++) {
      if (used[row * PER + col] || r() > p * 0.75) continue;
      let x = r() * wsum, sh = SHAPES[0]; for (const s of SHAPES) { x -= s[2]; if (x <= 0) { sh = s; break; } }
      const [w, h] = sh;
      if (col + w > PER || row + h > R) continue;
      let ok = true;
      for (let j = 0; j < h && ok; j++) for (let i = 0; i < w; i++) { const c = at(row + j, col + i); if (used[(row + j) * PER + col + i] || (c.kind !== 0 && c.kind !== 1)) { ok = false; break; } }
      if (!ok) continue;
      const M = at(row, col), T = at(row + h - 1, col + w - 1);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { used[(row + j) * PER + col + i] = 1; const c = at(row + j, col + i); if (c !== M) { c.kind = 4; c.master = M.id; c.pin = false; } }
      const rk = r();
      M.kind = rk < 0.08 ? 2 : rk < 0.16 ? 1 : 0;
      M.span = [col, col + w - 1, row, row + h - 1];
      // the back face spans the joined cells' mouths (same inset as a single niche)
      M.s0 = Math.min(M.s0, T.s0); M.s1 = Math.max(M.s1, T.s1); M.y0 = Math.min(M.y0, T.y0); M.y1 = Math.max(M.y1, T.y1);
      M.w = M.s1 - M.s0; M.h = M.y1 - M.y0;
      M.depth = M.kind === 2 ? 0.9 : 0.42 + r() * 0.3;
      M.tilt = [(r() - 0.5) * 0.02, (r() - 0.5) * 0.02];
      M.pin = M.kind === 0 && r() < 0.3;
      const f = wallFrame(side);
      M.center = f.origin.clone().addScaledVector(f.a, (M.s0 + M.s1) / 2).addScaledVector(f.b, (M.y0 + M.y1) / 2).addScaledVector(f.h, -M.depth);
    }
  }
}
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Axis-aligned boxes for the camera clearance tests and the Seeker's ray (no per-frame mesh raycast). */
export interface Box { min: THREE.Vector3; max: THREE.Vector3; name: string }
export function buildColliders(): Box[] {
  const B: Box[] = [];
  const box = (name: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) =>
    B.push({ name, min: new THREE.Vector3(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)), max: new THREE.Vector3(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1)) });
  const { hw, zNear, zFar, ceil, floor } = HALL;
  box('wallR', hw, floor, zFar, hw + 4, ceil, zNear);
  box('wallL', -hw - 4, floor, zFar, -hw, ceil, zNear);
  box('ceiling', -hw, ceil, zFar, hw, ceil + 4, zNear);
  box('endNearL', -hw, floor, zNear, -PASSAGE.hw, ceil, zNear + 4);
  box('endNearR', PASSAGE.hw, floor, zNear, hw, ceil, zNear + 4);
  box('endNearTop', -PASSAGE.hw, PASSAGE.h, zNear, PASSAGE.hw, ceil, zNear + 4);
  box('passL', -PASSAGE.hw - 3, 0, 0, -PASSAGE.hw, PASSAGE.h, PASSAGE.z1);
  box('passR', PASSAGE.hw, 0, 0, PASSAGE.hw + 3, PASSAGE.h, PASSAGE.z1);
  box('passTop', -PASSAGE.hw, PASSAGE.h, 0, PASSAGE.hw, PASSAGE.h + 3, PASSAGE.z1);
  box('passFloor', -PASSAGE.hw, -1, 0, PASSAGE.hw, 0, PASSAGE.z1);
  box('passEnd', -PASSAGE.hw, 0, PASSAGE.z1, PASSAGE.hw, PASSAGE.h, PASSAGE.z1 + 2);
  box('endFarL', -hw, floor, zFar - 4, -THROAT.hw, ceil, zFar);
  box('endFarR', THROAT.hw, floor, zFar - 4, hw, ceil, zFar);
  box('landing', -LANDING.hw, -LANDING.thick, LANDING.z1, LANDING.hw, 0, zNear);
  for (const y of LEVELS) {
    box(`ledgeR${y}`, hw - LEDGE.depth, y - LEDGE.thick, zFar, hw, y, zNear);
    box(`ledgeL${y}`, -hw, y - LEDGE.thick, zFar, -hw + LEDGE.depth, y, zNear);
  }
  box('ledgeNear0', -hw, -LEDGE.thick, -LEDGE.depth, hw, 0, zNear);
  for (let k = 1; k < SEGMENTS; k++) for (const s of [1, -1]) {
    const z = -k * SEG;
    box(`pil${s}${k}`, s * (hw - PIL.out), floor, z - PIL.half, s * hw, ceil, z + PIL.half);
  }
  for (const x of PIERS.xs) for (const z of PIERS.zs) box(`pier${x}${z}`, x - PIERS.half, floor, z - PIERS.half, x + PIERS.half, ceil, z + PIERS.half);
  for (const b of BRIDGES) box(`bridge${b.z}`, -hw, b.y - b.thick, b.z - b.half, hw, b.y, b.z + b.half);
  // railings as thin slabs (the camera must keep clear of them too)
  for (const y of LEVELS) for (const s of [1, -1]) {
    const x = s * (hw - LEDGE.depth + RAIL.inset);
    box(`railW${s}${y}`, x - 0.04, y, zFar, x + 0.04, y + RAIL.h, -LEDGE.depth);
  }
  for (const b of BRIDGES) for (const e of [-1, 1]) {
    const z = b.z + e * (b.half - RAIL.inset);
    box(`railB${b.z}${e}`, -hw + LEDGE.depth, b.y, z - 0.04, hw - LEDGE.depth, b.y + RAIL.h, z + 0.04);
  }
  for (const s of [1, -1]) box(`railNear${s}`, s * LANDING.hw, 0, -LEDGE.depth + RAIL.inset - 0.04, s * (hw - LEDGE.depth + RAIL.inset), RAIL.h, -LEDGE.depth + RAIL.inset + 0.04);
  box('railLandL', -LANDING.hw + RAIL.inset - 0.04, 0, LANDING.z1, -LANDING.hw + RAIL.inset + 0.04, RAIL.h, -LEDGE.depth);
  box('railLandR', LANDING.hw - RAIL.inset - 0.04, 0, LANDING.z1, LANDING.hw - RAIL.inset + 0.04, RAIL.h, -LEDGE.depth);
  box('railLandF', -LANDING.hw, 0, LANDING.z1 + RAIL.inset - 0.04, LANDING.hw, RAIL.h, LANDING.z1 + RAIL.inset + 0.04);
  return B;
}

const tmin = new THREE.Vector3();
/** Ray vs boxes: nearest hit distance (slab method). */
export function rayBoxes(boxes: Box[], o: THREE.Vector3, d: THREE.Vector3, maxT = 400): { t: number; box: Box | null } {
  let best = maxT, hit: Box | null = null;
  for (const b of boxes) {
    let t0 = 0, t1 = best;
    for (let i = 0; i < 3; i++) {
      const oi = o.getComponent(i), di = d.getComponent(i);
      const lo = b.min.getComponent(i), hi = b.max.getComponent(i);
      if (Math.abs(di) < 1e-9) { if (oi < lo || oi > hi) { t0 = Infinity; break; } continue; }
      let ta = (lo - oi) / di, tb = (hi - oi) / di;
      if (ta > tb) { const t = ta; ta = tb; tb = t; }
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
      if (t0 > t1) break;
    }
    if (t0 <= t1 && t0 < best) { best = t0; hit = b; }
  }
  return { t: best, box: hit };
}
export function distToBoxes(boxes: Box[], p: THREE.Vector3) {
  let best = Infinity, name = '';
  for (const b of boxes) {
    tmin.set(Math.max(b.min.x - p.x, 0, p.x - b.max.x), Math.max(b.min.y - p.y, 0, p.y - b.max.y), Math.max(b.min.z - p.z, 0, p.z - b.max.z));
    const d = tmin.length();
    if (d < best) { best = d; name = b.name; }
  }
  return { d: best, name };
}
