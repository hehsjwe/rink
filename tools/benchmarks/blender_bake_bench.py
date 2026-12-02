# Headless Cycles CPU lightmap bake benchmark (STEP 1 feasibility test, 2026-12-02).
# Usage: blender -b --factory-startup --python tools/benchmarks/blender_bake_bench.py -- <res> <spp> <outdir>
# Result on the 4-vCPU cloud container: 15,288 tris -> 512px@32spp 6.3s, 1024px@128spp 63.9s.
import bpy, time, sys
args = sys.argv[sys.argv.index("--")+1:]
res, spp, outdir = int(args[0]), int(args[1]), args[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = spp
# test geometry: shaft-like room + boxes (~ moderate tri count)
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=10, depth=30)
shaft = bpy.context.object; shaft.name = "ENV_shaft"
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.subdivide(number_cuts=6); bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.modifier_add(type='SOLIDIFY'); shaft.modifiers[-1].thickness = 0.5
for i in range(40):
    bpy.ops.mesh.primitive_cube_add(size=1.5, location=((i%8)-4, (i//8)-2, (i%5)*3-6))
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active = shaft
bpy.ops.object.join(); obj = bpy.context.object
bpy.ops.object.convert(target='MESH')
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(island_margin=0.01); bpy.ops.object.mode_set(mode='OBJECT')
light = bpy.data.lights.new("sun", 'SPOT'); light.energy = 20000; light.spot_size = 0.6
lo = bpy.data.objects.new("LGT_key", light); lo.location = (0,0,14); sc.collection.objects.link(lo)
mat = bpy.data.materials.new("m"); mat.use_nodes = True; obj.data.materials.append(mat)
img = bpy.data.images.new("lm", res, res, float_buffer=True)
n = mat.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; mat.node_tree.nodes.active = n
tris = sum(len(p.vertices)-2 for p in obj.data.polygons)
t = time.time(); bpy.ops.object.bake(type='COMBINED', margin=4); dt = time.time()-t
img.filepath_raw = f"{outdir}/lm_{res}_{spp}.exr"; img.file_format='OPEN_EXR'; img.save()
bpy.ops.export_scene.gltf(filepath=f"{outdir}/bench.glb")
print(f"RESULT tris={tris} res={res} spp={spp} bake_seconds={dt:.1f}")
