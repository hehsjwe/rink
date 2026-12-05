import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import './style.css';
import { CameraTimeline } from './engine/camera/timeline';
import { CameraRig } from './engine/camera/CameraRig';
import { ScrollController } from './engine/input/ScrollController';
import { PointerController } from './engine/input/PointerController';
import { InteractionFSM } from './engine/state/InteractionFSM';
import { S3_KEYS, CHAPTERS } from './world/path';
import { HALL, BRIDGES, SEGMENTS, SEG, buildRecords, buildColliders, rayBoxes, distToBoxes, type RecordInfo } from './world/layout';
import { buildHeightfield } from './world/heightfield';
import { wallSegmentSpec, WALL_CHUNKS, sliceSpec } from './world/walls';
import { buildSeamBackers, buildShadowMass, buildRailings, pinMatrices } from './world/structures';
import { makeRockMaps, loadRockSet } from './render/textures';
import { makeBedLuts } from './render/bedlut';
import { loadAoBake } from './render/aobake';
import { loadDebrisKit } from './render/debrisKit';
import { placeDebris, debrisGroups, DEBRIS_SLAB } from './world/debris';
import { runGen, wallKey, shellGroups, structureList } from './world/assemble';
import { makeRockMaterial, makeMetalMaterial, makeEnvironment } from './render/materials';
import { AtmospherePass, GrainShader } from './fx/atmosphere';
import { makeDust } from './fx/dust';
import { SeekerLight } from './seeker';
import { RecordState, AFTERGLOW } from './records';

// ---------------------------------------------------------------- setup
const params = new URLSearchParams(location.search);
const CAPTURE = params.has('capture');
const touch = matchMedia('(pointer: coarse)').matches;
type ProfileName = 'high' | 'low';
const PROFILES = {
  high: { ssr: true, dprMax: 1.75, msaa: 4, steps: 28, bloom: true, seekerMap: 1024, sunMap: 4096, dust: 7000, lod0R: 34, grain: 0.035, buildMs: 7, bounce: true },
  low: { ssr: false, dprMax: 1.25, msaa: 0, steps: 16, bloom: false, seekerMap: 512, sunMap: 2048, dust: 2200, lod0R: 20, grain: 0.03, buildMs: 4, bounce: false },
};
function storedProfile(): ProfileName | null { try { const v = localStorage.getItem('strata-s3-q'); return v === 'high' || v === 'low' ? v : null; } catch { return null; } }
let profileName: ProfileName = (params.get('q') as ProfileName) || storedProfile() || (touch ? 'low' : 'high');
if (!(profileName in PROFILES)) profileName = 'high';
let P = PROFILES[profileName];

const app = document.getElementById('app')!;
const ui = document.getElementById('ui')!;
const loadEl = document.getElementById('load')!;
const loadBar = document.getElementById('load-bar') as HTMLElement;
const setLoad = (t: number, msg: string) => { loadBar.style.width = `${Math.round(t * 100)}%`; (document.getElementById('load-msg') as HTMLElement).textContent = msg; };
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

let renderer: THREE.WebGLRenderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: CAPTURE, stencil: false });
} catch (e) {
  loadEl.classList.add('fail');
  setLoad(0, 'WebGL is not available in this viewer. See README: run it locally (npm run dev) or open dist/index.html from a static server.');
  throw e;
}
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.28;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;
app.appendChild(renderer.domElement);
const gl = renderer.getContext();

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 900);

// ---------------------------------------------------------------- world data
const records = buildRecords();
const colliders = buildColliders();
const state = new RecordState(records);
const timings: Record<string, number> = {};
const tm = <T>(name: string, f: () => T): T => { const t0 = performance.now(); const r = f(); timings[name] = Math.round(performance.now() - t0); return r; };

// ---------------------------------------------------------------- materials
const maps = tm('textures', () => makeRockMaps(touch ? 512 : 1024));
const rockSet = loadRockSet(renderer, touch);
const bedLuts = makeBedLuts();
const aoBake = loadAoBake(!new URLSearchParams(location.search).has('nobake'));
const debrisKit = loadDebrisKit(renderer, !new URLSearchParams(location.search).has('nodebris'));
const rock = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
const boreMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts); // same program, own uniforms
boreMat.uniforms.uDirScale.value = 0.5; boreMat.uniforms.uAmbScale.value = 1.0; boreMat.uniforms.uBore.value = 1;
const env = makeEnvironment(renderer);
const alloy = makeMetalMaterial(0xb3b0a8, 0.55, env, maps);
const bronze = makeMetalMaterial(0x7a5634, 0.5, env, maps);
const backer = new THREE.MeshBasicMaterial({ color: 0x030303 });

// ---------------------------------------------------------------- lights
const sunDir = new THREE.Vector3(-0.3, -1, 0.11).normalize();
const sun = new THREE.DirectionalLight(new THREE.Color(0.72, 0.83, 1.0), 3.1);
const SHAFT = 12; // in-scatter strength of the slot shafts in the haze
const sunTarget = new THREE.Vector3(0, 0, -80);
sun.position.copy(sunTarget).addScaledVector(sunDir, -230);
sun.target.position.copy(sunTarget);
sun.castShadow = true;
sun.shadow.camera.layers.set(2); // SUN_CAST
const sc = sun.shadow.camera;
sc.up.set(0, 0, 1); sc.left = -62; sc.right = 62; sc.top = 128; sc.bottom = -128; sc.near = 1; sc.far = 480;
sun.shadow.mapSize.set(P.sunMap, P.sunMap);
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.12;
sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0x5a606a, 0x3a2b1c, 0.6);
scene.add(hemi);
// fills: light that has bounced off the lit west side reaches the east (record) wall, and a little the other way
const fillE = new THREE.DirectionalLight(0xa08c72, 0.45); fillE.position.set(-30, 12, -60); fillE.target.position.set(0, 0, -60);
const fillW = new THREE.DirectionalLight(0x8a7a66, 0.14); fillW.position.set(30, 10, -90); fillW.target.position.set(0, 0, -90);
scene.add(fillE, fillE.target, fillW, fillW.target);
// bounce from where the slot shafts land (bridges and the lower west wall); no shadows
const bounces: THREE.PointLight[] = [];
const kx = sunDir.x / sunDir.y;
for (const b of BRIDGES) { const L = new THREE.PointLight(0xb8a68c, 3.6, 36, 1.3); L.position.set((b.y - HALL.ceil) * kx, b.y + 2, b.z); bounces.push(L); }
for (const z of [-50, -130]) { const L = new THREE.PointLight(0xa8988a, 3.4, 40, 1.3); L.position.set(-20, -32, z); bounces.push(L); }
bounces.forEach((L) => scene.add(L));
// the selected record lets a little real light into its own niche (kept separate from the emissive grooves)
const recLamp = new THREE.PointLight(0xffa54a, 0, 3.2, 2);
scene.add(recLamp);
// glowing records spill a little real light onto their own niche and the sill below (the two brightest near the eye)
const glowLamps = [0, 1].map(() => { const L = new THREE.PointLight(0xff9a3c, 0, 3.6, 2); scene.add(L); return L; });
function updateGlowLamps(cam: THREE.Vector3) {
  let a = -1, b = -1, la = 0.06, lb = 0.06;
  for (let i = 0; i < records.length; i++) {
    const L = state.level[i]; if (L <= lb) continue;
    if (records[i].center.distanceToSquared(cam) > 196) continue;
    if (L > la) { b = a; lb = la; a = i; la = L; } else { b = i; lb = L; }
  }
  [a, b].forEach((id, k) => {
    const lamp = glowLamps[k];
    if (id < 0) { lamp.intensity = 0; return; }
    const r = records[id];
    lamp.position.copy(r.center).addScaledVector(r.normal, 0.45);
    lamp.intensity = 0.55 * state.level[id] * Math.min(1, r.w * r.h / 1.5);
    lamp.distance = 2.6 + Math.sqrt(r.w * r.h);
  });
}

// ---------------------------------------------------------------- geometry
/**
 * Shadow casters for the Seeker live on their own layer. The sun map covers the hall and refreshes only when detail
 * swaps in; the Seeker map renders every frame, so only wall chunks within SEEKER_SHADOW_R of the camera cast into
 * it (beyond that the hand lamp's illuminance is ~1/80 of arm's length and its shadows are invisible).
 */
const SEEKER_CAST = 1, SEEKER_SHADOW_R = 26;
/**
 * Sun casters: everything except the near-detail (LOD0) wall chunks. The far mesh (LOD1) of every wall chunk stays
 * in the sun map for good, even when the camera draws LOD0 there, so LOD swaps never force the 4096² sun map to
 * re-render (it was a >1 M-triangle spike every time detail streamed in).
 */
const SUN_CAST = 2;
const meshes: THREE.Mesh[] = [];
function addMesh(g: THREE.BufferGeometry, mat: THREE.Material, name: string, cast = true) {
  const m = new THREE.Mesh(g, mat); m.name = name; m.castShadow = cast; m.receiveShadow = true;
  if (cast) { m.layers.enable(SEEKER_CAST); m.layers.enable(SUN_CAST); }
  scene.add(m); meshes.push(m); return m;
}
/**
 * Split a merged indexed geometry into slabs along the hall (by triangle centroid z), so long merged structures
 * (ledges running 180 m, the row of piers) can be frustum-culled per slab by the camera and the Seeker shadow.
 */
function splitByZ(g: THREE.BufferGeometry, slab = 40): THREE.BufferGeometry[] {
  const idx = g.index!.array, pos = g.attributes.position;
  const buckets = new Map<number, number[]>();
  for (let t = 0; t < idx.length; t += 3) {
    const z = (pos.getZ(idx[t]) + pos.getZ(idx[t + 1]) + pos.getZ(idx[t + 2])) / 3;
    const k = Math.floor(z / slab); let b = buckets.get(k); if (!b) buckets.set(k, (b = [])); b.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  return [...buckets.values()].map((tris) => { const c = new THREE.BufferGeometry(); for (const n in g.attributes) c.setAttribute(n, g.attributes[n]); c.setIndex(tris); c.computeBoundingSphere(); c.computeBoundingBox(); return c; });
}

/** A wall chunk: one segment (20 m) × one height band, with a far (LOD1) and a near (LOD0) mesh. */
interface SegEntry { side: number; seg: number; chunk: number; lod1: THREE.Mesh; lod0: THREE.Mesh | null; gen: Generator<void, THREE.BufferGeometry> | null; queued: boolean; cx: number; cz: number; y0: number; y1: number }
const segs: SegEntry[] = [];
const buildQueue: SegEntry[] = [];
let lodSwaps = 0;
const chunkDist = (e: SegEntry, c: THREE.Vector3) => {
  const dz = Math.max(0, Math.abs(c.z - e.cz) - SEG / 2), dy = Math.max(0, e.y0 - c.y, c.y - e.y1), dx = Math.abs(c.x - e.cx);
  return Math.hypot(dx, dy, dz);
};

async function buildWorld() {
  setLoad(0.08, 'carving the walls (far detail)…'); await nextFrame();
  const t0 = performance.now();
  for (const side of [1, -1]) for (let seg = 0; seg < SEGMENTS; seg++) {
    const spec = wallSegmentSpec(side, seg, 1, records);
    WALL_CHUNKS.forEach(([y0, y1], chunk) => {
      const g = aoBake.apply(runGen(buildHeightfield(sliceSpec(spec, y0, y1))), wallKey(side, seg, chunk, 1));
      const m = addMesh(g, rock.material, wallKey(side, seg, chunk, 1));
      segs.push({ side, seg, chunk, lod1: m, lod0: null, gen: null, queued: false, cx: side * HALL.hw, cz: -(seg + 0.5) * SEG, y0, y1 });
    });
    if (seg % 3 === 2) { setLoad(0.08 + 0.3 * (segs.length / 90), 'carving the walls (far detail)…'); await nextFrame(); }
  }
  timings.wallsLod1 = Math.round(performance.now() - t0);
  setLoad(0.42, 'end walls, ceiling slot, passage…'); await nextFrame();
  // shells in spatial groups (not one merged mesh), so frustum culling works for the camera and the Seeker shadow
  tm('shells', () => {
    for (const { key, geo } of shellGroups()) addMesh(aoBake.apply(geo, key), rock.material, key);
  });
  setLoad(0.55, 'piers, ledges, bridges…'); await nextFrame();
  tm('structures', () => {
    for (const { key, geo, bore } of structureList()) {
      const g = aoBake.apply(geo, key);
      if (bore) addMesh(g, boreMat.material, key, false);
      else splitByZ(g).forEach((p) => addMesh(p, rock.material, key));
    }
    addMesh(buildSeamBackers(), backer, 'seamBackers', false);
    { const m = addMesh(buildShadowMass(), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), 'shadowMass', true); m.receiveShadow = false; m.layers.disable(SEEKER_CAST); }
    const R = buildRailings();
    addMesh(R.rails, alloy, 'rails');
    const inst = (geo: THREE.BufferGeometry, mats: THREE.Matrix4[], mat: THREE.Material, name: string) => {
      const im = new THREE.InstancedMesh(geo, mat, mats.length); mats.forEach((m, i) => im.setMatrixAt(i, m));
      im.name = name; im.castShadow = true; im.receiveShadow = true; im.layers.enable(SEEKER_CAST); im.layers.enable(SUN_CAST); im.computeBoundingSphere(); scene.add(im); return im;
    };
    inst(new THREE.CylinderGeometry(0.028, 0.032, 1.08, 8), R.posts, alloy, 'posts');
    // sub-centimetre metal: its shadows are below the resolution of either shadow map, so it casts none
    for (const im of [inst(new THREE.BoxGeometry(0.17, 0.012, 0.13), R.plates, alloy, 'plates'), inst(new THREE.CylinderGeometry(0.013, 0.013, 0.02, 6), R.bolts, alloy, 'bolts'), inst(new THREE.BoxGeometry(1, 1, 1), pinMatrices(records), bronze, 'pins')]) im.castShadow = false;
  });
  // fallen rock from the Blender kit (LOD0 near the camera, LOD1 elsewhere and in the sun map, like the walls)
  const dk = await debrisKit;
  if (dk) tm('debris', () => {
    const mat = rock.debrisMaterial(dk.nao);
    const pieces = placeDebris(records);
    debrisInfo.pieces = pieces.length;
    for (const d of debrisGroups(dk.kit, pieces)) {
      const m = addMesh(aoBake.apply(d.geo, d.key), mat, d.key);
      if (d.lod === 0) { m.visible = false; m.layers.disable(SUN_CAST); debrisInfo.lod0Tris += d.geo.index!.count / 3; }
      else if (d.talus) debrisInfo.lod1TalusTris += d.geo.index!.count / 3; else debrisInfo.lod1Tris += d.geo.index!.count / 3;
      debris.push({ lod: d.lod, talus: d.talus, slab: d.slab, mesh: m });
    }
  });
  setLoad(0.68, 'near detail…'); await nextFrame();
  // near detail where the camera starts is built now; the rest streams in while you move
  const start = new THREE.Vector3(0, 1.6, 0);
  for (const e of segs) if (e.chunk > 0 && chunkDist(e, start) < P.lod0R) { e.gen = buildHeightfield(sliceSpec(wallSegmentSpec(e.side, e.seg, 0, records), e.y0, e.y1)); finishLod0(e, runGen(e.gen)); }
}
interface DebrisEntry { lod: 0 | 1; talus: boolean; slab: number; mesh: THREE.Mesh }
const debris: DebrisEntry[] = [];
const debrisInfo = { pieces: 0, lod0Tris: 0, lod1Tris: 0, lod1TalusTris: 0 };
/** High: the 40 m slab the camera is in (or within 10 m of) draws LOD0. Low: LOD1 only, no talus, no shadows. */
function updateDebris(cam: THREE.Vector3) {
  const high = profileName === 'high';
  for (const d of debris) {
    const near = high && Math.max(0, Math.abs(cam.z + (d.slab + 0.5) * DEBRIS_SLAB) - DEBRIS_SLAB / 2) < 10;
    const m = d.mesh;
    m.castShadow = high;
    if (d.lod === 0) { m.visible = near; if (near) m.layers.enable(SEEKER_CAST); else m.layers.disable(SEEKER_CAST); continue; }
    m.visible = high || !d.talus;
    if (near) { m.layers.disable(0); m.layers.disable(SEEKER_CAST); } else { m.layers.enable(0); m.layers.enable(SEEKER_CAST); }
  }
}
function finishLod0(e: SegEntry, g: THREE.BufferGeometry) {
  e.lod0 = addMesh(aoBake.apply(g, wallKey(e.side, e.seg, e.chunk, 0)), rock.material, wallKey(e.side, e.seg, e.chunk, 0));
  e.lod0.visible = false; e.lod0.layers.disable(SUN_CAST); e.gen = null; e.queued = false;
}
function updateLod(cam: THREE.Vector3) {
  let changed = false;
  for (const e of segs) {
    if (e.chunk === 0) { e.lod1.layers.disable(SEEKER_CAST); continue; } // the raw rock far below is never near
    const d = chunkDist(e, cam);
    if (d < P.lod0R + 16 && !e.lod0 && !e.queued) { e.queued = true; e.gen = buildHeightfield(sliceSpec(wallSegmentSpec(e.side, e.seg, 0, records), e.y0, e.y1)); buildQueue.push(e); }
    const near = d < SEEKER_SHADOW_R;
    const want0 = d < P.lod0R && !!e.lod0;
    if (e.lod0 && e.lod0.visible !== want0) {
      // the camera (layer 0) sees one LOD; LOD1 stays visible to the sun shadow camera either way
      e.lod0.visible = want0; if (want0) e.lod1.layers.disable(0); else e.lod1.layers.enable(0); changed = true; lodSwaps++;
    }
    const lod0On = !!e.lod0 && e.lod0.visible;
    const set = (m: THREE.Mesh | null, on: boolean) => { if (m) { if (on) m.layers.enable(SEEKER_CAST); else m.layers.disable(SEEKER_CAST); } };
    set(e.lod1, near && !lod0On); set(e.lod0, near && lod0On);
  }
  buildQueue.sort((a, b) => chunkDist(a, cam) - chunkDist(b, cam));
  updateDebris(cam);
  return changed;
}
function pumpBuild(budgetMs: number) {
  const t0 = performance.now();
  while (buildQueue.length && performance.now() - t0 < budgetMs) {
    const e = buildQueue[0];
    const r = e.gen!.next();
    if (r.done) { buildQueue.shift(); finishLod0(e, r.value); }
  }
}
function flushBuild() { while (buildQueue.length) pumpBuild(1e9); }

// ---------------------------------------------------------------- dust
const dust = makeDust(PROFILES.high.dust);
scene.add(dust.points);

// ---------------------------------------------------------------- post
let composer: EffectComposer, atmo: AtmospherePass, bloom: UnrealBloomPass, grain: ShaderPass, outPass: OutputPass;
function buildPost() {
  const w = innerWidth, h = innerHeight;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: P.msaa, depthTexture: new THREE.DepthTexture(w, h) });
  composer = new EffectComposer(renderer, rt);
  // the composer clones rt, and a cloned DepthTexture shares its GL source: without MSAA (low profile) the
  // atmosphere pass would then sample the depth texture attached to the framebuffer it writes (a feedback
  // loop, black frame). Give the second target its own depth texture.
  composer.renderTarget2.depthTexture = new THREE.DepthTexture(w, h);
  composer.addPass(new RenderPass(scene, camera));
  atmo = new AtmospherePass(camera, maps.noise);
  composer.addPass(atmo);
  bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.3, 0.55, 1.05);
  bloom.enabled = P.bloom;
  composer.addPass(bloom);
  outPass = new OutputPass();
  composer.addPass(outPass);
  grain = new ShaderPass(GrainShader);
  composer.addPass(grain);
}
let dpr = Math.min(devicePixelRatio, P.dprMax);
function resize() {
  const w = innerWidth, h = innerHeight;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  renderer.domElement.style.width = `${w}px`; renderer.domElement.style.height = `${h}px`;
  composer.setPixelRatio(dpr); composer.setSize(w, h);
  atmo.setSize(Math.round(w * dpr), Math.round(h * dpr));
  dust.material.uniforms.uPx.value = dpr * h / 900;
}

/** Switch quality without reloading: render targets, shadows, passes and budgets change between two frames. */
function applyProfile(name: ProfileName) {
  profileName = name; P = PROFILES[name]; atmo?.reset();
  try { localStorage.setItem('strata-s3-q', name); } catch { /* private mode */ }
  dpr = Math.min(devicePixelRatio, P.dprMax);
  for (const t of [composer.renderTarget1, composer.renderTarget2]) { if (t.samples !== P.msaa) { t.samples = P.msaa; t.dispose(); } }
  bloom.enabled = P.bloom;
  grain.uniforms.uGrain.value = P.grain;
  atmo.march.uniforms.uSteps.value = P.steps;
  atmo.comp.uniforms.uSSR.value = P.ssr ? 1 : 0;
  if (seeker.light.shadow.mapSize.x !== P.seekerMap) { seeker.light.shadow.mapSize.set(P.seekerMap, P.seekerMap); seeker.light.shadow.map?.dispose(); seeker.light.shadow.map = null; }
  if (sun.shadow.mapSize.x !== P.sunMap) { sun.shadow.mapSize.set(P.sunMap, P.sunMap); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  sun.shadow.needsUpdate = true;
  bounces.forEach((b) => (b.visible = P.bounce));
  // sub-centimetre metal (bolts, plates, pins) is below a pixel at phone resolutions: Low skips it
  for (const n of ['bolts', 'plates', 'pins']) { const o = scene.getObjectByName(n); if (o) o.visible = profileName === 'high'; }
  hemi.intensity = P.bounce ? 0.6 : 0.78;
  dust.points.geometry.setDrawRange(0, P.dust);
  resize();
  document.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === name)));
}

// ---------------------------------------------------------------- camera, input, state
const timeline = new CameraTimeline(S3_KEYS);
const rig = new CameraRig(camera, timeline);
rig.capture = CAPTURE;
const spacer = document.getElementById('spacer')!;
const scroll = new ScrollController(spacer, 16);
scroll.capture = CAPTURE;
const pointer = new PointerController(document.body);
pointer.capture = CAPTURE;
pointer.raw.x = 0.18; pointer.raw.y = -0.05;
const fsm = new InteractionFSM();
const seeker = new SeekerLight(scene, camera, colliders);
seeker.capture = CAPTURE;
seeker.light.castShadow = true; // the beam cookie needs the shadow camera
seeker.light.shadow.camera.layers.set(SEEKER_CAST);
const portrait = () => innerHeight > innerWidth * 1.05;

const panel = document.getElementById('panel')!;
const showPanel = (on: boolean, r?: RecordInfo) => {
  if (on && r) {
    (panel.querySelector('.t') as HTMLElement).textContent = fsm.current?.title ?? '';
    (panel.querySelector('.m') as HTMLElement).textContent = fsm.current?.meta ?? '';
    (panel.querySelector('.b') as HTMLElement).textContent = fsm.current?.body ?? '';
  }
  panel.classList.toggle('on', on);
};
let focusRec: RecordInfo | null = null;
fsm.onEnterFocus = (t) => {
  scroll.lock();
  rig.focus.pos.set(...t.pos); rig.focus.target.set(...t.target); rig.focus.fov = t.fov;
  focusRec = records[Number(t.id.slice(4))];
  state.selected = focusRec.id;
};
fsm.onFocused = () => showPanel(true, focusRec ?? undefined);
fsm.onExitStart = () => { showPanel(false); state.selected = -1; };
fsm.onExited = () => { scroll.unlock(); focusRec = null; };
scroll.onLockedIntent = (a) => { if (a > 260) fsm.exit(); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') fsm.exit(); });
document.getElementById('close')!.addEventListener('click', () => fsm.exit());
document.addEventListener('visibilitychange', () => { if (document.hidden) fsm.snap(); });

const ray = new THREE.Raycaster();
function recordAtNDC(x: number, y: number) {
  ray.setFromCamera(new THREE.Vector2(x, y), camera);
  const r = rayBoxes(colliders, ray.ray.origin, ray.ray.direction, 200);
  return state.pick(ray.ray, 14, r.t, r.box?.name ?? '');
}
let scrollSpeed = 0;
function select(x: number, y: number): string {
  const r = recordAtNDC(x, y);
  if (!r) return 'none';
  return fsm.request(state.focusFor(r, portrait()), scrollSpeed);
}
let downAt: { x: number; y: number } | null = null;
addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !(e.target as HTMLElement).closest('#ui')) downAt = { x: e.clientX, y: e.clientY }; });
addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'mouse' || !downAt) return;
  const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y); downAt = null;
  if (moved < 6) select((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});
pointer.onTap = (cx, cy) => select((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);

// UI
document.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.addEventListener('click', () => applyProfile(b.dataset.q as ProfileName)));
const exploreBtn = document.getElementById('explore') as HTMLButtonElement;
exploreBtn.hidden = !touch;
exploreBtn.addEventListener('click', () => { pointer.setExplore(!pointer.exploreMode); exploreBtn.setAttribute('aria-pressed', String(pointer.exploreMode)); });
const chapterEl = document.getElementById('chapter')!;
const railEl = document.getElementById('rail-fill') as HTMLElement;
const statsEl = document.getElementById('stats')!;
statsEl.hidden = !params.has('stats');
let lastChapter = '';

// ---------------------------------------------------------------- frame
let time = 0, pPrev = 0, frame = 0, freezeAtmo = false;
let ftAvg = 16, dprCooldown = 0;
const camPos = new THREE.Vector3();
const lastSeekerDir = new THREE.Vector3(), lastSeekerPos = new THREE.Vector3();
function update(dt: number) {
  time += dt; frame++;
  scroll.update(dt);
  scrollSpeed = Math.abs(scroll.p - pPrev) / Math.max(dt, 1e-3); pPrev = scroll.p;
  pointer.update(dt, time);
  fsm.tick(dt, scrollSpeed, false, false);
  rig.focusWeight = fsm.weight;
  rig.pointerWeight = pointer.hasMouse ? (fsm.focusing ? 0.25 : 1) : 0;
  rig.update(dt, scroll.p, portrait(), pointer.smooth);
  camera.updateMatrixWorld();
  camPos.copy(camera.position);
  seeker.update(dt, pointer.smooth, fsm.focusing);
  // Low: the Seeker shadow map renders every other frame while the lamp is steady, every frame while it moves
  {
    const sh = seeker.light.shadow, moved = seeker.dir.angleTo(lastSeekerDir) > 0.004 || camPos.distanceToSquared(lastSeekerPos) > 1e-4;
    sh.autoUpdate = profileName === 'high';
    if (!sh.autoUpdate) sh.needsUpdate = moved || frame % 2 === 0 || !sh.map; // a fresh (resized) map is always rendered
    lastSeekerDir.copy(seeker.dir); lastSeekerPos.copy(camPos);
  }
  state.update(dt, seeker, CAPTURE && dt === 0);
  // a touch of real light from the selected record into its niche
  if (focusRec) recLamp.position.copy(focusRec.center).addScaledVector(focusRec.normal, 0.35);
  recLamp.intensity = 0.6 * state.selT;
  updateGlowLamps(camPos);
  // LOD streaming and sun shadow refresh when detail swaps in
  updateLod(camPos); // LOD swaps no longer touch the sun map (see SUN_CAST)
  pumpBuild(CAPTURE ? 1e9 : P.buildMs);
  // uniforms
  rock.uniforms.uTime.value = time;
  const spotCol = new THREE.Color().copy(seeker.light.color).multiplyScalar(seeker.effIntensity * 0.0024);
  const am = atmo.march.uniforms;
  am.uTime.value = time; am.uSpotPos.value.copy(seeker.light.position); am.uSpotDir.value.copy(seeker.dir);
  am.uSpotAngle.value = seeker.light.angle; am.uSpotCol.value.copy(spotCol);
  am.uSunDir.value.copy(sunDir); am.uSunCol.value.copy(sun.color).multiplyScalar(SHAFT);
  if (sun.shadow.map && !freezeAtmo) { am.tShadow.value = sun.shadow.map.texture; am.uShadowMat.value.copy(sun.shadow.matrix); am.uShadowOn.value = 1; }
  const du = dust.material.uniforms;
  du.uCam.value.copy(camPos); du.uTime.value = time;
  du.uSpotPos.value.copy(seeker.light.position); du.uSpotDir.value.copy(seeker.dir); du.uSpotAngle.value = seeker.light.angle;
  du.uSpotCol.value.copy(seeker.light.color).multiplyScalar(seeker.effIntensity * 0.012);
  if (sun.shadow.map) { du.tShadow.value = sun.shadow.map.texture; du.uShadowMat.value.copy(sun.shadow.matrix); du.uShadowOn.value = 1; du.uSunCol.value.copy(sun.color).multiplyScalar(0.5); }
  grain.uniforms.uTime.value = time;
  // UI
  railEl.style.transform = `scaleY(${scroll.p.toFixed(4)})`;
  let ch = CHAPTERS[0].label; for (const c of CHAPTERS) if (scroll.p >= c.p - 0.02) ch = c.label;
  if (ch !== lastChapter) { lastChapter = ch; chapterEl.classList.remove('on'); void chapterEl.offsetWidth; chapterEl.textContent = ch; chapterEl.classList.add('on'); }
  // hover cursor (mouse only)
  if (pointer.hasMouse && frame % 3 === 0 && !fsm.focusing) document.body.style.cursor = recordAtNDC(pointer.raw.x, pointer.raw.y) ? 'pointer' : '';
}
function render() {
  renderer.info.reset();
  composer.render();
}
function loop(now: number) {
  const dt = Math.min(0.1, (now - (loop as any).last || 16) / 1000); (loop as any).last = now;
  update(dt); render();
  // adaptive resolution: keep frame time near budget
  ftAvg += (dt * 1000 - ftAvg) * 0.05; dprCooldown -= dt;
  const budget = profileName === 'high' ? 1000 / 55 : 1000 / 32;
  if (dprCooldown <= 0 && time > 3) {
    if (ftAvg > budget * 1.2 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.15); resize(); dprCooldown = 2; }
    else if (ftAvg < budget * 0.7 && dpr < Math.min(devicePixelRatio, P.dprMax) - 0.01) { dpr = Math.min(Math.min(devicePixelRatio, P.dprMax), dpr + 0.15); resize(); dprCooldown = 3; }
  }
  if (!statsEl.hidden && frame % 15 === 0) statsEl.textContent = statsText();
  requestAnimationFrame(loop);
}
function statsText() {
  const i = renderer.info;
  return `${profileName} · dpr ${dpr.toFixed(2)} · ${ftAvg.toFixed(1)} ms · calls ${i.render.calls} · tris ${(i.render.triangles / 1000).toFixed(0)}k · lod0 ${segs.filter((s) => s.lod0?.visible).length}/${segs.length} · glow ${state.activeCount}`;
}

// ---------------------------------------------------------------- test API (capture mode steps only through this)
function pathReport(step = 0.002) {
  const out = { minClear: Infinity, minAt: 0, minName: '', maxTurnPer1: 0, maxTurnAt: 0, minClearPortrait: Infinity, maxTurnPer1Portrait: 0, maxTurnAtPortrait: 0, samples: 0 };
  const pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 50 };
  const prevDir = new THREE.Vector3(), prevDirP = new THREE.Vector3(); let has = false;
  for (let p = 0; p <= 1.00001; p += step) {
    timeline.sample(p, false, pose);
    const d = distToBoxes(colliders, pose.pos);
    if (d.d < out.minClear) { out.minClear = d.d; out.minAt = p; out.minName = d.name; }
    const dir = pose.target.clone().sub(pose.pos).normalize();
    if (has) { const turn = THREE.MathUtils.radToDeg(dir.angleTo(prevDir)) * (0.01 / step); if (turn > out.maxTurnPer1) { out.maxTurnPer1 = turn; out.maxTurnAt = p; } }
    timeline.sample(p, true, pose);
    out.minClearPortrait = Math.min(out.minClearPortrait, distToBoxes(colliders, pose.pos).d);
    const dirP = pose.target.clone().sub(pose.pos).normalize();
    if (has) { const turn = THREE.MathUtils.radToDeg(dirP.angleTo(prevDirP)) * (0.01 / step); if (turn > out.maxTurnPer1Portrait) { out.maxTurnPer1Portrait = turn; out.maxTurnAtPortrait = p; } }
    prevDir.copy(dir); prevDirP.copy(dirP); has = true;
    out.samples++;
  }
  return out;
}
/** Every record the path passes within reach: is the approach pose clear, and can it see its record? */
function focusReport() {
  const pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 50 };
  const reach = new Set<number>();
  for (let p = 0; p <= 1; p += 0.005) { timeline.sample(p, false, pose); for (const r of records) if (r.kind !== 1 && r.center.distanceTo(pose.pos) < 6) reach.add(r.id); }
  let worst = Infinity, worstId = -1, blocked = 0;
  for (const id of reach) {
    for (const port of [false, true]) {
      const t = state.focusFor(records[id], port);
      const pos = new THREE.Vector3(...t.pos), tgt = new THREE.Vector3(...t.target);
      const d = distToBoxes(colliders.filter((b) => !b.name.startsWith('wall')), pos).d;
      if (d < worst) { worst = d; worstId = id; }
      const dir = tgt.clone().sub(pos); const L = dir.length(); dir.normalize();
      const hit = rayBoxes(colliders.filter((b) => !b.name.startsWith('wall')), pos, dir, L);
      if (hit.box) blocked++;
    }
  }
  return { recordsInReach: reach.size, minClearFromStructures: worst, worstId, blockedSightLines: blocked };
}
function meanLuma() {
  const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
  const px = new Uint8Array(4 * 64 * 64);
  let s = 0, n = 0;
  for (const [fx, fy] of [[0.25, 0.25], [0.5, 0.5], [0.75, 0.6]]) {
    gl.readPixels(Math.floor(w * fx) - 32, Math.floor(h * fy) - 32, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, px);
    for (let i = 0; i < px.length; i += 4) { s += px[i] * 0.2126 + px[i + 1] * 0.7152 + px[i + 2] * 0.0722; n++; }
  }
  return s / n;
}
const api = {
  ready: false, records, colliders, timings,
  setProgress(p: number) { scroll.scrollToProgress(p); scroll.p = p; scroll.raw = p; pPrev = p; },
  step(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) { update(dt); render(); } return api.state(); },
  aim(x: number, y: number) { pointer.raw.x = x; pointer.raw.y = y; pointer.smooth.x = x; pointer.smooth.y = y; pointer.lastInput = performance.now(); },
  select, exit: () => fsm.exit(),
  selectRecord(id: number) { return fsm.request(state.focusFor(records[id], portrait()), 0); },
  state: () => ({ fsm: fsm.state, weight: +fsm.weight.toFixed(3), p: +scroll.p.toFixed(4), selected: state.selected, selT: state.selT, glowing: state.activeCount, profile: profileName, dpr, lod0Visible: segs.filter((s) => s.lod0?.visible).length, lod0Built: segs.filter((s) => s.lod0).length, queue: buildQueue.length, locked: scroll.locked, scrollY: scrollY }),
  level: (id: number) => state.level[id],
  camera: () => ({ pos: camera.position.toArray().map((v) => +v.toFixed(3)), dir: camera.getWorldDirection(new THREE.Vector3()).toArray().map((v) => +v.toFixed(3)), fov: +camera.fov.toFixed(2) }),
  seeker: () => ({ hit: seeker.hit.toArray().map((v) => +v.toFixed(2)), hitName: seeker.hitName, intensity: +seeker.effIntensity.toFixed(1) }),
  pathReport, focusReport, meanLuma, flushBuild,
  /** Seeker shadow casters in its frustum this frame: name → triangles */
  seekerCasters(main = false) {
    const cam: THREE.Camera = main ? camera : seeker.light.shadow.camera, fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const out: Record<string, number> = {};
    scene.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || !m.visible || (!main && !m.castShadow) || !m.layers.test(cam.layers)) return; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); if (m.frustumCulled && !fr.intersectsObject(m)) return;
      const t = (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 * ((m as THREE.InstancedMesh).count ?? 1); const k = m.name.replace(/-\d+-\d+-lod/, '-lod'); out[k] = (out[k] ?? 0) + Math.round(t); });
    return out;
  },
  /** draw calls and triangles per frame, split into shadow passes and everything else (renders one frame) */
  passReport(sunToo = false, seekerToo = false) {
    if (seekerToo) seeker.light.shadow.needsUpdate = true;
    const sm = renderer.shadowMap as any, info = renderer.info;
    const orig = sm.render; let sc = 0, st = 0;
    sm.render = function (...a: any[]) { const c0 = info.render.calls, t0 = info.render.triangles; orig.apply(this, a); sc += info.render.calls - c0; st += info.render.triangles - t0; };
    info.autoReset = false; info.reset();
    if (sunToo) sun.shadow.needsUpdate = true;
    render();
    const out = { totalCalls: info.render.calls, totalTris: info.render.triangles, shadowCalls: sc, shadowTris: st, mainCalls: info.render.calls - sc, mainTris: info.render.triangles - st, sunIncluded: sunToo };
    info.autoReset = true; sm.render = orig;
    return out;
  },
  pose(pos: number[] | null, target?: number[], fov = 50) { rig.override = pos ? { pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target!), fov } : null; atmo.reset(); },
  quality: (q: ProfileName) => applyProfile(q),
  setSeeker: (on: boolean) => { seeker.enabled = on; },
  debug: (o: { dust?: boolean; atmo?: boolean; nrm?: number; bloom?: boolean; u?: Record<string, number>; freeze?: boolean; sun?: number; hemi?: number; taa?: number; rk?: Record<string, number>; cu?: Record<string, number> }) => {
    if (o.rk) for (const k in o.rk) (rock.uniforms as any)[k].value = o.rk[k];
    if (o.sun !== undefined) sun.intensity = o.sun;
    if (o.hemi !== undefined) hemi.intensity = o.hemi;
    if (o.dust !== undefined) dust.points.visible = o.dust;
    if (o.atmo !== undefined) atmo.enabled = o.atmo;
    if (o.taa !== undefined) { atmo.temporal = o.taa; atmo.reset(); }
    if (o.nrm !== undefined) rock.uniforms.uNrmStrength.value = o.nrm;
    if (o.bloom !== undefined) bloom.enabled = o.bloom;
    if (o.u) for (const k in o.u) (atmo.march.uniforms as any)[k].value = o.u[k];
    if (o.cu) for (const k in o.cu) (atmo.comp.uniforms as any)[k].value = o.cu[k];
    if (o.freeze !== undefined) freezeAtmo = o.freeze;
  },
  project(id: number) { const v = records[id].center.clone().project(camera); return { x: v.x, y: v.y, z: v.z }; },
  recordAt: (x: number, y: number) => recordAtNDC(x, y)?.id ?? -1,
  stats: () => {
    const i = renderer.info;
    let tris = 0, lod0 = 0;
    scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.geometry.index) tris += (m.geometry.index.count / 3) * ((o as THREE.InstancedMesh).count ?? 1); });
    segs.forEach((s) => { if (s.lod0) lod0 += s.lod0.geometry.index!.count / 3; });
    return { calls: i.render.calls, trianglesDrawn: i.render.triangles, geometries: i.memory.geometries, textures: i.memory.textures, sceneTrisAllLods: tris, lod0Tris: lod0, programs: (i.programs ?? []).length, timings, aoBake: { on: aoBake.stats.on, applied: aoBake.stats.applied, missing: aoBake.stats.missing.length }, rockSet: rockSet.kind, debris: debrisInfo, records: records.length, afterglow: AFTERGLOW, profile: profileName, dpr, buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight] };
  },
};
(window as any).__s3 = api;

// ---------------------------------------------------------------- start
(async () => {
  setLoad(0.04, 'stone textures…'); await nextFrame();
  await aoBake.ready;
  await buildWorld();
  buildPost();
  applyProfile(profileName);
  addEventListener('resize', () => { if (!CAPTURE) resize(); });
  await rockSet.ready;
  setLoad(0.82, 'compiling shaders…'); await nextFrame();
  const p0 = CAPTURE ? 0 : scroll.raw;
  rig.update(0, p0, portrait(), pointer.smooth); camera.updateMatrixWorld();
  try { await renderer.compileAsync(scene, camera); } catch { /* older drivers: compile on first frame */ }
  update(0); render();
  setLoad(1, ''); loadEl.classList.add('done'); document.documentElement.classList.add('ready');
  api.ready = true;
  if (!CAPTURE) requestAnimationFrame(loop);
})();
void ui;
