import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HALL, LEVELS, PIL, SEG, SEGMENTS, type RecordInfo } from './layout';
import { hash1, noise3 } from './noise';

/**
 * Fallen rock on the walkways, from the Blender debris kit (tools/blender_debris.py → public/debris/debris.glb).
 *
 * Placement follows where rock actually comes down in a carved hall, nothing is scattered at random:
 *  - under each collapsed niche, on the ledge directly below it: one fallen slab or block and a spray of chips,
 *    spread along the wall foot within the niche's width (rock that drops 1–14 m lands close to the face);
 *  - inside collapsed niches: chips and a small block left on the niche floor;
 *  - in the inner corners where a pilaster meets the wall: a little talus, where spall collects;
 *  - sparse spall along the wall foot, clustered by low-frequency noise (weathering is patchy).
 * Nothing goes on the outer half of a walkway (the camera's path) or against a pilaster face.
 *
 * The same function runs in the browser and in tools/export_geo.ts, so the Blender AO bake sees the same rocks
 * (they darken the ledge under and around them) and bakes their own contact occlusion.
 */
export const VARIANTS = ['slab_long', 'slab_wide', 'slab_step', 'block_a', 'block_b', 'chip'] as const;
export type Variant = (typeof VARIANTS)[number];
export interface DebrisPiece { v: Variant; m: THREE.Matrix4; talus: boolean }

const SLABS: Variant[] = ['slab_long', 'slab_wide', 'slab_step'];
const BLOCKS: Variant[] = ['block_a', 'block_b'];
const WALL = HALL.hw;

function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/** z positions that touch a pilaster (they stand every 20 m and project 1.2 m from the wall). */
const nearPilaster = (z: number, margin: number) => {
  const u = ((-z % SEG) + SEG) % SEG;
  return Math.min(u, SEG - u) < PIL.half + margin && -z > 1 && -z < SEGMENTS * SEG - 1;
};

export function placeDebris(records: RecordInfo[]): DebrisPiece[] {
  const out: DebrisPiece[] = [];
  const e = new THREE.Euler(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  // gap: distance of the piece's centre from the wall face (m); y: surface it rests on
  const put = (v: Variant, side: number, gap: number, y: number, z: number, r: () => number, opts: { lean?: boolean; scale?: number; sink?: number; talus?: boolean } = {}) => {
    const k = (opts.scale ?? 1) * (0.85 + r() * 0.3);
    s.set(k * (0.9 + r() * 0.2), k * (0.9 + r() * 0.2), k * (0.9 + r() * 0.2));
    const slab = v.startsWith('slab');
    if (opts.lean) {
      // a slab that came down edge-first and rests against the face: long axis along the wall, width tipped up
      e.set(0, Math.PI / 2 + (r() - 0.5) * 0.3, 0);
      q.setFromEuler(e).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), side * (0.95 + r() * 0.35)));
    } else {
      e.set((r() - 0.5) * (slab ? 0.16 : 0.5), r() * 6.283, (r() - 0.5) * (slab ? 0.16 : 0.5));
      q.setFromEuler(e);
    }
    const thick = v === 'chip' ? 0.09 : slab ? 0.14 : 0.34;
    p.set(side * (WALL - gap), y + thick * k * (0.5 - (opts.sink ?? 0.22)) + (opts.lean ? 0.2 * k : 0), z);
    out.push({ v, m: new THREE.Matrix4().compose(p.clone(), q.clone(), s.clone()), talus: !!opts.talus });
  };
  const ledgeBelow = (y: number) => { let best = -Infinity; for (const L of LEVELS) if (L < y && L > best) best = L; return best; };

  // 1. under collapsed niches, and on their floors
  for (const rec of records) {
    if (rec.kind !== 2) continue;
    const L = ledgeBelow(rec.y0);
    const drop = rec.y0 - L;
    const r = rng(rec.id * 7919 + 17);
    const zc = -(rec.s0 + rec.s1) / 2, half = (rec.s1 - rec.s0) / 2;
    // the floor of the broken niche keeps what did not fall
    if (hash1(rec.id * 31 + 2) < 0.75) {
      const n = 1 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) put('chip', rec.side, -(0.12 + r() * (rec.depth - 0.25)), rec.y0, zc + (r() - 0.5) * 2 * (half - 0.2), r, { scale: 0.9 + r() * 0.5 });
      if (r() < 0.35) put('block_b', rec.side, -(0.2 + r() * 0.25), rec.y0, zc + (r() - 0.5) * (half - 0.3), r, { scale: 0.6 });
    }
    if (!(drop > 0 && drop < 14) || hash1(rec.id * 17 + 9) > 0.8) continue;
    // where it landed: near the foot of the wall, spread a little more the further it fell
    const spread = 0.25 + drop * 0.05;
    let z0 = zc + (r() - 0.5) * 2 * half;
    if (nearPilaster(z0, 0.9)) continue;
    const big = r() < 0.55 ? SLABS[Math.floor(r() * 3)] : BLOCKS[Math.floor(r() * 2)];
    const lean = big.startsWith('slab') && r() < 0.3;
    // a broken-out panel drops much more rock: two large pieces, larger than a single niche's lintel
    const panel = !!rec.span, kBig = panel ? 1.45 + r() * 0.35 : drop > 6 ? 0.95 : 1.15;
    put(big, rec.side, lean ? 0.35 : 0.45 + r() * 0.35, L, z0, r, { lean, scale: kBig });
    if (panel) put(BLOCKS[Math.floor(r() * 2)], rec.side, 0.6 + r() * 0.5, L, z0 + (r() - 0.5) * 2 * half, r, { scale: 1.2 + r() * 0.4 });
    const chips = (panel ? 7 : 3) + Math.floor(r() * 3);
    for (let i = 0; i < chips; i++) {
      const z = z0 + (r() - 0.5) * 2 * (spread + 0.4);
      if (nearPilaster(z, 0.4)) continue;
      put(r() < 0.18 ? 'block_b' : 'chip', rec.side, 0.2 + r() * (0.5 + spread * 0.4), L, z, r, { scale: 0.7 + r() * 0.7 });
    }
  }

  // 2. talus in the inner corners of pilasters, and 3. patchy spall along the wall foot
  for (const L of LEVELS) for (const side of [1, -1]) {
    const r = rng((L + 50) * 131 + (side > 0 ? 7 : 3));
    for (let k = 1; k < SEGMENTS; k++) for (const dir of [-1, 1]) {
      if (hash1(k * 13 + L * 3 + side * 5 + dir) > 0.6) continue;
      const zc = -k * SEG + dir * (PIL.half + 0.3);
      const n = 2 + Math.floor(r() * 4);
      for (let i = 0; i < n; i++) put(r() < 0.2 ? 'block_b' : 'chip', side, PIL.out * (0.15 + r() * 0.6), L, zc + dir * r() * 0.7, r, { scale: 0.6 + r() * 0.8, talus: true });
    }
    for (let z = -3; z > -SEGMENTS * SEG + 2; z -= 0.9) {
      const w = noise3(z * 0.045 + side * 9, L * 0.07, 5.5) + 0.3 * noise3(z * 0.2, L * 0.1 + side, 1.3);
      if (w < 0.62 || nearPilaster(z, 0.6) || r() > 0.55) continue;
      put('chip', side, 0.15 + r() * 0.45, L, z + (r() - 0.5) * 0.6, r, { scale: 0.6 + r() * 0.9, talus: true });
    }
  }
  return out;
}

/** Minimal GLB reader for the kit (no materials, no node transforms): returns `${variant}_lod${0|1}` → geometry. */
export function parseKit(buf: ArrayBuffer): Record<string, THREE.BufferGeometry> {
  const dv = new DataView(buf);
  const jsonLen = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen)));
  const binOff = 20 + jsonLen + 8;
  const read = (ai: number) => {
    const a = json.accessors[ai], bv = json.bufferViews[a.bufferView];
    const n = a.count * ({ SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 } as Record<string, number>)[a.type];
    const off = binOff + (bv.byteOffset ?? 0) + (a.byteOffset ?? 0);
    const src = buf.slice(off, off + n * (a.componentType === 5126 || a.componentType === 5125 ? 4 : 2));
    return a.componentType === 5126 ? new Float32Array(src) : a.componentType === 5125 ? new Uint32Array(src) : new Uint16Array(src);
  };
  const out: Record<string, THREE.BufferGeometry> = {};
  for (const node of json.nodes) {
    if (node.mesh === undefined) continue;
    const prim = json.meshes[node.mesh].primitives[0];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(read(prim.attributes.POSITION), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(read(prim.attributes.NORMAL), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(read(prim.attributes.TEXCOORD_0), 2));
    const idx = read(prim.indices);
    g.setIndex(new THREE.BufferAttribute(idx instanceof Float32Array ? new Uint32Array(idx) : idx, 1));
    out[node.name] = g;
  }
  return out;
}

/** All pieces of one LOD merged into one geometry, carrying the rock material's attributes (aAO, aRec). */
export function debrisGeometry(kit: Record<string, THREE.BufferGeometry>, pieces: DebrisPiece[], lod: 0 | 1): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const pc of pieces) {
    const g = kit[`${pc.v}_lod${lod}`].clone().applyMatrix4(pc.m);
    const n = g.attributes.position.count;
    g.setAttribute('aAO', new THREE.BufferAttribute(new Float32Array(n).fill(1), 1));
    g.setAttribute('aRec', new THREE.BufferAttribute(new Float32Array(n * 4).fill(-1), 4));
    if (g.index!.array instanceof Uint16Array) g.setIndex(new THREE.BufferAttribute(new Uint32Array(g.index!.array), 1));
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}

export const DEBRIS_SLAB = 40;
/**
 * Merged groups along the hall (40 m slabs, for culling and LOD) with stable keys for the AO bake:
 * debris-lod{0|1}-{slab}[-t]. LOD1 talus is its own group so the Low profile can leave it out.
 */
export function debrisGroups(kit: Record<string, THREE.BufferGeometry>, pieces: DebrisPiece[]) {
  const bySlab = new Map<number, DebrisPiece[]>();
  const z = new THREE.Vector3();
  for (const pc of pieces) { z.setFromMatrixPosition(pc.m); const k = Math.floor(-z.z / DEBRIS_SLAB); let a = bySlab.get(k); if (!a) bySlab.set(k, (a = [])); a.push(pc); }
  const out: { key: string; lod: 0 | 1; talus: boolean; slab: number; geo: THREE.BufferGeometry }[] = [];
  for (const [k, list] of [...bySlab.entries()].sort((a, b) => a[0] - b[0])) {
    out.push({ key: `debris-lod0-${k}`, lod: 0, talus: false, slab: k, geo: debrisGeometry(kit, list, 0) });
    const main = list.filter((p) => !p.talus), tal = list.filter((p) => p.talus);
    if (main.length) out.push({ key: `debris-lod1-${k}`, lod: 1, talus: false, slab: k, geo: debrisGeometry(kit, main, 1) });
    if (tal.length) out.push({ key: `debris-lod1-${k}-t`, lod: 1, talus: true, slab: k, geo: debrisGeometry(kit, tal, 1) });
  }
  return out;
}
