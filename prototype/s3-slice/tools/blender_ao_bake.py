"""Per-vertex ambient occlusion for the S3 rock geometry, baked with Cycles (CPU) in Blender.

blender -b --factory-startup -P tools/blender_ao_bake.py -- <geo dir from export_geo> <out dir> [samples] [distance m]

Two passes, because the near (LOD0) and far (LOD1) meshes of a wall chunk occupy the same space and must not occlude
each other: pass A bakes LOD0 walls + shells + structures in a scene of LOD0 walls (LOD1 only where no LOD0 exists);
pass B bakes the LOD1 walls in a scene of LOD1 walls + shells + structures.
Output: ao.bin (uint8 per vertex, in geo.json order) and ao.json [{ key, count, offset }].
"""
import bpy, sys, json, time, os
import numpy as np

argv = sys.argv[sys.argv.index('--') + 1:]
geo_dir, out_dir = argv[0], argv[1]
samples = int(argv[2]) if len(argv) > 2 else 64
dist = float(argv[3]) if len(argv) > 3 else 4.0
os.makedirs(out_dir, exist_ok=True)

idx = json.load(open(os.path.join(geo_dir, 'geo.json')))
raw = np.fromfile(os.path.join(geo_dir, 'geo.bin'), dtype=np.uint8)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = samples
sc.render.threads_mode = 'AUTO'
if sc.world is None:
    sc.world = bpy.data.worlds.new('W')
sc.world.light_settings.distance = dist
mat = bpy.data.materials.new('rock')

objs = {}
t0 = time.time()
for e in idx:
    n, tris = e['count'], e['tris']
    pos = raw[e['pos']:e['pos'] + n * 12].view(np.float32)
    ind = raw[e['idx']:e['idx'] + tris * 12].view(np.uint32)
    me = bpy.data.meshes.new(e['key'])
    me.vertices.add(n); me.vertices.foreach_set('co', pos)
    me.loops.add(tris * 3); me.loops.foreach_set('vertex_index', ind.astype(np.int32))
    me.polygons.add(tris); me.polygons.foreach_set('loop_start', np.arange(0, tris * 3, 3, dtype=np.int32))
    me.update(calc_edges=True)
    me.polygons.foreach_set('use_smooth', np.ones(tris, dtype=bool))
    ca = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT')
    me.color_attributes.active_color = ca
    me.materials.append(mat)
    ob = bpy.data.objects.new(e['key'], me)
    sc.collection.objects.link(ob)
    objs[e['key']] = ob
print('imported', len(objs), 'pieces in', round(time.time() - t0, 1), 's', flush=True)


def bake(visible_sets, target_sets, label):
    t = time.time()
    for e in idx:
        ob = objs[e['key']]
        ob.hide_render = e['set'] not in visible_sets
        ob.select_set(e['set'] in target_sets)
    targets = [objs[e['key']] for e in idx if e['set'] in target_sets]
    bpy.context.view_layer.objects.active = targets[0]
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    print('pass', label, len(targets), 'objects', round(time.time() - t, 1), 's', flush=True)


bake({'lod0', 'both'}, {'lod0', 'both'}, 'A (LOD0 + shells + structures)')
bake({'lod1', 'both'}, {'lod1'}, 'B (LOD1)')

out, table, off = [], [], 0
for e in idx:
    ca = objs[e['key']].data.color_attributes['AO']
    c = np.empty(e['count'] * 4, dtype=np.float32)
    ca.data.foreach_get('color', c)
    ao = np.clip(c[0::4], 0, 1)
    out.append((ao * 255 + 0.5).astype(np.uint8))
    table.append({'key': e['key'], 'count': e['count'], 'offset': off, 'mean': round(float(ao.mean()), 3)})
    off += e['count']
np.concatenate(out).tofile(os.path.join(out_dir, 'ao.bin'))
json.dump([{k: v for k, v in r.items() if k != 'mean'} for r in table], open(os.path.join(out_dir, 'ao.json'), 'w'))
json.dump({'samples': samples, 'distance_m': dist, 'blender': bpy.app.version_string, 'pieces': table}, open(os.path.join(out_dir, 'bake_log.json'), 'w'), indent=0)
print('wrote', off, 'vertices; total', round(time.time() - t0, 1), 's', flush=True)
