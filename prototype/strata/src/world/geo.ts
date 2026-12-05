import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Geometry helpers for the STEP 4 strata. Every rock mesh carries the attributes the shared rock shader reads:
 * aAO (baked occlusion, 0..1) and aRec (record id or -1, seed, u, v in metres).
 */
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function finish(g: THREE.BufferGeometry, ao?: Float32Array | number[], rec?: Float32Array | number[]) {
  const n = g.attributes.position.count;
  if (!g.attributes.aAO) g.setAttribute('aAO', new THREE.BufferAttribute(ao ? Float32Array.from(ao) : new Float32Array(n).fill(1), 1));
  if (!g.attributes.aRec) g.setAttribute('aRec', new THREE.BufferAttribute(rec ? Float32Array.from(rec) : new Float32Array(n * 4).fill(-1), 4));
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'aAO' && k !== 'aRec') g.deleteAttribute(k);
  if (!g.index) {
    const idx = new Uint32Array(n); for (let i = 0; i < n; i++) idx[i] = i; g.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** Merge pieces that all carry position/aAO/aRec (normals recomputed per piece before merging). */
export function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const ok = parts.filter((p) => p && p.attributes.position.count > 0).map((p) => {
    const q = p.index ? p : p.toNonIndexed();
    for (const k of Object.keys(q.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'aAO' && k !== 'aRec') q.deleteAttribute(k);
    if (!q.index) finish(q);
    if (!q.attributes.normal) q.computeVertexNormals();
    return q;
  });
  const g = mergeGeometries(ok, false)!;
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/**
 * A surface of revolution on a non-uniform grid: angle a (0..2π, around the y axis through (cx, cz)) × height y.
 * radius(a, y) gives the distance from the axis; inward = true makes the faces look at the axis (a shaft wall).
 */
export function radialShell(o: {
  cx: number; cz: number; ys: number[]; nu: number;
  radius: (a: number, y: number) => number; ao?: (a: number, y: number) => number;
  skip?: (a: number, y: number) => boolean; inward?: boolean; a0?: number; a1?: number;
}) {
  const a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2, closed = o.a0 === undefined;
  const nv = o.ys.length, nu = o.nu;
  const pos: number[] = [], ao: number[] = [], idx: number[] = [];
  for (let j = 0; j < nv; j++) {
    const y = o.ys[j];
    for (let i = 0; i <= nu; i++) {
      const a = a0 + (i / nu) * (a1 - a0);
      const r = o.radius(closed && i === nu ? a0 : a, y);
      pos.push(o.cx + Math.sin(a) * r, y, o.cz + Math.cos(a) * r);
      ao.push(o.ao ? o.ao(a, y) : 1);
    }
  }
  const inward = o.inward ?? true;
  for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu; i++) {
    const a = a0 + ((i + 0.5) / nu) * (a1 - a0), y = (o.ys[j] + o.ys[j + 1]) / 2;
    if (o.skip && o.skip(a, y)) continue;
    const p = j * (nu + 1) + i, q = p + 1, s = p + nu + 1, t = s + 1;
    if (inward) idx.push(p, s, q, q, s, t); else idx.push(p, q, s, q, t, s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  g.setAttribute('aRec', new THREE.Float32BufferAttribute(new Array(ao.length * 4).fill(-1), 4));
  g.setIndex(idx);
  g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** A horizontal polar surface (terraces, plateau, vault floor): rings rs × angles; height(r, a) gives y. Faces up. */
export function polarDisk(o: { cx: number; cz: number; rs: number[]; nu: number; height: (r: number, a: number) => number; ao?: (r: number, a: number) => number; down?: boolean; skip?: (r: number, a: number) => boolean }) {
  const pos: number[] = [], ao: number[] = [], idx: number[] = [];
  const nr = o.rs.length, nu = o.nu;
  for (let j = 0; j < nr; j++) for (let i = 0; i <= nu; i++) {
    const a = (i / nu) * Math.PI * 2, r = o.rs[j], aa = i === nu ? 0 : a;
    pos.push(o.cx + Math.sin(a) * r, o.height(r, aa), o.cz + Math.cos(a) * r);
    ao.push(o.ao ? o.ao(r, aa) : 1);
  }
  for (let j = 0; j < nr - 1; j++) for (let i = 0; i < nu; i++) {
    const p = j * (nu + 1) + i, q = p + 1, s = p + nu + 1, t = s + 1;
    if (o.skip && o.skip((o.rs[j] + o.rs[j + 1]) / 2, ((i + 0.5) / nu) * Math.PI * 2)) continue; // openings (roof slots)
    if (o.down) idx.push(p, q, s, q, t, s); else idx.push(p, s, q, q, s, t); // default: faces up (+y)
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  g.setAttribute('aRec', new THREE.Float32BufferAttribute(new Array(ao.length * 4).fill(-1), 4));
  g.setIndex(idx);
  g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** Metal beam between two points (box section w × h), for trusses, frames and rails. */
export function beam(a: THREE.Vector3, b: THREE.Vector3, w: number, h: number, up = V(0, 1, 0)) {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.BoxGeometry(w, h, L);
  const z = d.clone().normalize();
  let u = up.clone(); if (Math.abs(u.dot(z)) > 0.98) u = V(1, 0, 0);
  const x = new THREE.Vector3().crossVectors(u, z).normalize(), y = new THREE.Vector3().crossVectors(z, x);
  const m = new THREE.Matrix4().makeBasis(x, y, z).setPosition(a.clone().add(b).multiplyScalar(0.5));
  g.applyMatrix4(m);
  return g;
}

/** Rolled I-section between two points (flanges w wide, web between): the flange edges catch light and cast the thin
 *  shadow lines a box section never has. */
export function ibeam(a: THREE.Vector3, b: THREE.Vector3, w: number, h: number, up = V(0, 1, 0), tf = Math.max(0.03, h * 0.11), tw = Math.max(0.025, w * 0.12)) {
  const z = b.clone().sub(a).normalize();
  let u = up.clone(); if (Math.abs(u.dot(z)) > 0.98) u = V(1, 0, 0);
  const x = new THREE.Vector3().crossVectors(u, z).normalize(), y = new THREE.Vector3().crossVectors(z, x);
  const off = y.clone().multiplyScalar(h / 2 - tf / 2);
  return [beam(a, b, tw, h - 2 * tf, y), beam(a.clone().add(off), b.clone().add(off), w, tf, y), beam(a.clone().sub(off), b.clone().sub(off), w, tf, y)];
}

/** Hex bolt head (with a washer) on a surface at p, facing n. */
export function bolt(p: THREE.Vector3, n: THREE.Vector3, r = 0.035) {
  const head = new THREE.CylinderGeometry(r, r, r * 0.9, 6, 1, false), wash = new THREE.CylinderGeometry(r * 1.45, r * 1.45, r * 0.25, 8, 1, false);
  head.translate(0, r * 0.7, 0); wash.translate(0, r * 0.12, 0);
  const g = mergeGeometries([head.toNonIndexed(), wash.toNonIndexed()].map((q) => { q.deleteAttribute('uv'); return q; }), false)!;
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n.clone().normalize())); g.translate(p.x, p.y, p.z);
  return g;
}

/** Cylinder between two points (cables, chains, posts). */
export function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 6) {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r, r, L, seg, 1, true);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  g.applyQuaternion(q); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}

export function mergeMetal(parts: THREE.BufferGeometry[]) {
  const ok = parts.map((p) => { const q = p.index ? p.toNonIndexed() : p; for (const k of Object.keys(q.attributes)) if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); return q; });
  const g = mergeGeometries(ok, false)!;
  g.computeBoundingSphere();
  return g;
}

/** Sorted unique grid lines from a..b at step, plus extra lines. */
export function gridLines(a: number, b: number, step: number, extra: number[] = []) {
  const out: number[] = [];
  const n = Math.max(1, Math.round((b - a) / step));
  for (let i = 0; i <= n; i++) out.push(a + ((b - a) * i) / n);
  for (const e of extra) if (e > a && e < b) out.push(e);
  out.sort((x, y) => x - y);
  return out.filter((v, i) => i === 0 || v - out[i - 1] > 1e-4);
}
