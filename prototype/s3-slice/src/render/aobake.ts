import * as THREE from 'three';

/**
 * Ambient occlusion baked offline in Blender (Cycles, per vertex) on the exact S3 geometry (tools/export_geo.ts →
 * tools/blender_ao_bake.py). public/bake/ao.json lists { key, count, offset }; ao.bin holds one byte per vertex.
 * The bake replaces the hand-made AO heuristics where the geometry matches; a piece whose vertex count differs
 * (geometry changed since the bake) keeps its procedural AO, and is reported in stats.missing.
 */
export interface AoBake { ready: Promise<void>; apply: (g: THREE.BufferGeometry, key: string) => THREE.BufferGeometry; stats: { applied: number; missing: string[]; on: boolean } }

export function loadAoBake(enabled = true): AoBake {
  const table = new Map<string, Uint8Array>();
  const stats = { applied: 0, missing: [] as string[], on: false };
  const ready = !enabled ? Promise.resolve() : Promise.all([fetch('./bake/ao.json').then((r) => r.json()), fetch('./bake/ao.bin').then((r) => r.arrayBuffer())])
    .then(([idx, bin]: [{ key: string; count: number; offset: number }[], ArrayBuffer]) => {
      for (const e of idx) table.set(`${e.key}#${e.count}`, new Uint8Array(bin, e.offset, e.count));
      stats.on = true;
    })
    .catch((e) => console.warn('AO bake unavailable, using procedural AO', e?.message ?? e));
  const apply = (g: THREE.BufferGeometry, key: string) => {
    if (!stats.on) return g;
    const n = g.attributes.position.count;
    const b = table.get(`${key}#${n}`);
    const a = g.attributes.aAO as THREE.BufferAttribute | undefined;
    if (!b || !a) { stats.missing.push(`${key}#${n}`); return g; }
    // the bake carries the real contact shadows (niche corners, pier feet, ledge soffits); the procedural term keeps
    // only a light share for the deep-shaft darkening it encodes (ceiling and abyss bands)
    const arr = a.array as Float32Array;
    for (let i = 0; i < n; i++) arr[i] = (b[i] / 255) * (0.7 + 0.3 * arr[i]);
    a.needsUpdate = true; stats.applied++;
    return g;
  };
  return { ready, apply, stats };
}
