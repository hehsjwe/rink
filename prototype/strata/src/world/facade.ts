import * as THREE from 'three';
import { buildHeightfield, type HFSpec } from '@s3/world/heightfield';
import { runGen } from '@s3/world/assemble';
import { faceNoise, bedRelief, roughNoise } from '@s3/world/walls';
import { hash1, smooth, fbm3 } from '@s3/world/noise';
import type { RecordInfo } from '@s3/world/layout';
import { gridLines } from './geo';

/**
 * A dressed rock face with carved niches, used for the records outside S3 (record wall I in the Iron Stratum, the
 * fissure plate of record III in the Deep Stratum, the Index alcoves). Same construction as the S3 walls: one
 * heightfield, grid lines on every niche mouth, a 7 cm chamfer, then near-vertical sides down to the back face; the
 * back face of an engraved niche carries its record id and (u, v) in metres, so the shared rock shader engraves it and
 * the Seeker wakes it exactly like the S3 records.
 */
export interface Cell { s0: number; s1: number; y0: number; y1: number; depth: number; kind: 0 | 1 | 2 | 3; seed: number; id: number }
export interface Facade {
  name: string; origin: THREE.Vector3; ax: THREE.Vector3; ay: THREE.Vector3; n: THREE.Vector3;
  w: number; h: number; cells: Cell[]; raw?: number; border?: number;
}
/** A record outside the S3 hall: the S3 RecordInfo plus the frame of the face it is cut into. */
export interface ExtraRecord extends RecordInfo { facade: Facade; stratum: string; label: string }

const CH = 0.07, E = 0.025;

export function facadeGeometry(f: Facade, step = 0.3) {
  const sx: number[] = [], sy: number[] = [];
  for (const c of f.cells) {
    for (const s of [c.s0, c.s1]) { const k = s === c.s0 ? 1 : -1; sx.push(s, s + k * CH, s + k * (CH + E)); }
    for (const y of [c.y0, c.y1]) { const k = y === c.y0 ? 1 : -1; sy.push(y, y + k * CH, y + k * (CH + E)); }
  }
  const B = f.border ?? 1.4;
  const spec: HFSpec = {
    as: gridLines(-B, f.w + B, step, sx), bs: gridLines(-B, f.h + B, step, sy),
    origin: f.origin, a: f.ax, b: f.ay, h: f.n,
    vertex: (a, b, v) => {
      const p = f.origin.clone().addScaledVector(f.ax, a).addScaledVector(f.ay, b);
      const edge = Math.min(a + B, f.w + B - a, b + B, f.h + B - b);
      // the dressed face dives back into the raw rock at its border (no visible seam with the surrounding wall)
      let h = faceNoise(p.x, p.y, p.z) + bedRelief(p.x, p.y, p.z, 0) * 0.6 - 1.6 * (1 - smooth(0, B, edge));
      if (f.raw) h += f.raw * (1 - smooth(0, B * 0.8, edge)) * roughNoise(p.x, p.y, p.z);
      v.ao = 0.55 + 0.45 * smooth(0, B, edge);
      for (const c of f.cells) {
        if (a < c.s0 || a > c.s1 || b < c.y0 || b > c.y1) continue;
        const d = Math.min(a - c.s0, c.s1 - a, b - c.y0, c.y1 - b);
        if (c.kind === 3) break; // never cut
        const depth = c.kind === 2 ? c.depth * (0.5 + 0.5 * hash1(Math.round(a * 7) + Math.round(b * 13) * 31)) : c.depth;
        if (d < CH) { h -= d; v.ao = 0.8; }
        else if (d < CH + E) { h -= CH + (depth - CH) * ((d - CH) / E); v.ao = 0.6; }
        else {
          // back face: honed, a little tilted, with chisel waves; deeper back = darker occlusion near the sides
          h -= depth + 0.012 * fbm3(p.x * 1.3, p.y * 1.3, p.z * 1.3, 2) + 0.02 * ((a - c.s0) / (c.s1 - c.s0) - 0.5) * (hash1(c.id) - 0.5);
          v.ao = 0.38 + 0.4 * smooth(0, 0.5, d - CH - E);
          if (c.kind === 0) { v.rec = c.id; v.seed = c.seed; v.u = a - c.s0; v.v = b - c.y0; }
          if (c.kind === 2) h -= 0.15 * Math.abs(fbm3(p.x * 2.1, p.y * 2.1, p.z * 2.1, 2));
        }
        break;
      }
      v.h = h;
    },
  };
  return runGen(buildHeightfield(spec));
}

/** A grid of niches with joined panels and blank masses, in the same rhythm as S3 (2.4 × 1.8 m cells). */
export function nicheCells(o: { cols: number; rows: number; cw: number; rh: number; gapX: number; gapY: number; x0: number; y0: number; seed: number; idBase: number; panels?: [number, number, number, number][]; blank?: [number, number][]; collapsed?: [number, number][] }) {
  const cells: Cell[] = [];
  const used = new Set<string>();
  let id = o.idBase;
  const at = (c: number, r: number) => ({ s0: o.x0 + c * (o.cw + o.gapX), y0: o.y0 + r * (o.rh + o.gapY) });
  for (const [c0, r0, c1, r1] of o.panels ?? []) {
    const A = at(c0, r0), Bc = at(c1, r1);
    for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) used.add(`${c},${r}`);
    cells.push({ s0: A.s0, s1: Bc.s0 + o.cw, y0: A.y0, y1: Bc.y0 + o.rh, depth: 0.55 + 0.15 * hash1(id + o.seed), kind: 0, seed: hash1(id * 3 + o.seed) * 0.97 + 0.01, id: id++ });
  }
  for (let r = 0; r < o.rows; r++) for (let c = 0; c < o.cols; c++) {
    if (used.has(`${c},${r}`)) continue;
    const A = at(c, r);
    const blank = (o.blank ?? []).some(([bc, br]) => bc === c && br === r);
    const col = (o.collapsed ?? []).some(([bc, br]) => bc === c && br === r);
    if (blank) continue;
    const h = hash1(c * 31 + r * 7 + o.seed * 13);
    const kind: 0 | 1 | 2 = col ? 2 : h < 0.18 ? 1 : 0;
    // only engraved cells are records: they take the next id, so record ids stay contiguous
    const sd = hash1((kind === 0 ? id : -1 - c - r * 17) * 3 + o.seed) * 0.97 + 0.01;
    cells.push({ s0: A.s0, s1: A.s0 + o.cw, y0: A.y0, y1: A.y0 + o.rh, depth: col ? 0.9 : 0.42 + 0.2 * h, kind, seed: sd, id: kind === 0 ? id++ : -1 });
  }
  return cells;
}

/** RecordInfo entries for the engraved cells of a facade (ids continue after the 4032 S3 records). */
export function facadeRecords(f: Facade, stratum: string, label: (c: Cell, i: number) => string): ExtraRecord[] {
  return f.cells.filter((c) => c.kind === 0).map((c, i) => {
    const sc = (c.s0 + c.s1) / 2, yc = (c.y0 + c.y1) / 2;
    const center = f.origin.clone().addScaledVector(f.ax, sc).addScaledVector(f.ay, yc).addScaledVector(f.n, -c.depth);
    return {
      id: c.id, side: 0, seg: 0, band: 0, row: 0, col: i, kind: 0, seed: c.seed, depth: c.depth,
      center, normal: f.n.clone(), w: c.s1 - c.s0, h: c.y1 - c.y0, s0: c.s0, s1: c.s1, y0: c.y0, y1: c.y1,
      pin: false, mergeNext: false, tilt: [0, 0], master: c.id, span: null, facade: f, stratum, label: label(c, i),
    } as ExtraRecord;
  });
}

/** Ray → engraved record on a facade (plane test, then the cell rectangles). */
export function pickFacade(recs: ExtraRecord[], ray: THREE.Ray, maxDist: number) {
  let best: ExtraRecord | null = null, bestT = maxDist;
  const seen = new Set<Facade>();
  for (const r of recs) {
    const f = r.facade; if (seen.has(f)) continue; seen.add(f);
    const den = ray.direction.dot(f.n); if (den > -1e-3) continue;
    const t = f.origin.clone().sub(ray.origin).dot(f.n) / den;
    if (t < 0 || t > bestT) continue;
    const p = ray.origin.clone().addScaledVector(ray.direction, t).sub(f.origin);
    const s = p.dot(f.ax), y = p.dot(f.ay);
    for (const q of recs) if (q.facade === f && s >= q.s0 - 0.08 && s <= q.s1 + 0.08 && y >= q.y0 - 0.08 && y <= q.y1 + 0.08) { best = q; bestT = t; break; }
  }
  return best;
}
