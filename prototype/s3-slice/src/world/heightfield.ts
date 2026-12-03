import * as THREE from 'three';

/**
 * Heightfield surface on a NON-uniform grid. Grid lines are placed exactly on niche mouths, chamfers and
 * back edges, so a whole carved wall (faces, chamfers, niche sides, record backs) is one continuous mesh with
 * real depth, and noise displacement makes every niche unique. Output attributes:
 *   position, normal, aAO (baked occlusion), aRec (record id or -1, seed, u, v).
 * Built as a generator so the scheduler can slice the work across frames.
 */
export interface HFVertex { h: number; ao: number; rec: number; seed: number; u: number; v: number; dx?: number; dy?: number }
export interface HFSpec {
  as: number[]; bs: number[];
  origin: THREE.Vector3; a: THREE.Vector3; b: THREE.Vector3; h: THREE.Vector3;
  vertex: (a: number, b: number, out: HFVertex) => void;
  skip?: (a: number, b: number) => boolean;
}

export function* buildHeightfield(spec: HFSpec): Generator<void, THREE.BufferGeometry> {
  const { as, bs } = spec;
  const na = as.length, nb = bs.length, n = na * nb;
  const pos = new Float32Array(n * 3), ao = new Float32Array(n), rec = new Float32Array(n * 4);
  const o = spec.origin, A = spec.a, B = spec.b, H = spec.h;
  const v: HFVertex = { h: 0, ao: 1, rec: -1, seed: 0, u: 0, v: 0 };
  for (let j = 0; j < nb; j++) {
    for (let i = 0; i < na; i++) {
      const a = as[i], b = bs[j];
      v.h = 0; v.ao = 1; v.rec = -1; v.seed = 0; v.u = 0; v.v = 0; v.dx = 0; v.dy = 0;
      spec.vertex(a, b, v);
      const k = j * na + i;
      const aa = a + (v.dx ?? 0), bb = b + (v.dy ?? 0);
      pos[k * 3] = o.x + A.x * aa + B.x * bb + H.x * v.h;
      pos[k * 3 + 1] = o.y + A.y * aa + B.y * bb + H.y * v.h;
      pos[k * 3 + 2] = o.z + A.z * aa + B.z * bb + H.z * v.h;
      ao[k] = v.ao;
      rec[k * 4] = v.rec; rec[k * 4 + 1] = v.seed; rec[k * 4 + 2] = v.u; rec[k * 4 + 3] = v.v;
    }
    if ((j & 15) === 15) yield;
  }
  // winding: (a × b) must point along h after the frame map, else flip
  const flip = new THREE.Vector3().crossVectors(A, B).dot(H) < 0;
  const idx: number[] = [];
  for (let j = 0; j < nb - 1; j++) for (let i = 0; i < na - 1; i++) {
    if (spec.skip && spec.skip((as[i] + as[i + 1]) / 2, (bs[j] + bs[j + 1]) / 2)) continue;
    const p = j * na + i, q = p + 1, r = p + na, s = r + 1;
    // split along the diagonal that keeps the quad closest to planar (sharper creases at chamfers)
    const d1 = Math.abs(pos[p * 3] - pos[s * 3]) + Math.abs(pos[p * 3 + 1] - pos[s * 3 + 1]) + Math.abs(pos[p * 3 + 2] - pos[s * 3 + 2]);
    const d2 = Math.abs(pos[q * 3] - pos[r * 3]) + Math.abs(pos[q * 3 + 1] - pos[r * 3 + 1]) + Math.abs(pos[q * 3 + 2] - pos[r * 3 + 2]);
    if (d1 <= d2) { if (flip) idx.push(p, s, q, p, r, s); else idx.push(p, q, s, p, s, r); }
    else { if (flip) idx.push(p, r, q, q, r, s); else idx.push(p, q, r, q, s, r); }
  }
  yield;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
  g.setAttribute('aRec', new THREE.BufferAttribute(rec, 4));
  g.setIndex(n > 65535 ? new THREE.BufferAttribute(new Uint32Array(idx), 1) : new THREE.BufferAttribute(new Uint16Array(idx), 1));
  g.computeVertexNormals();
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** Evenly spaced grid lines between a and b with spacing ≤ step (both ends included). */
export function lines(a: number, b: number, step: number): number[] {
  const n = Math.max(1, Math.ceil(Math.abs(b - a) / step));
  return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
}
export function mergeLines(...arrs: number[][]): number[] {
  const all = arrs.flat().sort((x, y) => x - y);
  const out: number[] = [];
  for (const v of all) if (!out.length || v - out[out.length - 1] > 1e-4) out.push(v);
  return out;
}
