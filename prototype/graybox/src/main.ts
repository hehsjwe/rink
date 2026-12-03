import * as THREE from 'three';
import { SCENES, COLORS, FOG_KEYS, FLOOR_Y, freeRadiusAt, SEEKER } from './config';
import { CameraTimeline, CAMERA_KEYS } from './engine/camera/timeline';
import { CameraRig } from './engine/camera/CameraRig';
import { ScrollController } from './engine/input/ScrollController';
import { PointerController } from './engine/input/PointerController';
import { InteractionFSM, type FocusTarget } from './engine/state/InteractionFSM';
import { SeekerLight, wallRadiusAt } from './engine/lighting/SeekerLight';
import { Bore, type InteractiveRecord } from './world/Bore';
import { buildSolidSpine, buildOpenSpine, type SpineVariant } from './world/Spine';

// ───────────────────────── options
const Q = new URLSearchParams(location.search);
const CAPTURE = Q.has('capture');
const FREEZE = Q.has('freeze') || CAPTURE;
const isTouch = matchMedia('(pointer: coarse)').matches;

// ───────────────────────── renderer / scene / camera
const app = document.getElementById('app')!;
if (!document.createElement('canvas').getContext('webgl2')) {
  // No WebGL 2 (disabled GPU, very old browser, locked-down viewer): say so instead of a blank page.
  app.innerHTML = '<div style="position:fixed;inset:0;display:grid;place-items:center;padding:24px;text-align:center;color:#e9e4da;background:#07080a;font:15px/1.6 Inter,system-ui,sans-serif"><div><b>STRATA graybox needs WebGL 2.</b><br>This browser did not create a WebGL 2 context. Try a current Chrome, Edge, Firefox or Safari with hardware acceleration on, or run the project locally (prototype/graybox/README.md).</div></div>';
  throw new Error('WebGL 2 unavailable');
}
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = !isTouch;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const fog = new THREE.FogExp2(0x2a3038, 0.004);
scene.fog = fog;
scene.background = new THREE.Color(0x2a3038);
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 1800);
const hemi = new THREE.HemisphereLight(0x9aa6b2, 0x1a1612, 0.35);
scene.add(hemi);

// ───────────────────────── camera timeline + a coarse "near path" test for placing props off the path
const timeline = new CameraTimeline();
const pathSamples: THREE.Vector3[] = [];
for (let i = 0; i <= 900; i++) pathSamples.push(timeline.posCurve.getPoint(i / 900));
const nearPath = (x: number, y: number, z: number, r: number) => pathSamples.some((p) => Math.abs(p.y - y) < r + 3 && Math.hypot(p.x - x, p.z - z) < r);
const rig = new CameraRig(camera, timeline);
rig.capture = CAPTURE;

// ───────────────────────── world
const bore = new Bore(nearPath);
scene.add(bore.root);
const spines: Record<'A' | 'B', SpineVariant> = { A: buildSolidSpine(), B: buildOpenSpine() };
scene.add(spines.A.group, spines.B.group);
let spine: SpineVariant = spines[(Q.get('spine') === 'A' ? 'A' : 'B')];
const setSpine = (v: 'A' | 'B') => { spine = spines[v]; spines.A.group.visible = v === 'A'; spines.B.group.visible = v === 'B'; ui.sync(); };
// shadows only from a few thin structures (cheap) onto the wall and records
bore.root.traverse((o) => {
  if (!(o instanceof THREE.Mesh)) return;
  if (o === bore.wall || o.name.startsWith('records')) o.receiveShadow = true;
  else if (o.name === 'scale-figure' || o.name.startsWith('record-')) o.castShadow = true;
});
bore.colliders.length; // keep reference for tests

const seeker = new SeekerLight(scene, camera, () => [spine.proxy]);
seeker.capture = CAPTURE;
seeker.light.castShadow = !isTouch;

// ───────────────────────── input + state
const spacer = document.getElementById('spacer')!;
const scroll = new ScrollController(spacer, 14);
scroll.capture = CAPTURE;
const pointer = new PointerController(app);
pointer.capture = CAPTURE;
const fsm = new InteractionFSM();
const TRANSITIONS: [number, number][] = [[0.335, 0.38], [0.552, 0.612], [0.752, 0.81]];

const codexFocus: FocusTarget = {
  id: 'codex', kind: 'codex', title: 'The Codex', meta: 'Depth 1,010 m · The Index',
  body: 'Every seam in the Bore ends here. Wake it, and the light goes back up.',
  pos: [28, -996.5, 28], target: [0, -1022, 0], fov: 46,
};

// ───────────────────────── UI (graybox HUD — clearly not final visuals)
const ui = (() => {
  const root = document.getElementById('ui')!;
  root.innerHTML = `
  <div class="badge">STRATA · <b>Graybox prototype</b> · not final visuals</div>
  <div class="controls">
    <button type="button" data-k="spineA">Spine A · Solid</button>
    <button type="button" data-k="spineB">Spine B · Open</button>
    <button type="button" data-k="path">Path view</button>
    <button type="button" data-k="shadow">Light shadows</button>
    <button type="button" data-k="explore">Explore light</button>
  </div>
  <div class="gauge"><div class="track"></div></div>
  <div class="title"><div class="t"></div><div class="s"></div></div>
  <div class="hover">EXTRACT</div>
  <div class="panel" hidden><div class="meta"></div><h2></h2><p></p><div class="row"><button type="button" data-k="back">Back · Esc</button><button type="button" data-k="wake" hidden>Wake the Codex</button></div></div>
  <div class="final"><div><div class="t">Light carries time.</div><div class="s"></div></div></div>
  <div class="jump">${SCENES.map((s, i) => `<button type="button" data-jump="${i}">${s.id}</button>`).join('')}</div>
  <div class="status"></div>
  ${CAPTURE || Q.has('nointro') ? '' : `<div class="intro"><div class="box"><h1>STRATA</h1>
    <p>Graybox prototype for camera, motion and interaction. Shapes and materials are placeholders, not the final look.</p>
    <ul><li>Scroll to descend about 1.1 km. Scroll back up to ascend.</li>
    <li>${isTouch ? 'Hold, then drag to aim the light, or turn on Explore light.' : 'Move the pointer to aim the light. Records wake where it lands.'}</li>
    <li>${isTouch ? 'Tap' : 'Click'} a record with a metal frame, or the Codex, to look closer.</li></ul>
    <div><button type="button" data-k="begin">Begin</button></div></div></div>`}`;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector(s) as T;
  const gauge = $('.gauge');
  [0, 40, 220, 260, 580, 640, 900, 951, 1080].forEach((d) => { const t = document.createElement('div'); t.className = 'tick'; t.style.top = `${(d / 1080) * 100}%`; gauge.appendChild(t); });
  const mark = document.createElement('div'); mark.className = 'mark'; gauge.appendChild(mark);
  const depth = document.createElement('div'); depth.className = 'depth'; gauge.appendChild(depth);
  const btn = (k: string) => $(`[data-k="${k}"]`) as HTMLButtonElement;
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return;
    e.stopPropagation();
    const k = b.dataset.k, j = b.dataset.jump;
    if (k === 'begin') $('.intro').remove();
    if (k === 'spineA') setSpine('A');
    if (k === 'spineB') setSpine('B');
    if (k === 'path') { state.pathView = !state.pathView; sync(); }
    if (k === 'shadow') { seeker.light.castShadow = !seeker.light.castShadow; renderer.shadowMap.enabled = true; scene.traverse((o) => { if ((o as THREE.Mesh).material) ((o as THREE.Mesh).material as THREE.Material).needsUpdate = true; }); sync(); }
    if (k === 'explore') { pointer.setExplore(!pointer.exploreMode); sync(); }
    if (k === 'back') fsm.exit();
    if (k === 'wake') { state.pendingWake = true; fsm.exit(); }
    if (j !== undefined) { if (fsm.focusing) return; const s = SCENES[+j]; scroll.scrollToProgress(s.id === 'S6' ? 0.985 : s.p0 + (s.id === 'S1' ? 0 : 0.012), !CAPTURE); }
  });
  function sync() {
    btn('spineA').setAttribute('aria-pressed', String(spine.id === 'A'));
    btn('spineB').setAttribute('aria-pressed', String(spine.id === 'B'));
    btn('path').setAttribute('aria-pressed', String(state.pathView));
    btn('shadow').setAttribute('aria-pressed', String(seeker.light.castShadow));
    btn('explore').setAttribute('aria-pressed', String(pointer.exploreMode));
  }
  return { root, $, sync, mark, depth, panel: $('.panel'), hover: $('.hover'), title: $('.title'), final: $('.final'), status: $('.status') };
})();

const state = { pathView: Q.has('path'), pendingWake: false, time: 0, hoverId: null as string | null, fps: 60, lastP: 0, speed: 0, awake: 0 };

// ───────────────────────── focus wiring
fsm.onEnterFocus = (t) => {
  scroll.lock();
  rig.focus.pos.set(...t.pos); rig.focus.target.set(...t.target); rig.focus.fov = t.fov;
  ui.panel.hidden = true;
};
fsm.onFocused = (t) => {
  ui.panel.querySelector('.meta')!.textContent = t.meta;
  ui.panel.querySelector('h2')!.textContent = t.title;
  ui.panel.querySelector('p')!.textContent = t.body;
  (ui.panel.querySelector('[data-k="wake"]') as HTMLElement).hidden = t.kind !== 'codex';
  ui.panel.hidden = false;
  ui.root.classList.add('focus-open');
};
fsm.onExitStart = () => { ui.panel.hidden = true; ui.root.classList.remove('focus-open'); };
fsm.onExited = () => {
  scroll.unlock();
  if (state.pendingWake) { state.pendingWake = false; scroll.scrollToProgress(0.985, !CAPTURE); }
};
scroll.onLockedIntent = (a) => { if (a > 260 && (fsm.state === 'FOCUS' || fsm.state === 'FOCUS_ENTERING')) fsm.exit(); };
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') fsm.exit(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) fsm.snap(); });

// ───────────────────────── picking (raycast against the few clickable objects only)
const raycaster = new THREE.Raycaster();
function pickAt(cx: number, cy: number): { kind: 'record'; rec: InteractiveRecord } | { kind: 'codex' } | null {
  raycaster.setFromCamera(new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1), camera);
  const objs: THREE.Object3D[] = [...bore.interactive.filter((r) => r.mesh.parent?.visible).map((r) => r.mesh)];
  if (spine.group.visible) objs.push(spine.proxy);
  const hit = raycaster.intersectObjects(objs, false)[0];
  if (!hit || hit.distance > 160) return null;
  if (hit.object.name === 'codex-proxy') return { kind: 'codex' };
  const rec = bore.interactive.find((r) => r.mesh === hit.object);
  return rec ? { kind: 'record', rec } : null;
}
function select(cx: number, cy: number) {
  if (state.pathView) return 'path-view';
  const h = pickAt(cx, cy);
  if (!h) { if (fsm.state === 'FOCUS') fsm.exit(); return 'none'; }
  const t = h.kind === 'codex' ? codexFocus : h.rec.focus;
  return fsm.request(t, state.speed);
}
renderer.domElement.addEventListener('click', (e) => { if (!isTouch) select(e.clientX, e.clientY); });
pointer.onTap = (x, y) => select(x, y);
let lastHover = 0;
pointer.onMove = (x, y) => {
  const now = performance.now(); if (now - lastHover < 33) return; lastHover = now;
  const h = fsm.focusing ? null : pickAt(x, y);
  state.hoverId = h ? (h.kind === 'codex' ? 'codex' : h.rec.id) : null;
  ui.hover.textContent = h?.kind === 'codex' ? 'THE CODEX' : 'EXTRACT';
  ui.hover.style.opacity = h ? '1' : '0';
  ui.hover.style.left = `${x}px`; ui.hover.style.top = `${y}px`;
  renderer.domElement.style.cursor = h ? 'pointer' : 'default';
};

// ───────────────────────── path view (side cut-away, orthographic)
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 3000);
const pathGroup = new THREE.Group(); pathGroup.visible = false; scene.add(pathGroup);
(() => {
  const cols = [0xe8b872, 0xc98b4a, 0x9fb2c4, 0x7fe6d6, 0xffe2be, 0xffffff];
  SCENES.forEach((s, i) => {
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 60; k++) { const p = s.p0 + ((s.p1 - s.p0) * k) / 60; const o = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 0 }; timeline.sample(p, false, o); pts.push(o.pos); }
    pathGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 1.6, 6), new THREE.MeshBasicMaterial({ color: cols[i], fog: false })));
  });
  CAMERA_KEYS.forEach((k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })); m.position.set(...k.pos); pathGroup.add(m); });
})();
const camMarker = new THREE.Mesh(new THREE.ConeGeometry(5, 14, 12), new THREE.MeshBasicMaterial({ color: 0xff5533, fog: false }));
pathGroup.add(camMarker);
const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);

// ───────────────────────── helpers
const smooth = THREE.MathUtils.smoothstep;
const fogA = new THREE.Color(), fogB = new THREE.Color();
function updateFog(y: number) {
  let i = 0; while (i < FOG_KEYS.length - 2 && y < FOG_KEYS[i + 1][0]) i++;
  const [y0, c0, d0] = FOG_KEYS[i], [y1, c1, d1] = FOG_KEYS[i + 1];
  const t = THREE.MathUtils.clamp((y - y0) / (y1 - y0), 0, 1);
  fogA.setHex(c0); fogB.setHex(c1); fog.color.copy(fogA.lerp(fogB, t)); fog.density = d0 + (d1 - d0) * t;
  (scene.background as THREE.Color).copy(fog.color);
}
const lp = new THREE.Vector3();
const goldC = new THREE.Color(COLORS.gold);
function interactiveExposure(r: InteractiveRecord, dt: number) {
  const L = seeker.light; lp.subVectors(r.pos, L.position);
  const d = lp.length(); let target = 0;
  if (seeker.enabled && d < (L.distance || SEEKER.distance)) {
    const dir = new THREE.Vector3().subVectors(L.target.position, L.position).normalize();
    const cos = lp.dot(dir) / d, cosCone = Math.cos(L.angle);
    const facing = -lp.dot(r.normal) / d;
    if (cos > cosCone && facing > 0.05) target = Math.min(1, Math.sqrt((cos - cosCone) / (1 - cosCone)) * (1 - d / SEEKER.distance) * 1.6 * facing);
  }
  if (target > r.exposure) r.exposure += (target - r.exposure) * Math.min(1, dt * 8);
  else r.exposure = Math.max(target, r.exposure - dt / SEEKER.afterglow);
  if (target > 0.55) r.woken = true;
  // interactive records glow stronger than ordinary ones and pulse while lit, so they can be found
  r.mat.emissiveIntensity = r.exposure * (3.2 + 1.2 * Math.sin(state.time * 5)) + (r.woken ? 0.25 : 0.06);
}
export function activation(p: number) {
  return {
    core: smooth(p, 0.93, 0.955),
    plates: THREE.MathUtils.clamp((p - 0.95) / 0.025, 0, 1),
    pulse: THREE.MathUtils.clamp((p - 0.965) / 0.03, 0, 1),
    type: smooth(p, 0.985, 0.998),
  };
}

// ───────────────────────── frame update (separate from render so tests can step it)
function update(dt: number) {
  if (!FREEZE) state.time += dt;
  scroll.update(dt);
  const p = scroll.p;
  state.speed = Math.abs(p - state.lastP) / Math.max(dt, 1e-3); state.lastP = p;
  const portrait = camera.aspect < 0.85;
  pointer.update(dt, state.time);
  const inTransition = TRANSITIONS.some(([a, b]) => p > a && p < b);
  fsm.tick(dt, state.speed, inTransition, !!state.hoverId);
  rig.focusWeight = fsm.weight;
  const pw = pointer.hasMouse ? (fsm.state === 'SCENE_TRANSITION' ? 0 : fsm.focusing ? 0.35 : 1) : 0;
  rig.pointerWeight += (pw - rig.pointerWeight) * Math.min(1, dt * 3);
  if (CAPTURE) rig.pointerWeight = pw;
  rig.update(dt, p, portrait, pointer.smooth);
  const camY = camera.position.y;
  bore.cull(camY, p > 0.955 || state.pathView);
  updateFog(camY);
  bore.skyfall.intensity = 1.4 * smooth(camY, -260, -30) + 0.03;
  // graybox fill (stronger deeper) so form reads; final lighting comes from bakes.
  // Extra fill inside the Carved chamber stands in for its baked skyfall, so the scale reveal on leaving Throat 1 reads.
  const carved = smooth(camY, -600, -540) * (1 - smooth(camY, -275, -255));
  hemi.intensity = 0.55 + 0.75 * (1 - smooth(camY, -760, -120)) + 1.1 * carved;

  const act = activation(p);
  // at the rim the lamp is only just taken (and the stone is pale): keep it soft until the descent starts
  seeker.update(dt, pointer.smooth, fsm.focusing, (0.15 + 0.85 * (1 - smooth(camY, -60, 10))) * (1 - 0.6 * act.pulse));
  spine.update(dt, state.time, act, seeker.hitObject === 'codex-proxy' ? seeker.hit : null, seeker.enabled);

  // records: real light → record state
  let awake = 0;
  const pulseY = THREE.MathUtils.lerp(FLOOR_Y + 6, 12, Math.pow(act.pulse, 1.15));
  bore.recordSets.forEach((rs) => {
    if (!rs.mesh.parent?.visible) return;
    awake += rs.update(dt, seeker.light, seeker.enabled);
    rs.applyFloor(pulseY, act.pulse);
  });
  bore.interactive.forEach((r) => interactiveExposure(r, dt));
  state.awake = awake;

  // ending: seams light as the energy passes them; the ring carries a real light up the Bore
  for (const s of bore.seams) {
    const lit = act.pulse > 0 ? THREE.MathUtils.clamp((pulseY - s.y) / 25, 0, 1) : 0;
    s.mat.emissiveIntensity = 0.35 + 0.75 * lit; // stays gold after tone mapping instead of clipping to white
    s.mat.emissive.setHex(COLORS.dormant).lerp(goldC, lit);
  }
  bore.pulse.visible = act.pulse > 0 && act.pulse < 1;
  const pr = Math.max(2, wallRadiusAt(pulseY) - 0.6);
  bore.pulse.position.set(0, pulseY, 0); bore.pulse.scale.setScalar(pr);
  bore.pulseLight.position.set(0, pulseY, 0);
  bore.pulseLight.intensity = bore.pulse.visible ? 5200 : 0;

  // DOM
  const sc = SCENES.find((s) => p >= s.p0 && p <= s.p1) ?? SCENES[0];
  const local = (p - sc.p0) / (sc.p1 - sc.p0);
  let op = sc.id === 'S1' ? 1 - smooth(local, 0.22, 0.42) : smooth(local, 0.02, 0.1) * (1 - smooth(local, 0.32, 0.45));
  if (sc.id === 'S6' || fsm.focusing) op = 0;
  ui.title.style.opacity = String(op);
  (ui.title.querySelector('.t') as HTMLElement).textContent = sc.title;
  (ui.title.querySelector('.s') as HTMLElement).textContent = sc.sub;
  ui.final.style.opacity = String(act.type);
  (ui.final.querySelector('.s') as HTMLElement).textContent = `Records woken: ${wokenTotal()} · Scroll up to ascend`;
  const depthM = Math.max(0, -camY);
  ui.mark.style.top = `${Math.min(100, (depthM / 1080) * 100)}%`;
  ui.depth.style.top = ui.mark.style.top; ui.depth.textContent = `${Math.round(depthM).toLocaleString('en-US')} m`;
}

function wokenTotal() { return bore.recordSets.reduce((a, r) => a + r.wokenCount(), 0) + bore.interactive.filter((r) => r.woken).length; }

function render() {
  if (state.pathView) {
    pathGroup.visible = true; renderer.clippingPlanes = [clipPlane]; scene.fog = null;
    const aspect = window.innerWidth / window.innerHeight, h = 1140;
    ortho.left = (-h * aspect) / 2; ortho.right = (h * aspect) / 2; ortho.top = h / 2; ortho.bottom = -h / 2;
    ortho.position.set(0, -530, 1200); ortho.lookAt(0, -530, 0); ortho.updateProjectionMatrix();
    camMarker.position.copy(camera.position);
    camMarker.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(rig.smoothed.target, camera.position).normalize());
    const prevH = hemi.intensity; hemi.intensity = 1.6;
    renderer.render(scene, ortho);
    hemi.intensity = prevH; renderer.clippingPlanes = []; scene.fog = fog; pathGroup.visible = false;
  } else {
    renderer.render(scene, camera);
  }
}

// ───────────────────────── loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, statusT = 0;
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!CAPTURE) update(dt); // capture mode: time only advances through __strata.settle/step (deterministic tests)
  render();
  fpsAcc += dt; fpsN++;
  if (fpsAcc > 0.5) { state.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
  statusT += dt;
  if (statusT > 0.2) {
    statusT = 0;
    const sc = SCENES.find((s) => scroll.p >= s.p0 && scroll.p <= s.p1) ?? SCENES[0];
    const info = renderer.info.render;
    ui.status.innerHTML = `<b>${sc.id}</b> ${sc.name} · p <b>${(scroll.p * 100).toFixed(1)}%</b> · <b>${fsm.state}</b> · Spine ${spine.id} · ${state.fps.toFixed(0)} fps · ${info.calls} calls · ${(info.triangles / 1000).toFixed(0)}k tris · awake ${state.awake}`;
  }
  requestAnimationFrame(frame);
}
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (fsm.current) { rig.focus.pos.set(...fsm.current.pos); rig.focus.target.set(...fsm.current.target); }
});
setSpine(spine.id);
ui.sync();
requestAnimationFrame(frame);

// ───────────────────────── test / review API (used by the Playwright checks; harmless in normal use)
const sampleOut = () => ({ pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 0 });
function setPointer(x: number, y: number) { pointer.raw.x = x; pointer.raw.y = y; pointer.smooth.x = x; pointer.smooth.y = y; pointer.hasMouse = true; pointer.lastInput = performance.now(); }
(window as unknown as { __strata: unknown }).__strata = {
  setProgress(p: number) { scroll.scrollToProgress(p, false); },
  setPointer,
  settle(seconds: number, step = 1 / 30) { for (let t = 0; t < seconds; t += step) update(step); render(); },
  step(seconds: number) { update(seconds); render(); },
  click(cx: number, cy: number) { return select(cx, cy); },
  exit() { fsm.exit(); },
  setSpine, setPathView(on: boolean) { state.pathView = on; ui.sync(); render(); },
  setShadows(on: boolean) { seeker.light.castShadow = on; },
  setSeeker(on: boolean) { seeker.enabled = on; },
  pointer: () => ({ aiming: pointer.aiming, explore: pointer.exploreMode, raw: { ...pointer.raw }, hasMouse: pointer.hasMouse }),
  scrollY: () => window.scrollY,
  activation: () => activation(scroll.p),
  state: () => ({ fps: state.fps, p: scroll.p, raw: scroll.raw, fsm: fsm.state, weight: fsm.weight, locked: scroll.locked, spine: spine.id, ignoredClicks: fsm.ignoredClicks, log: fsm.log.slice(-12), woken: wokenTotal(), awake: state.awake, hitObject: seeker.hitObject }),
  camera: () => ({ pos: camera.position.toArray(), target: rig.smoothed.target.toArray(), fov: camera.fov, aspect: camera.aspect }),
  project(id: string) {
    const obj = id === 'codex' ? spine.proxy : bore.interactive.find((r) => r.id === id)?.mesh;
    if (!obj) return null;
    const v = new THREE.Vector3(); obj.getWorldPosition(v); v.project(camera);
    return { x: (v.x + 1) / 2 * window.innerWidth, y: (1 - v.y) / 2 * window.innerHeight, inFront: v.z < 1 && v.z > -1 };
  },
  exposure(id: string) { return bore.interactive.find((r) => r.id === id)?.exposure ?? null; },
  recordWorld(id: string) { const r = bore.interactive.find((x) => x.id === id); return r ? r.pos.toArray() : null; },
  aimAtRecord(id: string) {
    const r = bore.interactive.find((x) => x.id === id); if (!r) return false;
    const v = r.pos.clone().project(camera); setPointer(v.x, v.y); return true;
  },
  renderInfo: () => ({ ...renderer.info.render, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: renderer.info.programs?.length ?? 0, spine: spine.stats() }),
  gl: () => { const gl = renderer.getContext(); const d = gl.getExtension('WEBGL_debug_renderer_info'); return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); },
  /** Sample the whole camera path: clearance to walls / colliders / Codex, speed and turn rate per 1% of scroll. */
  pathReport(n = 2000) {
    const rows: number[][] = []; const violations: string[] = [];
    let minClear = Infinity, minAt = 0;
    const o = sampleOut(), prev = sampleOut(); let prevDir: THREE.Vector3 | null = null;

    for (let i = 0; i <= n; i++) {
      const p = i / n; timeline.sample(p, false, o);
      const r = Math.hypot(o.pos.x, o.pos.z);
      const clear = freeRadiusAt(o.pos.y) - r;
      if (clear < minClear) { minClear = clear; minAt = p; }
      if (clear < 0) violations.push(`wall @p=${p.toFixed(3)} y=${o.pos.y.toFixed(1)} r=${r.toFixed(1)} free=${freeRadiusAt(o.pos.y).toFixed(1)}`);
      for (const c of bore.colliders) if (c.test(o.pos, 1.2)) violations.push(`${c.name} @p=${p.toFixed(3)}`);
      if (o.pos.y < FLOOR_Y + 60 && o.pos.y > FLOOR_Y + 6 && r < 16) violations.push(`codex @p=${p.toFixed(3)} r=${r.toFixed(1)}`);
      const dir = new THREE.Vector3().subVectors(o.target, o.pos).normalize();
      const speed = i ? o.pos.distanceTo(prev.pos) * (n / 100) : 0; // metres per 1% scroll
      const turn = prevDir ? THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(dir.dot(prevDir), -1, 1))) * (n / 100) : 0; // deg per 1%
      rows.push([p, o.pos.x, o.pos.y, o.pos.z, o.target.x, o.target.y, o.target.z, o.fov, speed, turn, clear]);
      prev.pos.copy(o.pos); prevDir = dir;
    }
    return { minClear, minAt, violations: [...new Set(violations)].slice(0, 50), violationCount: violations.length, rows };
  },
  basePose(p: number, portrait = false) { const o = sampleOut(); timeline.sample(p, portrait, o); return { pos: o.pos.toArray(), target: o.target.toArray(), fov: o.fov }; },
  keyTurns: () => CAMERA_KEYS.slice(0, -1).map((k, i) => ({ from: k.label, p0: k.p, p1: CAMERA_KEYS[i + 1].p, deg: +timeline.turnBetween(i).toFixed(1), degPer1pct: +(timeline.turnBetween(i) / ((CAMERA_KEYS[i + 1].p - k.p) * 100)).toFixed(1), mobileDeg: +timeline.turnBetween(i, true).toFixed(1), yawDeg: +timeline.yawBetween(i).toFixed(1), pitch0: +timeline.pitchAt(i).toFixed(0) })),
  keys: CAMERA_KEYS,
  scenes: SCENES,
};
