// Export the S3 rock geometry (exactly what the runtime builds) for the Blender AO bake.
// Usage: npx esbuild tools/export_geo.ts --bundle --platform=node --format=esm --outfile=<tmp>/export_geo.mjs && node <tmp>/export_geo.mjs <out dir> [debris.glb]
// Writes geo.bin (float32 positions, uint32 indices per piece) and geo.json [{ key, count, tris, pos, idx, set }].
// set: 'lod1' pieces are baked with the other LOD1 walls around them; 'lod0' pieces with the LOD0 walls (LOD1 where no LOD0).
import * as fs from 'fs';
import * as THREE from 'three';
import { buildRecords } from '../src/world/layout';
import { placeDebris, parseKit, debrisGroups } from '../src/world/debris';
import { runGen, wallChunkGen, wallKey, shellGroups, structureList, allWallKeys } from '../src/world/assemble';

const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const records = buildRecords();
const pieces: { key: string; g: THREE.BufferGeometry; set: string }[] = [];
for (const w of allWallKeys()) pieces.push({ key: wallKey(w.side, w.seg, w.chunk, w.lod), g: runGen(wallChunkGen(w.side, w.seg, w.chunk, w.lod, records)), set: w.lod ? (w.chunk === 0 ? 'both' : 'lod1') : 'lod0' });
for (const { key, geo } of shellGroups()) pieces.push({ key, g: geo, set: 'both' });
for (const { key, geo } of structureList()) pieces.push({ key, g: geo, set: 'both' });
// fallen rock: LOD0 pieces sit in the LOD0 pass (so the ledges under them get their contact shadow), LOD1 in the LOD1 pass
const kb = fs.readFileSync(process.argv[3] ?? 'public/debris/debris.glb'); // run from prototype/s3-slice
const kit = parseKit(kb.buffer.slice(kb.byteOffset, kb.byteOffset + kb.byteLength));
for (const d of debrisGroups(kit, placeDebris(records))) pieces.push({ key: d.key, g: d.geo, set: d.lod ? 'lod1' : 'lod0' });
const bufs: Buffer[] = []; let off = 0; const idx: object[] = [];
for (const p of pieces) {
  const pos = p.g.attributes.position.array as Float32Array;
  const ind = p.g.index ? Uint32Array.from(p.g.index.array as ArrayLike<number>) : Uint32Array.from({ length: pos.length / 3 }, (_, i) => i);
  const pb = Buffer.from(new Float32Array(pos).buffer), ib = Buffer.from(ind.buffer);
  idx.push({ key: p.key, count: pos.length / 3, tris: ind.length / 3, pos: off, idx: off + pb.length, set: p.set });
  bufs.push(pb, ib); off += pb.length + ib.length;
}
fs.writeFileSync(`${out}/geo.bin`, Buffer.concat(bufs));
fs.writeFileSync(`${out}/geo.json`, JSON.stringify(idx));
const sum = (s: string) => (idx as any[]).filter((e) => e.set === s).reduce((a, e) => [a[0] + e.count, a[1] + e.tris], [0, 0]);
console.log('pieces', pieces.length, 'lod1', sum('lod1'), 'lod0', sum('lod0'), 'both', sum('both'), 'MB', (off / 1e6).toFixed(1));
