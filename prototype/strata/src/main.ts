import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import './style.css';
import { StrataTimeline } from './camera';
import { StrataAudio } from './audio';
import { CameraRig } from '@s3/engine/camera/CameraRig';
import { ScrollController } from '@s3/engine/input/ScrollController';
import { PointerController } from '@s3/engine/input/PointerController';
import { InteractionFSM, type FocusTarget } from '@s3/engine/state/InteractionFSM';
import { HALL, BRIDGES, buildRecords, buildColliders, rayBoxes, distToBoxes, type RecordInfo, type Box } from '@s3/world/layout';
import { makeRockMaps, loadRockSet } from '@s3/render/textures';
import { makeBedLuts } from '@s3/render/bedlut';
import { loadAoBake } from '@s3/render/aobake';
import { loadDebrisKit } from '@s3/render/debrisKit';
import { makeIronMaterial } from './ironmat';
import { makeRockMaterial, makeMetalMaterial, makeEnvironment } from '@s3/render/materials';
import { AtmospherePass, GrainShader } from '@s3/fx/atmosphere';
import { makeDust } from '@s3/fx/dust';
import { SeekerLight } from '@s3/seeker';
import { RecordState, AFTERGLOW } from '@s3/records';
import { KEYS, CHAPTERS } from './path';
import { S3World, SEEKER_CAST, SUN_CAST } from './scenes/s3';
import { buildUpper, figureGeometry } from './scenes/upper';
import { DOORS, buildDeep } from './scenes/deep';
import { buildVault, makeEnergyMaterial, SPINE } from './scenes/vault';
import { pickFacade, type ExtraRecord } from './world/facade';
import { beam, mergeMetal } from './world/geo';
import { V } from './world/geo';
import { UPPER, BOREX, VAULT, RANGES } from './world/zones';
import { KEYS as LIGHTKEYS, keyAt, keyFade, envAt, newEnv, makeSky, type KeyId } from './env';
import { recordTitle, recordMeta, recordBody } from '@s3/records';

// ---------------------------------------------------------------- setup
const params = new URLSearchParams(location.search);
const CAPTURE = params.has('capture');
if (CAPTURE) document.documentElement.classList.add('capture'); // headless capture: no backdrop blur (software GL stalls on it), no CSS transitions
const touch = matchMedia('(pointer: coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('reduced');
if (reduced) document.documentElement.classList.add('reduced');
type ProfileName = 'high' | 'medium' | 'low';
const PROFILES = {
  high: { ssr: true, dprMax: 1.75, msaa: 4, steps: 28, bloom: true, seekerMap: 1024, sunMap: 4096, dust: 7000, lod0R: 34, grain: 0.035, buildMs: 7, bounce: true, columns: 1 },
  // STEP 7: a balanced desktop / laptop profile (no SSR, 2x MSAA, 2K sun shadow, fewer march steps)
  medium: { ssr: false, dprMax: 1.5, msaa: 2, steps: 22, bloom: true, seekerMap: 1024, sunMap: 2048, dust: 4500, lod0R: 28, grain: 0.035, buildMs: 6, bounce: true, columns: 1 },
  low: { ssr: false, dprMax: 1.25, msaa: 0, steps: 16, bloom: false, seekerMap: 512, sunMap: 2048, dust: 2200, lod0R: 20, grain: 0.03, buildMs: 4, bounce: false, columns: 1 },
};
function storedProfile(): ProfileName | null { try { const v = localStorage.getItem('strata-q'); return v === 'high' || v === 'medium' || v === 'low' ? v : null; } catch { return null; } }
let profileName: ProfileName = (params.get('q') as ProfileName) || storedProfile() || (touch ? 'low' : 'high');
if (!(profileName in PROFILES)) profileName = 'high';
let P = PROFILES[profileName];

const loadEl = document.getElementById('load')!;
const loadBar = document.getElementById('load-bar') as HTMLElement;
const setLoad = (t: number, msg: string) => { loadBar.style.width = `${Math.round(t * 100)}%`; (document.getElementById('load-msg') as HTMLElement).textContent = msg; };
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

let renderer: THREE.WebGLRenderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: CAPTURE, stencil: false });
} catch (e) {
  loadEl.classList.add('fail');
  setLoad(0, 'WebGL is not available here. Run the site from a static server in a browser with WebGL 2 (see README).');
  throw e;
}
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.28;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;
document.getElementById('app')!.appendChild(renderer.domElement);
const gl = renderer.getContext();
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 1200);

// ---------------------------------------------------------------- world data (records: S3's 4032, then the strata outside it)
const s3Records = buildRecords();
const colliders: Box[] = buildColliders();
const upperB = buildUpper(s3Records.length);
const deepB = buildDeep(s3Records.length + upperB.records.length);
const vaultB = buildVault(s3Records.length + upperB.records.length + deepB.records.length);
const extra: ExtraRecord[] = [...upperB.records, ...deepB.records, ...vaultB.records];
const records: RecordInfo[] = [...s3Records, ...extra];
extra.forEach((r, i) => { if (r.id !== s3Records.length + i) throw new Error('record ids out of order'); });
colliders.push(...upperB.colliders, ...deepB.colliders);
// the Spine is one box for the Seeker (aim lands on it) and for clicks on the core
const SR = SPINE.r + 2.2;
const SPINE_BOX: Box = { min: V(BOREX.cx - SR, SPINE.y0 - 6, BOREX.cz - SR), max: V(BOREX.cx + SR, SPINE.y1 + 4, BOREX.cz + SR), name: 'wallSpine' };
colliders.push(SPINE_BOX);
const state = new RecordState(records);
const timings: Record<string, number> = {};
const tm = <T>(name: string, f: () => T): T => { const t0 = performance.now(); const r = f(); timings[name] = Math.round(performance.now() - t0); return r; };

// ---------------------------------------------------------------- materials
const maps = tm('textures', () => makeRockMaps(touch ? 512 : 1024));
const rockSet = loadRockSet(renderer, touch);
const bedLuts = makeBedLuts();
const aoBake = loadAoBake(!params.has('nobake'));
const debrisKit = loadDebrisKit(renderer, !params.has('nodebris'));
const rock = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
const boreMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
boreMat.uniforms.uDirScale.value = 0.5; boreMat.uniforms.uAmbScale.value = 1.0; boreMat.uniforms.uBore.value = 1; boreMat.uniforms.uShadowGate.value.set(-175, 0.85); // Bore floor: the shaft term follows the sun's shadow (lit crescent, not an even disc)
// S1/S2: the same sandstone a little colder and greyer; shaft top light from the open sky 200 m above
const upperMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
Object.assign(upperMat.uniforms, {});
upperMat.uniforms.uBore.value = 1; upperMat.uniforms.uShaftC.value.set(UPPER.cx, UPPER.cz); upperMat.uniforms.uShaftY.value.set(-40, 205); upperMat.uniforms.uDirY.value.set(-60, 110);
upperMat.uniforms.uShaftK.value = 1.9; upperMat.uniforms.uTint.value.setRGB(0.8, 0.77, 0.74); upperMat.uniforms.uSatK.value = 0.95;
upperMat.uniforms.uUpTint.value = 0.5; upperMat.uniforms.uMacro.value = 1; upperMat.uniforms.uFarAlb.value.setRGB(0.19, 0.17, 0.145);
// S4: basalt (dark grey, almost no hue, no laminae; the scan supplies grain and roughness, the geometry the joints)
const deepMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
deepMat.uniforms.uBore.value = 1; deepMat.uniforms.uShaftC.value.set(BOREX.cx, BOREX.cz); deepMat.uniforms.uShaftY.value.set(-340, -60); deepMat.uniforms.uDirY.value.set(-300, -170);
deepMat.uniforms.uShaftK.value = 1.0; deepMat.uniforms.uTint.value.setRGB(0.4, 0.41, 0.44); deepMat.uniforms.uSatK.value = 0.12; deepMat.uniforms.uLam.value = 0.12;
deepMat.uniforms.uBasalt.value = 1; deepMat.uniforms.uUpTint.value = 0.7; deepMat.uniforms.uDirScale.value = 0.55; deepMat.uniforms.uNrmStrength.value = 0.55; deepMat.uniforms.uMacro.value = 0.5; deepMat.uniforms.uFarAlb.value.setRGB(0.12, 0.12, 0.13); deepMat.uniforms.uFarD.value.set(30, 120);
deepMat.uniforms.uSkyFill.value.setRGB(0.42, 0.5, 0.6); deepMat.uniforms.uRadio.value.setRGB(0.05, 0.06, 0.07); deepMat.uniforms.uBounce.value.setRGB(0.12, 0.13, 0.15);
// the fissure's neck above the vault: the same basalt, but lit by the vault's own lights (deepMat fades all direct light
// out below -300 so the sun cannot reach the pit floor; that fade also killed the S6 lamps on this wall)
const fissMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
for (const k in deepMat.uniforms) { const v = (deepMat.uniforms as any)[k].value; (fissMat.uniforms as any)[k].value = v && v.clone && !v.isTexture ? v.clone() : v; }
fissMat.uniforms.uDirY.value.set(-2000, -1990);
// the Bore floor is the top of the cavern roof ('d-roof'): it sees the sky and sun only through the shaft's open top
// 300 m up (analytic gate in the rock shader; its underside, the S4 ceiling, faces down and is untouched)
const roofMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
for (const k in deepMat.uniforms) { const v = (deepMat.uniforms as any)[k].value; (roofMat.uniforms as any)[k].value = v && v.clone && !v.isTexture ? v.clone() : v; }
roofMat.uniforms.uShadowGate.value.set(-175, 0.85);
// S4 upper wall: the sandstone the Bore was cut through, warm and stratified above the basalt (KB-06's warm strata)
const deepWallMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
deepWallMat.uniforms.uBore.value = 1; deepWallMat.uniforms.uShaftC.value.set(BOREX.cx, BOREX.cz); deepWallMat.uniforms.uShaftY.value.set(-340, -60); deepWallMat.uniforms.uDirY.value.set(-300, -170);
deepWallMat.uniforms.uShaftK.value = 0.8; deepWallMat.uniforms.uTint.value.setRGB(0.86, 0.71, 0.56); deepWallMat.uniforms.uSatK.value = 0.75; deepWallMat.uniforms.uLam.value = 1.0;
deepWallMat.uniforms.uMacro.value = 1; deepWallMat.uniforms.uFarAlb.value.setRGB(0.2, 0.16, 0.12); deepWallMat.uniforms.uFarD.value.set(35, 140);
deepWallMat.uniforms.uSkyFill.value.setRGB(0.36, 0.42, 0.5); deepWallMat.uniforms.uRadio.value.setRGB(0.09, 0.07, 0.05); deepWallMat.uniforms.uBounce.value.setRGB(0.14, 0.12, 0.1);
const galleryMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: true });
galleryMat.color.setScalar(4.0);
// S5: obsidian-dark vault rock
const vaultMat = makeRockMaterial(maps, rockSet, state.tex, bedLuts);
vaultMat.uniforms.uBore.value = 1; vaultMat.uniforms.uShaftC.value.set(BOREX.cx, BOREX.cz); vaultMat.uniforms.uShaftY.value.set(-520, -300); vaultMat.uniforms.uDirY.value.set(-520, -330);
vaultMat.uniforms.uShaftK.value = 0.55; vaultMat.uniforms.uTint.value.setRGB(0.3, 0.29, 0.29); vaultMat.uniforms.uSatK.value = 0.2; vaultMat.uniforms.uLam.value = 0.3;
vaultMat.uniforms.uBasalt.value = 0.85; vaultMat.uniforms.uPolish.value = 0.75; vaultMat.uniforms.uNrmStrength.value = 0.4;
vaultMat.uniforms.uSkyFill.value.setRGB(0.3, 0.34, 0.4); vaultMat.uniforms.uRadio.value.setRGB(0.09, 0.06, 0.03);
const env = makeEnvironment(renderer);
const alloy = makeMetalMaterial(0xb3b0a8, 0.55, env, maps);
const bronze = makeMetalMaterial(0x7a5634, 0.5, env, maps);
const iron = makeIronMaterial(env, maps.orm); // painted, rusting structural iron (STEP 4+)
const figureMat = new THREE.MeshStandardMaterial({ color: 0x14110e, roughness: 0.95 });
const crystalMat = new THREE.MeshStandardMaterial({ color: 0x0c2a2a, roughness: 0.25, metalness: 0, emissive: new THREE.Color(0.05, 0.55, 0.5), emissiveIntensity: 1.1 });
const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.62, 0.3).multiplyScalar(3) });
const seamMat = makeEnergyMaterial(new THREE.Color(1.0, 0.55, 0.16), VAULT.cy - VAULT.r, VAULT.cy + VAULT.r);
const coreMat = makeEnergyMaterial(new THREE.Color(1.0, 0.6, 0.2), SPINE.y0 - 4, SPINE.y1 + 4);
coreMat.uniforms.uBase.value = 0.18;
// S6: the thread of light that leaves the vault up the fissure (the last thing the light does: it goes back up)
const threadMat = makeEnergyMaterial(new THREE.Color(1.0, 0.66, 0.3), -384, -300);
seamMat.uniforms.uBase.value = 0.14; // dormant: the radial seams are faint gold lines that draw the sphere

// ---------------------------------------------------------------- lights (fixed set: changing the count would recompile every shader)
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.camera.layers.set(SUN_CAST);
const sc = sun.shadow.camera; sc.up.set(0, 0, 1); sc.near = 1; sc.far = 520;
sun.shadow.mapSize.set(P.sunMap, P.sunMap);
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.12;
sun.shadow.autoUpdate = false;
scene.add(sun, sun.target);
let keyId: KeyId | null = null;
function setKey(id: KeyId) {
  if (keyId === id) return;
  keyId = id;
  const k = LIGHTKEYS[id];
  sun.color.copy(k.color);
  sun.target.position.copy(k.target); sun.position.copy(k.target).addScaledVector(k.dir, -260);
  sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
  [sc.left, sc.right, sc.top, sc.bottom] = k.box; sc.updateProjectionMatrix();
  boreMask.visible = id === 'deep';
  sun.shadow.needsUpdate = true;
  if (atmo) atmo.reset();
}
// Bore light mask (shadow caster only, never drawn): with the deep key the sun only reaches the Bore floor through an
// irregular opening 100 m up the shaft, so the floor gets a lit patch and a shade crescent, and the beam in the haze
// has an edge, instead of the whole shaft bottom being evenly lit.
const boreMask = (() => {
  const g = new THREE.RingGeometry(1, 70, 96, 1); const pa = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), r = Math.hypot(x, y); if (r < 2) { const a = Math.atan2(y, x), R = 37 + 3.5 * Math.sin(a * 3 + 1) + 2 * Math.sin(a * 7); pa.setXY(i, Math.cos(a) * R, Math.sin(a) * R); } }
  g.rotateX(-Math.PI / 2); g.translate(BOREX.cx + 10, -60, BOREX.cz - 6);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); m.castShadow = true; m.layers.set(SUN_CAST); m.visible = false; m.name = 'bore-mask';
  scene.add(m); return m;
})();
const hemi = new THREE.HemisphereLight(0x5a606a, 0x3a2b1c, 0.6);
scene.add(hemi);
const fillE = new THREE.DirectionalLight(0xa08c72, 0.45); fillE.position.set(-30, 12, -60); fillE.target.position.set(0, 0, -60);
const fillW = new THREE.DirectionalLight(0x8a7a66, 0.14); fillW.position.set(30, 10, -90); fillW.target.position.set(0, 0, -90);
scene.add(fillE, fillE.target, fillW, fillW.target);
const bounces: THREE.PointLight[] = [];
const kx = LIGHTKEYS.s3.dir.x / LIGHTKEYS.s3.dir.y;
for (const b of BRIDGES) { const L = new THREE.PointLight(0xb8a68c, 3.6, 36, 1.3); L.position.set((b.y - HALL.ceil) * kx, b.y + 2, b.z); bounces.push(L); }
for (const z of [-50, -130]) { const L = new THREE.PointLight(0xa8988a, 3.4, 40, 1.3); L.position.set(-20, -32, z); bounces.push(L); }
bounces.forEach((L) => scene.add(L));
const bounceHome = bounces.map((L) => ({ pos: L.position.clone(), col: L.color.clone(), dist: L.distance }));
const recLamp = new THREE.PointLight(0xffa54a, 0, 3.2, 2); scene.add(recLamp);
const glowLamps = [0, 1].map(() => { const L = new THREE.PointLight(0xff9a3c, 0, 3.6, 2); scene.add(L); return L; });
// practicals: the plinth lamp (S1), crystal light (S4), the Codex core (S5/S6). Two slots, re-assigned per stratum.
const practicals = [0, 1].map(() => { const L = new THREE.PointLight(0xffffff, 0, 10, 2); scene.add(L); return L; });

// ---------------------------------------------------------------- groups, mesh helper
const groups = { upper: new THREE.Group(), s3: new THREE.Group(), bore: new THREE.Group(), deep: new THREE.Group(), fissure: new THREE.Group(), vault: new THREE.Group() };
Object.entries(groups).forEach(([k, g]) => { g.name = k; scene.add(g); });
const built = { upper: false, s3: false, deep: false, vault: false };
function addMesh(g: THREE.BufferGeometry, mat: THREE.Material, name: string, cast = true, group: THREE.Group = groups.s3) {
  const m = new THREE.Mesh(g, mat); m.name = name; m.castShadow = cast; m.receiveShadow = true;
  if (cast) { m.layers.enable(SEEKER_CAST); m.layers.enable(SUN_CAST); }
  group.add(m); return m;
}
const s3 = new S3World({ addMesh, rock: rock.material, bore: boreMat.material, debrisMat: (nao) => rock.debrisMaterial(nao), alloy, bronze, aoBake, records: s3Records, group: groups.s3, boreGroup: groups.bore });
const metalOf = (k: 'iron' | 'bronze' | 'alloy') => (k === 'iron' ? iron : k === 'bronze' ? bronze : alloy);
const sky = makeSky(); scene.add(sky);

function buildUpperMeshes() {
  for (const r of upperB.rock) addMesh(r.geo, upperMat.material, r.key, true, groups.upper);
  for (const m of upperB.metal) { const ms = addMesh(m.geo, metalOf(m.kind), m.key, true, groups.upper); if (m.key === 'u-rimI') ms.castShadow = false; }
  const link = new THREE.TorusGeometry(0.075, 0.022, 4, 8); link.scale(1, 1.6, 1);
  const ch = new THREE.InstancedMesh(link, iron, upperB.chains.length); upperB.chains.forEach((m, i) => ch.setMatrixAt(i, m)); ch.name = 'u-chains'; ch.castShadow = true; ch.layers.enable(SUN_CAST); ch.computeBoundingSphere(); groups.upper.add(ch);
  const fg = new THREE.InstancedMesh(figureGeometry(), figureMat, upperB.figure.length); upperB.figure.forEach((m, i) => fg.setMatrixAt(i, m)); fg.name = 'figures'; fg.castShadow = true; fg.layers.enable(SUN_CAST); fg.computeBoundingSphere(); groups.upper.add(fg);
  // the lamp on its plinth: a small bronze lantern with a warm flame (a real light, practicals[0], while in S1)
  const lan = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), lampMat); lan.position.copy(upperB.lamp); groups.upper.add(lan);
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.42, 6, 1, true), bronze); cage.position.copy(upperB.lamp); groups.upper.add(cage);
  built.upper = true;
}
const colLod: { hi: THREE.Mesh; lo: THREE.Mesh; c: THREE.Vector3 }[] = [];
/** Column sectors: full joints near the camera, one prism per column further away (Low: within 16 m only). Whichever is visible casts the shadow. */
function updateColumnLod(cam: THREE.Vector3) {
  const R = profileName === 'high' ? 46 : profileName === 'medium' ? 30 : 16;
  for (const s of colLod) { if (!s) continue; const near = s.c.distanceTo(cam) < R + 14; s.hi.visible = near; s.lo.visible = !near; }
}
function buildDeepMeshes() {
  for (const r of deepB.rock) {
    const m = addMesh(r.geo, r.basalt === false ? deepWallMat.material : r.key === 'd-fissure' ? fissMat.material : r.key === 'd-roof' ? roofMat.material : deepMat.material, r.key, true, r.key === 'd-fissure' || r.key === 'd-pit' ? groups.fissure : groups.deep); // pit and fissure are seen from S4 and from the vault
    const k = /^d-cols(L?)-(\d+)$/.exec(r.key);
    if (k) { const i = +k[2]; colLod[i] = colLod[i] ?? { hi: m, lo: m, c: new THREE.Vector3() }; if (k[1]) colLod[i].lo = m; else { colLod[i].hi = m; r.geo.computeBoundingSphere(); colLod[i].c.copy(r.geo.boundingSphere!.center); } }
  }
  for (const m of deepB.metal) addMesh(m.geo, metalOf(m.kind), m.key, true, groups.deep);
  const c = new THREE.Mesh(deepB.crystal, crystalMat); c.name = 'd-crystal'; groups.deep.add(c);
  const gl = new THREE.Mesh(deepB.glow, galleryMat); gl.name = 'd-galleries'; groups.deep.add(gl);
  addHalos(deepB.pitLamps, groups.fissure, 2.4, 'd-pitlamps');
  built.deep = true;
}
interface PlateObj { mesh: THREE.Mesh; base: THREE.Quaternion; ang: number; rec: ExtraRecord; open: number }
const plates: PlateObj[] = [];
// small warm lamps far away: a halo sprite around each (the bulb alone is sub-pixel at 30-100 m)
let haloTex: THREE.Texture | null = null;
/** Halo sprites shrink with distance; right beside the camera they would balloon into blobs: cap them on screen. */
function capHalo(m: THREE.PointsMaterial) {
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n  gl_PointSize = min(gl_PointSize, scale * 0.12);'); };
  return m;
}
let funnelLamps: THREE.Vector3[] = [], funnelHalo: THREE.Points | null = null, funnelBulbs: THREE.InstancedMesh | null = null;
/** Radius of the fissure's neck above the vault (same construction as deep.ts 'd-fissure', without the noise). */
function funnelR(a: number, y: number) {
  const ell = 1 / Math.sqrt((Math.sin(a) / 9) ** 2 + (Math.cos(a) / 4.5) ** 2);
  const sph = Math.sqrt(Math.max(0, 54 * 54 - (y + 420) ** 2));
  const sm = (e0: number, e1: number, x: number) => { const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const base = THREE.MathUtils.lerp(ell, Math.max(ell, sph), sm(-368, -381, y));
  return THREE.MathUtils.lerp(base, 15, sm(-342, -331, y));
}
const BOREX_A0 = 40 * Math.PI / 180 + Math.PI; // opposite the S6 camera, so the first lamps face it
function addHalos(pts: THREE.Vector3[], group: THREE.Group, size: number, name: string) {
  if (!haloTex) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c2 = cv.getContext('2d')!;
    const gr = c2.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,214,160,1)'); gr.addColorStop(0.18, 'rgba(255,170,90,0.55)'); gr.addColorStop(1, 'rgba(255,140,60,0)');
    c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64); haloTex = new THREE.CanvasTexture(cv);
  }
  if (!pts.length) return;
  const halo = new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), capHalo(new THREE.PointsMaterial({ size, map: haloTex, color: new THREE.Color(1, 0.7, 0.42), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })));
  halo.name = name; halo.frustumCulled = false; group.add(halo);
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 10, 8), lampMat, pts.length); pts.forEach((p, i) => bulbs.setMatrixAt(i, new THREE.Matrix4().setPosition(p))); bulbs.name = name + '-bulbs'; group.add(bulbs);
}
function buildVaultMeshes() {
  addHalos(vaultB.indexLamps, groups.vault, 1.8, 'v-indexlamps');
  for (const r of vaultB.rock) addMesh(r.geo, vaultMat.material, r.key, true, groups.vault);
  for (const m of vaultB.metal) addMesh(m.geo, metalOf(m.kind), m.key, true, groups.vault);
  const seams = new THREE.Mesh(vaultB.seams, seamMat); seams.name = 'v-seams'; seams.frustumCulled = false; groups.vault.add(seams);
  const core = new THREE.Mesh(vaultB.core, coreMat); core.name = 'v-core'; groups.vault.add(core);
  {
    const pts: THREE.Vector3[] = []; for (let y = -384; y <= -300; y += 4) pts.push(new THREE.Vector3(BOREX.cx + 0.9 * Math.sin(y * 0.11) + 0.6, y, BOREX.cz + 0.5 * Math.cos(y * 0.07)));
    const th = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.22, 6, false), threadMat); th.name = 'v-thread'; th.frustumCulled = false; groups.vault.add(th);
  }
  {
    // S6: keepers' lamps up the neck of the fissure, dark until the rising light reaches each one (the light leaves the
    // vault upward, lamp by lamp, toward the strata it came through); each on an iron bracket into the wall
    const ys = [-377, -371, -365, -359, -353, -347, -341, -335, -327, -318, -309];
    funnelLamps = ys.map((y, k) => {
      const a = BOREX_A0 + k * 1.37, r = funnelR(a, y) - (y < -365 ? 4.5 : 1.7); // under the neck's ceiling they hang clear of it
      return new THREE.Vector3(BOREX.cx + Math.sin(a) * r, y, BOREX.cz + Math.cos(a) * r);
    });
    const g = new THREE.BufferGeometry().setFromPoints(funnelLamps); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(funnelLamps.length * 3), 3));
    addHalos([], groups.vault, 0, ''); // make sure the halo texture exists
    funnelHalo = new THREE.Points(g, capHalo(new THREE.PointsMaterial({ size: 4.4, map: haloTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })));
    funnelHalo.name = 'v-funnellamps'; funnelHalo.frustumCulled = false; groups.fissure.add(funnelHalo);
    funnelBulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), funnelLamps.length);
    const bk: THREE.BufferGeometry[] = [];
    funnelLamps.forEach((L, i) => {
      funnelBulbs!.setMatrixAt(i, new THREE.Matrix4().setPosition(L)); funnelBulbs!.setColorAt(i, new THREE.Color(0.05, 0.04, 0.03));
      const d = new THREE.Vector3(L.x - BOREX.cx, 0, L.z - BOREX.cz).normalize();
      bk.push(beam(L.clone().addScaledVector(d, 1.5).add(new THREE.Vector3(0, 0.3, 0)), L.clone().add(new THREE.Vector3(0, 0.2, 0)), 0.07, 0.07));
    });
    funnelBulbs.name = 'v-funnellamps-bulbs'; groups.fissure.add(funnelBulbs);
    const br = new THREE.Mesh(mergeMetal(bk), metalOf('iron')); br.name = 'v-funnelbrackets'; groups.fissure.add(br);
  }
  const lg = new THREE.SphereGeometry(0.13, 10, 8);
  const lan = new THREE.InstancedMesh(lg, lampMat, vaultB.lanterns.length); vaultB.lanterns.forEach((p, i) => lan.setMatrixAt(i, new THREE.Matrix4().setPosition(p))); lan.name = 'v-lanterns'; groups.vault.add(lan);
  for (const p of vaultB.plates) {
    const m = addMesh(p.geo, vaultMat.material, `v-plate-${p.rec.id}`, true, groups.vault);
    m.position.copy(p.pos); m.rotation.y = p.ang; m.updateMatrix();
    plates.push({ mesh: m, base: m.quaternion.clone(), ang: p.ang, rec: p.rec, open: 0 });
  }
  built.vault = true;
}
let s3Started = false;
async function buildS3() {
  if (s3Started) return; s3Started = true;
  const t0 = performance.now();
  for await (const msg of s3.build()) { status(`S3 · ${msg}`); await nextFrame(); }
  await s3.addDebris(await debrisKit);
  timings.s3 = Math.round(performance.now() - t0);
  built.s3 = true;
}

// ---------------------------------------------------------------- dust, post
const dust = makeDust(PROFILES.high.dust);
scene.add(dust.points);
let composer: EffectComposer, atmo: AtmospherePass, bloom: UnrealBloomPass, grain: ShaderPass;
function buildPost() {
  const w = innerWidth, h = innerHeight;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: P.msaa, depthTexture: new THREE.DepthTexture(w, h) });
  composer = new EffectComposer(renderer, rt);
  composer.renderTarget2.depthTexture = new THREE.DepthTexture(w, h);
  composer.addPass(new RenderPass(scene, camera));
  atmo = new AtmospherePass(camera, maps.noise);
  composer.addPass(atmo);
  bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.3, 0.55, 1.05);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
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
function applyProfile(name: ProfileName) {
  profileName = name; P = PROFILES[name]; atmo?.reset();
  try { localStorage.setItem('strata-q', name); } catch { /* private mode */ }
  dpr = Math.min(devicePixelRatio, P.dprMax);
  for (const t of [composer.renderTarget1, composer.renderTarget2]) { if (t.samples !== P.msaa) { t.samples = P.msaa; t.dispose(); } }
  bloom.enabled = P.bloom;
  grain.uniforms.uGrain.value = P.grain;
  atmo.march.uniforms.uSteps.value = P.steps;
  atmo.comp.uniforms.uSSR.value = P.ssr ? 1 : 0;
  if (seeker.light.shadow.mapSize.x !== P.seekerMap) { seeker.light.shadow.mapSize.set(P.seekerMap, P.seekerMap); seeker.light.shadow.map?.dispose(); seeker.light.shadow.map = null; }
  if (sun.shadow.mapSize.x !== P.sunMap) { sun.shadow.mapSize.set(P.sunMap, P.sunMap); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  sun.shadow.needsUpdate = true;
  for (const n of ['bolts', 'plates', 'pins']) { const o = scene.getObjectByName(n); if (o) o.visible = profileName !== 'low'; }
  dust.points.geometry.setDrawRange(0, P.dust);
  resize();
  document.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === name)));
}

// ---------------------------------------------------------------- camera, input, interaction
const timeline = new StrataTimeline(KEYS);
const rig = new CameraRig(camera, timeline as any);
rig.capture = CAPTURE;
const spacer = document.getElementById('spacer')!;
const scroll = new ScrollController(spacer, Math.round(60 * timeline.stretch)); // page grows with the turn budget (straight stretches keep their pixel speed)
scroll.maxRate = 0.035; scroll.jumpRate = 0.08; scroll.maxAccel = 0.12; // STEP 6: camera speed limit (progress/s); a normal wheel or swipe stays under it, flings and jumps fly
/** World progress u (scene ranges, light keys, records): the scroll progress re-timed by the camera's turn budget. */
let WP = 0;
const toScroll = (u: number) => timeline.sOfU(u);
scroll.capture = CAPTURE;
const pointer = new PointerController(document.body);
pointer.capture = CAPTURE;
pointer.raw.x = 0.18; pointer.raw.y = -0.05;
const fsm = new InteractionFSM();
const seeker = new SeekerLight(scene, camera, colliders);
// S5: the observation ring's two handrails cap the Seeker when they are close in the cone (no hot white bar)
for (let i = 0; i < 64; i++) for (const w of [-0.78, 0.78]) {
  const a0 = (i / 64) * Math.PI * 2, a1 = ((i + 1) / 64) * Math.PI * 2, r = VAULT.ringR + w, y = VAULT.ringY + 1.06;
  const x0 = BOREX.cx + Math.sin(a0) * r, z0 = BOREX.cz + Math.cos(a0) * r, x1 = BOREX.cx + Math.sin(a1) * r, z1 = BOREX.cz + Math.cos(a1) * r;
  seeker.nearOnly.push({ min: V(Math.min(x0, x1) - 0.06, y - 1.15, Math.min(z0, z1) - 0.06), max: V(Math.max(x0, x1) + 0.06, y + 0.06, Math.max(z0, z1) + 0.06), name: 'ringRail' });
}
seeker.capture = CAPTURE;
seeker.light.castShadow = true;
seeker.light.shadow.camera.layers.set(SEEKER_CAST);
const portrait = () => innerHeight > innerWidth * 1.05;

const panel = document.getElementById('panel')!;
const wakeBtn = document.getElementById('wake') as HTMLButtonElement;
const woken = new Set<number>();
const showPanel = (on: boolean) => {
  if (on && fsm.current) {
    (panel.querySelector('.t') as HTMLElement).textContent = fsm.current.title;
    (panel.querySelector('.m') as HTMLElement).textContent = fsm.current.meta;
    (panel.querySelector('.b') as HTMLElement).textContent = fsm.current.kind === 'codex' ? codexBody() : fsm.current.body;
    const inCodex = fsm.current.kind === 'codex' || (focusRec !== null && (focusRec as ExtraRecord).stratum === 'S5');
    wakeBtn.hidden = !inCodex;
    if (inCodex && fsm.current.kind !== 'codex') (panel.querySelector('.b') as HTMLElement).textContent = fsm.current.body + ' ' + codexBody();
  }
  panel.classList.toggle('on', on);
  panel.setAttribute('aria-hidden', String(!on));
  if (on) (document.getElementById('close') as HTMLButtonElement).focus({ preventScroll: true });
};
let focusRec: RecordInfo | null = null;
fsm.onEnterFocus = (t) => {
  scroll.lock();
  rig.focus.pos.set(...t.pos); rig.focus.target.set(...t.target); rig.focus.fov = t.fov;
  focusRec = t.kind === 'record' ? records[Number(t.id.slice(4))] : null;
  state.selected = focusRec ? focusRec.id : -1;
};
fsm.onFocused = () => showPanel(true);
const fsmEnter = fsm.onEnterFocus; fsm.onEnterFocus = (t) => { fsmEnter?.(t); audio.focus(true); };
fsm.onExitStart = () => { showPanel(false); state.selected = -1; audio.focus(false); };
fsm.onExited = () => { scroll.unlock(); focusRec = null; };
scroll.onLockedIntent = (a) => { if (a > 260) fsm.exit(); };
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fsm.exit();
  // keyboard: Enter inspects what the light points at (screen centre unless a mouse has moved it); buttons keep their own Enter
  else if (e.key === 'Enter' && !(e.target as HTMLElement).closest?.('button, a, input') && !fsm.focusing) select(pointer.smooth.x, pointer.smooth.y);
});
document.getElementById('close')!.addEventListener('click', () => fsm.exit());
document.addEventListener('visibilitychange', () => { if (document.hidden) fsm.snap(); });

const STRATUM_NAME: Record<string, string> = { S2: 'The Iron Stratum', S4: 'The Deep Stratum', S5: 'The Index' };
function focusFor(r: RecordInfo): FocusTarget {
  if (r.id < s3Records.length) return state.focusFor(r, portrait());
  const x = r as ExtraRecord;
  const big = Math.max(r.w / 1.7, r.h / 1.1, 1);
  const dist = (portrait() ? 2.3 : 2.1) + 0.45 * (big - 1);
  const pos = r.center.clone().addScaledVector(r.normal, dist + (x.stratum === 'S5' ? 0.6 : 0));
  const fr = (v: number) => v - Math.floor(v);
  return {
    id: `rec-${r.id}`, kind: 'record', title: x.label, meta: `${STRATUM_NAME[x.stratum] ?? x.stratum} · ${r.w.toFixed(1)} × ${r.h.toFixed(1)} m${x.stratum === 'S5' ? ' · a plate of the Spine' : ` · cut ${r.depth.toFixed(2)} m deep`}`,
    body: x.stratum === 'S5'
      ? `One of ${SPINE.plates} stone plates of the Spine. Its face carries the same kind of engraving as the records above (${Math.round(7 + fr(r.seed * 29.3) * 9)} grooves per metre), ${fr(r.seed * 51.1) >= 0.3 ? 'with partial rings, ' : ''}as if every stratum had been copied here, small.`
      : recordBody(r),
    pos: [pos.x, pos.y, pos.z], target: [r.center.x, r.center.y, r.center.z], fov: Math.min(52, 40 + 6 * (big - 1)),
  };
}
void recordTitle; void recordMeta;
function codexFocus(): FocusTarget {
  const a = Math.atan2(camera.position.x - BOREX.cx, camera.position.z - BOREX.cz);
  const pos = V(BOREX.cx + Math.sin(a) * 15, VAULT.ringY + 6, BOREX.cz + Math.cos(a) * 15);
  return { id: 'codex', kind: 'codex', title: 'The Codex', meta: 'The OPEN SPINE · the Index of every stratum', body: '', pos: [pos.x, pos.y, pos.z], target: [BOREX.cx, VAULT.ringY + 2, BOREX.cz], fov: 50 };
}
function codexBody() {
  const by: Record<string, number> = { S2: 0, S3: 0, S4: 0, S5: 0 };
  woken.forEach((id) => { const k = id < s3Records.length ? 'S3' : (records[id] as ExtraRecord).stratum; by[k] = (by[k] ?? 0) + 1; });
  return `Records you have woken with the light: ${woken.size} — Iron ${by.S2}, Carved ${by.S3}, Deep ${by.S4}, Index ${by.S5}. The Spine holds a plate for each stratum; its core is waiting for light.`;
}
let codexWake = 0; // 0..1 brief awakening from the button
wakeBtn.addEventListener('click', () => { codexWake = 1; audio.wake(); (panel.querySelector('.b') as HTMLElement).textContent = codexBody() + ' The core answers.'; });

const ray = new THREE.Raycaster();
function pickAt(x: number, y: number): { rec: RecordInfo | null; codex: boolean } {
  ray.setFromCamera(new THREE.Vector2(x, y), camera);
  const r = rayBoxes(colliders, ray.ray.origin, ray.ray.direction, 200);
  // S3 walls
  const s3r = state.pick(ray.ray, 14, r.t, r.box?.name ?? '');
  if (s3r) return { rec: s3r, codex: false };
  // record wall I, the fissure of record III
  const fr = pickFacade(extra.filter((e) => e.facade), ray.ray, 26);
  if (fr) return { rec: fr, codex: false };
  // the Spine: a plate under the ray, else the core
  if (r.box === SPINE_BOX && built.vault) {
    let best: PlateObj | null = null, bt = 60;
    for (const p of plates) {
      const n = V(Math.sin(p.ang), 0, Math.cos(p.ang)).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), p.mesh.rotation.y - p.ang));
      const den = ray.ray.direction.dot(n); if (den > -1e-3) continue;
      const t = p.mesh.position.clone().sub(ray.ray.origin).dot(n) / den; if (t < 0 || t > bt) continue;
      const q = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t).sub(p.mesh.position);
      if (Math.abs(q.y) < p.rec.h / 2 && Math.hypot(q.x, q.z) < p.rec.w / 2) { best = p; bt = t; }
    }
    // the core itself (the ray passes within 2.4 m of the axis before any plate) opens the Codex
    const o = ray.ray.origin, d = ray.ray.direction;
    const tAx = -((o.x - BOREX.cx) * d.x + (o.z - BOREX.cz) * d.z) / Math.max(1e-6, d.x * d.x + d.z * d.z);
    const q0 = o.clone().addScaledVector(d, tAx);
    if (Math.hypot(q0.x - BOREX.cx, q0.z - BOREX.cz) < 2.4 && tAx < bt && q0.y > SPINE.y0 - 4 && q0.y < SPINE.y1 + 4) return { rec: null, codex: true };
    if (best) return { rec: best.rec, codex: false };
    return { rec: null, codex: true };
  }
  return { rec: null, codex: false };
}
let scrollSpeed = 0;
function select(x: number, y: number): string {
  const h = pickAt(x, y);
  if (h.rec && h.rec.kind === 0) return fsm.request(focusFor(h.rec), scrollSpeed);
  if (h.codex) return fsm.request(codexFocus(), scrollSpeed);
  return 'none';
}
let downAt: { x: number; y: number } | null = null;
addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !(e.target as HTMLElement).closest('#ui')) downAt = { x: e.clientX, y: e.clientY }; });
addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'mouse' || !downAt) return;
  const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y); downAt = null;
  if (moved < 6) select((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});
pointer.onTap = (cx, cy) => select((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);

// ---------------------------------------------------------------- UI
document.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.addEventListener('click', () => applyProfile(b.dataset.q as ProfileName)));
const exploreBtn = document.getElementById('explore') as HTMLButtonElement;
exploreBtn.hidden = !touch;
exploreBtn.addEventListener('click', () => { pointer.setExplore(!pointer.exploreMode); exploreBtn.setAttribute('aria-pressed', String(pointer.exploreMode)); });
const chapterEl = document.getElementById('chapter')!;
const railEl = document.getElementById('rail-fill') as HTMLElement;
const statsEl = document.getElementById('stats')!;
const statusEl = document.getElementById('status')!;
const introEl = document.getElementById('intro')!;
const endEl = document.getElementById('end')!;
const endCount = document.getElementById('end-count')!;
statsEl.hidden = !params.has('stats');
const status = (t: string) => { statusEl.textContent = t; };
// chapter index: one entry per stratum, keyboard reachable, jumps by native scroll
// STEP 6 navigation: a jump is a continuous fly-through at the jump speed limit (no cut, no fade to black); with
// reduced motion it is a cut, which is what that setting asks for
function jump(target: number) {
  if (reduced || CAPTURE) { scroll.scrollToProgress(target); scroll.raw = target; scroll.p = target; scroll.v = 0; return; }
  scroll.jumpTo(target);
}
const SCENES = [
  { label: 'I · The Rim', p: 0.0 }, { label: 'II · The Iron Stratum', p: 0.12 }, { label: 'III · The Carved Stratum', p: RANGES.s3[0] + 0.001 },
  { label: 'IV · The Deep Stratum', p: 0.664 }, { label: 'V · The Index', p: 0.826 }, { label: 'VI · Light carries time', p: 0.955 },
];
const nav = document.getElementById('nav')!;
SCENES.forEach((s, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'n'; b.dataset.i = String(i);
  b.innerHTML = `<i></i><span>${s.label}</span>`; b.setAttribute('aria-label', `Go to ${s.label}`);
  b.addEventListener('click', () => { if (fsm.focusing) fsm.exit(); jump(toScroll(s.p)); });
  nav.appendChild(b);
});
document.getElementById('begin')!.addEventListener('click', () => { introEl.classList.add('gone'); if (!CAPTURE) audio.setMuted(false); scroll.scrollToProgress(toScroll(0.012), !reduced); });
document.getElementById('again')!.addEventListener('click', () => { if (fsm.focusing) fsm.exit(); jump(0); });
document.getElementById('begin-quiet')!.addEventListener('click', () => { introEl.classList.add('gone'); audio.setMuted(true); scroll.scrollToProgress(toScroll(0.012), !reduced); });
// ---------------------------------------------------------------- sound (procedural, starts only from a click / tap / key)
const audio = new StrataAudio();
const sndBtn = document.getElementById('snd') as HTMLButtonElement, volEl = document.getElementById('vol') as HTMLInputElement;
volEl.value = String(audio.volume);
audio.onState = (on) => sndBtn.setAttribute('aria-pressed', String(on));
sndBtn.addEventListener('click', () => audio.setMuted(audio.ctx ? !audio.muted : false));
volEl.addEventListener('input', () => { audio.setVolume(+volEl.value); if (!audio.ctx && !audio.muted) audio.start(); });
addEventListener('keydown', (e) => { if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !(e.target instanceof HTMLInputElement)) audio.setMuted(audio.ctx ? !audio.muted : false); });
let lastChapter = '';

// ---------------------------------------------------------------- per-frame stratum logic
const envNow = newEnv();
const camPos = new THREE.Vector3();
const lastSeekerDir = new THREE.Vector3(), lastSeekerPos = new THREE.Vector3();
let time = 0, pPrev = 0, frame = 0, ending = 0, flatDbg = 0;
function zoneVisibility(c: THREE.Vector3) {
  const dB = Math.hypot(c.x - BOREX.cx, c.z - BOREX.cz);
  groups.upper.visible = c.z > 28;
  groups.s3.visible = c.z < 62 && c.z > -204 && c.y > -60 && c.y < 40; // from inside Throat 1 the passage is already in view
  groups.bore.visible = (dB < 58 && c.y > -200 && c.y < 150) || (c.z < -100 && c.z > -204 && c.y > -60);
  groups.deep.visible = (dB < 75 && c.y < 10 && c.y > -390);
  groups.vault.visible = c.y < -300;
  groups.fissure.visible = dB < 75 && c.y < -150;
  sky.visible = groups.upper.visible;
}
let litNow = 0; // strongest glow of a nearby record (sound)
function updateGlowLamps(cam: THREE.Vector3) {
  let a = -1, b = -1, la = 0.06, lb = 0.06;
  for (let i = 0; i < records.length; i++) {
    const L = state.level[i]; if (L <= lb) continue;
    if (records[i].center.distanceToSquared(cam) > 196) continue;
    if (L > la) { b = a; lb = la; a = i; la = L; } else { b = i; lb = L; }
  }
  litNow = a >= 0 ? la : 0;
  [a, b].forEach((id, k) => {
    const lamp = glowLamps[k];
    if (id < 0 || (k === 1 && profileName === 'low')) { lamp.intensity = 0; return; }
    const r = records[id];
    lamp.position.copy(r.center).addScaledVector(r.normal, 0.45);
    lamp.intensity = 0.55 * state.level[id] * Math.min(1, r.w * r.h / 1.5);
    lamp.distance = 2.6 + Math.sqrt(r.w * r.h);
  });
}
const coreTop = new THREE.Vector3();
function updateStrata(p: number, dt: number) {
  // key light, environment
  setKey(keyAt(p));
  const k = LIGHTKEYS[keyId!];
  const f = keyFade(p);
  sun.intensity = k.intensity * f;
  envAt(p, envNow);
  hemi.color.copy(envNow.hemiSky); hemi.groundColor.copy(envNow.hemiGround); hemi.intensity = envNow.hemi * (P.bounce ? 1 : 1.3);
  fillE.intensity = 0.45 * envNow.fill; fillW.intensity = 0.14 * envNow.fill;
  // S5/S6: the two fill lights become the vault's indirect light. Warm from below (the Codex core's glow returned by
  // the polished floor of the sphere), cold from above (the thread of daylight from the fissure). Directional, so they
  // model the whole sphere with a gradient (no point-light falloff), and the Spine stays the brightest thing in frame.
  if (p > 0.81) {
    const v = THREE.MathUtils.smoothstep(p, 0.81, 0.835), w = Math.max(ending, codexWake * 0.5);
    fillE.color.setRGB(1.0, 0.6, 0.3); fillE.position.set(BOREX.cx + 12, VAULT.cy - 60, BOREX.cz + 20); fillE.target.position.set(BOREX.cx, VAULT.cy, BOREX.cz);
    fillW.color.setRGB(0.55, 0.65, 0.85); fillW.position.set(BOREX.cx - 10, VAULT.cy + 60, BOREX.cz - 14); fillW.target.position.set(BOREX.cx, VAULT.cy, BOREX.cz);
    fillE.intensity = v * (0.85 + 0.6 * w); fillW.intensity = v * 0.42 * (1 - 0.5 * w);
    fillE.updateMatrixWorld(); fillE.target.updateMatrixWorld(); fillW.updateMatrixWorld(); fillW.target.updateMatrixWorld();
  } else if (fillE.position.y < -100) {
    fillE.color.set(0xa08c72); fillE.position.set(-30, 12, -60); fillE.target.position.set(0, 0, -60);
    fillW.color.set(0x8a7a66); fillW.position.set(30, 10, -90); fillW.target.position.set(0, 0, -90);
    fillE.updateMatrixWorld(); fillE.target.updateMatrixWorld(); fillW.updateMatrixWorld(); fillW.target.updateMatrixWorld();
  }
  bounces.forEach((b, i) => { b.position.copy(bounceHome[i].pos); b.color.copy(bounceHome[i].col); b.distance = bounceHome[i].dist; b.visible = P.bounce && envNow.bounce > 0.01; b.intensity = (b.position.y < -20 ? 3.4 : 3.6) * envNow.bounce; });
  if (keyId === 'deep' && p > 0.655) {
    // S4: the column of daylight lands in the pit; its lit walls throw a cold glow onto the bridge and the nearest column tops
    const g = THREE.MathUtils.smoothstep(p, 0.655, 0.675);
    [[9, -217, 3], [-8, -219, -5]].forEach(([dx, y, dz], i) => {
      const b = bounces[i]; b.visible = true; b.position.set(BOREX.cx + dx, y, BOREX.cz + dz); b.color.setRGB(0.5, 0.6, 0.78); b.distance = 30; b.intensity = 9 * g;
    });
    // STEP 5: the two archive doorways nearest the camera spill warm light onto the ledge (the near warm practicals)
    const near = DOORS.map((d) => [d, d.distanceToSquared(camera.position)] as [THREE.Vector3, number]).sort((x, y) => x[1] - y[1]);
    for (let i = 0; i < 2 && i < near.length; i++) { const b = bounces[2 + i]; b.visible = true; b.position.copy(near[i][0]); b.color.setRGB(1.0, 0.56, 0.24); b.distance = 16; b.intensity = 7 * g * THREE.MathUtils.smoothstep(Math.sqrt(near[i][1]), 40, 12); }
  }
  renderer.toneMappingExposure = envNow.exposure;
  if (flatDbg) { hemi.intensity = flatDbg; hemi.color.setRGB(1, 1, 1); hemi.groundColor.setRGB(0.5, 0.5, 0.5); }
  (sky.material as THREE.ShaderMaterial).uniforms.uK.value = envNow.sky;
  const am = atmo.march.uniforms;
  am.uFogCol.value.copy(envNow.fogCol); am.uDensity.value = envNow.density; am.uFogY0.value = envNow.fogY0; am.uFogH.value = envNow.fogH;
  am.uSkyAmb.value = envNow.skyAmb; am.uMaxDist.value = envNow.maxDist; am.uBore.value.copy(envNow.bore); am.uBoreCol.value.copy(envNow.boreCol); am.uBoreY.value.copy(envNow.boreY);
  am.uSunBox.value.copy(k.sunBox); if (k.sunCyl) am.uSunCyl.value.copy(k.sunCyl); else am.uSunCyl.value.set(0, 0, 0);
  if (flatDbg) { am.uDensity.value = 0; am.uBoreCol.value.setRGB(0, 0, 0); }
  am.uSunDir.value.copy(k.dir); am.uSunCol.value.copy(sun.color).multiplyScalar(k.shaft * f);
  // practicals per stratum
  const [pa, pb] = practicals;
  ending = THREE.MathUtils.clamp((p - RANGES.s6[0]) / (RANGES.s6[1] - RANGES.s6[0]), 0, 1);
  if (p < 0.2) { pa.position.copy(upperB.lamp); pa.color.setRGB(1, 0.6, 0.28); pa.intensity = 14 * (1 - THREE.MathUtils.smoothstep(p, 0.12, 0.2)); pa.distance = 22; pb.intensity = 0; }
  else if (p > 0.62 && p < 0.82) {
    // STEP 5: the teal vein light sits on the ledge's vein (beside the walk) and in the pit; record III gets a warm
    // keeper's lamp in front of its fissure once the causeway is reached (the records are gold, never teal)
    const s = deepB.crystalSpots, f = deepB.facades[0];
    if (p > 0.742) { pa.position.copy(f.origin).addScaledVector(f.ax, f.w * 0.5).addScaledVector(f.n, 2.4).add(new THREE.Vector3(0, 2.6, 0)); pa.color.setRGB(1, 0.62, 0.3); pa.intensity = 6 * THREE.MathUtils.smoothstep(p, 0.742, 0.756); pa.distance = 13; }
    else { pa.position.copy(s[1]); pa.color.setRGB(0.15, 0.85, 0.75); pa.intensity = 5; pa.distance = 16; }
    pb.position.copy(s[2]); pb.color.setRGB(0.15, 0.85, 0.75); pb.intensity = 5; pb.distance = 22;
  } else if (p >= 0.8) {
    // the core: dormant glow, rising in S6; one light follows the front up the Spine and into the fissure
    const wake = Math.max(ending, codexWake * 0.5);
    coreMat.uniforms.uProg.value = Math.min(1, ending * 1.2 + codexWake * 0.35);
    seamMat.uniforms.uProg.value = THREE.MathUtils.clamp((ending - 0.25) / 0.65, 0, 1);
    threadMat.uniforms.uProg.value = THREE.MathUtils.clamp((ending - 0.6) / 0.38, 0, 1); threadMat.uniforms.uTime.value = time;
    const fy = THREE.MathUtils.lerp(SPINE.y0, -330, THREE.MathUtils.smoothstep(ending, 0.05, 0.98));
    pa.position.set(BOREX.cx + 3.2, (SPINE.y0 + SPINE.y1) / 2, BOREX.cz + 3.2); pa.color.setRGB(1, 0.58, 0.22); pa.intensity = 22 + 95 * wake; pa.distance = 55 + 45 * wake; // S6 is lit by the Spine itself (directional falloff), not by a flat fill
    coreTop.set(BOREX.cx + 2, fy, BOREX.cz + 2);
    if (ending > 0.02) { pb.position.copy(coreTop); pb.color.setRGB(1, 0.62, 0.28); pb.intensity = 34 * Math.sin(Math.PI * Math.min(1, ending * 1.05)) + 26 * THREE.MathUtils.smoothstep(ending, 0.6, 1); pb.distance = 40 + 25 * THREE.MathUtils.smoothstep(ending, 0.6, 1); }
    else {
      // dormant: the ring lantern nearest the camera lights the plates' engraved faces
      let best = vaultB.lanterns[0], bd = Infinity; for (const L of vaultB.lanterns) { const d = L.distanceToSquared(camera.position); if (d < bd) { bd = d; best = L; } }
      pb.position.copy(best); pb.color.setRGB(1, 0.64, 0.32); pb.intensity = 26; pb.distance = 48;
    }
  } else { pa.intensity = 0; pb.intensity = 0; }
  if (p >= 0.74 && funnelHalo && funnelBulbs) {
    // S6: the front climbs the neck of the fissure; each lamp lights as it passes, and two lights ride the front up the
    // wall facing the camera (so the opening above is lit stone, not a black disc)
    const fr = THREE.MathUtils.lerp(-392, -296, THREE.MathUtils.smoothstep(ending, 0.5, 1.0));
    const col = funnelHalo.geometry.getAttribute('color') as THREE.BufferAttribute; const c = new THREE.Color();
    funnelLamps.forEach((L, i) => {
      const lit = Math.max(0.3, THREE.MathUtils.clamp((fr - L.y) / 5, 0, 1)); // dormant: a low keeper's flame, the way down
      col.setXYZ(i, lit * 1.0, lit * 0.7, lit * 0.42);
      funnelBulbs!.setColorAt(i, c.setRGB(0.05 + 2.9 * lit, 0.04 + 1.8 * lit, 0.03 + 0.85 * lit));
    });
    col.needsUpdate = true; funnelBulbs.instanceColor!.needsUpdate = true;
    const g = THREE.MathUtils.smoothstep(ending, 0.5, 0.62);
    if (g > 0) {
      const camA = Math.atan2(camera.position.x - BOREX.cx, camera.position.z - BOREX.cz);
      // one light settles in the mouth of the neck and lights its whole underside (the disc the camera looks into);
      // the other rides the front up the wall facing the camera until it is lost in the pit above
      const b0 = bounces[0]; b0.visible = true; b0.position.set(BOREX.cx, Math.max(-374, Math.min(-366, fr)), BOREX.cz);
      b0.color.setRGB(1.0, 0.6, 0.3); b0.distance = 48; b0.intensity = 240 * g;
      const b1 = bounces[1], a = camA + Math.PI, y = Math.min(-312, fr - 4), r = funnelR(a, y) - 2.5;
      b1.visible = true; b1.position.set(BOREX.cx + Math.sin(a) * r, y, BOREX.cz + Math.cos(a) * r);
      b1.color.setRGB(1.0, 0.62, 0.32); b1.distance = 26; b1.intensity = 90 * g;
    }
  }
  codexWake = Math.max(0, codexWake - dt / 6);
  if (audio.ctx) audio.update(dt, p, scrollSpeed, keyId as 'upper', state.selected >= 0 ? state.level[state.selected] : litNow, woken.size, Math.max(ending, codexWake * 0.5), ending);
  coreMat.uniforms.uTime.value = time; seamMat.uniforms.uTime.value = time;
  // S6: plates light from the bottom up as the front passes them (scripted on top of the Seeker's exposure)
  if (built.vault) for (const pl of plates) {
    const h = (pl.mesh.position.y - SPINE.y0) / (SPINE.y1 - SPINE.y0);
    const L = THREE.MathUtils.clamp((ending * 1.25 - h) * 6, 0, 1) * 0.95;
    if (L > 0) state.raise(pl.rec.id, L);
    // plates turn a little toward the lamp when it wakes them (the OPEN SPINE answers light)
    const lv = state.level[pl.rec.id];
    pl.open += (lv - pl.open) * (CAPTURE ? 1 : Math.min(1, dt * 3));
    const toCam = Math.atan2(camera.position.x - pl.mesh.position.x, camera.position.z - pl.mesh.position.z);
    let d = toCam - pl.ang; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    pl.mesh.rotation.y = pl.ang + THREE.MathUtils.clamp(d, -0.6, 0.6) * pl.open * 0.55;
  }
  // S6: as the light climbs, the vault fills with warm light (the climax is the brightest moment of the descent)
  if (ending > 0) {
    const e = THREE.MathUtils.smoothstep(ending, 0.0, 0.9);
    hemi.intensity += 0.6 * e; hemi.color.lerp(new THREE.Color(1.0, 0.72, 0.42), 0.6 * e); hemi.groundColor.lerp(new THREE.Color(0.5, 0.3, 0.14), 0.6 * e);
    renderer.toneMappingExposure += 0.15 * e;
  }
  // final typography
  endEl.classList.toggle('on', ending > 0.82);
  endCount.textContent = woken.size ? `You woke ${woken.size} record${woken.size === 1 ? '' : 's'} on the way down.` : 'The records sleep until light reaches them.';
}

function update(dt: number) {
  time += dt; frame++;
  scroll.update(dt);
  WP = timeline.uOfS(scroll.p);
  scrollSpeed = Math.abs(WP - pPrev) / Math.max(dt, 1e-3); pPrev = WP;
  pointer.update(dt, time);
  fsm.tick(dt, scrollSpeed, false, false);
  rig.focusWeight = fsm.weight;
  rig.pointerWeight = pointer.hasMouse && !reduced ? (fsm.focusing ? 0.25 : 1) : 0;
  rig.update(dt, WP, portrait(), pointer.smooth);
  camera.updateMatrixWorld();
  camPos.copy(camera.position);
  zoneVisibility(camPos);
  // stream strata ahead of the camera (S3 when nearing the passage, S4/S5 before the Bore)
  if (!built.s3 && WP > 0.16) void buildS3();
  if (!built.deep && WP > 0.45) buildDeepMeshes();
  if (!built.vault && WP > 0.62) buildVaultMeshes();
  const pending = (WP > 0.29 && !built.s3) || (WP > 0.62 && !built.deep) || (WP > 0.8 && !built.vault);
  statusEl.classList.toggle('on', pending);
  seeker.update(dt, pointer.smooth, fsm.focusing);
  {
    const sh = seeker.light.shadow, moved = seeker.dir.angleTo(lastSeekerDir) > 0.004 || camPos.distanceToSquared(lastSeekerPos) > 1e-4;
    sh.autoUpdate = profileName === 'high';
    if (!sh.autoUpdate) sh.needsUpdate = moved || frame % 2 === 0 || !sh.map;
    lastSeekerDir.copy(seeker.dir); lastSeekerPos.copy(camPos);
  }
  state.update(dt, seeker, CAPTURE && dt === 0);
  for (let i = 0; i < records.length; i++) if (state.level[i] > 0.35) woken.add(i);
  updateStrata(fsm.focusing ? (WP) : WP, dt);
  if (focusRec) recLamp.position.copy(focusRec.center).addScaledVector(focusRec.normal, 0.35);
  recLamp.intensity = 0.6 * state.selT;
  updateGlowLamps(camPos);
  if (built.deep && groups.deep.visible) updateColumnLod(camPos);
  if (built.s3) { s3.update(camPos, P.lod0R, profileName === 'high', groups.s3.visible); s3.pump(CAPTURE ? 1e9 : P.buildMs); }
  // uniforms
  for (const m of [rock, upperMat, deepMat, deepWallMat, fissMat, roofMat, vaultMat, boreMat]) m.uniforms.uTime.value = time;
  const spotCol = new THREE.Color().copy(seeker.light.color).multiplyScalar(seeker.effIntensity * 0.0024);
  const am = atmo.march.uniforms;
  am.uTime.value = time; am.uSpotPos.value.copy(seeker.light.position); am.uSpotDir.value.copy(seeker.dir);
  am.uSpotAngle.value = seeker.light.angle; am.uSpotCol.value.copy(spotCol);
  if (sun.shadow.map) { am.tShadow.value = sun.shadow.map.texture; am.uShadowMat.value.copy(sun.shadow.matrix); am.uShadowOn.value = 1; }
  const du = dust.material.uniforms;
  du.uCam.value.copy(camPos); du.uTime.value = time;
  du.uSpotPos.value.copy(seeker.light.position); du.uSpotDir.value.copy(seeker.dir); du.uSpotAngle.value = seeker.light.angle;
  du.uSpotCol.value.copy(seeker.light.color).multiplyScalar(seeker.effIntensity * 0.012);
  if (sun.shadow.map) { du.tShadow.value = sun.shadow.map.texture; du.uShadowMat.value.copy(sun.shadow.matrix); du.uShadowOn.value = 1; du.uSunCol.value.copy(sun.color).multiplyScalar((keyId === 'deep' || keyId === 'vault' ? 0.16 : 0.5) * keyFade(WP)); } // S4: motes only glint inside the shafts
  grain.uniforms.uTime.value = time;
  // UI
  railEl.style.transform = `scaleY(${WP.toFixed(4)})`;
  // a moment label ("Record III", "Over the abyss") holds for a short stretch after its key, then the stratum title
  // returns (STEP 4: "Record III" used to linger down the pit and through Throat 3)
  let ch = CHAPTERS[0].label, title = ch;
  for (const c of CHAPTERS) if (WP >= c.p - 0.004) { const isTitle = /^[IVX]+ ·/.test(c.label); if (isTitle) title = c.label; ch = isTitle || WP < c.p + 0.014 ? c.label : title; }
  if (ch !== lastChapter) { lastChapter = ch; chapterEl.classList.remove('on'); void chapterEl.offsetWidth; chapterEl.textContent = ch; chapterEl.classList.add('on'); }
  let si = 0; SCENES.forEach((s, i) => { if (WP >= s.p - 0.002) si = i; });
  nav.querySelectorAll<HTMLElement>('.n').forEach((b, i) => b.classList.toggle('cur', i === si));
  introEl.classList.toggle('gone', WP > 0.006 || introEl.classList.contains('gone') && WP > 0);
  if (pointer.hasMouse && frame % 3 === 0 && !fsm.focusing) { const h = pickAt(pointer.raw.x, pointer.raw.y); document.body.style.cursor = h.rec || h.codex ? 'pointer' : ''; }
}
function render() { renderer.info.reset(); composer.render(); }
let ftAvg = 16, dprCooldown = 0;
function loop(now: number) {
  const dt = Math.min(0.1, (now - (loop as any).last || 16) / 1000); (loop as any).last = now;
  // adaptive resolution BEFORE drawing: a resized canvas is cleared, so resizing after render() let the browser show
  // one empty (black) frame until the next draw
  ftAvg += (dt * 1000 - ftAvg) * 0.05; dprCooldown -= dt;
  const budget = profileName === 'high' ? 1000 / 55 : profileName === 'medium' ? 1000 / 50 : 1000 / 32;
  if (dprCooldown <= 0 && time > 3) {
    if (ftAvg > budget * 1.2 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.15); resize(); dprCooldown = 2; }
    else if (ftAvg < budget * 0.7 && dpr < Math.min(devicePixelRatio, P.dprMax) - 0.01) { dpr = Math.min(Math.min(devicePixelRatio, P.dprMax), dpr + 0.15); resize(); dprCooldown = 3; }
  }
  update(dt); render();
  if (!statsEl.hidden && frame % 15 === 0) statsEl.textContent = statsText();
  requestAnimationFrame(loop);
}
function statsText() {
  const i = renderer.info;
  return `${profileName} · dpr ${dpr.toFixed(2)} · ${ftAvg.toFixed(1)} ms · calls ${i.render.calls} · tris ${(i.render.triangles / 1000).toFixed(0)}k · key ${keyId} · glow ${state.activeCount} · woken ${woken.size}`;
}

// ---------------------------------------------------------------- test API (capture mode steps only through this)
/**
 * Camera continuity on the SCROLL axis (what the user feels): samples scroll progress s, maps it to the pose.
 * turn = degrees the view turns per 1 % of total scroll; perScreen = degrees per 100vh of scroll (absolute, does not
 * depend on the page length). Speed in metres per 1 % of scroll. Peaks over 30 deg/1 % are listed. Desktop and portrait.
 */
function pathReport(step = 0.0005) {
  const pages = Math.round(60 * timeline.stretch);
  const out = { samples: 0, pages, stretch: +timeline.stretch.toFixed(3), maxTurnPer1: 0, maxTurnAt: 0, maxTurnPer1Portrait: 0, maxTurnAtPortrait: 0, maxTurnPerScreen: 0, maxSpeedPer1: 0, maxSpeedAt: 0, minClearS3: Infinity, minClearS3At: 0, peaks: [] as [number, number][], totalTurnDeg: 0 };
  const pose = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 50 };
  for (const portrait of [false, true]) {
    const prev = new THREE.Vector3(), prevDir = new THREE.Vector3(); let has = false;
    for (let s = 0; s <= 1.00001; s += step) {
      const u = timeline.uOfS(Math.min(1, s));
      timeline.sample(u, portrait, pose);
      const dir = pose.target.clone().sub(pose.pos).normalize();
      if (has) {
        const deg = THREE.MathUtils.radToDeg(dir.angleTo(prevDir)), turn = deg * (0.01 / step);
        if (!portrait) {
          out.totalTurnDeg += deg;
          if (turn > out.maxTurnPer1) { out.maxTurnPer1 = turn; out.maxTurnAt = +u.toFixed(4); }
          if (turn > 30) { const last = out.peaks[out.peaks.length - 1]; if (last && u - last[0] < 0.004) { if (turn > last[1]) { last[0] = +u.toFixed(4); last[1] = Math.round(turn); } } else out.peaks.push([+u.toFixed(4), Math.round(turn)]); }
          const sp = pose.pos.distanceTo(prev) * (0.01 / step); if (sp > out.maxSpeedPer1) { out.maxSpeedPer1 = sp; out.maxSpeedAt = +u.toFixed(4); }
        } else if (turn > out.maxTurnPer1Portrait) { out.maxTurnPer1Portrait = turn; out.maxTurnAtPortrait = +u.toFixed(4); }
      }
      if (!portrait && u > RANGES.s3[0] && u < RANGES.s3[1]) { const d = distToBoxes(colliders, pose.pos); if (d.d < out.minClearS3) { out.minClearS3 = d.d; out.minClearS3At = +u.toFixed(4); } }
      prev.copy(pose.pos); prevDir.copy(dir); has = true; if (!portrait) out.samples++;
    }
  }
  out.maxTurnPerScreen = out.maxTurnPer1 * 100 / pages;
  return out;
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
const syncPx = new Uint8Array(4);
async function buildAll() { if (!built.s3) await buildS3(); if (!built.deep) buildDeepMeshes(); if (!built.vault) buildVaultMeshes(); }
const api = {
  ready: false, records, colliders, timings, keys: KEYS,
  setProgress(p: number) { const s = toScroll(p); scroll.scrollToProgress(s); scroll.p = s; scroll.raw = s; WP = p; pPrev = p; },
  step(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) { update(dt); render(); } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, syncPx); return api.state(); }, // readPixels: wait until the GPU has really drawn them
  aim(x: number, y: number) { pointer.raw.x = x; pointer.raw.y = y; pointer.smooth.x = x; pointer.smooth.y = y; pointer.lastInput = performance.now(); },
  select, exit: () => fsm.exit(), wake: () => wakeBtn.click(),
  selectRecord(id: number) { return fsm.request(focusFor(records[id]), 0); },
  state: () => ({ fsm: fsm.state, weight: +fsm.weight.toFixed(3), p: +WP.toFixed(4), selected: state.selected, selT: state.selT, glowing: state.activeCount, woken: woken.size, profile: profileName, dpr, key: keyId, ending: +ending.toFixed(3), locked: scroll.locked, scrollY: scrollY, built: { ...built }, visible: Object.fromEntries(Object.entries(groups).map(([k, g]) => [k, g.visible])), focusKind: fsm.current?.kind ?? null, panel: (panel.querySelector('.t') as HTMLElement).textContent }),
  level: (id: number) => state.level[id],
  audio: () => ({ ctx: audio.ctx ? audio.ctx.state : null, muted: audio.muted, volume: audio.volume }),
  camera: () => ({ pos: camera.position.toArray().map((v) => +v.toFixed(3)), dir: camera.getWorldDirection(new THREE.Vector3()).toArray().map((v) => +v.toFixed(3)), fov: +camera.fov.toFixed(2) }),
  seeker: () => ({ hit: seeker.hit.toArray().map((v) => +v.toFixed(2)), hitName: seeker.hitName, intensity: +seeker.effIntensity.toFixed(1) }),
  scene3: () => scene, cam3: () => camera, pathReport, meanLuma, buildAll, uOfS: (x: number) => timeline.uOfS(x), sOfU: (x: number) => timeline.sOfU(x),
  passReport(sunToo = false) {
    const sm = renderer.shadowMap as any, info = renderer.info;
    const orig = sm.render; let scs = 0, st = 0;
    sm.render = function (...a: any[]) { const c0 = info.render.calls, t0 = info.render.triangles; orig.apply(this, a); scs += info.render.calls - c0; st += info.render.triangles - t0; };
    info.autoReset = false; info.reset();
    if (sunToo) sun.shadow.needsUpdate = true;
    render();
    const out = { totalCalls: info.render.calls, totalTris: info.render.triangles, shadowCalls: scs, shadowTris: st, mainCalls: info.render.calls - scs, mainTris: info.render.triangles - st, sunIncluded: sunToo };
    info.autoReset = true; sm.render = orig;
    return out;
  },
  pose(pos: number[] | null, target?: number[], fov = 50) { rig.override = pos ? { pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target!), fov } : null; atmo.reset(); },
  quality: (q: ProfileName) => applyProfile(q),
  setSeeker: (on: boolean) => { seeker.enabled = on; },
  debug: (o: { flat?: number; sun?: number; u?: Record<string, number>; cu?: Record<string, number>; mat?: string; rk?: Record<string, number | number[]> }) => {
    const mats: Record<string, typeof rock> = { rock, upper: upperMat, deep: deepMat, vault: vaultMat, bore: boreMat };
    if (o.rk) { const m = mats[o.mat ?? 'rock']; for (const k in o.rk) { const v = o.rk[k]; const u = (m.uniforms as any)[k]; if (Array.isArray(v)) u.value.fromArray(v); else u.value = v; } }
    if (o.flat !== undefined) flatDbg = o.flat;
    if (o.sun !== undefined) sun.intensity = o.sun;
    if (o.u) for (const k in o.u) (atmo.march.uniforms as any)[k].value = o.u[k];
    if (o.cu) for (const k in o.cu) (atmo.comp.uniforms as any)[k].value = o.cu[k];
  },
  project(id: number) { const v = records[id].center.clone().project(camera); return { x: v.x, y: v.y, z: v.z }; },
  recordAt: (x: number, y: number) => pickAt(x, y).rec?.id ?? -1,
  extraIds: () => ({ wallI: upperB.records.map((r) => r.id), recIII: deepB.records.map((r) => r.id), plates: vaultB.records.map((r) => r.id) }),
  stats: () => {
    const i = renderer.info;
    let tris = 0;
    scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.geometry.index) tris += (m.geometry.index.count / 3) * ((o as THREE.InstancedMesh).count ?? 1); });
    return { calls: i.render.calls, trianglesDrawn: i.render.triangles, geometries: i.memory.geometries, textures: i.memory.textures, sceneTrisAllLods: tris, programs: (i.programs ?? []).length, timings, aoBake: { on: aoBake.stats.on, applied: aoBake.stats.applied, missing: aoBake.stats.missing.length }, rockSet: rockSet.kind, debris: s3.debrisInfo, records: records.length, extraRecords: extra.length, afterglow: AFTERGLOW, profile: profileName, dpr, buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight], lod0Released: s3.released, built };
  },
};
(window as any).__strata = api;

// ---------------------------------------------------------------- start: S1/S2 first, then the rest streams in while you read
(async () => {
  setLoad(0.05, 'stone textures…'); await nextFrame();
  await aoBake.ready;
  setLoad(0.25, 'the rim and the iron stratum…'); await nextFrame();
  tm('upper', buildUpperMeshes);
  buildPost();
  applyProfile(profileName);
  addEventListener('resize', () => { if (!CAPTURE) { resize(); render(); } }); // draw at once: a resized canvas is cleared
  await rockSet.ready;
  if (CAPTURE || params.has('all')) { setLoad(0.5, 'all strata…'); await buildAll(); }
  setLoad(0.82, 'compiling shaders…'); await nextFrame();
  const p0 = CAPTURE ? 0 : timeline.uOfS(scroll.raw); WP = p0;
  if (!CAPTURE && p0 > 0.16) await buildAll();
  updateStrata(p0, 0);
  rig.update(0, p0, portrait(), pointer.smooth); camera.updateMatrixWorld();
  zoneVisibility(camera.position);
  try { await renderer.compileAsync(scene, camera); } catch { /* compile on first frame */ }
  update(0); render();
  setLoad(1, ''); loadEl.classList.add('done'); document.documentElement.classList.add('ready');
  if (p0 > 0.006) introEl.classList.add('gone');
  api.ready = true;
  if (!CAPTURE) requestAnimationFrame(loop);
})().catch((e) => {
  // STEP 7: an asset or shader failure during start-up must not leave a silent black page
  console.error(e);
  loadEl.classList.add('fail'); loadEl.classList.remove('done');
  setLoad(0, 'STRATA could not start (' + String((e as Error)?.message ?? e).slice(0, 120) + '). Reload the page; if it persists, choose ?q=low or another browser.');
});
// STEP 7: ?bench — a real-time run through the whole descent on THIS device (the only honest fps number we can give):
// scroll progress advances at a fixed rate in rAF, frame times are bucketed per stratum, results shown and logged.
if (params.has('bench') && !CAPTURE) {
  const secs = Math.max(20, +(params.get('bench') || 90) || 90);
  const wait = () => new Promise<void>((r) => { const t = setInterval(() => { if (api.ready) { clearInterval(t); r(); } }, 100); });
  void wait().then(async () => {
    introEl.classList.add('gone');
    const names = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'] as const, ranges = [RANGES.s1, RANGES.s2, RANGES.s3, RANGES.s4, RANGES.s5, RANGES.s6];
    const buckets: Record<string, number[]> = Object.fromEntries(names.map((n) => [n, []]));
    await buildAll();
    let t0 = -1, last = 0;
    await new Promise<void>((done) => {
      const step = (now: number) => {
        if (t0 < 0) { t0 = now; last = now; }
        const s = Math.min(1, (now - t0) / 1000 / secs); scroll.scrollToProgress(s); scroll.raw = s; scroll.p = s; scroll.v = 0; // the bench drives the camera directly (no speed limit)
        const dt = now - last; last = now;
        const u = timeline.uOfS(s); const i = ranges.findIndex((r) => u >= r[0] && u <= r[1]);
        if (dt > 0 && i >= 0 && now - t0 > 500) buckets[names[i]].push(dt);
        if (s < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : 'unknown';
    const rows = names.map((n) => { const a = buckets[n].slice().sort((x, y) => x - y); const avg = a.reduce((x, y) => x + y, 0) / Math.max(1, a.length); const p95 = a[Math.floor(a.length * 0.95)] ?? 0; return { scene: n, frames: a.length, avgMs: +avg.toFixed(1), fps: +(1000 / Math.max(avg, 0.01)).toFixed(1), p95Ms: +p95.toFixed(1), over33ms: a.filter((x) => x > 33.4).length }; });
    const res = { profile: profileName, dpr, size: [innerWidth, innerHeight], buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight], gpu, ua: navigator.userAgent, secs, rows };
    console.log('STRATA bench', JSON.stringify(res));
    const box = document.createElement('div'); box.id = 'bench';
    box.innerHTML = `<p class="t">Benchmark · ${profileName} · ${gl.drawingBufferWidth}×${gl.drawingBufferHeight} · ${gpu}</p><table><tr><th>Stratum</th><th>avg fps</th><th>avg ms</th><th>p95 ms</th><th>&gt;33 ms</th></tr>${rows.map((r) => `<tr><td>${r.scene}</td><td>${r.fps}</td><td>${r.avgMs}</td><td>${r.p95Ms}</td><td>${r.over33ms}/${r.frames}</td></tr>`).join('')}</table><textarea readonly rows="4"></textarea><button type="button">Close</button>`;
    (box.querySelector('textarea') as HTMLTextAreaElement).value = JSON.stringify(res);
    box.querySelector('button')!.addEventListener('click', () => box.remove());
    document.getElementById('ui')!.appendChild(box);
  });
}
// STEP 7: GPU context loss (driver reset, too many tabs): say so, and reload in place when the browser gives it back
renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); statusEl.textContent = 'The graphics context was lost. Restoring…'; statusEl.classList.add('on'); });
renderer.domElement.addEventListener('webglcontextrestored', () => { location.reload(); });
