import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PROFILE, INDEX_CENTER_Y, INDEX_RADIUS, FLOOR_Y, STRATA_BANDS, COLORS } from '../config';
import { M, makeSeamMaterial } from './materials';
import { RecordSet } from './Records';
import type { FocusTarget } from '../engine/state/InteractionFSM';

export interface Region { id: string; yTop: number; yBottom: number; group: THREE.Group }
export interface Seam { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; y: number }
export interface InteractiveRecord {
  id: string; mesh: THREE.Mesh; frame: THREE.Mesh; mat: THREE.MeshStandardMaterial;
  pos: THREE.Vector3; normal: THREE.Vector3; exposure: number; focus: FocusTarget; woken: boolean;
}

// deterministic random so every load (and every test run) builds the same graybox
let seed = 1337;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const range = (a: number, b: number) => a + (b - a) * rnd();

function hash1(n: number) { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }
const radial = (a: number, r: number, y: number) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
const inward = (a: number) => new THREE.Vector3(-Math.cos(a), 0, -Math.sin(a));

export class Bore {
  readonly root = new THREE.Group();
  readonly regions: Region[] = [];
  readonly seams: Seam[] = [];
  readonly recordSets: RecordSet[] = [];
  readonly interactive: InteractiveRecord[] = [];
  /** Oriented / shaped colliders for the camera-path clearance test (tests only, not physics). */
  readonly colliders: { name: string; test: (p: THREE.Vector3, margin: number) => boolean }[] = [];
  readonly lightProxies: THREE.Object3D[] = [];
  wall!: THREE.Mesh;
  pulse!: THREE.Mesh;
  pulseLight!: THREE.PointLight;
  skyfall!: THREE.DirectionalLight;

  constructor(private nearPath: (x: number, y: number, z: number, r: number) => boolean) {
    this.buildWall();
    this.buildRim();
    this.buildIron();
    this.buildThroat('throat1', -220, -260, 22);
    this.buildCarved();
    this.buildThroat('throat2', -580, -640, 17);
    this.buildDeep();
    this.buildThroat('throat3', -900, -951, 12);
    this.buildIndex();
    this.buildPulse();
  }

  private region(id: string, yTop: number, yBottom: number) {
    const group = new THREE.Group(); group.name = id;
    this.root.add(group); this.regions.push({ id, yTop, yBottom, group });
    return group;
  }

  // ───────────────────────── shaft wall (one lathe, strata colours baked into vertex colours)
  private buildWall() {
    const pts: THREE.Vector2[] = [];
    const push = (r: number, y: number) => pts.push(new THREE.Vector2(r, y));
    for (let i = 0; i < PROFILE.length - 1; i++) {
      const [r0, y0] = PROFILE[i], [r1, y1] = PROFILE[i + 1];
      const steps = Math.max(1, Math.round(Math.hypot(r1 - r0, y1 - y0) / 2));
      for (let s = 0; s < steps; s++) push(r0 + ((r1 - r0) * s) / steps, y0 + ((y1 - y0) * s) / steps);
    }
    // Index: sphere arc from the throat opening down to the floor
    const top = Math.asin(12 / INDEX_RADIUS);
    for (let k = 0; k <= 48; k++) {
      const a = top + ((Math.PI - top) * k) / 48;
      push(Math.max(0.01, Math.sin(a) * INDEX_RADIUS), INDEX_CENTER_Y + Math.cos(a) * INDEX_RADIUS);
    }
    const geo = new THREE.LatheGeometry(pts, 112);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color(), a = new THREE.Color(), b = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const band = STRATA_BANDS.find((s) => y <= s.y0 && y > s.y1) ?? STRATA_BANDS[STRATA_BANDS.length - 1];
      a.setHex(band.base); b.setHex(band.alt);
      const layer = Math.floor(y / 3.2);
      const t = hash1(layer) * 0.8 + 0.1 * Math.sin(y * 0.9);
      c.copy(a).lerp(b, t);
      col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.wall = new THREE.Mesh(geo, M.wall);
    this.wall.name = 'shaft-wall';
    this.root.add(this.wall);
    this.lightProxies.push(this.wall);
  }

  private seamRing(group: THREE.Group, r: number, y: number) {
    const mat = makeSeamMaterial();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.32, 112, 1, true), mat);
    mat.side = THREE.DoubleSide;
    mesh.position.y = y;
    group.add(mesh);
    this.seams.push({ mesh, mat, y });
  }
  /** Flat seam on a chamber floor (concentric with the Bore). */
  private floorSeam(group: THREE.Group, r: number, y: number) {
    const mat = makeSeamMaterial(); mat.side = THREE.DoubleSide;
    const mesh = new THREE.Mesh(new THREE.RingGeometry(r - 0.35, r + 0.35, 128), mat);
    mesh.rotation.x = -Math.PI / 2; mesh.position.y = y; group.add(mesh);
    this.seams.push({ mesh, mat, y });
  }

  private figure(group: THREE.Group, p: THREE.Vector3) {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.25, 4, 8), M.figure);
    f.position.copy(p).add(new THREE.Vector3(0, 0.9, 0));
    f.name = 'scale-figure';
    group.add(f);
  }

  // ───────────────────────── S1 rim
  private buildRim() {
    const g = this.region('rim', 30, -60);
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i < 6; i++) { pts.push(new THREE.Vector2(90 + 6 * i, 3 * i)); pts.push(new THREE.Vector2(90 + 6 * i, 3 * (i + 1))); }
    pts.push(new THREE.Vector2(126, 18)); pts.push(new THREE.Vector2(420, 18));
    const terr = new THREE.Mesh(new THREE.LatheGeometry(pts.reverse(), 112), M.stoneTerrace);
    (terr.material as THREE.Material).side = THREE.DoubleSide;
    g.add(terr);
    const a = 2.5;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1, 1.1, 1), M.bronze);
    plinth.position.copy(radial(a, 91.6, 3.55)); g.add(plinth);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.5, 0.35), new THREE.MeshStandardMaterial({ color: 0x3a2f22, emissive: COLORS.seeker, emissiveIntensity: 2.2 }));
    lamp.position.copy(radial(a, 91.6, 4.35)); lamp.name = 'rim-lamp'; g.add(lamp);
    this.figure(g, radial(a + 0.025, 91.2, 3));
    this.seamRing(g, 89.8, -14); this.seamRing(g, 89.8, -29);
  }

  // ───────────────────────── S2 Iron Stratum: scaffold rings, posts, platforms, a functional crane, record wall I
  private buildIron() {
    const g = this.region('iron', -30, -235);
    const R = 74;
    const ringGeo = new THREE.TorusGeometry(R, 0.22, 6, 160);
    for (let y = -52; y >= -212; y -= 12) { const r = new THREE.Mesh(ringGeo, M.alloy); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
    const post = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 180, 0.45), M.alloy, 28);
    const m = new THREE.Matrix4();
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; m.makeTranslation(Math.cos(a) * R, -130, Math.sin(a) * R); post.setMatrixAt(i, m); }
    g.add(post);
    // cantilevered work platforms (functional: they carry the crane and the record wall access)
    const plats = [[0.19, -124], [1.2, -90], [2.214, -178.6], [3.1, -150], [4.2, -110], [5.3, -196]];
    plats.forEach(([a, y], i) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(8, 0.6, 5), M.iron);
      p.position.copy(radial(a, 73.5, y)); p.rotation.y = -a; g.add(p);
      this.obb(`iron-platform-${i}`, p);
    });
    // crane: mast + boom + hoist cable + block. No ornament — every part carries load.
    const ca = 0.19, cy = -124;
    const mast = new THREE.Mesh(new THREE.BoxGeometry(1, 12, 1), M.bronze);
    mast.position.copy(radial(ca, 75, cy + 6.3)); g.add(mast);
    const boom = new THREE.Mesh(new THREE.BoxGeometry(20, 0.9, 0.9), M.bronze);
    boom.position.copy(radial(ca, 66, cy + 11.5)); boom.rotation.y = -ca; boom.rotation.z = 0.08; g.add(boom);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 16, 6), M.iron);
    cable.position.copy(radial(ca, 57, cy + 3.5)); g.add(cable);
    const block = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 1.4), M.iron);
    block.position.copy(radial(ca, 57, cy - 4.5)); g.add(block);
    this.obb('crane-boom', boom); this.obb('crane-block', block); this.obb('crane-mast', mast);
    this.figure(g, radial(0.24, 72, cy + 0.3));
    // hanging cables as foreground parallax — rejected wherever they would cross the camera path
    let placed = 0;
    for (let tries = 0; tries < 400 && placed < 38; tries++) {
      const a = range(0, Math.PI * 2), r = range(28, 66), top = range(-44, -70), len = range(60, 150);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      let bad = false;
      for (let y = top; y > top - len; y -= 6) if (this.nearPath(x, y, z, 4.5)) { bad = true; break; }
      if (bad) continue;
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 5), M.iron);
      c.position.set(x, top - len / 2, z); g.add(c); placed++;
    }
    // record wall I (honed basalt slabs on the sandstone), one interactive record in the middle
    const recs: { pos: THREE.Vector3; normal: THREE.Vector3 }[] = [];
    const wa = 2.214;
    for (let row = 0; row < 3; row++) for (let col = -4; col <= 4; col++) {
      if (row === 1 && col === 0) continue;
      const a = wa + col * 0.024;
      recs.push({ pos: radial(a, 79.7, -170 - row * 2.3), normal: inward(a) });
    }
    const rs = new RecordSet('records-iron', [1.6, 2.0, 0.2], recs, 0x1e1f21);
    g.add(rs.mesh); this.recordSets.push(rs);
    this.addInteractive(g, 'record-I', radial(wa, 79.6, -172.3), inward(wa), [1.7, 2.1],
      'Layer 204 · Settled light, the Iron Age', 'Depth 172 m · Iron Stratum',
      '"We built to reach deeper, and the deeper we went the older the light became."');
    for (let y = -55; y > -215; y -= range(10, 18)) this.seamRing(g, 79.8, y);
    this.skyfall = new THREE.DirectionalLight(0xbfcad6, 1.4);
    this.skyfall.position.set(30, 260, -20); this.skyfall.target.position.set(0, -200, 0);
    this.root.add(this.skyfall, this.skyfall.target);
  }

  private buildThroat(id: string, y0: number, y1: number, r: number) {
    const g = this.region(id, y0 + 10, y1 - 10);
    const rib = new THREE.TorusGeometry(r - 0.7, 0.35, 6, 96);
    for (let y = y0 - 4; y > y1; y -= 5) { const m = new THREE.Mesh(rib, M.alloy); m.rotation.x = Math.PI / 2; m.position.y = y; g.add(m); }
  }

  // ───────────────────────── S3 Carved Stratum: niche galleries (dense only in the visible band), bridges, terraces
  private buildCarved() {
    const g = this.region('carved', -210, -600);
    const R = 110;
    // ledges for the full height, merged into one draw call
    const ledges: THREE.BufferGeometry[] = [];
    for (let y = -264; y > -578; y -= 2.4) { const rg = new THREE.RingGeometry(R - 1.1, R, 112, 1); rg.rotateX(-Math.PI / 2); rg.translate(0, y, 0); ledges.push(rg); }
    const ledgeMesh = new THREE.Mesh(mergeGeometries(ledges), M.stoneDark);
    (ledgeMesh.material as THREE.Material).side = THREE.DoubleSide;
    g.add(ledgeMesh);
    // niches: rectangular, chamfer-free in graybox; one record slab per niche, dividers between
    const recs: { pos: THREE.Vector3; normal: THREE.Vector3 }[] = [];
    const divs: THREE.Matrix4[] = [];
    const cols = 380, yTop = -292, yBot = -432;
    const interAngle = Math.atan2(45, 106), interY = -376.4;
    let interPlaced = false;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion();
    for (let y = yTop; y >= yBot; y -= 2.4) for (let c = 0; c < cols; c++) {
      const a = (c / cols) * Math.PI * 2;
      if (!interPlaced && Math.abs(y - interY) < 1.3 && Math.abs(a - interAngle) < 0.009) { interPlaced = true; continue; }
      recs.push({ pos: radial(a, R - 0.35, y - 1.0), normal: inward(a) });
      const da = a + Math.PI / cols;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -da);
      m.compose(radial(da, R - 0.55, y - 1.0), q, new THREE.Vector3(1, 1, 1));
      divs.push(m.clone());
    }
    const rs = new RecordSet('records-carved', [1.2, 1.75, 0.2], recs, 0x232426);
    g.add(rs.mesh); this.recordSets.push(rs);
    const dm = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 1.9, 0.5), M.stoneDark, divs.length);
    divs.forEach((mm, i) => dm.setMatrixAt(i, mm)); g.add(dm);
    this.addInteractive(g, 'record-II', radial(interAngle, R - 0.3, interY - 1.0), inward(interAngle), [1.25, 1.8],
      'Layer 1,204 · Settled light, the eleventh age', 'Depth 377 m · Carved Stratum',
      '"We measured the dark by what it remembered."');
    // terraces stepping inward at the top of the chamber
    for (let i = 0; i < 4; i++) {
      const t = new THREE.Mesh(new THREE.RingGeometry(R - 6 * (i + 1), R, 112), M.basaltHoned);
      t.rotation.x = -Math.PI / 2; t.position.y = -268 - i * 7; (t.material as THREE.Material).side = THREE.DoubleSide; g.add(t);
    }
    // radial bridges to a central platform (A2), with hair-thin alloy rails, plus a lower pair
    const bridge = (a: number, y: number) => {
      const len = R - 14;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 0.6, 2.2), M.basaltHoned);
      deck.position.copy(radial(a, 14 + len / 2, y)); deck.rotation.y = -a; g.add(deck);
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.05), M.alloy);
        rail.position.copy(deck.position).add(new THREE.Vector3(-Math.sin(a) * s * 1.05, 1.1, Math.cos(a) * s * 1.05)); rail.rotation.y = -a; g.add(rail);
      }
      // support: a thin alloy tension rod from the deck mid-span up to the wall — the bridge is visibly carried
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1, 6), M.alloy);
      const p0 = radial(a, 14 + len * 0.45, y + 0.3), p1 = radial(a, R - 0.5, y + 26);
      rod.position.copy(p0).add(p1).multiplyScalar(0.5); rod.scale.y = p0.distanceTo(p1);
      rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); g.add(rod);
      this.obb(`bridge-${a.toFixed(2)}-${y}`, deck);
      return deck;
    };
    [0.35, 0.35 + Math.PI / 2, 0.35 + Math.PI, 0.35 + 1.5 * Math.PI].forEach((a) => bridge(a, -330));
    [1.1, 1.1 + Math.PI].forEach((a) => bridge(a, -452));
    for (const y of [-330, -452]) {
      const hub = new THREE.Mesh(new THREE.RingGeometry(8, 14, 64), M.basaltHoned);
      hub.rotation.x = -Math.PI / 2; hub.position.y = y + 0.3; (hub.material as THREE.Material).side = THREE.DoubleSide; g.add(hub);
      this.ring(`hub-${y}`, y + 0.3, 8, 14, 0.4);
    }
    this.figure(g, radial(0.35, 58, -329.7));
    for (let y = -270; y > -575; y -= range(12, 22)) this.seamRing(g, R - 0.2, y);
    this.seamRing(g, 17.6, -578); // lit lip of Throat 2: gives the drop at the end of S3 something to aim at
    for (const r of [32, 52, 76, 98]) this.floorSeam(g, r, -579.6); // floor seams converge on Throat 2
  }

  // ───────────────────────── S4 Deep Stratum: raw rock, limited teal crystals, precise alloy rings, record III
  private buildDeep() {
    const g = this.region('deep', -570, -915);
    const R = 58;
    const interA = Math.atan2(-16, 22), interY = -828;
    const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), M.obsidian, 280);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
    let n = 0;
    for (let tries = 0; tries < 2000 && n < 280; tries++) {
      const a = range(0, Math.PI * 2), y = range(-648, -892), sc = range(4, 12);
      if (Math.abs(a - interA) < 0.35 && Math.abs(y - interY) < 14) continue; // keep record III clear
      const r = R - sc * 0.35;
      if (this.nearPath(Math.cos(a) * r, y, Math.sin(a) * r, sc + 2)) continue;
      e.set(range(0, 6), range(0, 6), range(0, 6)); q.setFromEuler(e);
      s.set(sc, sc * range(0.5, 1.3), sc * range(0.6, 1.1));
      m.compose(radial(a, r, y), q, s); rocks.setMatrixAt(n++, m);
    }
    rocks.count = n; g.add(rocks);
    // crystals: three small clusters only (teal stays a rare accent)
    const crystals = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), M.crystal, 42);
    let k = 0;
    for (const [ca, cy] of [[1.0, -690], [3.6, -760], [interA + 0.12, -826]]) for (let i = 0; i < 14; i++) {
      const a = ca + range(-0.06, 0.06), y = cy + range(-3, 3), r = R - range(1, 3.5);
      e.set(range(-0.5, 0.5), range(0, 6), range(-0.5, 0.5)); q.setFromEuler(e);
      s.set(0.35, range(1.2, 2.6), 0.35);
      m.compose(radial(a, r, y), q, s); crystals.setMatrixAt(k++, m);
    }
    g.add(crystals);
    // precise alloy rings bolted into the raw rock, and a narrow walkway arc
    for (const [a, y] of [[2.6, -742], [4.4, -700], [0.9, -805]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(15, 0.45, 8, 96), M.alloy);
      ring.position.copy(radial(a, R - 8, y)); ring.lookAt(0, y, 0); g.add(ring);
      this.torus(`deep-ring-${a}`, ring, 15, 0.45);
    }
    const walk = new THREE.Mesh(new THREE.TorusGeometry(40, 0.7, 4, 96, 2.0), M.alloy);
    walk.rotation.x = Math.PI / 2; walk.rotation.z = 1.7; walk.scale.z = 0.35; walk.position.y = -742; g.add(walk);
    this.ring('deep-walkway', -742, 39.3, 40.7, 0.4);
    const recs: { pos: THREE.Vector3; normal: THREE.Vector3 }[] = [];
    for (let i = -5; i <= 5; i++) { if (i === 0) continue; const a = interA + i * 0.03; recs.push({ pos: radial(a, R - 0.8, interY + (i % 2) * 2.2), normal: inward(a) }); }
    const rs = new RecordSet('records-deep', [1.3, 1.9, 0.25], recs, 0x141518);
    g.add(rs.mesh); this.recordSets.push(rs);
    this.addInteractive(g, 'record-III', radial(interA, R - 0.8, interY), inward(interA), [1.4, 2.0],
      'Layer 9,870 · Light from before words', 'Depth 828 m · Deep Stratum',
      'No script here. Only the pattern of the light itself, pressed into glass.');
    for (let y = -655; y > -895; y -= range(14, 24)) this.seamRing(g, R - 0.2, y);
    this.seamRing(g, 12.6, -898); // lit lip of Throat 3
  }

  // ───────────────────────── S5 Index: sphere, observation ring, converging seams (the SPINE lives in Spine.ts)
  private buildIndex() {
    const g = this.region('index', -890, -1095);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(47, 0.35, 6, 160), M.alloy);
    ring.rotation.x = Math.PI / 2; ring.position.y = -999; g.add(ring);
    const deck = new THREE.Mesh(new THREE.RingGeometry(43.5, 47.5, 128), M.basaltHoned);
    deck.rotation.x = -Math.PI / 2; deck.position.y = -1000.1; (deck.material as THREE.Material).side = THREE.DoubleSide; g.add(deck);
    this.ring('observation-deck', -1000, 43.5, 47.5, 1.2);
    this.figure(g, radial(-0.6, 45.5, -1000));
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(20, 24, 6, 64), M.obsidian);
    pedestal.position.y = FLOOR_Y + 3; g.add(pedestal);
    // seams converging down the sphere (meridians)
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 24; k++) {
        const th = Math.asin(12 / INDEX_RADIUS) + ((Math.PI * 0.92 - Math.asin(12 / INDEX_RADIUS)) * k) / 24;
        const r = Math.sin(th) * (INDEX_RADIUS - 0.25);
        pts.push(new THREE.Vector3(Math.cos(a) * r, INDEX_CENTER_Y + Math.cos(th) * (INDEX_RADIUS - 0.25), Math.sin(a) * r));
      }
      const mat = makeSeamMaterial();
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.18, 4), mat);
      g.add(mesh); this.seams.push({ mesh, mat, y: INDEX_CENTER_Y - 30 });
    }
  }

  // ───────────────────────── ending: an energy ring that rises from the Index to the rim, with a real light
  private buildPulse() {
    this.pulse = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 128), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: COLORS.gold, emissiveIntensity: 6 }));
    this.pulse.rotation.x = Math.PI / 2; this.pulse.visible = false; this.pulse.name = 'energy-pulse';
    this.pulseLight = new THREE.PointLight(COLORS.gold, 0, 160, 1.6);
    this.root.add(this.pulse, this.pulseLight);
  }

  private obb(name: string, mesh: THREE.Mesh) {
    mesh.updateMatrixWorld(true);
    const inv = mesh.matrixWorld.clone().invert();
    mesh.geometry.computeBoundingBox();
    const bb = mesh.geometry.boundingBox!.clone();
    const v = new THREE.Vector3();
    this.colliders.push({ name, test: (p, m) => { v.copy(p).applyMatrix4(inv); return bb.clone().expandByScalar(m).containsPoint(v); } });
  }
  private ring(name: string, y: number, rIn: number, rOut: number, halfH: number) {
    this.colliders.push({ name, test: (p, m) => { const r = Math.hypot(p.x, p.z); return Math.abs(p.y - y) < halfH + m && r > rIn - m && r < rOut + m; } });
  }
  private torus(name: string, mesh: THREE.Mesh, R: number, tube: number) {
    mesh.updateMatrixWorld(true);
    const inv = mesh.matrixWorld.clone().invert(); const v = new THREE.Vector3();
    this.colliders.push({ name, test: (p, m) => { v.copy(p).applyMatrix4(inv); return Math.hypot(Math.hypot(v.x, v.y) - R, v.z) < tube + m; } });
  }

  private addInteractive(g: THREE.Group, id: string, pos: THREE.Vector3, normal: THREE.Vector3, size: [number, number], title: string, meta: string, body: string) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x2a2620, roughness: 0.35, emissive: COLORS.gold, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], 0.28), mat);
    mesh.position.copy(pos); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal); mesh.name = id;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(size[0] + 0.16, size[1] + 0.16, 0.12), M.alloy);
    frame.position.copy(pos).addScaledVector(normal, -0.12); frame.quaternion.copy(mesh.quaternion);
    g.add(mesh, frame);
    const fpos = pos.clone().addScaledVector(normal, 3.6).add(new THREE.Vector3(0, 0.3, 0));
    this.interactive.push({
      id, mesh, frame, mat, pos: pos.clone(), normal: normal.clone(), exposure: 0, woken: false,
      focus: { id, kind: 'record', title, meta, body, pos: [fpos.x, fpos.y, fpos.z], target: [pos.x, pos.y, pos.z], fov: 34 },
    });
  }

  /** Show only regions near the camera; throats occlude the rest. During the ending everything is shown. */
  cull(camY: number, showAll: boolean) {
    // regions are ordered top → bottom (rim, iron, throat1, carved, throat2, deep, throat3, index); throats occlude,
    // so only the current region and two neighbours each way can be seen
    const order = [...this.regions].sort((a, b) => b.yTop - a.yTop);
    let cur = order.findIndex((r) => camY <= r.yTop && camY >= r.yBottom);
    if (cur < 0) cur = camY > order[0].yTop ? 0 : order.length - 1;
    order.forEach((r, i) => { r.group.visible = showAll || Math.abs(i - cur) <= 2; });
  }
}
