"""Debris kit for S3: fallen bed slabs, fractured blocks and chips, modelled and baked in Blender (Cycles, CPU).

blender -b --factory-startup -P tools/blender_debris.py -- <out dir>

For each variant: a high-poly piece (voxel remesh + displacement: conchoidal chips on the edges, laminae on slab
sides, a broken face), a low-poly LOD0/LOD1 (decimated, UVs in one atlas tile), then normal (tangent space) and AO
baked high -> low into a shared atlas. Output: debris.glb (LOD0 + LOD1 meshes with UVs), debris_n.png, debris_ao.png,
debris_preview.png (a Cycles render of the kit with the baked maps), debris_log.json.
Rock bedding runs along each piece's local XZ plane, so a slab's laminae lie parallel to its broad faces, as in a bed
that split off a wall.
"""
import bpy, bmesh, sys, os, json, math, time, random
from mathutils import Vector, noise

out = sys.argv[sys.argv.index('--') + 1]
os.makedirs(out, exist_ok=True)
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 64
if sc.world is None: sc.world = bpy.data.worlds.new('W')
sc.world.light_settings.distance = 0.12

# name, size (m), kind, LOD0 tris, LOD1 tris
VARIANTS = [
    ('slab_long', (1.0, 0.14, 0.5), 'slab', 420, 110),
    ('slab_wide', (0.72, 0.12, 0.6), 'slab', 380, 100),
    ('slab_step', (0.56, 0.16, 0.42), 'slab', 360, 96),
    ('block_a', (0.5, 0.38, 0.42), 'block', 420, 110),
    ('block_b', (0.36, 0.3, 0.3), 'block', 340, 90),
    ('chip', (0.16, 0.09, 0.13), 'chip', 110, 40),
]
ATL_W, ATL_H, TILES_X, TILES_Y = 2048, 1024, 4, 2


def high_piece(name, size, kind, seed):
    rnd = random.Random(seed * 101)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    # fracture: planar cuts take off corners and edges, leaving sharp conchoidal facets like a block broken off a bed
    ncut = {'slab': 9, 'block': 11, 'chip': 7}[kind]
    for k in range(ncut):
        d = Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1) * (0.35 if kind == 'slab' else 1.0), rnd.uniform(-1, 1)))
        if d.length < 0.2: continue
        d.normalize()
        # support distance of the box along d, then cut 12-35 % into it
        sup = abs(d.x) * size[0] / 2 + abs(d.y) * size[1] / 2 + abs(d.z) * size[2] / 2
        co = d * sup * rnd.uniform(0.62, 0.86)
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        r = bmesh.ops.bisect_plane(bm, geom=geom, plane_co=co, plane_no=d, clear_outer=True)
        edges = [e for e in r['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
        if edges: bmesh.ops.edgeloop_fill(bm, edges=edges)
    me = bpy.data.meshes.new(name + '_high'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name + '_high', me); sc.collection.objects.link(ob)
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    m = ob.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = min(size) / 34
    bpy.ops.object.modifier_apply(modifier='r')
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.normal_update()
    off = Vector((seed * 3.1, seed * 7.7, seed * 1.3)); s = min(size)
    for v in bm.verts:
        p = v.co; n = v.normal; q = p / s * 1.6 + off
        # grain and shallow pitting on the fracture faces
        d = noise.noise(q * 2.5) * s * 0.018 + noise.noise(q * 8.0) * s * 0.007
        d -= max(0.0, noise.voronoi(q * 3.0, distance_metric='DISTANCE')[0][0] - 0.55) * s * 0.05
        if kind == 'slab':
            # laminae: fine grooves along local y on the edges of the slab
            lam = abs(math.sin(p.y / 0.017 * math.pi + noise.noise(q) * 1.4))
            d -= (lam ** 8) * 0.005 * (1 - abs(n.y))
        v.co = p + n * d
    bm.to_mesh(ob.data); bm.free(); ob.data.update()
    for f in ob.data.polygons: f.use_smooth = True
    return ob


def high_ao(high):
    """AO of the high-poly alone, into a colour attribute (no other mesh may occlude it)."""
    me = high.data
    ca = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca
    mat = bpy.data.materials.new('aoattr_' + high.name)
    nt = mat.node_tree; em = nt.nodes.new('ShaderNodeEmission'); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'AO'
    nt.links.new(at.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs['Emission'], nt.nodes['Material Output'].inputs['Surface'])
    me.materials.clear(); me.materials.append(mat)
    prev = {o.name: o.hide_render for o in sc.objects}
    for o in sc.objects: o.hide_render = o is not high
    bpy.ops.object.select_all(action='DESELECT'); high.select_set(True); bpy.context.view_layer.objects.active = high
    sc.render.bake.use_selected_to_active = False
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    for o in sc.objects: o.hide_render = prev[o.name]


def low_from(high, target_tris, tile, suffix):
    bpy.ops.object.select_all(action='DESELECT')
    high.select_set(True); bpy.context.view_layer.objects.active = high
    bpy.ops.object.duplicate(); low = bpy.context.active_object
    low.name = high.name.replace('_high', suffix)
    tris = sum(len(p.vertices) - 2 for p in low.data.polygons)
    m = low.modifiers.new('d', 'DECIMATE'); m.ratio = min(1.0, target_tris / tris); m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier='d')
    m = low.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t')
    return low


def unwrap_into_tile(ob, tile):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(72), island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')
    tx, ty = tile % TILES_X, tile // TILES_X
    uv = ob.data.uv_layers.active.data
    pad = 0.02
    for l in uv:
        l.uv = Vector(((tx + pad + l.uv.x * (1 - 2 * pad)) / TILES_X, (ty + pad + l.uv.y * (1 - 2 * pad)) / TILES_Y))


def bake_into(img, kind, high, low):
    mat = bpy.data.materials.new('bake_' + low.name); mat.use_nodes = True
    node = mat.node_tree.nodes.new('ShaderNodeTexImage'); node.image = img
    mat.node_tree.nodes.active = node
    low.data.materials.clear(); low.data.materials.append(mat)
    bpy.ops.object.select_all(action='DESELECT')
    high.select_set(True); low.select_set(True); bpy.context.view_layer.objects.active = low
    b = sc.render.bake
    b.use_selected_to_active = True; b.cage_extrusion = 0.02; b.max_ray_distance = 0.06; b.margin = 6; b.use_clear = False
    if kind == 'NORMAL': b.normal_space = 'TANGENT'
    sc.render.bake.target = 'IMAGE_TEXTURES'
    bpy.ops.object.bake(type=kind)


t0 = time.time()
img_n = bpy.data.images.new('debris_n', ATL_W, ATL_H, alpha=False, float_buffer=False); img_n.generated_color = (0.5, 0.5, 1, 1)
img_ao = bpy.data.images.new('debris_ao', ATL_W, ATL_H, alpha=False, float_buffer=False); img_ao.generated_color = (1, 1, 1, 1)
img_ao.colorspace_settings.name = 'Non-Color'; img_n.colorspace_settings.name = 'Non-Color'
log = []
lows = []
for i, (name, size, kind, t0_, t1_) in enumerate(VARIANTS):
    hi = high_piece(name, size, kind, i + 1)
    lo0 = low_from(hi, t0_, i, '_lod0'); unwrap_into_tile(lo0, i)
    lo1 = low_from(lo0, t1_, i, '_lod1')  # decimated from LOD0, keeps its UVs
    lo1.name = name + '_lod1'
    bake_into(img_n, 'NORMAL', hi, lo0)
    high_ao(hi)
    bake_into(img_ao, 'EMIT', hi, lo0)  # the high-poly's own AO, transferred onto the low-poly's UVs
    tri = lambda o: sum(len(p.vertices) - 2 for p in o.data.polygons)
    log.append({'name': name, 'size_m': size, 'kind': kind, 'high_tris': tri(hi), 'lod0_tris': tri(lo0), 'lod1_tris': tri(lo1)})
    print(log[-1], round(time.time() - t0, 1), 's', flush=True)
    lows += [lo0, lo1]
    hi.hide_render = True; hi.hide_set(True)
img_n.filepath_raw = os.path.join(out, 'debris_n.png'); img_n.file_format = 'PNG'; img_n.save()
img_ao.filepath_raw = os.path.join(out, 'debris_ao.png'); img_ao.file_format = 'PNG'; img_ao.save()

# export the low-poly kit (no materials: the runtime shades it with the scanned wall rock and the baked maps)
bpy.ops.object.select_all(action='DESELECT')
for o in lows:
    o.data.materials.clear(); o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'debris.glb'), export_format='GLB', use_selection=True,
                          export_normals=True, export_texcoords=True, export_materials='NONE', export_apply=True)

# preview render: LOD0 pieces in a row with the baked normal and AO applied, raking light
prev = bpy.data.materials.new('prev'); prev.use_nodes = True
nt = prev.node_tree; bsdf = nt.nodes['Principled BSDF']
tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = img_n
nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tn.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img_ao
mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs['Factor'].default_value = 1.0
mix.inputs[6].default_value = (0.42, 0.37, 0.31, 1); nt.links.new(ta.outputs['Color'], mix.inputs[7]); nt.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.85
x = -1.6
for o in lows:
    if not o.name.endswith('_lod0'): o.hide_render = True; continue
    o.data.materials.append(prev); o.location = (x, 0, 0); o.rotation_euler = (math.radians(90), 0, math.radians(25)); x += 0.75
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(62), 0, math.radians(-50))); bpy.context.active_object.data.energy = 4
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.location = (0.3, -3.4, 1.4); cam.rotation_euler = (math.radians(70), 0, 0); cam.data.lens = 40
sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.15
sc.render.resolution_x, sc.render.resolution_y = 1400, 520; sc.cycles.samples = 48
sc.render.filepath = os.path.join(out, 'debris_preview.png'); bpy.ops.render.render(write_still=True)
json.dump({'blender': bpy.app.version_string, 'variants': log, 'atlas': [ATL_W, ATL_H], 'seconds': round(time.time() - t0, 1)}, open(os.path.join(out, 'debris_log.json'), 'w'), indent=1)
print('done', round(time.time() - t0, 1), 's', flush=True)
