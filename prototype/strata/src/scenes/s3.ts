import * as THREE from 'three';
import { HALL, SEGMENTS, SEG, BRIDGES, THROAT, type RecordInfo } from '@s3/world/layout';
import { buildHeightfield } from '@s3/world/heightfield';
import { wallSegmentSpec, WALL_CHUNKS, sliceSpec } from '@s3/world/walls';
import { buildSeamBackers, buildShadowMass, buildRailings, pinMatrices } from '@s3/world/structures';
import { placeDebris, debrisGroups, DEBRIS_SLAB } from '@s3/world/debris';
import { runGen, wallKey, shellGroups, structureList } from '@s3/world/assemble';
import type { AoBake } from '@s3/render/aobake';
import type { DebrisKit } from '@s3/render/debrisKit';
import { V, beam, rod, mergeMetal } from '../world/geo';

/**
 * S3 THE CARVED STRATUM, built exactly as in the approved slice (same pieces, same keys, so the Blender AO bake still
 * applies) plus what the full site needs around it: the far stair from the last bridge down into the throat, so the
 * walk continues into the Bore (Throat 2). LOD streaming and the debris LOD logic are the slice's, moved here; LOD0
 * wall chunks are released (disposed) when the camera leaves the stratum and rebuilt when it comes back.
 */
export const SEEKER_CAST = 1, SUN_CAST = 2, SEEKER_SHADOW_R = 26;
interface SegEntry { side: number; seg: number; chunk: number; lod1: THREE.Mesh; lod0: THREE.Mesh | null; gen: Generator<void, THREE.BufferGeometry> | null; queued: boolean; cx: number; cz: number; y0: number; y1: number }
interface DebrisEntry { lod: 0 | 1; talus: boolean; slab: number; mesh: THREE.Mesh }

export interface S3Ctx {
  addMesh: (g: THREE.BufferGeometry, mat: THREE.Material, name: string, cast?: boolean, group?: THREE.Group) => THREE.Mesh;
  rock: THREE.Material; bore: THREE.Material; debrisMat: (nao: THREE.Texture) => THREE.Material;
  alloy: THREE.Material; bronze: THREE.Material; aoBake: AoBake; records: RecordInfo[];
  group: THREE.Group; boreGroup: THREE.Group;
}

export class S3World {
  segs: SegEntry[] = [];
  buildQueue: SegEntry[] = [];
  debris: DebrisEntry[] = [];
  debrisInfo = { pieces: 0, lod0Tris: 0, lod1Tris: 0, lod1TalusTris: 0 };
  lodSwaps = 0;
  released = 0;
  constructor(private c: S3Ctx) {}
  static chunkDist(e: SegEntry, c: THREE.Vector3) {
    const dz = Math.max(0, Math.abs(c.z - e.cz) - SEG / 2), dy = Math.max(0, e.y0 - c.y, c.y - e.y1), dx = Math.abs(c.x - e.cx);
    return Math.hypot(dx, dy, dz);
  }
  /** Far detail of every wall chunk, shells, structures, railings, debris. Yields between pieces. */
  async *build(): AsyncGenerator<string> {
    const { c } = this;
    for (const side of [1, -1]) for (let seg = 0; seg < SEGMENTS; seg++) {
      const spec = wallSegmentSpec(side, seg, 1, c.records);
      WALL_CHUNKS.forEach(([y0, y1], chunk) => {
        const g = c.aoBake.apply(runGen(buildHeightfield(sliceSpec(spec, y0, y1))), wallKey(side, seg, chunk, 1));
        const m = c.addMesh(g, c.rock, wallKey(side, seg, chunk, 1), true, c.group);
        this.segs.push({ side, seg, chunk, lod1: m, lod0: null, gen: null, queued: false, cx: side * HALL.hw, cz: -(seg + 0.5) * SEG, y0, y1 });
      });
      if (seg % 3 === 2) yield 'carving the walls';
    }
    for (const { key, geo } of shellGroups()) c.addMesh(c.aoBake.apply(geo, key), c.rock, key, true, c.group);
    yield 'end walls, ceiling slot, passage';
    for (const { key, geo, bore } of structureList()) {
      const g = c.aoBake.apply(geo, key);
      if (bore) c.addMesh(g, c.bore, key, false, c.boreGroup);
      else splitByZ(g).forEach((p) => c.addMesh(p, c.rock, key, true, c.group));
    }
    c.addMesh(buildSeamBackers(), new THREE.MeshBasicMaterial({ color: 0x030303 }), 'seamBackers', false, c.group);
    { const m = c.addMesh(buildShadowMass(), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), 'shadowMass', true, c.group); m.receiveShadow = false; m.layers.disable(SEEKER_CAST); }
    const R = buildRailings();
    c.addMesh(R.rails, c.alloy, 'rails', true, c.group);
    const inst = (geo: THREE.BufferGeometry, mats: THREE.Matrix4[], mat: THREE.Material, name: string) => {
      const im = new THREE.InstancedMesh(geo, mat, mats.length); mats.forEach((m, i) => im.setMatrixAt(i, m));
      im.name = name; im.castShadow = true; im.receiveShadow = true; im.layers.enable(SEEKER_CAST); im.layers.enable(SUN_CAST); im.computeBoundingSphere(); c.group.add(im); return im;
    };
    inst(new THREE.CylinderGeometry(0.028, 0.032, 1.08, 8), R.posts, c.alloy, 'posts');
    for (const im of [inst(new THREE.BoxGeometry(0.17, 0.012, 0.13), R.plates, c.alloy, 'plates'), inst(new THREE.CylinderGeometry(0.013, 0.013, 0.02, 6), R.bolts, c.alloy, 'bolts'), inst(new THREE.BoxGeometry(1, 1, 1), pinMatrices(c.records), c.bronze, 'pins')]) im.castShadow = false;
    // STEP 4: the far stair, last bridge (y 0) → throat floor (y -10), Keeper alloy like the hall's rails
    c.addMesh(farStair(), c.alloy, 'farStair', true, c.group);
    yield 'piers, ledges, bridges';
  }
  async addDebris(dk: DebrisKit | null) {
    if (!dk) return;
    const { c } = this;
    const mat = c.debrisMat(dk.nao);
    const pieces = placeDebris(c.records);
    this.debrisInfo.pieces = pieces.length;
    for (const d of debrisGroups(dk.kit, pieces)) {
      const m = c.addMesh(c.aoBake.apply(d.geo, d.key), mat, d.key, true, c.group);
      if (d.lod === 0) { m.visible = false; m.layers.disable(SUN_CAST); this.debrisInfo.lod0Tris += d.geo.index!.count / 3; }
      else if (d.talus) this.debrisInfo.lod1TalusTris += d.geo.index!.count / 3; else this.debrisInfo.lod1Tris += d.geo.index!.count / 3;
      this.debris.push({ lod: d.lod, talus: d.talus, slab: d.slab, mesh: m });
    }
  }
  private finishLod0(e: SegEntry, g: THREE.BufferGeometry) {
    e.lod0 = this.c.addMesh(this.c.aoBake.apply(g, wallKey(e.side, e.seg, e.chunk, 0)), this.c.rock, wallKey(e.side, e.seg, e.chunk, 0), true, this.c.group);
    e.lod0.visible = false; e.lod0.layers.disable(SUN_CAST); e.gen = null; e.queued = false;
  }
  /** LOD selection, shadow layers and streaming. active = the camera is in or next to S3. */
  update(cam: THREE.Vector3, lod0R: number, high: boolean, active: boolean) {
    for (const e of this.segs) {
      if (e.chunk === 0) { e.lod1.layers.disable(SEEKER_CAST); continue; }
      const d = S3World.chunkDist(e, cam);
      if (!active) {
        // release: the near detail is rebuilt from the same deterministic spec when the camera returns
        if (e.lod0 && d > lod0R + 60) { e.lod0.parent?.remove(e.lod0); e.lod0.geometry.dispose(); e.lod0 = null; e.lod1.layers.enable(0); this.released++; }
        continue;
      }
      if (d < lod0R + 16 && !e.lod0 && !e.queued) { e.queued = true; e.gen = buildHeightfield(sliceSpec(wallSegmentSpec(e.side, e.seg, 0, this.c.records), e.y0, e.y1)); this.buildQueue.push(e); }
      const near = d < SEEKER_SHADOW_R;
      const want0 = d < lod0R && !!e.lod0;
      if (e.lod0 && e.lod0.visible !== want0) { e.lod0.visible = want0; if (want0) e.lod1.layers.disable(0); else e.lod1.layers.enable(0); this.lodSwaps++; }
      const lod0On = !!e.lod0 && e.lod0.visible;
      const set = (m: THREE.Mesh | null, on: boolean) => { if (m) { if (on) m.layers.enable(SEEKER_CAST); else m.layers.disable(SEEKER_CAST); } };
      set(e.lod1, near && !lod0On); set(e.lod0, near && lod0On);
    }
    if (!active) { this.buildQueue.length = 0; for (const e of this.segs) e.queued = false; }
    this.buildQueue.sort((a, b) => S3World.chunkDist(a, cam) - S3World.chunkDist(b, cam));
    for (const d of this.debris) {
      const near = high && active && Math.max(0, Math.abs(cam.z + (d.slab + 0.5) * DEBRIS_SLAB) - DEBRIS_SLAB / 2) < 10;
      const m = d.mesh;
      m.castShadow = high;
      if (d.lod === 0) { m.visible = near; if (near) m.layers.enable(SEEKER_CAST); else m.layers.disable(SEEKER_CAST); continue; }
      m.visible = high || !d.talus;
      if (near) { m.layers.disable(0); m.layers.disable(SEEKER_CAST); } else { m.layers.enable(0); m.layers.enable(SEEKER_CAST); }
    }
  }
  pump(budgetMs: number) {
    const t0 = performance.now();
    while (this.buildQueue.length && performance.now() - t0 < budgetMs) {
      const e = this.buildQueue[0];
      const r = e.gen!.next();
      if (r.done) { this.buildQueue.shift(); this.finishLod0(e, r.value); }
    }
  }
  prebuildNear(p: THREE.Vector3, lod0R: number) {
    for (const e of this.segs) if (e.chunk > 0 && !e.lod0 && S3World.chunkDist(e, p) < lod0R) { e.gen = buildHeightfield(sliceSpec(wallSegmentSpec(e.side, e.seg, 0, this.c.records), e.y0, e.y1)); this.finishLod0(e, runGen(e.gen)); }
  }
}

function splitByZ(g: THREE.BufferGeometry, slab = 40): THREE.BufferGeometry[] {
  const idx = g.index!.array, pos = g.attributes.position;
  const buckets = new Map<number, number[]>();
  for (let t = 0; t < idx.length; t += 3) {
    const z = (pos.getZ(idx[t]) + pos.getZ(idx[t + 1]) + pos.getZ(idx[t + 2])) / 3;
    const k = Math.floor(z / slab); let b = buckets.get(k); if (!b) buckets.set(k, (b = [])); b.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  return [...buckets.values()].map((tris) => { const c = new THREE.BufferGeometry(); for (const n in g.attributes) c.setAttribute(n, g.attributes[n]); c.setIndex(tris); c.computeBoundingSphere(); c.computeBoundingBox(); return c; });
}

/** Stair of alloy treads on two stringers with rails, from the last bridge down 10 m into the far throat. */
export const FAR_STAIR = { z0: -159.6, z1: -183.5, y0: 0, y1: THROAT.y0 };
function farStair() {
  const parts: THREE.BufferGeometry[] = [];
  const { z0, z1, y0, y1 } = FAR_STAIR;
  const n = Math.round((y0 - y1) / 0.18);
  for (let k = 0; k < n; k++) {
    const t = k / n, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t - 0.03;
    parts.push(beam(V(-0.95, y, z), V(0.95, y, z), 0.42, 0.05));
  }
  for (const x of [-1.0, 1.0]) {
    parts.push(beam(V(x, y0 - 0.12, z0), V(x, y1 - 0.12, z1), 0.07, 0.3));
    parts.push(beam(V(x, y0 + 1.0, z0), V(x, y1 + 1.0, z1), 0.045, 0.045));
    for (let k = 0; k <= 12; k++) { const t = k / 12; parts.push(rod(V(x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t), V(x, y0 + (y1 - y0) * t + 1.02, z0 + (z1 - z0) * t), 0.024)); }
  }
  // the stringers are lattice girders (deep enough for a 24 m span), seated on the bridge and the throat lip
  for (const x of [-1.0, 1.0]) for (let k = 0; k < 16; k++) {
    const t0 = k / 16, t1 = (k + 1) / 16, ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1, za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
    parts.push(beam(V(x, ya - 0.95, za), V(x, yb - 0.95, zb), 0.06, 0.12), beam(k % 2 ? V(x, ya - 0.95, za) : V(x, ya - 0.2, za), k % 2 ? V(x, yb - 0.2, zb) : V(x, yb - 0.95, zb), 0.04, 0.04));
  }
  void BRIDGES;
  return mergeMetal(parts);
}
