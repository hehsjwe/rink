import * as THREE from 'three';
import { buildHeightfield, lines, mergeLines, type HFSpec, type HFVertex } from './heightfield';
import { noise3, fbm3, ridged3, smooth, clamp, hash1 } from './noise';
import {
  HALL, LEVELS, LEDGE, PIL, SEG, SEGMENTS, BANDS, CARVED, CELL, BAND_ROW0, columnLayout, rowLayout, wallFrame,
  recordId, hasDoor, type RecordInfo, PASSAGE, THROAT, BORE, SKYLIGHTS,
} from './layout';

/**
 * Carved rock surfaces. Shared rule: displacement is a function of WORLD position, so neighbouring meshes
 * and segments agree, and no two niches are the same.
 */
const tmp = new THREE.Vector3();

/** Hand-cut face: slow undulation (the wall is not a plane at 10 m scale) + erosion. */
export function faceNoise(x: number, y: number, z: number) {
  return 0.08 * noise3(x * 0.13, y * 0.11, z * 0.13) + 0.008 * fbm3(x * 1.15, y * 1.3, z * 1.15, 3);
}
/**
 * Sedimentary beds in the rock mass, as relief (world y, gently warped): hard beds stand proud with rounded
 * shoulders, soft beds weather back and are undercut at their base. Bed beds ~0.6–1.3 m on dressed faces; the
 * raw rock above/below the carved zone adds macro beds (3–9 m) that step out and in as ledges and recesses.
 */
export function bedRelief(x: number, y: number, z: number, raw: number) {
  const yw = y + 0.6 * noise3(x * 0.02 + 5, 0.3, z * 0.02) + 0.15 * noise3(x * 0.09, 1.7, z * 0.09);
  const t = yw * 1.1 + 0.5 * noise3(yw * 0.31, 7.7, 0.5);
  const bid = Math.floor(t), f = t - bid;
  const hard = hash1(bid * 7919 + 13);
  let h = hard > 0.55 ? 0.03 * Math.pow(Math.sin(Math.PI * f), 0.6) : -0.055 * (1 - hard) * (0.55 + 0.45 * (1 - f));
  h -= 0.022 * (1 - smooth(0, 0.14, f));
  if (raw > 0) {
    const T = yw * 0.17 + 0.35 * noise3(yw * 0.05, 3.3, 0.5) + 0.08 * noise3(x * 0.03, y * 0.03, z * 0.03);
    const mid = Math.floor(T), g = T - mid, hm = hash1(mid * 4271 + 5);
    // a hard macro bed is a ledge with a crisp top and an undercut base; soft ones recess as dark bands
    const ledge = hm > 0.5 ? 0.55 * smooth(0.0, 0.18, g) * (1 - smooth(0.82, 1.0, g)) : -0.45 * (1 - hm) * Math.sin(Math.PI * g);
    h += raw * (ledge + 4 * h);
  }
  return h;
}
/** Natural rock above/below the carved zone: lumps, ridges, overhangs read through shading. */
export function roughNoise(x: number, y: number, z: number) {
  return 0.9 * fbm3(x * 0.15, y * 0.19, z * 0.15, 3) + 0.38 * ridged3(x * 0.5, y * 0.62, z * 0.5, 2) - 0.25;
}
/** How "natural" the wall is at height y (0 = dressed/carved, 1 = raw rock). The boundary wanders. */
function roughAmt(x: number, y: number, z: number) {
  const j = 1.4 * noise3(x * 0.07 + 3.1, 0.5, z * 0.07);
  return Math.max(smooth(CARVED.yMax - 0.2 + j, CARVED.yMax + 3.2 + j, y), smooth(CARVED.yMin + 0.2 + j, CARVED.yMin - 3.5 + j, y));
}

type Lod = 0 | 1;

/** One wall segment (20 m along the hall, full height) at a level of detail. */
export function wallSegmentSpec(side: number, seg: number, lod: Lod, recs: RecordInfo[]): HFSpec {
  const f = wallFrame(side);
  const S0 = seg * SEG, S1 = S0 + SEG;
  const cols = columnLayout(side, seg).map((c) => ({ ...c, s0: c.s0 + S0, s1: c.s1 + S0, m0: c.m0 + S0, m1: c.m1 + S0 }));
  const rows = BANDS.map((_, b) => rowLayout(side, b));
  const ch = CELL.chamfer, e = CELL.e;

  // ---- grid lines along the hall (a = s) ----
  const as: number[][] = [];
  const pilU = lod === 0 ? [0, PIL.door.half, PIL.door.half + 0.025, 0.85, 1.15, 1.42, PIL.half, PIL.half + 0.03, 1.6] : [0, PIL.door.half, PIL.door.half + 0.025, PIL.half, PIL.half + 0.03, 1.6];
  as.push(pilU.map((u) => S0 + u), pilU.map((u) => S1 - u));
  for (const c of cols) {
    if (lod === 0) as.push([c.s0, c.m0 - 0.22, c.m0 - ch, c.m0, c.m0 + e, ...lines(c.m0 + e, c.m1 - e, 0.5), c.m1 - e, c.m1, c.m1 + ch, c.m1 + 0.22, c.s1]);
    else as.push([c.s0, c.m0, c.m0 + e, (c.m0 + c.m1) / 2, c.m1 - e, c.m1, c.s1]);
  }
  // ---- grid lines up the wall (b = y), identical for every segment of this wall at this LOD ----
  const bs: number[][] = [];
  rows.forEach((rr) => rr.forEach((r) => {
    if (lod === 0) bs.push([r.y0, r.m0 - 0.2, r.m0 - ch, r.m0, r.m0 + e, ...lines(r.m0 + e, r.m1 - e, 0.42), r.m1 - e, r.m1, r.m1 + ch, r.m1 + 0.2, r.y1]);
    else bs.push([r.y0, r.m0, r.m0 + e, r.m1 - e, r.m1, r.y1]);
  }));
  bs.push(lines(HALL.floor, CARVED.yMin, lod === 0 ? 1.1 : 1.9), lines(CARVED.yMax, HALL.ceil, lod === 0 ? 0.8 : 1.6));
  for (const L of LEVELS) bs.push([L - LEDGE.thick - 1.2, L - LEDGE.thick, L, L + PIL.door.h, L + PIL.door.h + 0.025, L + 0.4]);
  // fill the gaps between bands
  const ball = mergeLines(...bs);
  const fill: number[] = [];
  for (let i = 0; i < ball.length - 1; i++) if (ball[i + 1] - ball[i] > (lod === 0 ? 0.7 : 1.8)) fill.push(...lines(ball[i], ball[i + 1], lod === 0 ? 0.6 : 1.6));

  const A = mergeLines(...as).filter((v) => v >= S0 - 1e-6 && v <= S1 + 1e-6);
  const Bv = mergeLines(ball, fill);

  const findCol = (s: number) => cols.find((c) => s >= c.s0 - 1e-6 && s <= c.s1 + 1e-6);
  const findRow = (y: number): [number, number] | null => {
    for (let b = 0; b < BANDS.length; b++) { const rr = rows[b]; if (y < rr[0].y0 - 1e-6 || y > rr[rr.length - 1].y1 + 1e-6) continue; for (let i = 0; i < rr.length; i++) if (y >= rr[i].y0 - 1e-6 && y <= rr[i].y1 + 1e-6) return [b, i]; }
    return null;
  };

  const vertex = (s: number, y: number, v: HFVertex) => {
    tmp.copy(f.origin).addScaledVector(f.a, s).addScaledVector(f.b, y);
    const x = tmp.x, z = tmp.z;
    let h = faceNoise(x, y, z), ao = 1, bedW = 0.5;
    // distance to the nearest pilaster centre (pilasters at every segment join, corners included)
    const k = Math.round(s / SEG), u = Math.abs(s - k * SEG);
    const rough = roughAmt(x, y, z);
    if (u <= 1.6 + 1e-6) {
      // monolithic pilaster: 1.2 m proud, chamfered, chipped arrises
      let ph = 0;
      if (u <= 1.42) ph = PIL.out; else if (u <= PIL.half) ph = PIL.out - 0.08 * (u - 1.42) / 0.08; else if (u <= PIL.half + 0.03) ph = PIL.out - 0.08 - (PIL.out - 0.08) * (u - PIL.half) / 0.03;
      const arris = smooth(1.0, 1.5, u) * (1 - smooth(1.5, 1.6, u));
      const chip = smooth(0.1, 0.45, fbm3(x * 2.1 + 9, y * 1.7, z * 2.1, 2)) * 0.16 * arris;
      h += ph - chip; bedW = 0.75;
      ao *= 1 - chip * 2.2;
      if (u > PIL.half) ao *= 0.62 + 0.38 * smooth(PIL.half, 1.6, u); // inside corner
      // door through some pilasters at walkway level
      for (const L of LEVELS) if (hasDoor(side, k, L) && u <= PIL.door.half + 1e-6 && y > L + 1e-4 && y < L + PIL.door.h - 1e-4) { h = PIL.out - PIL.door.depth; ao = 0.18; }
    } else {
      const c = findCol(s), rr = findRow(y);
      if (c && rr) {
        const [band, ri] = rr; const r = rows[band][ri];
        const ci = cols.indexOf(c);
        let insetX = Math.min(s - c.m0, c.m1 - s);
        let panelY = NaN;
        const insetYc = Math.min(y - r.m0, r.m1 - y);
        let id = recordId(side, seg, band, ri, ci);
        const P5 = recs[recs[id].master];
        if (P5.span) {
          // a joined panel: one mouth across the cells' mullions and sills
          const [c0, c1, r0, r1] = P5.span;
          insetX = Math.min(s - cols[c0].m0, cols[c1].m1 - s);
          id = P5.id;
          panelY = Math.min(y - rows[band][r0].m0, rows[band][r1].m1 - y);
        }
        // long alcove: the mullion to a merged neighbour is cut away (both halves share depth)
        const insetY = Number.isNaN(panelY) ? insetYc : panelY;
        if (P5.span) { /* panel insets already set */ }
        else if (s > c.m1 && ci < cols.length - 1 && recs[id].mergeNext) insetX = 1;
        else if (s < c.m0 && ci > 0 && recs[recordId(side, seg, band, ri, ci - 1)].mergeNext) { id = recordId(side, seg, band, ri, ci - 1); insetX = 1; }
        else if (recs[id].mergeNext && s > c.m1 - e) insetX = 1;
        else if (ci > 0 && recs[recordId(side, seg, band, ri, ci - 1)].mergeNext && s < c.m0 + e) insetX = 1;
        const R = recs[id];
        const dOut = Math.max(-insetX, -insetY);
        const broken = R.kind === 2;
        const chw = broken ? 0.5 : 0.22;
        if (R.kind === 3) { bedW = 1; /* never cut: the bedded face shows fully */ } else if (dOut > 0) {
          // outside the mouth: chamfer, then chipped edge zone
          if (dOut < ch) h += -ch * (1 - dOut / ch);
          // horizontal emphasis: each course of niches sits on a continuous sill, and the narrow mullions between
          // niches are cut back a little, so the wall reads as carved shelves in bedded rock rather than windows
          if (insetX < 0 && insetY > -ch) h -= 0.05 * smooth(ch, 0.2, -insetX);
          else if (y < r.m0 && y > r.m0 - 0.2 - 1e-4) h += 0.06 * smooth(0, ch, r.m0 - y);
          // chips bite the arris itself (mouth and chamfer lines), not the face behind: broken, not melted
          const t = 1 - clamp(dOut / (broken ? chw : 0.1), 0, 1);
          const cn = fbm3(x * 2.7 + id * 0.13, y * 2.9, z * 2.7, 2);
          const chip = smooth(broken ? -0.2 : 0.06, broken ? 0.25 : 0.36, cn) * (broken ? 0.42 : 0.15) * t * t;
          h -= chip; ao *= 1 - chip * 2.0;
          ao *= 0.86 + 0.14 * smooth(0, 0.18, dOut);
        } else {
          const inset = Math.min(insetX, insetY);
          if (inset < e * 0.5) {
            // the mouth edge itself, chipped
            const cn = fbm3(x * 2.7 + id * 0.13, y * 2.9, z * 2.7, 2);
            h += -ch - smooth(0.06, 0.36, cn) * (broken ? 0.4 : 0.14); bedW = 0;
            ao *= 0.72;
          } else {
            // the back of the niche = the record face, carved straight into the rock
            bedW = 0;
            h = -R.depth + R.tilt[0] * (s - (R.s0 + R.s1) / 2) + R.tilt[1] * (y - (R.y0 + R.y1) / 2) + (broken ? 0.18 * fbm3(x * 1.3, y * 1.3, z * 1.3, 3) : R.kind === 1 ? 0.03 * fbm3(x * 3, y * 3, z * 3, 2) : 0.004 * noise3(x * 4, y * 4, z * 4));
            const deep = 1 - 0.35 * clamp((R.depth - 0.3) / 0.3, 0, 1);
            ao = (0.4 + 0.45 * smooth(0.0, 0.34, inset)) * deep;
            if (R.kind !== 1) {
              v.rec = id; v.seed = R.kind * 10 + R.seed;
              const uu = (s - R.s0) / (R.s1 - R.s0);
              v.u = side > 0 ? 1 - uu : uu; v.v = (y - R.y0) / (R.y1 - R.y0);
            }
          }
        }
      }
    }
    // occlusion under the walkway ledges and at the deck junction
    for (const L of LEVELS) {
      const under = L - LEDGE.thick - y;
      if (under > -1e-3 && under < 2.2) ao *= 0.5 + 0.5 * smooth(0, 2.2, under);
      const above = y - L;
      if (above > -1e-3 && above < 0.7) ao *= 0.7 + 0.3 * smooth(0, 0.7, above);
    }
    // beds: niche backs were cut flat (no relief); dressed faces show them weakly, raw and uncut rock fully
    h += bedRelief(x, y, z, rough) * Math.max(bedW, rough);
    if (rough > 0) { h += rough * roughNoise(x, y, z) * 1.2; ao *= 1 - 0.25 * rough * clamp(0.5 - fbm3(x * 0.4, y * 0.4, z * 0.4, 2), 0, 1); }
    // the wall joins the ceiling and abyss in shadow
    ao *= 0.55 + 0.45 * smooth(HALL.ceil, HALL.ceil - 7, y);
    v.h = h; v.ao = clamp(ao, 0.08, 1);
  };
  return { as: A, bs: Bv, origin: f.origin, a: f.a, b: f.b, h: f.h, vertex };
}

/** Horizontal chunks of a wall segment (boundaries are grid lines, so chunks share edges exactly). */
export const WALL_CHUNKS: [number, number][] = [[HALL.floor, CARVED.yMin], [CARVED.yMin, -18 - LEDGE.thick], [-18 - LEDGE.thick, -LEDGE.thick], [-LEDGE.thick, 16 - LEDGE.thick], [16 - LEDGE.thick, HALL.ceil]];
export function sliceSpec(spec: HFSpec, y0: number, y1: number): HFSpec {
  return { ...spec, bs: spec.bs.filter((b) => b >= y0 - 1e-6 && b <= y1 + 1e-6) };
}

/** Generic dressed/rough plane used for end walls, ceiling, passage and throat. */
export function planeSpec(opts: {
  origin: THREE.Vector3; a: THREE.Vector3; b: THREE.Vector3; h: THREE.Vector3;
  a0: number; a1: number; b0: number; b1: number; step: number; extraA?: number[]; extraB?: number[];
  height: (x: number, y: number, z: number, a: number, b: number) => { h: number; ao: number };
  skip?: (a: number, b: number) => boolean; edgeTaper?: number;
}): HFSpec {
  const A = mergeLines(lines(opts.a0, opts.a1, opts.step), (opts.extraA ?? []).filter((v) => v > opts.a0 && v < opts.a1));
  const B = mergeLines(lines(opts.b0, opts.b1, opts.step), (opts.extraB ?? []).filter((v) => v > opts.b0 && v < opts.b1));
  return {
    as: A, bs: B, origin: opts.origin, a: opts.a, b: opts.b, h: opts.h, skip: opts.skip,
    vertex: (a, b, v) => {
      tmp.copy(opts.origin).addScaledVector(opts.a, a).addScaledVector(opts.b, b);
      const r = opts.height(tmp.x, tmp.y, tmp.z, a, b);
      let taper = 1;
      if (opts.edgeTaper) { const d = Math.min(a - opts.a0, opts.a1 - a, b - opts.b0, opts.b1 - b); taper = smooth(0, opts.edgeTaper, d); }
      v.h = r.h * taper; v.ao = r.ao;
    },
  };
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** All the non-niche rock: end walls with portals, the ceiling with its light slot, passage, throat, abyss floor. */
export function shellSpecs(): { name: string; spec: HFSpec }[] {
  const out: { name: string; spec: HFSpec }[] = [];
  const dressed = (x: number, y: number, z: number) => {
    const r = roughAmt(x, y, z);
    return faceNoise(x, y, z) + (r > 0 ? r * roughNoise(x, y, z) * 1.2 : 0);
  };
  // near end wall (z = 0) facing the hall, with a recessed portal around the passage mouth
  const portal = (a: number, b: number, hw: number, y0: number, y1: number, frame: number, depth: number) => {
    const dx = Math.abs(a) - hw, dyTop = b - y1, dyBot = y0 - b;
    const outside = Math.max(dx, dyTop, dyBot);
    return outside < frame && outside > 0 ? -depth : 0;
  };
  out.push({ name: 'endNear', spec: planeSpec({
    origin: V(0, 0, HALL.zNear), a: V(1, 0, 0), b: V(0, 1, 0), h: V(0, 0, -1),
    a0: -HALL.hw - 1.5, a1: HALL.hw + 1.5, b0: HALL.floor, b1: HALL.ceil + 2, step: 0.8,
    extraA: [-PASSAGE.hw, PASSAGE.hw, -PASSAGE.hw - 0.02, PASSAGE.hw + 0.02, -PASSAGE.hw - 0.7, PASSAGE.hw + 0.7, -PASSAGE.hw - 0.72, PASSAGE.hw + 0.72],
    extraB: [0, PASSAGE.h, PASSAGE.h + 0.02, PASSAGE.h + 0.7, PASSAGE.h + 0.72],
    height: (x, y, z, a, b) => {
      const p = portal(a, b, PASSAGE.hw + 0.02, 0, PASSAGE.h + 0.02, 0.7, 0.22);
      return { h: dressed(x, y, z) + p, ao: p < 0 ? 0.7 : 1 };
    },
    skip: (a, b) => Math.abs(a) < PASSAGE.hw && b > 0 && b < PASSAGE.h,
  }) });
  // far end wall (z = -180) with the throat to the round Bore
  out.push({ name: 'endFar', spec: planeSpec({
    origin: V(0, 0, HALL.zFar), a: V(-1, 0, 0), b: V(0, 1, 0), h: V(0, 0, 1),
    a0: -HALL.hw - 1.5, a1: HALL.hw + 1.5, b0: HALL.floor, b1: HALL.ceil + 2, step: 1.1,
    extraA: [-THROAT.hw, THROAT.hw, -THROAT.hw - 1.6, THROAT.hw + 1.6, -THROAT.hw - 1.65, THROAT.hw + 1.65],
    extraB: [THROAT.y0, THROAT.y1, THROAT.y1 + 1.6, THROAT.y1 + 1.65, THROAT.y0 - 1.6, THROAT.y0 - 1.65],
    height: (x, y, z, a, b) => { const p = portal(a, b, THROAT.hw, THROAT.y0, THROAT.y1, 1.62, 0.5); return { h: dressed(x, y, z) + p, ao: p < 0 ? 0.75 : 1 }; },
    skip: (a, b) => Math.abs(a) < THROAT.hw && b > THROAT.y0 && b < THROAT.y1,
  }) });
  // ceiling: raw rock, open along the centre slot
  out.push({ name: 'ceiling', spec: planeSpec({
    origin: V(0, HALL.ceil, 0), a: V(1, 0, 0), b: V(0, 0, -1), h: V(0, -1, 0),
    a0: -HALL.hw - 1.5, a1: HALL.hw + 1.5, b0: -2, b1: -HALL.zFar + 2, step: 1.3, extraA: [-SKYLIGHTS[0].hw, SKYLIGHTS[0].hw],
    extraB: SKYLIGHTS.flatMap((k) => [-k.z0, -k.z1]),
    // raw rock, a little deeper near the centre so the wells read as cut through it
    height: (x, y, z) => ({ h: 0.6 * roughNoise(x, y, z) + 0.6, ao: 0.6 }),
    skip: (a, b) => SKYLIGHTS.some((k) => Math.abs(a) < k.hw && -b < k.z0 && -b > k.z1),
  }) });
  // abyss floor: rubble, almost never seen
  out.push({ name: 'abyss', spec: planeSpec({
    origin: V(0, HALL.floor, 0), a: V(1, 0, 0), b: V(0, 0, -1), h: V(0, 1, 0),
    a0: -HALL.hw - 1, a1: HALL.hw + 1, b0: -1, b1: -HALL.zFar + 1, step: 2.2,
    height: (x, y, z) => ({ h: 1.8 * roughNoise(x, y, z) + 2.0 * ridged3(x * 0.09, 0, z * 0.09, 2), ao: 0.5 }),
  }) });
  // the entry passage: tight, hand-cut, worn floor
  const pz0 = PASSAGE.z0 - 0.05, pz1 = PASSAGE.z1;
  const pRock = (x: number, y: number, z: number) => 0.03 * fbm3(x * 1.4, y * 1.4, z * 1.4, 3) + 0.05 * noise3(x * 0.5, y * 0.5, z * 0.5) + 0.02 * ridged3(x * 3.1, y * 3.1, z * 3.1, 2);
  out.push({ name: 'passFloor', spec: planeSpec({
    origin: V(0, 0, 0), a: V(1, 0, 0), b: V(0, 0, 1), h: V(0, 1, 0), a0: -PASSAGE.hw, a1: PASSAGE.hw, b0: pz0, b1: pz1, step: 0.2, edgeTaper: 0.15,
    height: (x, y, z, a) => ({ h: 0.6 * pRock(x, y, z) - 0.012 * (1 - Math.abs(a) / PASSAGE.hw), ao: 0.55 + 0.45 * smooth(0, 0.6, PASSAGE.hw - Math.abs(a)) }),
  }) });
  out.push({ name: 'passCeil', spec: planeSpec({
    origin: V(0, PASSAGE.h, 0), a: V(1, 0, 0), b: V(0, 0, -1), h: V(0, -1, 0), a0: -PASSAGE.hw, a1: PASSAGE.hw, b0: -pz1, b1: -pz0, step: 0.24, edgeTaper: 0.15,
    height: (x, y, z, a) => ({ h: pRock(x, y, z) * 1.3, ao: 0.5 + 0.4 * smooth(0, 0.6, PASSAGE.hw - Math.abs(a)) }),
  }) });
  for (const s of [-1, 1]) out.push({ name: `passWall${s}`, spec: planeSpec({
    origin: V(s * PASSAGE.hw, 0, 0), a: V(0, 0, s), b: V(0, 1, 0), h: V(-s, 0, 0), a0: s > 0 ? pz0 : -pz1, a1: s > 0 ? pz1 : -pz0, b0: 0, b1: PASSAGE.h, step: 0.2, edgeTaper: 0.15,
    height: (x, y, z, _a, b) => ({ h: pRock(x, y, z) * 1.4, ao: (0.55 + 0.45 * smooth(0, 0.7, b)) * (0.6 + 0.4 * smooth(0, 0.6, PASSAGE.h - b)) }),
  }) });
  // throat to the Bore
  const tz0 = HALL.zFar + 0.3, tz1 = THROAT.z1 - 1;
  const tR = (x: number, y: number, z: number) => 0.35 * roughNoise(x, y, z) + 0.2;
  out.push({ name: 'throatFloor', spec: planeSpec({ origin: V(0, THROAT.y0, 0), a: V(1, 0, 0), b: V(0, 0, -1), h: V(0, 1, 0), a0: -THROAT.hw, a1: THROAT.hw, b0: -tz0, b1: -tz1, step: 0.9, edgeTaper: 0.6, height: (x, y, z) => ({ h: tR(x, y, z), ao: 0.6 }) }) });
  out.push({ name: 'throatCeil', spec: planeSpec({ origin: V(0, THROAT.y1, 0), a: V(1, 0, 0), b: V(0, 0, 1), h: V(0, -1, 0), a0: -THROAT.hw, a1: THROAT.hw, b0: tz1, b1: tz0, step: 0.9, edgeTaper: 0.6, height: (x, y, z) => ({ h: tR(x, y, z), ao: 0.5 }) }) });
  for (const s of [-1, 1]) out.push({ name: `throatWall${s}`, spec: planeSpec({
    origin: V(s * THROAT.hw, 0, 0), a: V(0, 0, -s), b: V(0, 1, 0), h: V(-s, 0, 0), a0: s > 0 ? -tz0 : tz1, a1: s > 0 ? -tz1 : tz0, b0: THROAT.y0, b1: THROAT.y1, step: 0.9, edgeTaper: 0.6,
    height: (x, y, z) => ({ h: tR(x, y, z), ao: 0.65 }),
  }) });
  return out;
}

/**
 * The round main Bore seen through the throat: raw bedded rock 100 m across, with a recessed gallery band behind
 * every ring walkway and rectangular passage mouths cut into it (round Bore, rectangular passages). Macro beds step
 * the wall in and out, so top light from 1 km above rakes across real ledges.
 */
export const BORE_RINGS = [-36, -10, 30, 66, 102];
export function boreGeometry(): THREE.BufferGeometry {
  const { cx, cz, r, y0, y1 } = BORE;
  const nu = 180;
  const GAL = 3.6; // gallery band height above each ring deck
  const ys = mergeLines(lines(y0, y1, 2.2), ...BORE_RINGS.map((y) => [y - 0.9, y - 0.7, y, y + 0.15, y + 0.3, y + GAL - 0.3, y + GAL - 0.15, y + GAL, y + GAL + 0.2]));
  const nv = ys.length - 1;
  const pos: number[] = [], ao: number[] = [], idx: number[] = [];
  const throatAng = Math.atan2(0 - cx, HALL.zFar - cz); // direction from the Bore centre toward the hall
  const circ = 2 * Math.PI * r;
  for (let j = 0; j <= nv; j++) {
    const y = ys[j];
    for (let i = 0; i <= nu; i++) {
      const a = (i / nu) * Math.PI * 2;
      const sx = Math.sin(a), sz = Math.cos(a);
      const bx = cx + sx * r, bz = cz + sz * r;
      let d = 1.2 * roughNoise(bx, y, bz) + 0.9 * fbm3(bx * 0.05, y * 0.03, bz * 0.05, 2) + 2.4 * bedRelief(bx, y, bz, 1);
      let o = 0.75;
      for (const ry of BORE_RINGS) {
        if (y > ry + 0.1 && y < ry + GAL - 0.05) {
          // gallery band cut back behind the ring deck, with passage mouths every ~9 m along it
          d = -1.6 + 0.15 * fbm3(bx * 0.4, y * 0.4, bz * 0.4, 2); o = 0.45;
          const sArc = (a / (Math.PI * 2)) * circ, k = Math.round(sArc / 9.0), u = Math.abs(sArc - k * 9.0);
          if (u < 1.25 && y < ry + GAL - 0.35 && hash1(k * 13 + ry) < 0.8) { d = -7; o = 0.08; }
        } else if (y > ry - 0.95 && y <= ry + 0.1) { d = Math.min(d, 0.2); }
      }
      const rr = r - d;
      pos.push(cx + sx * rr, y, cz + sz * rr);
      ao.push(o);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = ((i + 0.5) / nu) * Math.PI * 2, y = (ys[j] + ys[j + 1]) / 2;
    let da = Math.abs(a - throatAng); da = Math.min(da, Math.PI * 2 - da);
    if (da < 0.16 && y > THROAT.y0 && y < THROAT.y1) continue; // the throat opening
    const p = j * (nu + 1) + i, q = p + 1, s = p + nu + 1, t = s + 1;
    idx.push(p, s, q, q, s, t);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  g.setAttribute('aRec', new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 4).fill(-1), 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export { buildHeightfield, SEGMENTS, BAND_ROW0 };
