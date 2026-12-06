import * as THREE from 'three';
import { rockBox } from '@s3/world/structures';
import { bedRelief, roughNoise, planeSpec } from '@s3/world/walls';
import { buildHeightfield } from '@s3/world/heightfield';
import { runGen } from '@s3/world/assemble';
import { fbm3, noise3, hash1, smooth, mulberry, ridged3 } from '@s3/world/noise';
import type { Box } from '@s3/world/layout';
import { V, finish, ibeam, bolt, radialShell, polarDisk, beam, rod, merge, mergeMetal, gridLines } from '../world/geo';
import { facadeGeometry, nicheCells, facadeRecords, type Facade, type ExtraRecord } from '../world/facade';
import { UPPER, TERRACE, COLONNADE, THROAT1 } from '../world/zones';

/**
 * S1 THE RIM and S2 THE IRON STRATUM: the plateau with its colonnade of monolithic piers, the terraced lip, the bronze
 * headframe over the shaft; inside, the shaft wall with ring galleries, riveted trusses spanning the void, the gantry
 * hoist with chains and counterweight, a grating platform, record wall I, and Throat 1 down to the S3 passage.
 */
const { cx, cz, r: R } = UPPER;
export const RINGS_U = [148, 112, 76, 40];
export const TRUSSES = [
  { y: 152, ang: 0.0 }, // along x
  { y: 118, ang: 1.05 },
  { y: 86, ang: -0.62 },
  { y: 60.4, ang: Math.PI / 2 }, // the walkway truss at record wall I (along x), carries the dwell
];
export const WALL_I = { a: -Math.PI / 2, y0: 56.2, w: 15.6, h: 9.4, plane: 35.6 }; // facing +x, on the -x side of the shaft
export const HOIST = { y: 118, along: -6, chainTo: 96.5 };
export const PLATFORM = { a: 0.55, y: 128, depth: 9, w: 7 };

const shaftR = (a: number, y: number) => {
  const bx = cx + Math.sin(a) * R, bz = cz + Math.cos(a) * R;
  let d = 1.0 * roughNoise(bx, y, bz) + 0.8 * fbm3(bx * 0.05, y * 0.03, bz * 0.05, 2) + 2.2 * bedRelief(bx, y, bz, 1);
  // jointed rock (STEP 5): the shaft was sunk through bedded sandstone, so its wall breaks along beds (2.6-4.4 m) and
  // vertical joints into blocks that stand proud or have dropped out, with chamfered, spalled edges: not a bored pipe
  {
    const bedY = y + 1.6 * fbm3(bx * 0.02, y * 0.01, bz * 0.02, 2), H0 = 3.4;
    const kb = Math.floor(bedY / H0), fb = bedY / H0 - kb, bh = H0 * (0.75 + 0.5 * hash1(kb * 7 + 3));
    const arc = a * R + kb * 2.37 + 1.3 * fbm3(bx * 0.05, y * 0.05, bz * 0.05, 2), jw = 4.2 + 2.6 * hash1(kb * 11 + 1);
    const kj = Math.floor(arc / jw), fj = arc / jw - kj;
    const bedOff = (hash1(kb * 13 + 5) - 0.62) * 1.3, blk = (hash1(kb * 31 + kj * 7 + 9) - 0.6) * 0.9;
    const drop = hash1(kb * 57 + kj * 19) < 0.06 ? -1.6 * (0.6 + 0.4 * hash1(kj * 3 + kb)) : 0; // a block has fallen out
    const ey = Math.min(fb, 1 - fb) * bh, ej = Math.min(fj, 1 - fj) * jw;
    const chamfer = -0.45 * (1 - smooth(0.0, 0.6, ey)) - 0.3 * (1 - smooth(0.0, 0.45, ej));
    d += bedOff + blk + drop + chamfer;
  }
  for (const ry of RINGS_U) {
    if (y > ry + 0.1 && y < ry + 3.5) {
      d = -1.5 + 0.15 * fbm3(bx * 0.4, y * 0.4, bz * 0.4, 2);
      const arc = a * R, k = Math.round(arc / 10), u = Math.abs(arc - k * 10);
      if (u < 1.2 && y < ry + 3.2 && hash1(k * 17 + ry) < 0.7) d = -6;
    } else if (y > ry - 0.95 && y <= ry + 0.1) d = Math.min(d, 0.2);
  }
  // record wall I: the rock is cut back flat behind the dressed face
  let da = a - WALL_I.a; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
  if (Math.abs(da) < 0.36 && y > WALL_I.y0 - 3 && y < WALL_I.y0 + WALL_I.h + 3) {
    const flat = WALL_I.plane / Math.cos(da) + 0.9;
    return Math.max(R - d, flat);
  }
  // the lip: dressed courses where the terraces meet the shaft
  if (y > UPPER.rim - 6) d = d * 0.5 + 0.3 * smooth(UPPER.rim - 6, UPPER.rim, y);
  return R - d;
};
const ringAO = (_a: number, y: number) => {
  for (const ry of RINGS_U) { if (y > ry + 0.1 && y < ry + 3.5) return 0.42; }
  return 0.55 + 0.35 * smooth(0, 160, y);
};

export interface UpperBuild {
  rock: { key: string; geo: THREE.BufferGeometry }[];
  metal: { key: string; geo: THREE.BufferGeometry; kind: 'iron' | 'bronze' | 'alloy' }[];
  chains: THREE.Matrix4[];
  figure: THREE.Matrix4[];
  records: ExtraRecord[];
  facades: Facade[];
  colliders: Box[];
  lamp: THREE.Vector3; // the warm lamp on its plinth (S1)
}

export function buildUpper(idBase: number): UpperBuild {
  const rock: UpperBuild['rock'] = [], metal: UpperBuild['metal'] = [];
  const colliders: Box[] = [];
  // ---------------------------------------------------------------- shaft wall
  const ys = gridLines(UPPER.y0 - 2, UPPER.rim, 0.85, RINGS_U.flatMap((y) => [y - 0.9, y - 0.7, y, y + 0.15, y + 0.3, y + 3.2, y + 3.35, y + 3.5, y + 3.7]).concat([WALL_I.y0 - 3, WALL_I.y0 + WALL_I.h + 3, 6.2, 6.6, 32, 66, 100, 134, 160]));
  const throatA = Math.PI; // toward -z (the S3 passage)
  const shell = (lo: number, hi: number, key: string) => rock.push({ key, geo: radialShell({
    cx, cz, ys: ys.filter((y) => y >= lo - 1e-6 && y <= hi + 1e-6), nu: 380, radius: shaftR, ao: ringAO,
    skip: (a, y) => {
      let da = Math.abs(a - throatA); da = Math.min(da, Math.PI * 2 - da);
      if (da < 0.072 && y < THROAT1.hOut) return true;
      let dw = a - WALL_I.a; while (dw > Math.PI) dw -= Math.PI * 2; while (dw < -Math.PI) dw += Math.PI * 2;
      return Math.abs(dw) < 0.2 && y > WALL_I.y0 - 0.6 && y < WALL_I.y0 + WALL_I.h + 0.6;
    },
  }) });
  // split by height so the camera and the shadow cameras cull bands it cannot see
  const cuts = [UPPER.y0 - 2, 32, 66, 100, 134, 160, UPPER.rim];
  for (let i = 0; i < cuts.length - 1; i++) shell(cuts[i], cuts[i + 1], `u-shaft-${i}`);
  // ---------------------------------------------------------------- shaft foot: rubble, a sump, the throat mouth
  rock.push({ key: 'u-foot', geo: polarDisk({
    cx, cz, rs: gridLines(0, R + 2, 1.1), nu: 160,
    height: (r, a) => {
      const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r;
      const wallPile = smooth(R - 9, R + 1, r) * (2.8 + 2.2 * fbm3(x * 0.08, 0, z * 0.08, 2));
      let da = Math.abs(a - throatA); da = Math.min(da, Math.PI * 2 - da);
      const path = smooth(0.35, 0.05, da) * smooth(R - 14, R - 2, r); // a cleared way to the throat
      return 0.6 * roughNoise(x, 0, z) * 0.6 + wallPile * (1 - path) - 0.4 * smooth(10, 0, r) + 0.15 * ridged3(x * 0.3, 0, z * 0.3, 2);
    },
    ao: (r) => 0.5 + 0.3 * smooth(R, R - 10, r),
  }) });
  // ---------------------------------------------------------------- the lip, terraces and the plateau
  const tStep = (TERRACE.r1 - TERRACE.r0) / TERRACE.steps, tRise = (UPPER.plateau - UPPER.rim) / TERRACE.steps;
  const tRings: number[] = [];
  for (let k = 0; k <= TERRACE.steps; k++) { const r0 = TERRACE.r0 + k * tStep; tRings.push(r0 - 0.04, r0, r0 + 0.16); }
  const terraceH = (r: number, a: number) => {
    const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r;
    if (r < TERRACE.r0) return UPPER.rim;
    if (r > TERRACE.r1) {
      // plateau: worn bedrock, rising slowly to far ridges (the horizon is rock, not a skybox photo)
      const far = smooth(140, 520, r);
      return UPPER.plateau + 0.35 * fbm3(x * 0.05, 0, z * 0.05, 3) + 0.12 * ridged3(x * 0.4, 0, z * 0.4, 2) + far * (18 + 46 * Math.abs(fbm3(x * 0.004 + 3, 0, z * 0.004, 3))) + 0.04 * roughNoise(x, 196, z);
    }
    const k = Math.floor((r - TERRACE.r0) / tStep), f = (r - TERRACE.r0 - k * tStep) / tStep;
    // each step: a flat tread with a rounded, broken nosing; worn more where people walked (toward +z)
    const wear = 0.06 * smooth(0.6, 1, Math.cos(a)) + 0.05 * Math.abs(noise3(x * 0.3, 0, z * 0.3));
    return UPPER.rim + (k + 1) * tRise - wear * (1 - f) - (f < 0.06 ? (0.06 - f) * 2.5 : 0) + 0.02 * fbm3(x * 1.1, 0, z * 1.1, 2);
  };
  rock.push({ key: 'u-terraces', geo: polarDisk({ cx, cz, rs: gridLines(TERRACE.r0 - 0.4, TERRACE.r1 + 4, 0.9, tRings), nu: 360, height: terraceH, ao: (r) => { const f = ((r - TERRACE.r0) / tStep) % 1; return f < 0.15 ? 0.62 : 1; } }) });
  rock.push({ key: 'u-plateau', geo: polarDisk({ cx, cz, rs: gridLines(TERRACE.r1 + 4, 120, 2.2).concat(gridLines(124, 900, 22)), nu: 220, height: terraceH }) });
  // risers of the terraces (vertical faces) as a thin shell per step
  for (let k = 0; k < TERRACE.steps; k++) {
    const r0 = TERRACE.r0 + k * tStep, y0 = UPPER.rim + k * tRise - 0.1, y1 = UPPER.rim + (k + 1) * tRise;
    rock.push({ key: `u-riser-${k}`, geo: radialShell({ cx, cz, ys: [y0, (y0 + y1) / 2, y1], nu: 300, inward: true, radius: (a, y) => r0 + 0.05 * fbm3(Math.sin(a) * 9, y, Math.cos(a) * 9, 2) + 0.02, ao: (_a, y) => 0.6 + 0.4 * (y - y0) / (y1 - y0) }) });
  }
  // ---------------------------------------------------------------- colonnade: monolithic piers with cantilevered lintels
  const parts: THREE.BufferGeometry[] = [];
  const pz: number[] = [];
  const topAt = new Map<number, number>(), ROOF_Z0 = 200;
  for (let z = COLONNADE.z0 + 18; z <= COLONNADE.z1; z += COLONNADE.every) pz.push(z);
  const gy = (x: number, z: number) => terraceH(Math.hypot(x - cx, z - cz), Math.atan2(x - cx, z - cz));
  for (const z of pz) for (const s of [-1, 1]) {
    const x = s * COLONNADE.x, base = gy(x, z) - 0.4, rnd = mulberry(Math.round(z * 7 + s * 3));
    const sz = COLONNADE.size * (0.94 + 0.1 * rnd()), h = COLONNADE.h * (0.97 + 0.06 * rnd());
    parts.push(rockBox(V(sz, h, sz), V(x, base + h / 2, z), V(4, 22, 4), { chipR: 0.3, chip: 0.2, strata: 0.18, spall: 0.5, seed: z + s }));
    colliders.push({ min: V(x - sz / 2, base, z - sz / 2), max: V(x + sz / 2, base + h, z + sz / 2), name: 'pier' });
    // lintel cantilevered inward over the avenue (the two lintels of a pair never touch: a narrow gap of sky);
    // under the roofed portico (nearest the rim road) a single beam spans the pair instead
    const fallenL = z > 175 && z < ROOF_Z0; // the two lintel pairs before the portico have come down (the headframe shows above)
    if (z < ROOF_Z0 && !fallenL) parts.push(rockBox(V(COLONNADE.x - 0.4, 1.3, sz + 0.6), V(s * (COLONNADE.x / 2 + 0.55), base + h + 0.6, z), V(10, 2, 3), { chipR: 0.22, chip: 0.16, strata: 0.1, seed: z * 2 + s }));
    if (fallenL) {
      // broken in two where it hit the paving, one end still leaning on the pier's foot
      const r2 = mulberry(Math.round(z * 5 + s));
      const L1 = 3.6 + 0.8 * r2(), L2 = COLONNADE.x - 0.4 - L1 - 0.3;
      const a = rockBox(V(L1, 1.25, sz + 0.5), V(0, 0, 0), V(5, 2, 3), { chipR: 0.25, chip: 0.22, spall: 0.4, seed: z + s * 9 });
      a.rotateZ(s * (0.32 + 0.1 * r2())); a.rotateY((r2() - 0.5) * 0.3);
      const ax = s * (COLONNADE.x - sz / 2 - L1 * 0.45), az = z + (r2() - 0.5) * 1.2;
      a.translate(ax, gy(ax, az) + 1.15, az); parts.push(a);
      const b = rockBox(V(L2, 1.2, sz + 0.4), V(0, 0, 0), V(4, 2, 3), { chipR: 0.25, chip: 0.25, spall: 0.5, seed: z * 3 + s });
      b.rotateY((r2() - 0.5) * 0.9); b.rotateX((r2() - 0.5) * 0.12);
      const bx = s * (COLONNADE.x - sz / 2 - L1 - 0.4), bz = z + (r2() - 0.5) * 2.5 + 1.2;
      b.translate(bx, gy(bx, bz) + 0.5, bz); parts.push(b);
      colliders.push({ min: V(Math.min(ax, bx) - 2.5, gy(ax, az), z - 2.5), max: V(Math.max(ax, bx) + 2.5, gy(ax, az) + 2.2, z + 3.5), name: 'rubble' });
    }
    topAt.set(z, Math.max(topAt.get(z) ?? -1e9, base + h));
  }
  // ---------------------------------------------------------------- the roofed portico (KB-01): beams + slabs, a few fallen
  {
    const rz = pz.filter((z) => z >= ROOF_Z0), W = 2 * COLONNADE.x + COLONNADE.size + 1.0;
    for (const z of rz) {
      const t = topAt.get(z)!;
      parts.push(rockBox(V(W, 1.5, COLONNADE.size + 0.5), V(0, t + 0.75, z), V(16, 2, 3), { chipR: 0.25, chip: 0.18, strata: 0.12, spall: 0.3, seed: z * 3.7 }));
    }
    for (let i = 0; i < rz.length; i++) {
      const z0 = rz[i] - (i === 0 ? 0 : COLONNADE.every / 2), z1 = i === rz.length - 1 ? rz[i] + 2.6 : rz[i] + COLONNADE.every / 2;
      const t = Math.max(topAt.get(rz[i])!, topAt.get(rz[Math.min(rz.length - 1, i + 1)])!) + 1.5;
      const nS = 4, sw = W / nS;
      for (let k = 0; k < nS; k++) {
        const rnd = mulberry(i * 31 + k * 7 + 5);
        const gone = (i === 1 && k === 2); // two slabs have fallen: patches of sky in the ceiling
        if (gone) continue;
        const x = -W / 2 + sw * (k + 0.5), len = z1 - z0 - 0.03 - 0.03 * rnd();
        const g = rockBox(V(sw - 0.03 - 0.03 * rnd(), 0.62, len), V(0, 0, 0), V(4, 1, 8), { chipR: 0.14, chip: 0.12, erosion: 0.5, seed: i * 9 + k });
        g.rotateZ((rnd() - 0.5) * 0.02); g.rotateX((rnd() - 0.5) * 0.012);
        g.translate(x, t + 0.31 - 0.04 * rnd(), (z0 + z1) / 2);
        parts.push(g);
      }
      // the fallen slabs lie broken on the paving below their gaps
      if (i === 1) {
        const kx = 2, x = -W / 2 + sw * (kx + 0.5), zc = (z0 + z1) / 2;
        for (let j = 0; j < 3; j++) {
          const rnd = mulberry(i * 77 + j);
          const L = 2.2 + 1.6 * rnd(), Wd = 1.4 + 1.2 * rnd(), cxp = x + (rnd() - 0.5) * 2.6, czp = zc + (j - 1) * 3.1 + (rnd() - 0.5);
          const g = rockBox(V(Wd, 0.6, L), V(0, 0, 0), V(3, 1, 4), { chipR: 0.18, chip: 0.2, erosion: 0.6, seed: i * 5 + j });
          g.rotateY(rnd() * 3); g.rotateX((rnd() - 0.5) * 0.5); g.rotateZ((rnd() - 0.5) * 0.4);
          g.translate(cxp, gy(cxp, czp) + 0.35 + 0.25 * rnd(), czp);
          parts.push(g);
          colliders.push({ min: V(cxp - 1.4, gy(cxp, czp), czp - 1.6), max: V(cxp + 1.4, gy(cxp, czp) + 1.0, czp + 1.6), name: 'rubble' });
        }
      }
    }
  }
  // ---------------------------------------------------------------- flagstone paving down the avenue, worn and settled
  {
    const pave: THREE.BufferGeometry[] = [];
    const X0 = -COLONNADE.x + COLONNADE.size / 2 + 0.25, X1 = -X0;
    let z = COLONNADE.z0 + 8, row = 0;
    while (z < COLONNADE.z1 + 14) {
      const rr = mulberry(row * 13 + 1), d = 1.05 + 0.5 * rr();
      let x = X0 + (row % 2 ? -0.4 * rr() : 0);
      while (x < X1) {
        const r2 = mulberry(row * 101 + Math.round(x * 10) + 3);
        const w = Math.min(X1 - x, 0.9 + 0.9 * r2());
        if (w > 0.3 && r2() > 0.05) {
          const xc = x + w / 2, zc = z + d / 2, gyc = gy(xc, zc);
          const worn = Math.abs(xc) < 2.4 ? 0.035 : 0; // the walking line is worn lower
          const g = rockBox(V(w - 0.07 - 0.05 * r2(), 0.24, d - 0.07 - 0.05 * r2()), V(0, 0, 0), V(2, 1, 2), { chipR: 0.07, chip: 0.06, erosion: 0.18, seed: row * 3 + x });
          g.rotateX((r2() - 0.5) * 0.035); g.rotateZ((r2() - 0.5) * 0.035);
          g.translate(xc, gyc + 0.04 - worn - 0.05 * r2(), zc);
          pave.push(g);
        }
        x += w;
      }
      z += d; row++;
    }
    rock.push({ key: 'u-paving', geo: merge(pave) });
  }
  // rubble at the foot of the piers (spalled corners that came down over the centuries)
  for (const z of pz) for (const sd of [-1, 1]) {
    const rnd = mulberry(Math.round(z * 3 + sd * 11));
    for (let j = 0; j < 3; j++) {
      const sx = 0.25 + 0.5 * rnd(), x = sd * (COLONNADE.x - 1.6 - 0.8 * rnd()), zz = z + (rnd() - 0.5) * 3.2;
      const g = rockBox(V(sx * (1 + rnd()), sx, sx * (1 + rnd())), V(0, 0, 0), V(2, 2, 2), { chipR: sx * 0.35, chip: 0.2, erosion: 0.4, seed: z + j });
      g.rotateY(rnd() * 3); g.rotateX((rnd() - 0.5) * 0.6);
      g.translate(x, gy(x, zz) + sx * 0.35, zz);
      parts.push(g);
    }
  }
  // weathered marker stones and the lamp plinth
  const lamp = V(2.6, gy(2.6, 168) + 1.25, 168);
  parts.push(rockBox(V(0.9, 1.1, 0.9), V(2.6, gy(2.6, 168) + 0.5, 168), V(2, 2, 2), { chipR: 0.12, chip: 0.08 }));
  for (const [x, z, h] of [[-4.8, 151, 1.6], [5.4, 183, 2.1], [-6.1, 207, 1.2], [14, 158, 2.6], [-17, 166, 1.9]]) {
    parts.push(rockBox(V(0.7, h, 0.45), V(x, gy(x, z) + h / 2 - 0.15, z), V(2, 3, 1), { chipR: 0.14, chip: 0.12, erosion: 1.5, seed: x * z }));
  }
  rock.push({ key: 'u-colonnade', geo: merge(parts) });
  // ---------------------------------------------------------------- record wall I: a dressed face cut into the shaft wall
  const fn = V(-Math.sin(WALL_I.a), 0, -Math.cos(WALL_I.a)); // points into the shaft (+x)
  const fax = V(Math.cos(WALL_I.a), 0, -Math.sin(WALL_I.a)).multiplyScalar(-1); // along the face, left to right seen from the shaft
  const fo = V(cx, 0, cz).addScaledVector(fn, -WALL_I.plane).addScaledVector(fax, -WALL_I.w / 2).setY(WALL_I.y0);
  const cells = nicheCells({ cols: 6, rows: 4, cw: 2.2, rh: 1.75, gapX: 0.42, gapY: 0.62, x0: 0.25, y0: 0.6, seed: 11, idBase,
    panels: [[1, 1, 2, 2], [4, 0, 5, 0], [0, 3, 1, 3]], blank: [[5, 3], [3, 2]], collapsed: [[5, 2]] });
  const facade: Facade = { name: 'wallI', origin: fo, ax: fax, ay: V(0, 1, 0), n: fn, w: WALL_I.w, h: WALL_I.h, cells, raw: 0.6, border: 1.5 };
  rock.push({ key: 'u-wallI', geo: facadeGeometry(facade, 0.28) });
  const records = facadeRecords(facade, 'S2', (_c, i) => `Record I-${String(i + 1).padStart(2, '0')}`);
  // the metal-rimmed record I: a bronze frame around the largest panel
  const big = records.reduce((a, b) => (a.w * a.h > b.w * b.h ? a : b));
  big.label = 'Record I';
  {
    const fr: THREE.BufferGeometry[] = [];
    const P = (s: number, y: number) => fo.clone().addScaledVector(fax, s).addScaledVector(V(0, 1, 0), y).addScaledVector(fn, 0.04);
    const s0 = big.s0 - 0.12, s1 = big.s1 + 0.12, y0 = big.y0 - 0.12, y1 = big.y1 + 0.12;
    fr.push(beam(P(s0, y0), P(s1, y0), 0.09, 0.07), beam(P(s0, y1), P(s1, y1), 0.09, 0.07), beam(P(s0, y0), P(s0, y1), 0.09, 0.07), beam(P(s1, y0), P(s1, y1), 0.09, 0.07));
    metal.push({ key: 'u-rimI', geo: mergeMetal(fr), kind: 'bronze' });
  }
  colliders.push({ min: V(-R - 4, WALL_I.y0, cz - 8), max: V(-WALL_I.plane, WALL_I.y0 + WALL_I.h, cz + 8), name: 'wallI' });
  // ---------------------------------------------------------------- ring galleries: plate decks on brackets, rails
  const iron: THREE.BufferGeometry[] = [], alloy: THREE.BufferGeometry[] = [];
  for (const ry of RINGS_U) {
    const n = 120;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, am = (a0 + a1) / 2;
      let dw = am - WALL_I.a; while (dw > Math.PI) dw -= Math.PI * 2; while (dw < -Math.PI) dw += Math.PI * 2;
      if (Math.abs(dw) < 0.26 && ry > WALL_I.y0 - 4 && ry < WALL_I.y0 + WALL_I.h + 4) continue;
      const ri = R - 2.9, ro = R + 0.3;
      const p = (a: number, r: number, y: number) => V(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r);
      // deck plate (a thin box between the two arc ends)
      const mid0 = p(am, (ri + ro) / 2, ry - 0.06);
      const g = new THREE.BoxGeometry((ro - ri), 0.1, (a1 - a0) * (ri + ro) / 2 + 0.02);
      g.applyMatrix4(new THREE.Matrix4().makeRotationY(am + Math.PI / 2).setPosition(mid0));
      iron.push(g);
      // rail on the inner edge, posts every other segment
      alloy.push(beam(p(a0, ri + 0.1, ry + 1.08), p(a1, ri + 0.1, ry + 1.08), 0.05, 0.05), beam(p(a0, ri + 0.1, ry + 0.55), p(a1, ri + 0.1, ry + 0.55), 0.03, 0.03));
      if (i % 2 === 0) { alloy.push(rod(p(a0, ri + 0.1, ry), p(a0, ri + 0.1, ry + 1.1), 0.03)); iron.push(beam(p(a0, ri + 0.2, ry - 0.12), p(a0, R - 0.2, ry - 1.4), 0.12, 0.18)); }
    }
  }
  // ---------------------------------------------------------------- trusses (riveted, Warren pattern) spanning the shaft
  for (const T of TRUSSES) {
    const dir = V(Math.sin(T.ang), 0, Math.cos(T.ang)), side = V(dir.z, 0, -dir.x);
    const L = R + 1.5, depth = 4.2, half = 1.1, panel = 4.2;
    const c0 = V(cx, T.y, cz);
    const P = (s: number, y: number, w: number) => c0.clone().addScaledVector(dir, s).addScaledVector(side, w).add(V(0, y, 0));
    for (const w of [-half, half]) {
      iron.push(...ibeam(P(-L, 0, w), P(L, 0, w), 0.42, 0.5), ...ibeam(P(-L, -depth, w), P(L, -depth, w), 0.42, 0.5));
      let k = 0;
      for (let s = -L + 1.2; s < L - panel; s += panel, k++) {
        iron.push(...ibeam(P(s, -depth, w), P(s, 0, w), 0.26, 0.3, side));
        iron.push(...(k % 2 ? ibeam(P(s, -depth, w), P(s + panel, 0, w), 0.24, 0.26, side) : ibeam(P(s, 0, w), P(s + panel, -depth, w), 0.24, 0.26, side)));
        // gusset plates where members meet (the rivet heads are in the metal shader's grain)
        iron.push(beam(P(s - 0.35, -0.25, w + Math.sign(w) * 0.23), P(s + 0.35, -0.25, w + Math.sign(w) * 0.23), 0.03, 0.62));
        iron.push(beam(P(s - 0.35, -depth + 0.25, w + Math.sign(w) * 0.23), P(s + 0.35, -depth + 0.25, w + Math.sign(w) * 0.23), 0.03, 0.62));
        // bolt groups through each gusset (2 rows × 4), heads on the outer face; a few are missing (sheared, rusted out)
        const nOut = side.clone().multiplyScalar(Math.sign(w));
        for (const yy of [-0.25, -depth + 0.25]) for (const du of [-0.26, -0.09, 0.09, 0.26]) for (const dv of [-0.19, 0.19]) {
          if (hash1(Math.floor((s + du) * 31) + Math.floor((yy + dv) * 17) * 7 + T.y) < 0.07) continue;
          iron.push(bolt(P(s + du, yy + dv, w + Math.sign(w) * 0.245), nOut, 0.032));
        }
      }
    }
    for (let s = -L + 1.2; s < L; s += panel) { iron.push(beam(P(s, 0, -half), P(s, 0, half), 0.2, 0.22), beam(P(s, -depth, -half), P(s, -depth, half), 0.2, 0.22)); }
    // bearing shoes: where each truss lands in the rock, a thick base plate anchored by a grid of bolts, a knee brace
    for (const e of [-1, 1]) {
      const sE = e * (R - 0.35), nW = dir.clone().multiplyScalar(-e);
      iron.push(beam(P(sE, 0.6, 0), P(sE, -depth - 0.9, 0), 2 * half + 1.3, 0.08, dir.clone()));
      for (let yy = 0.3; yy > -depth - 0.7; yy -= 0.55) for (const ww of [-half - 0.45, -half + 0.2, half - 0.2, half + 0.45]) iron.push(bolt(P(sE - e * 0.04, yy, ww), nW, 0.045));
      for (const w of [-half, half]) iron.push(...ibeam(P(sE - e * 0.05, -depth - 0.6, w), P(sE - e * 2.6, -depth + 0.05, w), 0.2, 0.22, side));
    }
    // walkway deck on the low truss (the dwell at record wall I), with rails
    if (T.y < 70) {
      iron.push(beam(P(-L + 1, 0.3, 0), P(L - 1, 0.3, 0), 2.0, 0.08));
      for (const w of [-0.95, 0.95]) { alloy.push(beam(P(-L + 2, 1.38, w), P(L - 2, 1.38, w), 0.05, 0.05)); for (let s = -L + 2; s < L - 2; s += 2.2) alloy.push(rod(P(s, 0.3, w), P(s, 1.4, w), 0.028)); }
    }
    colliders.push({ min: P(-L, -depth, -half).min(P(L, 0.4, half)), max: P(-L, -depth, -half).max(P(L, 0.4, half)), name: 'truss' });
  }
  // ---------------------------------------------------------------- grating platform cantilevered from the wall
  {
    const a = PLATFORM.a, out = V(-Math.sin(a), 0, -Math.cos(a)), tg = V(out.z, 0, -out.x);
    const base = V(cx + Math.sin(a) * (R - 0.6), PLATFORM.y, cz + Math.cos(a) * (R - 0.6));
    const P = (d: number, w: number, y = 0) => base.clone().addScaledVector(out, d).addScaledVector(tg, w).add(V(0, y, 0));
    for (let d = 0; d <= PLATFORM.depth; d += 0.14) iron.push(beam(P(d, -PLATFORM.w / 2), P(d, PLATFORM.w / 2), 0.02, 0.05));
    for (let w = -PLATFORM.w / 2; w <= PLATFORM.w / 2 + 1e-3; w += 0.5) iron.push(beam(P(0, w, -0.05), P(PLATFORM.depth, w, -0.05), 0.05, 0.12));
    for (const w of [-PLATFORM.w / 2, PLATFORM.w / 2]) { iron.push(beam(P(0, w, -0.3), P(PLATFORM.depth, w, -0.3), 0.22, 0.5)); iron.push(beam(P(0, w, -4.2), P(PLATFORM.depth * 0.85, w, -0.5), 0.2, 0.26)); }
    iron.push(beam(P(PLATFORM.depth, -PLATFORM.w / 2, -0.3), P(PLATFORM.depth, PLATFORM.w / 2, -0.3), 0.22, 0.5));
    for (const [d0, w0, d1, w1] of [[0, -PLATFORM.w / 2, PLATFORM.depth, -PLATFORM.w / 2], [PLATFORM.depth, -PLATFORM.w / 2, PLATFORM.depth, PLATFORM.w / 2], [PLATFORM.depth, PLATFORM.w / 2, 0, PLATFORM.w / 2]]) {
      alloy.push(beam(P(d0, w0, 1.08), P(d1, w1, 1.08), 0.05, 0.05));
      const n = Math.ceil(Math.hypot(d1 - d0, w1 - w0) / 1.8);
      for (let k = 0; k <= n; k++) alloy.push(rod(P(d0 + (d1 - d0) * k / n, w0 + (w1 - w0) * k / n, 0), P(d0 + (d1 - d0) * k / n, w0 + (w1 - w0) * k / n, 1.1), 0.03));
    }
  }
  // ---------------------------------------------------------------- gantry hoist on truss 2: trolley, drum, chains, counterweight
  const chains: THREE.Matrix4[] = [];
  const T2 = TRUSSES[1], d2 = V(Math.sin(T2.ang), 0, Math.cos(T2.ang)), s2 = V(d2.z, 0, -d2.x);
  const hc = V(cx, T2.y, cz).addScaledVector(d2, HOIST.along);
  iron.push(beam(hc.clone().addScaledVector(s2, -1.6).add(V(0, 0.5, 0)), hc.clone().addScaledVector(s2, 1.6).add(V(0, 0.5, 0)), 1.2, 0.8));
  iron.push(rod(hc.clone().addScaledVector(s2, -1.2).add(V(0, 1.5, 0)), hc.clone().addScaledVector(s2, 1.2).add(V(0, 1.5, 0)), 0.55, 14));
  for (const w of [-0.5, 0.5]) {
    const top = hc.clone().addScaledVector(s2, w).add(V(0, -4.4, 0)), bot = top.clone().setY(HOIST.chainTo + 2.4);
    const n = Math.floor((top.y - bot.y) / 0.19);
    for (let k = 0; k < n; k++) {
      const m = new THREE.Matrix4().compose(V(top.x, top.y - k * 0.19, top.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, T2.ang + (k % 2) * Math.PI / 2, Math.PI / 2)), V(1, 1, 1));
      chains.push(m);
    }
  }
  // the counterweight: a cast-iron block in a frame (hangs where the camera orbits it)
  iron.push(beam(V(hc.x, HOIST.chainTo + 2.4, hc.z), V(hc.x, HOIST.chainTo - 2.4, hc.z), 2.6, 2.2));
  iron.push(beam(hc.clone().addScaledVector(s2, -1.5).setY(HOIST.chainTo + 2.6), hc.clone().addScaledVector(s2, 1.5).setY(HOIST.chainTo + 2.6), 0.3, 0.3));
  // ---------------------------------------------------------------- headframe over the shaft (bronze, oxidised)
  const bronze: THREE.BufferGeometry[] = [];
  {
    const top = V(cx, UPPER.plateau + 38, cz);
    const feet = [V(cx - 46, 0, cz - 8), V(cx - 46, 0, cz + 8), V(cx + 46, 0, cz - 8), V(cx + 46, 0, cz + 8)].map((f) => f.setY(terraceH(Math.hypot(f.x - cx, f.z - cz), Math.atan2(f.x - cx, f.z - cz)) - 0.3));
    const heads = [V(cx - 3, top.y, cz - 3.2), V(cx - 3, top.y, cz + 3.2), V(cx + 3, top.y, cz - 3.2), V(cx + 3, top.y, cz + 3.2)];
    feet.forEach((f, i) => {
      bronze.push(beam(f, heads[i], 0.95, 0.95));
      // lattice bracing up each leg
      for (let k = 1; k < 7; k++) {
        const t0 = k / 7, t1 = (k + 0.5) / 7;
        const a = f.clone().lerp(heads[i], t0), b = feet[i ^ 1].clone().lerp(heads[i ^ 1], t1);
        bronze.push(beam(a, b, 0.22, 0.22));
      }
      parts.push();
    });
    for (const [i, j] of [[0, 2], [1, 3], [0, 1], [2, 3]]) bronze.push(beam(heads[i], heads[j], 0.8, 0.8));
    // sheave wheels and their cables down into the shaft
    for (const s of [-1.6, 1.6]) {
      const wheel = new THREE.TorusGeometry(2.6, 0.16, 6, 40); wheel.rotateY(Math.PI / 2); wheel.translate(cx + s, top.y + 2.2, cz); bronze.push(wheel);
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; bronze.push(beam(V(cx + s, top.y + 2.2, cz), V(cx + s, top.y + 2.2 + Math.sin(a) * 2.5, cz + Math.cos(a) * 2.5), 0.08, 0.12)); }
      alloy.push(rod(V(cx + s, top.y + 2.2 - 2.6, cz), V(cx + s, T2.y + 1.5, cz), 0.045, 5));
    }
    for (const f of feet) parts.push(rockBox(V(3.2, 1.6, 3.2), f.clone().add(V(0, 0.5, 0)), V(2, 2, 2), { chipR: 0.2, chip: 0.1 }));
    rock.push({ key: 'u-footings', geo: merge(parts.slice(-4)) });
  }
  // ---------------------------------------------------------------- hoist houses and the boiler chimney beyond the shaft (KB-01):
  // the far layer of the first frame, low masonry blocks with slab roofs, silhouetted against the afterglow
  {
    const hb: THREE.BufferGeometry[] = [];
    const house = (x: number, z: number, w: number, d: number, h: number, seed: number) => {
      const y = gy(x, z) - 0.6, rp = 0.55; // roof pitch (rad)
      hb.push(rockBox(V(w, h, d), V(x, y + h / 2, z), V(6, 4, 4), { chipR: 0.3, chip: 0.2, strata: 0.15, spall: 0.4, seed }));
      // gable ends and two roof planes
      const rise = Math.tan(rp) * (d / 2), sl = (d / 2) / Math.cos(rp) + 0.6;
      for (const sd of [-1, 1]) {
        const g = rockBox(V(w + 1.0, 0.45, sl), V(0, 0, 0), V(6, 1, 3), { chipR: 0.12, chip: 0.1, erosion: 0.4, seed: seed + sd });
        g.rotateX(sd * rp); g.translate(x, y + h + rise / 2 + 0.15, z + sd * (d / 4 + 0.1)); hb.push(g);
        const gab = new THREE.BufferGeometry();
        const xe = x + sd * (w / 2 - 0.02);
        gab.setAttribute('position', new THREE.Float32BufferAttribute([xe, y + h, z - d / 2, xe, y + h, z + d / 2, xe, y + h + rise, z], 3));
        gab.setIndex(sd > 0 ? [0, 2, 1] : [0, 1, 2]); hb.push(finish(gab, [1, 1, 0.9]));
      }
    };
    house(-17, 24, 18, 11, 8.5, 401);
    house(13, 19, 12, 9, 6.2, 402);
    house(31, 30, 8, 7, 4.8, 403);
    // the boiler chimney: tapered masonry, a little out of plumb
    const ch = new THREE.CylinderGeometry(1.15, 1.75, 27, 14, 10, true);
    { const pp = ch.attributes.position as THREE.BufferAttribute; for (let i = 0; i < pp.count; i++) { const yy = pp.getY(i) + 13.5; pp.setX(i, pp.getX(i) + yy * 0.006 + 0.06 * noise3(pp.getX(i) * 3, yy * 2, pp.getZ(i) * 3)); } }
    ch.translate(-31, gy(-31, 31) + 13.2, 31); hb.push(finish(ch));
    rock.push({ key: 'u-houses', geo: merge(hb) });
  }
  // railing round the shaft lip (KB-01): iron posts every ~2.3 m with a top and a mid rail, leaning a little where the
  // footings have settled; open where the descent passes over the lip (north, a ~ 0) and where sections have fallen
  {
    const rr = TERRACE.r0 + 0.8, n = Math.round((Math.PI * 2 * rr) / 2.3);
    const post = (i: number) => { const a = (i / n) * Math.PI * 2, x = cx + Math.sin(a) * rr, z = cz + Math.cos(a) * rr, y = gy(x, z); const lean = 0.06 * (hash1(i * 13 + 5) - 0.5); return { a, b: V(x, y - 0.1, z), t: V(x + lean, y + 1.12, z + lean * 0.5) }; };
    const gone = (i: number) => { const a = ((i / n) * Math.PI * 2 + Math.PI) % (Math.PI * 2) - Math.PI; return Math.abs(a) < 0.13 || hash1(Math.floor(i / 4) * 31 + 7) < 0.1; };
    for (let i = 0; i < n; i++) {
      if (gone(i)) continue;
      const P0 = post(i), P1 = post((i + 1) % n);
      iron.push(beam(P0.b, P0.t, 0.06, 0.06));
      if (!gone((i + 1) % n)) for (const f of [1, 0.52]) iron.push(beam(P0.b.clone().lerp(P0.t, f), P1.b.clone().lerp(P1.t, f), 0.05, f === 1 ? 0.07 : 0.035));
    }
  }
  // hanging cables in the shaft (parallax layers for the descent)
  for (const [ox, oz, y1, y0] of [[-9, 6, 182, 70], [12, -10, 170, 40], [4, 17, 150, 96], [-15, -14, 140, 18]]) alloy.push(rod(V(cx + ox, y1, cz + oz), V(cx + ox + 0.4, y0, cz + oz - 0.3), 0.035, 5));
  // ---------------------------------------------------------------- Throat 1: the hand-cut tunnel to the S3 passage
  const tz0 = THROAT1.z0, tz1 = THROAT1.z1 + 1.6;
  const pRock = (x: number, y: number, z: number) => 0.03 * fbm3(x * 1.4, y * 1.4, z * 1.4, 3) + 0.05 * noise3(x * 0.5, y * 0.5, z * 0.5) + 0.02 * ridged3(x * 3.1, y * 3.1, z * 3.1, 2);
  const hw = THROAT1.hw, th = THROAT1.h;
  const tun = [
    planeSpec({ origin: V(0, 0, 0), a: V(1, 0, 0), b: V(0, 0, 1), h: V(0, 1, 0), a0: -hw, a1: hw, b0: tz0 - 0.05, b1: tz1, step: 0.22, edgeTaper: 0.15, height: (x, y, z, a) => ({ h: 0.6 * pRock(x, y, z) - 0.012 * (1 - Math.abs(a) / hw), ao: 0.55 + 0.45 * smooth(0, 0.6, hw - Math.abs(a)) }) }),
    planeSpec({ origin: V(0, th, 0), a: V(1, 0, 0), b: V(0, 0, -1), h: V(0, -1, 0), a0: -hw, a1: hw, b0: -tz1, b1: -tz0 + 0.05, step: 0.26, edgeTaper: 0.15, height: (x, y, z) => ({ h: pRock(x, y, z) * 1.3, ao: 0.5 }) }),
    ...[-1, 1].map((s) => planeSpec({ origin: V(s * hw, 0, 0), a: V(0, 0, s), b: V(0, 1, 0), h: V(-s, 0, 0), a0: s > 0 ? tz0 - 0.05 : -tz1, a1: s > 0 ? tz1 : -tz0 + 0.05, b0: 0, b1: th, step: 0.22, edgeTaper: 0.15, height: (x, y, z, _a, b) => ({ h: pRock(x, y, z) * 1.4, ao: (0.55 + 0.45 * smooth(0, 0.7, b)) * (0.6 + 0.4 * smooth(0, 0.6, th - b)) }) })),
  ];
  rock.push({ key: 'u-throat1', geo: merge(tun.map((s) => runGen(buildHeightfield(s)))) });
  // the mouth in the shaft wall: a heavy lintel and jambs where the tunnel meets the curved rock
  rock.push({ key: 'u-mouth', geo: merge([
    rockBox(V(6.4, 2.2, 2.4), V(0, th + 1.1, tz1 - 0.6), V(5, 2, 2), { chipR: 0.25, chip: 0.16, strata: 0.1 }),
    rockBox(V(1.8, th + 0.2, 2.4), V(-hw - 0.9, th / 2, tz1 - 0.6), V(2, 4, 2), { chipR: 0.2, chip: 0.12 }),
    rockBox(V(1.8, th + 0.2, 2.4), V(hw + 0.9, th / 2, tz1 - 0.6), V(2, 4, 2), { chipR: 0.2, chip: 0.12 }),
  ]) });
  iron.push(beam(V(-hw - 0.1, th - 0.05, tz1 - 2.0), V(hw + 0.1, th - 0.05, tz1 - 2.0), 0.18, 0.24), beam(V(-hw + 0.05, 0, tz1 - 2.0), V(-hw + 0.05, th, tz1 - 2.0), 0.16, 0.16), beam(V(hw - 0.05, 0, tz1 - 2.0), V(hw - 0.05, th, tz1 - 2.0), 0.16, 0.16));
  colliders.push({ min: V(-hw - 3, -1, tz0), max: V(-hw, th, tz1), name: 'throat1' }, { min: V(hw, -1, tz0), max: V(hw + 3, th, tz1), name: 'throat1' });

  metal.push({ key: 'u-iron', geo: mergeMetal(iron), kind: 'iron' }, { key: 'u-alloy', geo: mergeMetal(alloy), kind: 'alloy' }, { key: 'u-bronze', geo: mergeMetal(bronze), kind: 'bronze' });
  // scale figures: one at the lip (S1), one on a ring gallery (S2)
  const figure = [
    new THREE.Matrix4().compose(V(-11.5, terraceH(Math.hypot(-11.5, 132 - cz), Math.atan2(-11.5, 132 - cz)), 132), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 2.6, 0)), V(1, 1, 1)),
    new THREE.Matrix4().compose(V(cx + Math.sin(2.3) * (R - 1.6), RINGS_U[1], cz + Math.cos(2.3) * (R - 1.6)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 2.3 + Math.PI, 0)), V(1, 1, 1)),
  ];
  return { rock, metal, chains, figure, records, facades: [facade], colliders, lamp };
}

/** A standing human silhouette (1.8 m), the absolute scale reference of the plan: cloak, shoulders, head. */
export function figureGeometry() {
  const pts = [[0, 0], [0.24, 0.02], [0.27, 0.5], [0.24, 1.1], [0.22, 1.38], [0.19, 1.46], [0.08, 1.52], [0.075, 1.56], [0.11, 1.62], [0.105, 1.74], [0.06, 1.8], [0, 1.81]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry(pts, 10);
  g.scale(1, 1, 0.72);
  return g;
}
