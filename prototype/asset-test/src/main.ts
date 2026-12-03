import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { makeRockMaps, makeEngravingAtlas } from './textures';
import { MOD, rockModuleGeometry, slabGeometry, rimGeometry, chamferBox, triCount } from './module';
import { makeRockMaterial, makeSlabMaterial, makeBronzeMaterial } from './materials';
import './style.css';

const params = new URLSearchParams(location.search);
const CAPTURE = params.has('capture');
type Quality = 'high' | 'low';
let quality: Quality = (params.get('q') as Quality) || (matchMedia('(pointer: coarse)').matches ? 'low' : 'high');

// ---------- renderer ----------
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
const app = document.getElementById('app')!;
if (!gl) {
  app.innerHTML = '<p class="nogl">This test needs WebGL 2, which this browser has turned off.</p>';
  throw new Error('WebGL 2 unavailable');
}
app.appendChild(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const maxDpr = () => (quality === 'high' ? Math.min(devicePixelRatio, 2) : Math.min(devicePixelRatio, 1.25));
let dpr = maxDpr();

const scene = new THREE.Scene();
const FOG = new THREE.Color(0x1a1c1f);
scene.background = FOG.clone();
scene.fog = new THREE.FogExp2(FOG.getHex(), 0.022);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 300);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.05;

// ---------- procedural textures (generated at load, our own) ----------
const rockMaps = makeRockMaps(quality === 'high' ? 1024 : 512);
const eng = makeEngravingAtlas(quality === 'high' ? 1024 : 512, 4);

// ---------- materials ----------
const rock = makeRockMaterial(rockMaps);
const slab = makeSlabMaterial(eng, rockMaps);
const bronze = makeBronzeMaterial(rockMaps);
const alloy = new THREE.MeshStandardMaterial({ color: 0xc9c6bf, metalness: 1, roughness: 0.32 });

// ---------- layout: two carved walls meeting at an angle ----------
interface Wall { origin: THREE.Vector3; yaw: number; cols: number; rows: number }
const BASE = 1.2; // plinth height under the first row
const walls: Wall[] = [
  { origin: new THREE.Vector3(-14.4, 0, 0), yaw: 0, cols: 12, rows: 5 },
  { origin: new THREE.Vector3(14.4, 0, 0), yaw: -0.85, cols: 6, rows: 5 },
];
const modMats: THREE.Matrix4[] = [];
const slabMats: THREE.Matrix4[] = [];
const slabNormals: THREE.Vector3[] = [];
const slabCenters: THREE.Vector3[] = [];
const pierMats: THREE.Matrix4[] = [];
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (const w of walls) {
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), w.yaw);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
  const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
  for (let r = 0; r < w.rows; r++) for (let c = 0; c < w.cols; c++) {
    const p = w.origin.clone().addScaledVector(right, (c + 0.5) * MOD.w).setY(BASE + (r + 0.5) * MOD.h);
    modMats.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)));
    if (rnd() < 0.08) continue; // an empty niche now and then: the archive is not complete
    const tilt = (rnd() - 0.5) * 0.05, push = (rnd() - 0.5) * 0.06;
    const sp = p.clone().add(new THREE.Vector3(0, MOD.ny, 0)).addScaledVector(fwd, -MOD.depth + MOD.slab.d / 2 + 0.16 + push);
    const sq = q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, (rnd() - 0.5) * 0.03, 0)));
    slabMats.push(new THREE.Matrix4().compose(sp, sq, new THREE.Vector3(1, 1, 1)));
    slabNormals.push(fwd.clone());
    slabCenters.push(sp.clone().addScaledVector(fwd, MOD.slab.d / 2));
  }
  // monolithic piers every 4 modules: vertical rhythm and a silhouette in front of the face
  for (let c = 0; c <= w.cols; c += 4) {
    const h = BASE + w.rows * MOD.h + 1.0;
    const p = w.origin.clone().addScaledVector(right, c * MOD.w).addScaledVector(fwd, 0.3).setY(h / 2);
    pierMats.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)));
  }
}

function instanced(geo: THREE.BufferGeometry, mat: THREE.Material, list: THREE.Matrix4[], name: string) {
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((x, i) => m.setMatrixAt(i, x));
  m.instanceMatrix.needsUpdate = true;
  m.castShadow = m.receiveShadow = true;
  m.name = name;
  m.computeBoundingSphere();
  scene.add(m);
  return m;
}

const modGeo = rockModuleGeometry();
const slabGeo = slabGeometry();
const rimGeo = rimGeometry();
const pierGeo = chamferBox(0.9, BASE + 5 * MOD.h + 1.0, 0.7, 0.05);
const nS = slabMats.length;
const exposure = new Float32Array(nS), selected = new Float32Array(nS), variant = new Float32Array(nS);
for (let i = 0; i < nS; i++) variant[i] = Math.floor(rnd() * 4);
const aExposure = new THREE.InstancedBufferAttribute(exposure, 1).setUsage(THREE.DynamicDrawUsage);
const aSelected = new THREE.InstancedBufferAttribute(selected, 1).setUsage(THREE.DynamicDrawUsage);
slabGeo.setAttribute('aExposure', aExposure);
slabGeo.setAttribute('aSelected', aSelected);
slabGeo.setAttribute('aVariant', new THREE.InstancedBufferAttribute(variant, 1));

const modMesh = instanced(modGeo, rock.material, modMats, 'rock modules');
const slabMesh = instanced(slabGeo, slab.material, slabMats, 'record slabs');
const rimMats = slabMats.map((m) => m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.02)));
instanced(rimGeo, bronze.material, rimMats, 'bronze rims');
const pierMesh = instanced(pierGeo, rock.material, pierMats, 'piers');

// plinths, cornice mass above, floor, walkway with an alloy rail (one mesh each)
function block(w: number, h: number, d: number, pos: THREE.Vector3, yaw = 0, mat: THREE.Material = rock.material) {
  const m = new THREE.Mesh(chamferBox(w, h, d, 0.04), mat);
  m.position.copy(pos); m.rotation.y = yaw; m.castShadow = m.receiveShadow = true;
  scene.add(m); return m;
}
const statics: THREE.Mesh[] = [];
for (const w of walls) {
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), w.yaw);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(q), fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
  const len = w.cols * MOD.w;
  const mid = w.origin.clone().addScaledVector(right, len / 2);
  statics.push(block(len, BASE, 1.2, mid.clone().addScaledVector(fwd, -0.4).setY(BASE / 2), w.yaw));
  const topY = BASE + w.rows * MOD.h;
  statics.push(block(len, 6, 3, mid.clone().addScaledVector(fwd, -1.5).setY(topY + 3), w.yaw));
  statics.push(block(len, 6, 1.6, mid.clone().addScaledVector(fwd, -1.6).setY(topY / 2), w.yaw)); // back fill behind niches
}
statics.push(block(70, 1, 40, new THREE.Vector3(0, -0.5, 10)));
const walk = new THREE.Group();
{
  const z = 3.6, x0 = -16, x1 = 12;
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, x1 - x0, 10), alloy);
  rail.rotation.z = Math.PI / 2; rail.position.set((x0 + x1) / 2, 1.05, z); walk.add(rail);
  const rail2 = rail.clone(); rail2.position.y = 0.55; walk.add(rail2);
  const postGeo = new THREE.BoxGeometry(0.05, 1.05, 0.05);
  const posts = new THREE.InstancedMesh(postGeo, alloy, Math.floor((x1 - x0) / 2) + 1);
  for (let i = 0; i < posts.count; i++) posts.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x0 + i * 2, 0.525, z));
  walk.add(posts);
  walk.traverse((o) => { o.castShadow = true; });
  scene.add(walk);
}

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0x7d8a9c, 0x221f1b, 0.10);
scene.add(hemi);
const slot = new THREE.DirectionalLight(0xa9bcd6, 0.22); // cold light from a high slot, upper left
slot.position.set(-30, 40, 25); slot.target.position.set(0, 4, 0);
slot.castShadow = true; slot.shadow.mapSize.set(1024, 1024);
Object.assign(slot.shadow.camera, { left: -26, right: 26, top: 18, bottom: -6, near: 1, far: 120 });
slot.shadow.bias = -0.0005;
scene.add(slot, slot.target);

const SEEK = { intensity: 170, angle: 0.30, distance: 45, calib: 6, afterglow: 1.7 };
const seeker = new THREE.SpotLight(0xffc68e, SEEK.intensity, SEEK.distance, SEEK.angle, 0.55, 2);
seeker.castShadow = true; seeker.shadow.bias = -0.0004; seeker.shadow.normalBias = 0.02;
scene.add(seeker, seeker.target);
let seekerOn = true;
const aim = new THREE.Vector3(0, 5, 0), aimGoal = aim.clone();

// ---------- post ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.45, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grain = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uAmount: { value: 0.035 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uAmount; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      float n = h(vUv * 1000.0 + uTime) - 0.5;
      float v = smoothstep(1.15, 0.35, length(vUv - 0.5));
      gl_FragColor = vec4(c.rgb * mix(0.82, 1.0, v) + n * uAmount, c.a); }`,
});
composer.addPass(grain);
let postOn = true;

// ---------- camera views ----------
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = !CAPTURE;
controls.maxDistance = 40; controls.minDistance = 1.2;
controls.maxPolarAngle = Math.PI * 0.62;
const VIEWS: Record<string, { pos: [number, number, number]; tgt: [number, number, number]; mPos?: [number, number, number] }> = {
  wide: { pos: [-10, 3.0, 15], tgt: [1.5, 5.2, 0], mPos: [-6, 3.2, 21] },
  close: { pos: [2.6, 4.0, 4.8], tgt: [1.2, 5.0, 0], mPos: [1.6, 4.4, 6.4] },
  grazing: { pos: [-13.5, 1.7, 2.6], tgt: [-1, 5.6, 0], mPos: [-13, 1.7, 4.6] },
  corner: { pos: [9, 2.2, 9], tgt: [15.5, 5.4, -1.5], mPos: [8, 2.4, 12] },
};
let viewName = params.get('view') || 'close';
function setView(n: string) {
  const v = VIEWS[n] || VIEWS.close; viewName = n;
  const portrait = innerWidth / innerHeight < 0.9;
  camera.position.set(...((portrait && v.mPos) || v.pos));
  controls.target.set(...v.tgt);
  controls.update();
}

// ---------- seeker update ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2(0.15, 0.1);
let pointerAim = !CAPTURE;
const camOff = new THREE.Vector3(0.45, -0.38, 0.1);
function placeSeeker() {
  seeker.position.copy(camOff).applyMatrix4(camera.matrixWorld);
  seeker.target.position.copy(aim);
  const d = seeker.position.distanceTo(aim);
  seeker.intensity = seekerOn ? SEEK.intensity * THREE.MathUtils.clamp((d / SEEK.calib) ** 2, 0.15, 1) * (d < SEEK.calib ? 1 : 1) : 0;
}
const tmp = new THREE.Vector3();
function updateExposure(dt: number) {
  const lp = seeker.position, ld = tmp.copy(seeker.target.position).sub(lp).normalize();
  const cosCone = Math.cos(SEEK.angle), decay = dt / SEEK.afterglow, rise = Math.min(1, dt * 8);
  let awake = 0;
  for (let i = 0; i < nS; i++) {
    const c = slabCenters[i], n = slabNormals[i];
    const vx = c.x - lp.x, vy = c.y - lp.y, vz = c.z - lp.z, d = Math.hypot(vx, vy, vz);
    let target = 0;
    if (seekerOn && d < SEEK.distance) {
      const cos = (vx * ld.x + vy * ld.y + vz * ld.z) / d;
      const facing = -(vx * n.x + vy * n.y + vz * n.z) / d;
      if (cos > cosCone && facing > 0.05) target = Math.min(1, Math.sqrt((cos - cosCone) / (1 - cosCone)) * (1 - d / SEEK.distance) * 1.8 * facing);
    }
    let v = exposure[i];
    v = target > v ? v + (target - v) * rise : Math.max(target, v - decay);
    exposure[i] = v;
    if (v > 0.05) awake++;
  }
  aExposure.needsUpdate = true;
  return awake;
}

// ---------- interaction ----------
let selectedIdx = -1;
function select(i: number) {
  if (selectedIdx >= 0) selected[selectedIdx] = 0;
  selectedIdx = i === selectedIdx ? -1 : i;
  if (selectedIdx >= 0) selected[selectedIdx] = 1;
  aSelected.needsUpdate = true;
}
const pickables = [modMesh, slabMesh, pierMesh, ...statics];
canvas.addEventListener('pointermove', (e) => {
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  if (pointerAim) {
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    if (hit) aimGoal.copy(hit.point);
    const s = ray.intersectObject(slabMesh, false)[0];
    canvas.style.cursor = s ? 'pointer' : 'grab';
  }
});
let downAt = 0;
canvas.addEventListener('pointerdown', () => { downAt = performance.now(); });
canvas.addEventListener('pointerup', (e) => {
  if (performance.now() - downAt > 250) return; // a drag orbits, a tap selects
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const s = ray.intersectObject(slabMesh, false)[0];
  if (s && s.instanceId !== undefined) select(s.instanceId);
});

// ---------- UI ----------
const ui = document.getElementById('ui')!;
ui.innerHTML = `
<div class="panel">
  <div class="title">STRATA · S3 record module · asset test</div>
  <div class="row">${Object.keys(VIEWS).map((v) => `<button data-view="${v}">${v}</button>`).join('')}</div>
  <div class="row">
    <button data-t="flat">Graybox / Asset</button>
    <button data-t="light">Seeker light</button>
    <button data-t="post">Post FX</button>
    <button data-t="q">Quality: <b id="qv"></b></button>
  </div>
  <div class="hint">Drag to orbit · move to aim the light · click a record to select it</div>
  <pre id="stats"></pre>
</div>`;
ui.querySelectorAll<HTMLButtonElement>('button[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view!)));
let flat = false;
function setFlat(f: boolean) { flat = f; rock.uniforms.uFlat.value = slab.uniforms.uFlat.value = bronze.uniforms.uFlat.value = f ? 1 : 0; }
ui.querySelector('[data-t=flat]')!.addEventListener('click', () => setFlat(!flat));
ui.querySelector('[data-t=light]')!.addEventListener('click', () => { seekerOn = !seekerOn; });
ui.querySelector('[data-t=post]')!.addEventListener('click', () => { postOn = !postOn; });
ui.querySelector('[data-t=q]')!.addEventListener('click', () => {
  const u = new URL(location.href); u.searchParams.set('q', quality === 'high' ? 'low' : 'high'); location.href = u.toString();
});
document.getElementById('qv')!.textContent = quality;
const statsEl = document.getElementById('stats')!;

function applyQuality() {
  seeker.shadow.mapSize.setScalar(quality === 'high' ? 1024 : 512);
  slot.castShadow = quality === 'high';
  postOn = quality === 'high';
}
applyQuality();

// ---------- resize, loop ----------
function resize() {
  renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth, innerHeight, false);
  composer.setPixelRatio(dpr);
  composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 0.9 ? 58 : 42;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();
setView(viewName);
if (params.has('sel')) select(Number(params.get('sel')));

const texMB = ((rockMaps.size ** 2 * 4 * 2) + (eng.normal.image.width * eng.normal.image.height * 4 * 2)) * 1.33 / 1048576;
let last = performance.now(), frames = 0, fpsT = last, fps = 0, slowFrames = 0, awake = 0, time = 0;
function frame(dt: number) {
  time += dt;
  controls.update();
  camera.updateMatrixWorld();
  aim.lerp(aimGoal, CAPTURE ? 1 : Math.min(1, dt * 10));
  placeSeeker();
  awake = updateExposure(dt);
  slab.uniforms.uTime.value = time;
  grain.uniforms.uTime.value = time % 10;
  renderer.info.reset();
  if (postOn) composer.render(dt); else renderer.render(scene, camera);
}
renderer.info.autoReset = false;
function loop(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  frame(dt);
  frames++;
  if (dt > 1 / 40) slowFrames++;
  if (now - fpsT > 1000) {
    fps = frames * 1000 / (now - fpsT); frames = 0; fpsT = now;
    // adaptive DPR: drop resolution in steps while frames are slow, recover slowly when fast
    if (!CAPTURE && slowFrames > 20 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.25); resize(); }
    else if (!CAPTURE && slowFrames === 0 && dpr < maxDpr() && fps > 55) { dpr = Math.min(maxDpr(), dpr + 0.25); resize(); }
    slowFrames = 0;
    statsEl.textContent = stats().text;
  }
  requestAnimationFrame(loop);
}
function stats() {
  const info = renderer.info.render;
  const tris = {
    module: triCount(modGeo), slab: triCount(slabGeo), rim: triCount(rimGeo), pier: triCount(pierGeo),
  };
  const o = {
    calls: info.calls, triangles: info.triangles,
    instances: { modules: modMats.length, slabs: nS, rims: nS, piers: pierMats.length },
    trisPerPiece: tris, awake, selected: selectedIdx, dpr, fps: Math.round(fps), quality, post: postOn,
    texMB: +texMB.toFixed(1), texGenMs: Math.round(rockMaps.ms + eng.ms), gpu: (gl as WebGL2RenderingContext).getParameter((gl as WebGL2RenderingContext).RENDERER),
  };
  const text = `draw calls ${o.calls} · triangles ${(o.triangles / 1000).toFixed(1)}k\n` +
    `instances: ${o.instances.modules} modules, ${nS} records, ${o.instances.piers} piers\n` +
    `per piece: module ${tris.module} · record ${tris.slab} · rim ${tris.rim} tris\n` +
    `awake ${awake} · selected ${selectedIdx}\n` +
    `fps ${o.fps} (this device) · DPR ${dpr} · ${quality}\n` +
    `textures ≈${o.texMB} MB GPU · generated in ${o.texGenMs} ms`;
  return { ...o, text };
}

// ---------- test hooks (deterministic capture) ----------
(window as any).__asset = {
  setView, select, setFlat,
  aim(x: number, y: number, z: number) { pointerAim = false; aimGoal.set(x, y, z); aim.set(x, y, z); },
  seeker(on: boolean) { seekerOn = on; },
  post(on: boolean) { postOn = on; },
  step(seconds: number, fps = 30) { const n = Math.round(seconds * fps); for (let i = 0; i < n; i++) frame(1 / fps); },
  scene, hemi, slot, seekerLight: seeker, renderer,
  render() { frame(0); },
  project(i: number) { const v = slabCenters[i].clone().project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
  stats, slabCenter(i: number) { return slabCenters[i].toArray(); },
  nearestSlab(x: number, y: number, z: number) {
    let b = -1, bd = 1e9; const p = new THREE.Vector3(x, y, z);
    slabCenters.forEach((c, i) => { const d = c.distanceTo(p); if (d < bd) { bd = d; b = i; } });
    return b;
  },
};
if (CAPTURE) frame(1 / 30); else requestAnimationFrame(loop);
