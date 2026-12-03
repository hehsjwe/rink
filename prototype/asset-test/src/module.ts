import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * S3 carved record module — a kit piece that tiles seamlessly.
 * Origin: centre of the front face, front plane z = 0, facing +z. Outer edges are left open
 * (no bevel) so neighbouring modules read as one carved rock face, not stacked blocks.
 * Only the niche mouth is chamfered, as a carved opening would be.
 */
export const MOD = {
  w: 2.4, h: 1.8,             // module pitch (m)
  nw: 1.8, nh: 1.15, ny: 0.08, // niche size and vertical offset
  depth: 0.8,                  // niche depth
  chamfer: 0.07,
  slab: { w: 1.5, h: 0.92, d: 0.13, bevel: 0.022 },
  rim: { margin: 0.06, d: 0.05, bevel: 0.012 },
};

type V3 = [number, number, number];

/** Builds flat-shaded quads, each oriented so its front faces the reference point `eye` (outside the rock). */
function quads(list: V3[][], eye: V3): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [];
  for (let [a, b, c, d] of list) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    const cx = (a[0] + c[0]) / 2, cy = (a[1] + c[1]) / 2, cz = (a[2] + c[2]) / 2;
    if (n[0] * (eye[0] - cx) + n[1] * (eye[1] - cy) + n[2] * (eye[2] - cz) < 0) [b, d] = [d, b];
    for (const p of [a, b, c, a, c, d]) { pos.push(...p); uv.push(p[0], p[1] + p[2]); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals(); // non-indexed → flat face normals
  return g;
}

/** Chamfered box: a rectangle extruded with a single-segment bevel (45° chamfer on every edge). */
export function chamferBox(w: number, h: number, d: number, c: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + c, -h / 2 + c); s.lineTo(w / 2 - c, -h / 2 + c); s.lineTo(w / 2 - c, h / 2 - c); s.lineTo(-w / 2 + c, h / 2 - c); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * c, bevelEnabled: true, bevelThickness: c, bevelSize: c, bevelSegments: 1, steps: 1 });
  g.translate(0, 0, -(d - 2 * c) / 2);
  // UV = 0..1 across the front face (for the engraving atlas)
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  return g;
}

export function rockModuleGeometry(): THREE.BufferGeometry {
  const { w, h, nw, nh, ny, depth: D, chamfer: c } = MOD;
  const X0 = -w / 2, X1 = w / 2, Y0 = -h / 2, Y1 = h / 2;
  // niche rect (inner) and mouth rect (inner + chamfer)
  const ix0 = -nw / 2, ix1 = nw / 2, iy0 = ny - nh / 2, iy1 = ny + nh / 2;
  const mx0 = ix0 - c, mx1 = ix1 + c, my0 = iy0 - c, my1 = iy1 + c;
  const q: V3[][] = [];
  // front face as 4 bands around the mouth (CCW seen from +z)
  q.push([[X0, Y0, 0], [X1, Y0, 0], [X1, my0, 0], [X0, my0, 0]]);
  q.push([[X0, my1, 0], [X1, my1, 0], [X1, Y1, 0], [X0, Y1, 0]]);
  q.push([[X0, my0, 0], [mx0, my0, 0], [mx0, my1, 0], [X0, my1, 0]]);
  q.push([[mx1, my0, 0], [X1, my0, 0], [X1, my1, 0], [mx1, my1, 0]]);
  // chamfer ring (mouth at z=0 → niche at z=-c)
  q.push([[mx0, my0, 0], [ix0, iy0, -c], [ix1, iy0, -c], [mx1, my0, 0]]);
  q.push([[mx1, my1, 0], [ix1, iy1, -c], [ix0, iy1, -c], [mx0, my1, 0]]);
  q.push([[mx0, my1, 0], [ix0, iy1, -c], [ix0, iy0, -c], [mx0, my0, 0]]);
  q.push([[mx1, my0, 0], [ix1, iy0, -c], [ix1, iy1, -c], [mx1, my1, 0]]);
  // niche walls (facing inward)
  q.push([[ix0, iy0, -c], [ix0, iy0, -D], [ix1, iy0, -D], [ix1, iy0, -c]]); // floor (faces +y)
  q.push([[ix1, iy1, -c], [ix1, iy1, -D], [ix0, iy1, -D], [ix0, iy1, -c]]); // ceiling (faces -y)
  q.push([[ix0, iy1, -c], [ix0, iy1, -D], [ix0, iy0, -D], [ix0, iy0, -c]]); // left (faces +x)
  q.push([[ix1, iy0, -c], [ix1, iy0, -D], [ix1, iy1, -D], [ix1, iy1, -c]]); // right (faces -x)
  q.push([[ix0, iy0, -D], [ix0, iy1, -D], [ix1, iy1, -D], [ix1, iy0, -D]]); // back (faces +z)
  const shell = quads(q, [0, ny, 1.5]);
  // a sill lip below the niche: chamfered, protruding
  const sill = chamferBox(nw + 0.36, 0.13, 0.22, 0.03);
  sill.translate(0, my0 - 0.065, 0.06);
  // a thin cornice above every module row: strong horizontal shadow line, reads as a carved stratum
  const cornice = chamferBox(w, 0.09, 0.12, 0.025);
  cornice.translate(0, Y1 - 0.045, 0.02);
  return mergeGeometries([shell, sill.toNonIndexed(), cornice.toNonIndexed()].map((g) => { g.deleteAttribute('uv'); return g; }))!;
}

export function slabGeometry(): THREE.BufferGeometry {
  const s = MOD.slab;
  return chamferBox(s.w, s.h, s.d, s.bevel);
}

export function rimGeometry(): THREE.BufferGeometry {
  const s = MOD.slab, r = MOD.rim;
  const ow = s.w + r.margin * 2, oh = s.h + r.margin * 2;
  const iw = s.w - 0.04, ih = s.h - 0.04;
  const shape = new THREE.Shape();
  shape.moveTo(-ow / 2, -oh / 2); shape.lineTo(ow / 2, -oh / 2); shape.lineTo(ow / 2, oh / 2); shape.lineTo(-ow / 2, oh / 2); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-iw / 2, -ih / 2); hole.lineTo(-iw / 2, ih / 2); hole.lineTo(iw / 2, ih / 2); hole.lineTo(iw / 2, -ih / 2); hole.closePath();
  shape.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(shape, { depth: r.d, bevelEnabled: true, bevelThickness: r.bevel, bevelSize: r.bevel, bevelSegments: 2, steps: 1 });
  g.translate(0, 0, -r.d / 2);
  return g;
}

export function triCount(g: THREE.BufferGeometry) {
  return (g.index ? g.index.count : g.attributes.position.count) / 3;
}
