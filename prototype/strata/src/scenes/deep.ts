import * as THREE from 'three';
import { rockBox } from '@s3/world/structures';
import { roughNoise } from '@s3/world/walls';
import { fbm3, noise3, hash1, smooth, mulberry, ridged3 } from '@s3/world/noise';
import type { Box } from '@s3/world/layout';
import { V, radialShell, polarDisk, beam, rod, merge, mergeMetal, gridLines, finish } from '../world/geo';
import { facadeGeometry, nicheCells, facadeRecords, type Facade, type ExtraRecord } from '../world/facade';
import { BOREX, DEEP, FISSURE, VAULT } from '../world/zones';

/**
 * S4 THE DEEP STRATUM: a natural basalt cavern under the Bore. Architecture gives way to columnar jointing: a forest
 * of hexagonal columns of every height, the cavern wall faceted by the same joints, an alloy walkway threading
 * through on struts, a slender bridge over the vertical abyss (the pit, 100 m deep), record III cut into a fissure
 * in a basalt mass at the far end, and three thin crystal veins (the only colour accent). Then Throat 3, the fissure.
 */
const { cx, cz } = BOREX;
export const FLOOR_Y = -228;
// walkway: from the landing under the Bore (north-east) around to the pit edge, then the bridge across the pit (along x)
const WALK = [[30, 1.15], [32, 0.7], [33, 0.25], [31, -0.2], [26, -0.62], [19, -1.05]] as const; // (r, angle)
export const BRIDGE = { a: -1.05, r0: 19, r1: -21, y: FLOOR_Y + 3.2 };
// the walkway descends from the landing to the bridge head as a long ramp (about 15°), flatter at the top
const walkPts = () => WALK.map(([r, a], i) => V(cx + Math.sin(a) * r, DEEP.walkY + (BRIDGE.y - DEEP.walkY) * Math.pow(i / (WALK.length - 1), 1.25), cz + Math.cos(a) * r));
export function walkwayPoints() { return walkPts(); }
export const BRIDGE_END = () => V(cx + Math.sin(BRIDGE.a) * BRIDGE.r1, BRIDGE.y, cz + Math.cos(BRIDGE.a) * BRIDGE.r1);
export const BRIDGE_START = () => V(cx + Math.sin(BRIDGE.a) * BRIDGE.r0, BRIDGE.y, cz + Math.cos(BRIDGE.a) * BRIDGE.r0);

/** Cavern radius at height y and angle a: the Bore (r 50) opens into a wider, faceted basalt chamber. */
function cavR(a: number, y: number) {
  const x = Math.sin(a), z = Math.cos(a);
  const prof = y > -168 ? 50 : y > -200 ? 50 + 11 * smooth(-168, -200, y) : 61 - 4 * smooth(-200, FLOOR_Y, y);
  const lobes = 6 * fbm3(x * 1.3 + 3, y * 0.012, z * 1.3, 3);
  // columnar jointing in the wall: hexagonal facets around, cross joints every 1-3 m, each column a little proud or recessed
  const col = (a * 58) / 1.9, ci = Math.floor(col), cf = col - ci;
  const facet = 0.35 * (Math.abs(cf - 0.5) * 2) ** 2 + 0.6 * (hash1(ci * 13 + 7) - 0.5);
  const jy = y / (1.2 + 1.8 * hash1(ci * 7 + 1)), jf = jy - Math.floor(jy);
  const joint = jf < 0.06 ? 0.12 : 0;
  return prof + lobes - facet + joint + 0.25 * roughNoise(cx + x * prof, y, cz + z * prof);
}

/** Ragged slots in the cavern roof (besides the oculus): the slanted daylight falls through them as separate shafts
 * onto the column tops, so the forest is lit in patches (KB-06) instead of sitting in an even haze. */
const SLOTS: [number, number, number, number][] = [[0.62, 33, 7.5, 1.7], [1.85, 39, 9, 1.25], [2.85, 27, 5, 2.1], [-2.25, 41, 8.5, 1.45], [-0.85, 30, 6.5, 1.9], [-1.55, 45, 5, 1.1]];
function roofHole(r: number, a: number) {
  for (const [ak, rc, hl, hw] of SLOTS) {
    let da = a - ak; da = Math.atan2(Math.sin(da), Math.cos(da));
    const u = (r - rc) / hl, v = (da * r) / hw;
    const j = 0.35 * fbm3(r * 0.35, a * 9, ak * 3, 2);
    if (u * u + v * v < 1 + j) return true;
  }
  return false;
}
/** The slots' rock walls, between roof top (-160.2) and ceiling (~-166.5), wherever a hole cell meets a solid one. */
/** Floor of the Bore (the top of the cavern roof): quarry benches stepping down to the oculus, talus against the shaft
 *  wall, rubble blocks. Seen from the Bore descent it reads as a worked shaft bottom, not a flat disc. */
function benchK(r: number, a: number) { return (r - 17 - 1.6 * fbm3(Math.sin(a) * 2.5, 0.3, Math.cos(a) * 2.5, 2)) / 6.5; }
function boreFloorH(r: number, a: number) {
  const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r;
  const t = benchK(r, a), k = Math.max(0, Math.floor(t)), f = t - Math.floor(t);
  const bench = t <= 0 ? 0 : k * 1.45 + 1.45 * smooth(0.86, 1.0, f) * (t > 0 ? 1 : 0);
  const talus = 7.5 * Math.pow(smooth(38, 51, r), 1.6) * (0.55 + 0.45 * fbm3(x * 0.07, 1.7, z * 0.07, 2));
  const bx = Math.floor(x / 1.3), bz = Math.floor(z / 1.3), hb = hash1(bx * 41 + bz * 23);
  const block = hb > 0.82 ? 0.25 + 0.5 * hash1(bx * 7 + bz * 3) : 0;
  return -160.2 + bench + talus + block * (0.4 + smooth(30, 48, r)) + 0.35 * fbm3(x * 0.3, 0, z * 0.3, 2) - 0.6 * smooth(19, 14, r);
}
function boreFloorAO(r: number, a: number) {
  const t = benchK(r, a), f = t - Math.floor(t);
  return (0.5 + 0.38 * smooth(48, 30, r)) * (t > 0 ? 1 - 0.35 * smooth(0.55, 0.86, f) : 1);
}
function slotWalls(rs: number[], nu: number) {
  const pos: number[] = [], ao: number[] = [];
  const P = (r: number, a: number, y: number) => V(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r);
  const hole = (j: number, i: number) => j >= 0 && j < rs.length - 1 && roofHole((rs[j] + rs[j + 1]) / 2, (((i % nu) + nu) % nu + 0.5) / nu * Math.PI * 2);
  const quad = (p0: THREE.Vector3, p1: THREE.Vector3) => {
    const t0 = boreFloorH((Math.hypot(p0.x - cx, p0.z - cz) + Math.hypot(p1.x - cx, p1.z - cz)) / 2, Math.atan2(p0.x - cx, p0.z - cz)) + 0.2, b0 = -166.8 + 0.6 * hash1(Math.floor(p0.x * 3) + Math.floor(p0.z * 7)), b1 = -166.8 + 0.6 * hash1(Math.floor(p1.x * 3) + Math.floor(p1.z * 7));
    const A = p0.clone().setY(t0), B = p1.clone().setY(t0), Cc = p1.clone().setY(b1), D = p0.clone().setY(b0);
    for (const q of [A, D, B, B, D, Cc, A, B, D, B, Cc, D]) { pos.push(q.x, q.y, q.z); ao.push(0.55); } // both faces
  };
  for (let j = 0; j < rs.length - 1; j++) for (let i = 0; i < nu; i++) {
    if (!hole(j, i)) continue;
    const a0 = (i / nu) * Math.PI * 2, a1 = ((i + 1) / nu) * Math.PI * 2;
    if (!hole(j - 1, i)) quad(P(rs[j], a0, 0), P(rs[j], a1, 0));
    if (!hole(j + 1, i)) quad(P(rs[j + 1], a0, 0), P(rs[j + 1], a1, 0));
    if (!hole(j, i - 1)) quad(P(rs[j], a0, 0), P(rs[j + 1], a0, 0));
    if (!hole(j, i + 1)) quad(P(rs[j], a1, 0), P(rs[j + 1], a1, 0));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  return finish(g);
}
/** Warm galleries high in the sandstone band: small lit openings of the archive that continues behind the cavern wall
 * (the only warm light in S4 besides the Seeker and record III's lamp). Vertex colours carry each window's warmth. */
function galleries() {
  const pos: number[] = [], col: number[] = [];
  const rnd = mulberry(9001);
  for (const [a0, y0, n] of [[0.35, -189, 5], [1.45, -185, 4], [2.55, -192, 6], [-1.85, -187, 5], [-2.85, -193, 3], [-0.45, -185, 4], [3.05, -182, 3]] as [number, number, number][]) {
    for (let k = 0; k < n; k++) {
      const a = a0 + (k - n / 2) * 0.06 + (rnd() - 0.5) * 0.01, y = y0 + (rnd() < 0.3 ? -4.2 : 0);
      if (rnd() < 0.18) continue; // dark ones
      const r = cavR(a, y + 1.4) - 0.12, w = 0.95, h = 1.45; // 1.9 × 2.9 m openings: readable from across the cavern
      const c = V(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r), side = V(Math.cos(a), 0, -Math.sin(a));
      const p = [c.clone().addScaledVector(side, -w).setY(y), c.clone().addScaledVector(side, w).setY(y), c.clone().addScaledVector(side, w).setY(y + 2 * h), c.clone().addScaledVector(side, -w).setY(y + 2 * h)];
      const warm = 0.5 + 0.5 * rnd(), cc = [1.0 * warm, 0.55 * warm, 0.24 * warm];
      for (const q of [p[0], p[2], p[1], p[0], p[3], p[2], p[0], p[1], p[2], p[0], p[2], p[3]]) { pos.push(q.x, q.y, q.z); col.push(...cc); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

export interface DeepBuild { rock: { key: string; geo: THREE.BufferGeometry; basalt?: boolean }[]; metal: { key: string; geo: THREE.BufferGeometry; kind: 'alloy' | 'iron' }[]; crystal: THREE.BufferGeometry; glow: THREE.BufferGeometry; crystalSpots: THREE.Vector3[]; records: ExtraRecord[]; facades: Facade[]; colliders: Box[] }

/** Pit wall radius: columnar facets (about 1.6 m) falling 100 m to the fissure. */
function pitRad(a: number, y: number) { const col = (a * 15) / 1.6, ci = Math.floor(col), cf = col - ci; return DEEP.pitR + 1.2 * fbm3(Math.sin(a) * 2, y * 0.03, Math.cos(a) * 2, 2) - 0.3 * (Math.abs(cf - 0.5) * 2) ** 2 + 0.4 * (hash1(ci * 5 + 3) - 0.5) + 0.3 * roughNoise(Math.sin(a) * 15, y, Math.cos(a) * 15); }
export function buildDeep(idBase: number): DeepBuild {
  const rock: DeepBuild['rock'] = [], colliders: Box[] = [];
  // ---------------------------------------------------------------- cavern wall (split in height bands)
  const bands = [[-162, -198], [-198, -212], [-212, FLOOR_Y - 2]]; // STEP 4+: sandstone reaches down to where the walkway can see it
  bands.forEach(([hi, lo], i) => rock.push({ key: `d-wall-${i}`, basalt: i > 0, /* the top band is the sandstone the Bore was cut through (warm strata, galleries); basalt below */ geo: radialShell({ cx, cz, ys: gridLines(lo, hi, 0.9), nu: 260, radius: cavR, ao: (_a, y) => 0.5 + 0.3 * smooth(FLOOR_Y, -170, y) }) }));
  // roof: where the Bore meets the cavern the rock closes to an oculus (r 14) above the pit. Daylight from 400 m up falls
  // through it as one cold column into the abyss; the column forest around stays in the dark (Seeker, crystal veins).
  const ocR = (a: number, y: number) => 14 + 1.1 * fbm3(Math.sin(a) * 3, y * 0.08, Math.cos(a) * 3, 2) + 0.35 * roughNoise(Math.sin(a) * 14, y, Math.cos(a) * 14);
  rock.push({ key: 'd-roof', basalt: true, geo: merge([
    polarDisk({ cx, cz, rs: gridLines(13.2, 53, 0.4), nu: 480, skip: roofHole, height: boreFloorH, ao: boreFloorAO }),
    polarDisk({ cx, cz, rs: gridLines(13.2, 53, 0.4), nu: 480, down: true, skip: roofHole, height: (r, a) => {
      const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r;
      const hx = Math.floor(x / 1.9 + (Math.floor(z / 1.65) % 2) * 0.5), hz = Math.floor(z / 1.65);
      return -166.5 + 0.9 * (hash1(hx * 13 + hz * 7) - 0.5) + 1.6 * smooth(22, 15, r) + 1.2 * fbm3(x * 0.05, 0, z * 0.05, 2); // column ends hang from the ceiling
    }, ao: (r) => 0.4 + 0.3 * smooth(50, 25, r) }),
    radialShell({ cx, cz, ys: gridLines(-166.5, -159.8, 0.7), nu: 160, radius: ocR, ao: () => 0.7 }),
    slotWalls(gridLines(13.2, 53, 0.4), 480),
  ]) });
  // floor: broken column tops (a pavement of hexagons), rubble against the wall, rimmed by the pit
  rock.push({ key: 'd-floor', basalt: true, geo: polarDisk({
    cx, cz, rs: gridLines(DEEP.pitR, 62, 0.8), nu: 300,
    height: (r, a) => {
      const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r;
      const hx = Math.floor(x / 1.8 + (Math.floor(z / 1.56) % 2) * 0.5), hz = Math.floor(z / 1.56);
      const step = 0.35 * (hash1(hx * 31 + hz * 17) - 0.5);
      return FLOOR_Y + step + 2.5 * smooth(50, 60, r) * (0.6 + 0.4 * fbm3(x * 0.1, 0, z * 0.1, 2)) + 0.4 * smooth(DEEP.pitR + 3, DEEP.pitR, r) * -1 + 0.05 * fbm3(x, 0, z, 2);
    },
    ao: (r) => 0.6 + 0.3 * smooth(58, 40, r),
  }) });
  // the pit: the vertical abyss under the cavern, columnar walls falling 100 m to the fissure
  rock.push({ key: 'd-pit', basalt: true, geo: radialShell({
    cx, cz, ys: gridLines(FISSURE.y1 - 2, FLOOR_Y + 0.5, 1.1), nu: 120,
    radius: pitRad,
    ao: (_a, y) => 0.35 + 0.3 * smooth(FISSURE.y1, FLOOR_Y, y),
  }) });
  // ---------------------------------------------------------------- the column forest
  const walk = walkPts();
  const bA = BRIDGE_START(), bB = BRIDGE_END();
  const distSeg = (p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3) => {
    const ab = b.clone().sub(a).setY(0), ap = p.clone().sub(a).setY(0); const t = Math.max(0, Math.min(1, ap.dot(ab) / ab.lengthSq()));
    return ap.sub(ab.multiplyScalar(t)).length();
  };
  const nearPath = (p: THREE.Vector3) => { let d = distSeg(p, bA, bB); for (let i = 0; i < walk.length - 1; i++) d = Math.min(d, distSeg(p, walk[i], walk[i + 1])); return d; };
  const sectors: THREE.BufferGeometry[][] = Array.from({ length: 10 }, () => []);
  const sectorsLo: THREE.BufferGeometry[][] = Array.from({ length: 10 }, () => []);
  const sp = 2.05, rowH = sp * Math.sqrt(3) / 2;
  let nCols = 0;
  for (let j = -32; j <= 32; j++) for (let i = -32; i <= 32; i++) {
    const x = cx + (i + (j & 1) * 0.5) * sp, z = cz + j * rowH;
    const r = Math.hypot(x - cx, z - cz); if (r < DEEP.pitR + 2.2 || r > 57) continue;
    const a = Math.atan2(x - cx, z - cz);
    const wallR = cavR(a, FLOOR_Y + 2); if (r > wallR - 1.2) continue;
    const p = V(x, 0, z), dp = nearPath(p);
    if (dp < 2.4) continue;
    // clusters: dense groves and open glades, denser toward the wall
    const k = fbm3(x * 0.045, 0, z * 0.045, 3) + 0.35 * smooth(30, 55, r) - 0.08;
    if (k < 0.02 && dp > 5) continue;
    const h0 = hash1(i * 7919 + j * 104729);
    // heights: stumps near the path (foreground parallax), tall columns against the wall, a few broken near the pit
    let h = 2 + 46 * Math.pow(smooth(18, 58, r), 1.4) * (0.45 + 0.75 * h0) + 6 * k;
    if (dp < 6) h = Math.min(h, 1.2 + 4.5 * h0);
    const rad = (sp / 2) * (0.93 + 0.06 * hash1(i * 3 + j * 5)) / Math.cos(Math.PI / 6) * 0.98;
    const si = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 10) % 10;
    sectors[si].push(column(x, z, FLOOR_Y - 0.6, h, rad, i * 31 + j)); sectorsLo[si].push(column(x, z, FLOOR_Y - 0.6, h, rad, i * 31 + j, 1));
    nCols++;
  }
  sectors.forEach((s, i) => { if (s.length) rock.push({ key: `d-cols-${i}`, basalt: true, geo: merge(s) }, { key: `d-colsL-${i}`, basalt: true, geo: merge(sectorsLo[i]) }); });
  // ---------------------------------------------------------------- record III: a fissure in a basalt mass beyond the bridge
  const fa = BRIDGE.a + Math.PI; // the far side
  const mass = V(cx + Math.sin(fa) * 27, FLOOR_Y, cz + Math.cos(fa) * 27);
  const toC = V(cx - mass.x, 0, cz - mass.z).normalize(); // faces the bridge
  const side = V(toC.z, 0, -toC.x);
  rock.push({ key: 'd-mass', basalt: true, geo: merge([
    rockBox(V(9, 13, 4.5), mass.clone().add(V(0, 6.3, 0)).addScaledVector(toC, -2.6).addScaledVector(side, -6.2), V(6, 10, 4), { chipR: 0.5, chip: 0.4, erosion: 2, seed: 4 }),
    rockBox(V(8, 15, 4.5), mass.clone().add(V(0, 7.2, 0)).addScaledVector(toC, -2.6).addScaledVector(side, 6.0), V(6, 10, 4), { chipR: 0.5, chip: 0.4, erosion: 2, seed: 9 }),
    rockBox(V(4.6, 3.2, 3.5), mass.clone().add(V(0, 8.9, 0)).addScaledVector(toC, -3.4), V(4, 3, 3), { chipR: 0.4, chip: 0.3, erosion: 1.5, seed: 2 }),
  ].map((g) => rotY(g, mass, Math.atan2(toC.x, toC.z)))) });
  const fo = mass.clone().addScaledVector(toC, -2.2).addScaledVector(side, 2.05).add(V(0, 1.0, 0));
  const cells = nicheCells({ cols: 2, rows: 3, cw: 1.65, rh: 1.6, gapX: 0.28, gapY: 0.4, x0: 0.15, y0: 0.35, seed: 41, idBase, panels: [[0, 1, 1, 2]] });
  const facade: Facade = { name: 'fissure', origin: fo, ax: side.clone().multiplyScalar(-1), ay: V(0, 1, 0), n: toC.clone(), w: 3.9, h: 6.1, cells, raw: 1.4, border: 0.9 };
  rock.push({ key: 'd-recIII', basalt: true, geo: facadeGeometry(facade, 0.2) });
  const records = facadeRecords(facade, 'S4', (_c, i) => (i === 0 ? 'Record III' : `Record III-${i + 1}`));
  colliders.push({ min: fo.clone().addScaledVector(toC, -3).add(V(-3, -1, -3)), max: fo.clone().add(V(3, 7, 3)), name: 'wallIII' });
  // ---------------------------------------------------------------- walkway on struts and the bridge over the pit (Keeper alloy)
  const alloy: THREE.BufferGeometry[] = [], iron: THREE.BufferGeometry[] = [];
  const curve = new THREE.CatmullRomCurve3(walk, false, 'centripetal');
  const N = 90;
  for (let k = 0; k < N; k++) {
    const p0 = curve.getPoint(k / N), p1 = curve.getPoint((k + 1) / N);
    const t = p1.clone().sub(p0).normalize(), n = V(t.z, 0, -t.x);
    alloy.push(beam(p0, p1, 1.5, 0.07));
    for (const w of [-0.74, 0.74]) {
      alloy.push(beam(p0.clone().addScaledVector(n, w).add(V(0, 1.06, 0)), p1.clone().addScaledVector(n, w).add(V(0, 1.06, 0)), 0.045, 0.045));
      alloy.push(beam(p0.clone().addScaledVector(n, w).add(V(0, -0.12, 0)), p1.clone().addScaledVector(n, w).add(V(0, -0.12, 0)), 0.08, 0.16));
      if (k % 3 === 0) alloy.push(rod(p0.clone().addScaledVector(n, w), p0.clone().addScaledVector(n, w).add(V(0, 1.08, 0)), 0.026));
    }
    // struts down to the floor stumps, in pairs, splayed
    if (k % 6 === 0) for (const w of [-0.6, 0.6]) iron.push(beam(p0.clone().addScaledVector(n, w).add(V(0, -0.2, 0)), p0.clone().addScaledVector(n, w * 2.4).setY(FLOOR_Y + 0.2), 0.12, 0.12));
  }
  // stair from the walkway down to the bridge head
  {
    const a = walk[walk.length - 1], b = bA.clone();
    const n = Math.ceil((a.y - b.y) / 0.19), t = b.clone().sub(a).setY(0).normalize(), w = V(t.z, 0, -t.x);
    for (let k = 0; k < n; k++) { const p = a.clone().lerp(b, k / n); alloy.push(beam(p.clone().addScaledVector(w, -0.7), p.clone().addScaledVector(w, 0.7), 0.3, 0.05)); }
    for (const s of [-0.75, 0.75]) { alloy.push(beam(a.clone().addScaledVector(w, s).add(V(0, -0.1, 0)), b.clone().addScaledVector(w, s).add(V(0, -0.1, 0)), 0.06, 0.24), beam(a.clone().addScaledVector(w, s).add(V(0, 1.0, 0)), b.clone().addScaledVector(w, s).add(V(0, 1.0, 0)), 0.04, 0.04)); }
  }
  {
    const t = bB.clone().sub(bA).normalize(), n = V(t.z, 0, -t.x), L = bA.distanceTo(bB);
    const sag = (u: number) => -0.45 * Math.sin(Math.PI * u);
    const S = 40;
    for (let k = 0; k < S; k++) {
      const u0 = k / S, u1 = (k + 1) / S;
      const p0 = bA.clone().lerp(bB, u0).add(V(0, sag(u0), 0)), p1 = bA.clone().lerp(bB, u1).add(V(0, sag(u1), 0));
      alloy.push(beam(p0, p1, 1.3, 0.06));
      for (const w of [-0.66, 0.66]) {
        alloy.push(beam(p0.clone().addScaledVector(n, w).add(V(0, 1.05, 0)), p1.clone().addScaledVector(n, w).add(V(0, 1.05, 0)), 0.04, 0.04));
        alloy.push(beam(p0.clone().addScaledVector(n, w).add(V(0, -0.1, 0)), p1.clone().addScaledVector(n, w).add(V(0, -0.1, 0)), 0.07, 0.2));
        if (k % 2 === 0) alloy.push(rod(p0.clone().addScaledVector(n, w), p0.clone().addScaledVector(n, w).add(V(0, 1.06, 0)), 0.022));
      }
      // under-truss (a shallow fish-belly) so the span reads as engineered, not a plank
      const d0 = 1.4 * Math.sin(Math.PI * u0), d1 = 1.4 * Math.sin(Math.PI * u1);
      alloy.push(beam(p0.clone().add(V(0, -0.15 - d0, 0)), p1.clone().add(V(0, -0.15 - d1, 0)), 0.1, 0.1));
      if (k % 4 === 0) alloy.push(beam(p0.clone().add(V(0, -0.15, 0)), p0.clone().add(V(0, -0.15 - d0, 0)), 0.05, 0.05));
    }
    void L;
    // bridge heads: stone abutments
    rock.push({ key: 'd-abut', basalt: true, geo: merge([bA, bB].map((p) => rockBox(V(3.4, 3.6, 3.4), p.clone().add(V(0, -1.9, 0)).addScaledVector(t, p === bA ? 1.2 : -1.2), V(3, 3, 3), { chipR: 0.4, chip: 0.25, erosion: 1.2 }))) });
  }
  // ---------------------------------------------------------------- crystal veins: three places only
  const crystal: THREE.BufferGeometry[] = [], crystalSpots: THREE.Vector3[] = [];
  for (const [a, y0, len, seed] of [[fa + 0.32, FLOOR_Y + 1.5, 9, 1], [0.15, -196, 14, 2], [2.4, -236, -40, 3]] as [number, number, number, number][]) {
    const rnd = mulberry(seed * 977);
    let ang = a, y = y0;
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k < 18; k++) {
      const r = seed === 3 ? pitRad(ang, y) - 0.06 : cavR(ang, y) - 0.08; // the third vein runs down the pit wall
      pts.push(V(cx + Math.sin(ang) * r, y, cz + Math.cos(ang) * r));
      ang += (rnd() - 0.5) * 0.02 + 0.004; y += len / 18 * (0.6 + rnd() * 0.8);
    }
    if (seed === 1) { pts.length = 0; for (let k = 0; k < 14; k++) pts.push(fo.clone().addScaledVector(side, -0.4 - k * 0.05 + (rnd() - 0.5) * 0.15).add(V(0, -0.8 + k * 0.62, 0)).addScaledVector(toC, 0.05)); }
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.045, 5, false);
    crystal.push(tube);
    // small clusters of prisms where the vein is widest
    for (let c = 0; c < 9; c++) {
      const p = pts[Math.floor(rnd() * pts.length)];
      const g = new THREE.CylinderGeometry(0, 0.05 + rnd() * 0.06, 0.3 + rnd() * 0.5, 6, 1);
      g.rotateZ((rnd() - 0.5) * 1.6); g.rotateX((rnd() - 0.5) * 1.6); g.translate(p.x, p.y, p.z);
      crystal.push(g);
    }
    crystalSpots.push(pts[Math.floor(pts.length / 2)].clone());
  }
  // ---------------------------------------------------------------- Throat 3: the fissure down to the Index
  rock.push({ key: 'd-fissure', basalt: true, geo: radialShell({
    cx, cz, ys: gridLines(-382, FISSURE.y1 + 0.5, 0.8), nu: 90,
    radius: (a, y) => {
      const ell = 1 / Math.sqrt((Math.sin(a) / 9) ** 2 + (Math.cos(a) / 4.5) ** 2);
      const sph = Math.sqrt(Math.max(0, VAULT.r * VAULT.r - (y - VAULT.cy) ** 2));
      const base = THREE.MathUtils.lerp(ell, Math.max(ell, sph), smooth(-368, -381, y));
      const pit = THREE.MathUtils.lerp(base, DEEP.pitR, smooth(-342, -331, y));
      return pit + 1.4 * ridged3(Math.sin(a) * 3, y * 0.08, Math.cos(a) * 3, 2) + 0.6 * fbm3(Math.sin(a) * 6, y * 0.2, Math.cos(a) * 6, 2);
    },
    ao: () => 0.4,
  }) });
  void noise3;
  return { rock, metal: [{ key: 'd-alloy', geo: mergeMetal(alloy), kind: 'alloy' }, { key: 'd-iron', geo: mergeMetal(iron), kind: 'iron' }], crystal: mergeMetal(crystal), glow: galleries(), crystalSpots, records, facades: [facade], colliders: colliders.concat([{ min: V(cx - 70, FLOOR_Y - 120, cz - 70), max: V(cx - 69, FLOOR_Y - 119, cz - 69), name: 'deep' }]), };
}

function rotY(g: THREE.BufferGeometry, about: THREE.Vector3, ang: number) {
  g.translate(-about.x, -about.y, -about.z); g.rotateY(ang); g.translate(about.x, about.y, about.z); g.computeVertexNormals(); return g;
}

/**
 * One basalt column: a hexagonal prism with sharp edges (faces do not share normals), cross joints every 0.6-2.4 m
 * (a slight waist and a dark seam), a broken or domed top, a few chipped corners. AO darkens the foot.
 */
function column(x: number, z: number, y0: number, h: number, rad: number, seed: number, lod = 0) {
  const rnd = mulberry(seed * 2654435761 >>> 0);
  const rot = rnd() * Math.PI / 3, lean = (rnd() - 0.5) * 0.03, leanA = rnd() * Math.PI * 2;
  const joints = [0];
  let y = 0;
  while (y < h - 0.5) { y += 0.6 + rnd() * 1.8; joints.push(Math.min(y, h)); }
  if (joints[joints.length - 1] < h) joints.push(h);
  if (lod) joints.splice(1, joints.length - 2); // far LOD: one prism, no joints (same random sequence, same top)
  const pos: number[] = [], ao: number[] = [];
  const corner = (k: number, yy: number, inset: number) => {
    const a = rot + (k / 6) * Math.PI * 2;
    const rr = rad * (1 - inset) * (1 + 0.04 * Math.sin(k * 2.1 + seed));
    return V(x + Math.cos(a) * rr + Math.cos(leanA) * lean * yy, y0 + yy, z + Math.sin(a) * rr + Math.sin(leanA) * lean * yy);
  };
  const aoAt = (yy: number) => 0.45 + 0.55 * smooth(0, 3.5, yy);
  for (let j = 0; j < joints.length - 1; j++) {
    const ya = joints[j], yb = joints[j + 1];
    const ins = (_yy: number, edge: boolean) => (edge ? 0.035 : 0);
    for (let k = 0; k < 6; k++) {
      const a0 = corner(k, ya, ins(ya, j > 0)), a1 = corner(k + 1, ya, ins(ya, j > 0));
      const b0 = corner(k, yb, ins(yb, true)), b1 = corner(k + 1, yb, ins(yb, true));
      // a waist just above each joint: the seam reads as a dark line in grazing light
      const m0 = corner(k, ya + 0.06, 0), m1 = corner(k + 1, ya + 0.06, 0);
      for (const q of (lod ? [[a0, b0, a1], [a1, b0, b1]] : [[a0, m0, a1], [a1, m0, m1], [m0, b0, m1], [m1, b0, b1]])) for (const p of q) { pos.push(p.x, p.y, p.z); ao.push(aoAt(p.y - y0) * (Math.abs(p.y - y0 - ya) < 0.05 && j > 0 ? 0.6 : 1)); }
    }
  }
  // top: domed or broken (one corner snapped off)
  const top = V(x + Math.cos(leanA) * lean * h, y0 + h + (rnd() < 0.5 ? 0.08 : -0.15), z + Math.sin(leanA) * lean * h);
  const broken = rnd() < 0.35 ? Math.floor(rnd() * 6) : -1;
  for (let k = 0; k < 6; k++) {
    const c0 = corner(k, h, 0.035), c1 = corner(k + 1, h, 0.035);
    if (k === broken) { c0.y -= 0.5; c1.y -= 0.3; }
    for (const p of [c0, top, c1]) { pos.push(p.x, p.y, p.z); ao.push(1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  return finish(g);
}
