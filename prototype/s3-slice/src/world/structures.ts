import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm3, noise3, smooth, mulberry, clamp } from './noise';
import { faceNoise } from './walls';
import { HALL, PASSAGE, LEVELS, LEDGE, PIERS, BRIDGES, LANDING, RAIL, SKYLIGHTS, BORE, SEGMENTS, SEG, PIL, type RecordInfo, CELL, wallFrame } from './layout';

/**
 * Monolithic stone pieces (piers, ledges, decks, landing) are subdivided boxes displaced by world-space noise.
 * The displacement direction depends only on position (outward from a shrunk inner box), so the duplicated
 * vertices along box edges move together: the edges break and round off without cracks opening.
 */
export interface RockBoxOpts { erosion?: number; chip?: number; chipR?: number; strata?: number; aoBottom?: number; seed?: number; spall?: number }
export function rockBox(size: THREE.Vector3, center: THREE.Vector3, seg: THREE.Vector3, o: RockBoxOpts = {}) {
  const g = new THREE.BoxGeometry(size.x, size.y, size.z, Math.max(1, Math.round(seg.x)), Math.max(1, Math.round(seg.y)), Math.max(1, Math.round(seg.z)));
  const pos = g.attributes.position as THREE.BufferAttribute;
  const n = pos.count, ao = new Float32Array(n);
  const hx = size.x / 2, hy = size.y / 2, hz = size.z / 2;
  const r = o.chipR ?? 0.3, erosion = o.erosion ?? 1, chip = o.chip ?? 0.14, strata = o.strata ?? 0, seed = o.seed ?? 0;
  const p = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(pos, i);
    c.set(clamp(p.x, -hx + r, hx - r), clamp(p.y, -hy + r, hy - r), clamp(p.z, -hz + r, hz - r));
    d.subVectors(p, c);
    const len = d.length() || 1; d.divideScalar(len);
    // edge-ness: near two or more extremes
    const ex = +(Math.abs(p.x) > hx - r) + +(Math.abs(p.y) > hy - r) + +(Math.abs(p.z) > hz - r);
    const wx = center.x + p.x, wy = center.y + p.y, wz = center.z + p.z;
    let disp = erosion * faceNoise(wx, wy, wz);
    if (strata) disp -= strata * smooth(0.25, 0.85, 0.5 + 0.5 * Math.sin(wy * 0.55 + 1.7 * noise3(wx * 0.05, wy * 0.02, wz * 0.05))) * (0.6 + 0.4 * fbm3(wx * 0.3, wy * 0.6, wz * 0.3, 2));
    let a = 1;
    if (ex >= 2) {
      const cn = fbm3(wx * 2.3 + seed, wy * 2.3, wz * 2.3, 2);
      let k = smooth(0.0, 0.32, cn) * chip + 0.03;
      // large spalls: whole corner blocks have come away along the beds (low frequency, patchy up the height)
      if (o.spall) k += o.spall * smooth(0.25, 0.65, noise3(wx * 0.11 + seed, wy * 0.07, wz * 0.11)) * smooth(-0.2, 0.4, fbm3(wx * 0.6, wy * 0.9, wz * 0.6, 2));
      disp -= k * (len / r);
      a = 1 - k * 1.6;
    }
    pos.setXYZ(i, p.x + d.x * disp, p.y + d.y * disp, p.z + d.z * disp);
    ao[i] = clamp(a * (p.y < -hy + 0.01 ? (o.aoBottom ?? 0.55) : 1), 0.1, 1);
  }
  g.translate(center.x, center.y, center.z);
  g.deleteAttribute('uv');
  g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
  g.setAttribute('aRec', new THREE.BufferAttribute(new Float32Array(n * 4).fill(-1), 4));
  g.computeVertexNormals();
  return g;
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function buildPiers(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const H = HALL.ceil - HALL.floor + 2;
  for (const x of PIERS.xs) for (const z of PIERS.zs) {
    // no two piers alike: a little thinner or thicker (never past the collision box), deeper bed relief, big spalls
    const s = PIERS.half * 2 * (0.9 + 0.1 * mulberry(Math.abs(x * 31 + z))());
    parts.push(rockBox(V(s, H, s), V(x, (HALL.ceil + HALL.floor) / 2, z), V(8, 170, 8), { chipR: 0.75, chip: 0.24, strata: 0.3, seed: x * 3 + z, spall: 0.75 }));
    // the pier flares into the ceiling: the rock left standing when the hall was cut down from above
    parts.push(rockBox(V(s + 1.6, 7, s + 1.6), V(x, HALL.ceil - 2.5, z), V(5, 6, 5), { chipR: 0.6, chip: 0.3, strata: 0.2, seed: x + z * 3, spall: 0.5 }));
  }
  // corbels under every bridge, where the deck meets a pier
  for (const b of BRIDGES) for (const x of PIERS.xs) {
    parts.push(rockBox(V(3.2, 2.2, 2.6), V(x, b.y - b.thick - 1.1, b.z + 0.2), V(3, 3, 3), { chipR: 0.2, chip: 0.1 }));
  }
  return mergeGeometries(parts)!;
}

export function buildLedges(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const len = -HALL.zFar;
  for (const y of LEVELS) for (const s of [1, -1]) {
    parts.push(rockBox(V(LEDGE.depth + 0.4, LEDGE.thick, len), V(s * (HALL.hw - LEDGE.depth / 2 + 0.2), y - LEDGE.thick / 2, HALL.zFar / 2), V(5, 2, 220), { chipR: 0.18, chip: 0.12, seed: y + s }));
    // corbels every 4 m
    for (let z = -4; z > HALL.zFar + 1; z -= 4) {
      if (Math.abs(((-z) % SEG)) < 2.2 || Math.abs(((-z) % SEG) - SEG) < 2.2) continue; // pilasters carry the ledge there
      parts.push(rockBox(V(1.5, 0.9, 0.55), V(s * (HALL.hw - 0.75), y - LEDGE.thick - 0.45, z), V(2, 2, 1), { chipR: 0.12, chip: 0.06, erosion: 0.5 }));
    }
  }
  // near ledge along the end wall at deck 0, and the landing that projects over the abyss
  parts.push(rockBox(V(HALL.hw * 2, LEDGE.thick, LEDGE.depth + 0.3), V(0, -LEDGE.thick / 2, -(LEDGE.depth - 0.3) / 2), V(60, 2, 5), { chipR: 0.18, chip: 0.12 }));
  parts.push(rockBox(V(LANDING.hw * 2, LANDING.thick, -LANDING.z1), V(0, -LANDING.thick / 2, LANDING.z1 / 2), V(16, 2, 10), { chipR: 0.25, chip: 0.16 }));
  parts.push(rockBox(V(LANDING.hw * 2 - 1.5, 2.4, -LANDING.z1 - 1), V(0, -LANDING.thick - 1.2, LANDING.z1 / 2 - 0.4), V(8, 3, 8), { chipR: 0.3, chip: 0.2, aoBottom: 0.4 }));
  return mergeGeometries(parts)!;
}

export function buildBridges(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const span = 2 * (HALL.hw - LEDGE.depth) + 0.6;
  for (const b of BRIDGES) {
    parts.push(rockBox(V(span, b.thick, b.half * 2), V(0, b.y - b.thick / 2, b.z), V(70, 2, 5), { chipR: 0.2, chip: 0.14, seed: b.z }));
    // deep central beam under the deck (reads massive from below)
    parts.push(rockBox(V(span - 1, 1.3, 1.5), V(0, b.y - b.thick - 0.65, b.z), V(50, 2, 2), { chipR: 0.2, chip: 0.1, seed: b.z + 7, aoBottom: 0.5 }));
  }
  // skylight wells: four rough walls around each opening, cut up through the ceiling rock
  for (const k of SKYLIGHTS) {
    const L = k.z0 - k.z1, zc = (k.z0 + k.z1) / 2, yc = HALL.ceil + k.depth / 2;
    for (const s of [-1, 1]) parts.push(rockBox(V(0.8, k.depth + 1, L + 1.6), V(s * (k.hw + 0.4), yc, zc), V(2, 8, 8), { chipR: 0.2, chip: 0.12, aoBottom: 0.8 }));
    for (const zz of [k.z0 + 0.4, k.z1 - 0.4]) parts.push(rockBox(V(k.hw * 2, k.depth + 1, 0.8), V(0, yc, zz), V(4, 8, 2), { chipR: 0.2, chip: 0.12, aoBottom: 0.8 }));
  }
  return mergeGeometries(parts)!;
}

/** Fallen chips and blocks on ledges and the landing: debris, and small things that give the eye a scale. */
export function buildRubble(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const r = mulberry(4242);
  for (let i = 0; i < 70; i++) {
    const s = r() < 0.5 ? 1 : -1, y = LEVELS[Math.floor(r() * 3)];
    const z = -3 - r() * 175, sz = 0.12 + r() ** 3 * 0.7;
    const g = rockBox(V(sz * (1 + r()), sz, sz * (1 + r())), V(0, 0, 0), V(2, 2, 2), { chipR: sz * 0.4, chip: sz * 0.5, erosion: sz * 2 });
    g.rotateY(r() * 6.28); g.rotateX((r() - 0.5) * 0.5);
    g.translate(s * (HALL.hw - 0.2 - r() * 0.9), y + sz * 0.4, z);
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}

/** Bore gallery rings and the seam backers behind segment joins. */
export function buildBoreRings(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const y of [-36, -10, 30, 66, 102]) {
    const pts = [V(BORE.r + 1.4, 0, 0), V(BORE.r - 3.2, 0, 0), V(BORE.r - 3.2, -0.9, 0), V(BORE.r + 1.4, -0.9, 0), V(BORE.r + 1.4, 0, 0)].map((v) => new THREE.Vector2(v.x, v.y));
    const g = new THREE.LatheGeometry(pts, 96);
    g.translate(BORE.cx, y, BORE.cz);
    g.deleteAttribute('uv');
    const n = g.attributes.position.count;
    g.setAttribute('aAO', new THREE.BufferAttribute(new Float32Array(n).fill(0.7), 1));
    g.setAttribute('aRec', new THREE.BufferAttribute(new Float32Array(n * 4).fill(-1), 4));
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}
export function buildSeamBackers(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let k = 1; k < SEGMENTS; k++) for (const s of [1, -1]) {
    const g = new THREE.PlaneGeometry(0.7, HALL.ceil - HALL.floor);
    g.rotateY(s > 0 ? -Math.PI / 2 : Math.PI / 2);
    g.translate(s * (HALL.hw - PIL.out + 0.3), (HALL.ceil + HALL.floor) / 2, -k * SEG);
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}

/**
 * Shadow-only rock mass. The walls and ceiling are single heightfield sheets, so seams, door holes and
 * niche cracks let the (static) sky light leak through as thin bright lines. These closed boxes sit behind
 * the walls and above the ceiling: drawn only into shadow maps, never visible. The skylight wells stay open.
 */
export function buildShadowMass(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0));
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    parts.push(g);
  };
  const W = HALL.hw + 5, zA = 2, zB = HALL.zFar - 6, yTop = HALL.ceil + 2;
  for (const s of [1, -1]) box(s * (HALL.hw + 1.8), s * W, HALL.floor - 5, HALL.ceil + 30, zA, zB);
  // ceiling cap: full width between skylights, side strips beside each skylight
  const sk = [...SKYLIGHTS].sort((a, b) => b.z0 - a.z0);
  let z = zA;
  for (const k of sk) {
    box(-W, W, yTop, yTop + 2.5, z, k.z0);
    for (const s of [1, -1]) box(s * k.hw, s * W, yTop, yTop + 2.5, k.z0, k.z1);
    z = k.z1;
  }
  box(-W, W, yTop, yTop + 2.5, z, zB);
  // the narrow cut: rock beside and above it
  const ph = PASSAGE.hw, pz0 = PASSAGE.z0 - 0.2, pz1 = PASSAGE.z1 + 1;
  for (const s of [1, -1]) box(s * (ph + 0.6), s * (ph + 6), -4, PASSAGE.h + 8, pz0, pz1);
  box(-(ph + 6), ph + 6, PASSAGE.h + 0.6, PASSAGE.h + 3, pz0, pz1);
  return mergeGeometries(parts.map((g) => g.toNonIndexed()))!;
}

/**
 * Railings: pale alloy posts every 2 m, a top rail and a mid rail, and a base plate with two bolts at
 * every post where metal meets stone. All instanced.
 */
export function buildRailings() {
  const runs: { a: THREE.Vector3; b: THREE.Vector3 }[] = [];
  const addRun = (a: THREE.Vector3, b: THREE.Vector3) => runs.push({ a, b });
  const xr = HALL.hw - LEDGE.depth + RAIL.inset;
  for (const y of LEVELS) for (const s of [1, -1]) {
    // walkway runs, cut where a bridge at this level meets the walkway
    const cuts = BRIDGES.filter((b) => b.y === y).map((b) => [b.z + b.half, b.z - b.half]);
    let z0 = y === 0 ? -LEDGE.depth : -0.3;
    for (const [c0, c1] of cuts.sort((p, q) => q[0] - p[0])) { addRun(V(s * xr, y, z0), V(s * xr, y, c0)); z0 = c1; }
    addRun(V(s * xr, y, z0), V(s * xr, y, HALL.zFar + 0.3));
  }
  for (const s of [1, -1]) addRun(V(s * LANDING.hw, 0, -LEDGE.depth + RAIL.inset), V(s * (xr + 0.0), 0, -LEDGE.depth + RAIL.inset));
  for (const s of [1, -1]) addRun(V(s * (LANDING.hw - RAIL.inset), 0, -LEDGE.depth + RAIL.inset), V(s * (LANDING.hw - RAIL.inset), 0, LANDING.z1 + RAIL.inset));
  addRun(V(-LANDING.hw + RAIL.inset, 0, LANDING.z1 + RAIL.inset), V(LANDING.hw - RAIL.inset, 0, LANDING.z1 + RAIL.inset));
  for (const b of BRIDGES) for (const e of [-1, 1]) {
    const z = b.z + e * (b.half - RAIL.inset);
    // the rail on the pier side stops at the piers
    const segs: [number, number][] = e > 0 ? [[-xr, -12 - PIERS.half - 0.2], [-12 + PIERS.half + 0.2, 12 - PIERS.half - 0.2], [12 + PIERS.half + 0.2, xr]] : [[-xr, xr]];
    for (const [x0, x1] of segs) addRun(V(x0, b.y, z), V(x1, b.y, z));
  }
  // posts, plates, bolts
  const posts: THREE.Matrix4[] = [], plates: THREE.Matrix4[] = [], bolts: THREE.Matrix4[] = [];
  const railParts: THREE.BufferGeometry[] = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  for (const r of runs) {
    const L = r.a.distanceTo(r.b); if (L < 0.3) continue;
    const dir = r.b.clone().sub(r.a).normalize();
    const n = Math.max(1, Math.round(L / RAIL.post));
    for (let i = 0; i <= n; i++) {
      const p = r.a.clone().lerp(r.b, i / n);
      posts.push(new THREE.Matrix4().makeTranslation(p.x, p.y + RAIL.h / 2, p.z));
      q.setFromUnitVectors(V(1, 0, 0), dir);
      plates.push(new THREE.Matrix4().compose(V(p.x, p.y + 0.006, p.z), q, sc.set(1, 1, 1)));
      for (const o of [-0.055, 0.055]) bolts.push(new THREE.Matrix4().makeTranslation(p.x + dir.x * o, p.y + 0.016, p.z + dir.z * o));
    }
    for (const [hgt, rad] of [[RAIL.h, 0.03], [RAIL.h * 0.52, 0.018]] as const) {
      const g = new THREE.CylinderGeometry(rad, rad, L, 8, 1);
      g.rotateZ(Math.PI / 2);
      q.setFromUnitVectors(V(1, 0, 0), dir);
      m.compose(r.a.clone().lerp(r.b, 0.5).add(V(0, hgt, 0)), q, sc.set(1, 1, 1));
      g.applyMatrix4(m); g.deleteAttribute('uv');
      railParts.push(g);
    }
  }
  return { posts, plates, bolts, rails: mergeGeometries(railParts)!, runs: runs.length };
}

/** Limited metal on the records: a small bronze sill bar on about one niche in seven. */
export function pinMatrices(recs: RecordInfo[]) {
  const out: THREE.Matrix4[] = [];
  for (const R of recs) {
    if (!R.pin) continue;
    const f = wallFrame(R.side);
    const p = f.origin.clone().addScaledVector(f.a, (R.s0 + R.s1) / 2).addScaledVector(f.b, R.y0 - CELL.e + 0.016).addScaledVector(f.h, -0.1);
    out.push(new THREE.Matrix4().compose(p, new THREE.Quaternion(), V(0.12, 0.032, 0.34)));
  }
  return out;
}
