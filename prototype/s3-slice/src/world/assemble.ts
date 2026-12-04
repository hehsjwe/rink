import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SEGMENTS, type RecordInfo } from './layout';
import { buildHeightfield } from './heightfield';
import { wallSegmentSpec, shellSpecs, boreGeometry, WALL_CHUNKS, sliceSpec } from './walls';
import { buildPiers, buildLedges, buildBridges, buildBoreRings } from './structures';

/**
 * The rock geometry of S3 as a fixed list of named pieces. The runtime (main.ts) and the offline AO bake
 * (tools/export_geo.ts → Blender) both build from here, so a baked AO array always meets the same vertices.
 * Keys are stable: wall{side}-{seg}-{chunk}-lod{0|1}, shell-{group}, piers, ledges, bridges, bore, boreRings;
 * the fallen rock (src/world/debris.ts) adds debris-lod{0|1}-{slab}[-t].
 */
export function runGen<T>(g: Generator<void, T>): T { let r = g.next(); while (!r.done) r = g.next(); return r.value; }

export const wallKey = (side: number, seg: number, chunk: number, lod: 0 | 1) => `wall${side}-${seg}-${chunk}-lod${lod}`;
export function wallChunkGen(side: number, seg: number, chunk: number, lod: 0 | 1, records: RecordInfo[]) {
  const [y0, y1] = WALL_CHUNKS[chunk];
  return buildHeightfield(sliceSpec(wallSegmentSpec(side, seg, lod, records), y0, y1));
}
/** LOD0 exists for chunks above the abyss floor band (chunk 0 is never near the camera). */
export const hasLod0 = (chunk: number) => chunk > 0;

export function shellGroups(): { key: string; geo: THREE.BufferGeometry }[] {
  const groups: Record<string, THREE.BufferGeometry[]> = {};
  for (const sp of shellSpecs()) { const k = sp.name.replace(/(Floor|Ceil|Wall-?1|Wall1)$/, ''); (groups[k] ??= []).push(runGen(buildHeightfield(sp.spec))); }
  return Object.keys(groups).map((k) => ({ key: `shell-${k}`, geo: groups[k].length > 1 ? mergeGeometries(groups[k])! : groups[k][0] }));
}

/** Rock structures, merged (the old procedural rubble is replaced by the Blender debris kit, src/world/debris.ts) (main.ts splits piers/ledges/bridges by z after the AO is applied). */
export function structureList(): { key: string; geo: THREE.BufferGeometry; bore?: boolean }[] {
  return [
    { key: 'piers', geo: buildPiers() }, { key: 'ledges', geo: buildLedges() }, { key: 'bridges', geo: buildBridges() },
    { key: 'bore', geo: boreGeometry(), bore: true }, { key: 'boreRings', geo: buildBoreRings(), bore: true },
  ];
}

export function allWallKeys() {
  const out: { side: number; seg: number; chunk: number; lod: 0 | 1 }[] = [];
  for (const side of [1, -1]) for (let seg = 0; seg < SEGMENTS; seg++) for (let chunk = 0; chunk < WALL_CHUNKS.length; chunk++) {
    out.push({ side, seg, chunk, lod: 1 });
    if (hasLod0(chunk)) out.push({ side, seg, chunk, lod: 0 });
  }
  return out;
}
