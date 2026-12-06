import * as THREE from 'three';
import { rockBox } from '@s3/world/structures';
import { roughNoise } from '@s3/world/walls';
import { fbm3, hash1, smooth } from '@s3/world/noise';
import { V, radialShell, polarDisk, beam, rod, mergeMetal, gridLines, merge } from '../world/geo';
import type { ExtraRecord, Facade } from '../world/facade';
import { BOREX, VAULT } from '../world/zones';

/**
 * S5 THE INDEX and S6: the spherical vault with radial seams that converge below, the thin observation ring, and the
 * Codex as the approved OPEN SPINE: an open double helix of independent stone plates around a gold core, held by
 * alloy rails; light rises from the bottom up. Each plate is a record face (engraved, woken by the Seeker like every
 * record); plates turn a little toward the lamp when lit. In S6 the light travels up the Spine, then the seams, then
 * the fissure toward the strata above.
 */
const { cx, cz } = BOREX;
export const SEAMS = 24;
export const SPINE = { r: 8.4, turns: 2.0, plates: 36, y0: VAULT.spineY0 + 6, y1: VAULT.spineY1 - 2 };
const sphR = (y: number) => Math.sqrt(Math.max(0, VAULT.r * VAULT.r - (y - VAULT.cy) ** 2));

export interface Plate { mesh: THREE.Mesh; base: THREE.Quaternion; pos: THREE.Vector3; ang: number; rec: ExtraRecord; open: number }
export interface VaultBuild { rock: { key: string; geo: THREE.BufferGeometry }[]; metal: { key: string; geo: THREE.BufferGeometry; kind: 'alloy' | 'bronze' }[]; seams: THREE.BufferGeometry; core: THREE.BufferGeometry; lanterns: THREE.Vector3[]; indexLamps: THREE.Vector3[]; plates: { geo: THREE.BufferGeometry; pos: THREE.Vector3; ang: number; rec: ExtraRecord }[]; records: ExtraRecord[] }

export function buildVault(idBase: number): VaultBuild {
  const rock: VaultBuild['rock'] = [];
  const indexLamps: THREE.Vector3[] = [];
  const seamAt = (a: number) => { const s = (a / (Math.PI * 2)) * SEAMS; return Math.abs(s - Math.round(s)) * (Math.PI * 2 / SEAMS) * VAULT.r; }; // metres to the nearest seam
  // vault shell: obsidian-dark rock, smoothed by water, seams cut as shallow channels from the crown to the floor
  const top = -380, bot = VAULT.cy - VAULT.r + 2;
  rock.push({ key: 'v-shell', geo: radialShell({
    cx, cz, ys: gridLines(bot, top, 0.9), nu: SEAMS * 14,
    radius: (a, y) => {
      const r = sphR(y), x = Math.sin(a), z = Math.cos(a);
      const ds = seamAt(a) * (r / VAULT.r);
      const channel = -0.35 * (1 - smooth(0.12, 0.45, ds));
      return r + 0.5 * fbm3(x * 2.5, y * 0.05, z * 2.5, 3) + 0.15 * roughNoise(cx + x * r, y, cz + z * r) - channel * 1;
    },
    ao: (a, y) => (seamAt(a) < 0.3 ? 0.55 : 0.85) * (0.6 + 0.4 * smooth(bot, VAULT.cy, y)),
  }) });
  // floor: a shallow basin with a dark pool around the Spine's plinth
  rock.push({ key: 'v-floor', geo: polarDisk({ cx, cz, rs: gridLines(0, sphR(bot) + 1, 0.8), nu: 160, height: (r, a) => bot + 0.4 * smooth(4, sphR(bot), r) * (r * 0.08) + 0.08 * fbm3(Math.sin(a) * r * 0.3, 0, Math.cos(a) * r * 0.3, 2) - 0.25 * smooth(12, 5, r), ao: (r) => 0.6 + 0.3 * smooth(4, 10, r) }) });
  // the plinth: three stepped drums of cut stone
  rock.push({ key: 'v-plinth', geo: merge([
    rockBox(V(11, 1.4, 11), V(cx, bot + 0.6, cz), V(5, 2, 5), { chipR: 0.3, chip: 0.15 }),
    rockBox(V(8, 1.6, 8), V(cx, bot + 2.1, cz), V(4, 2, 4), { chipR: 0.25, chip: 0.12 }),
    rockBox(V(5.2, 2.4, 5.2), V(cx, bot + 4.0, cz), V(3, 3, 3), { chipR: 0.2, chip: 0.1 }),
  ]) });
  // ---------------------------------------------------------------- THE INDEX: tiers of ledges and record tablets
  // between the seams, the whole inner sphere is shelved like an archive: a cornice ledge every 6.4 m and, on each
  // ledge, a row of upright stone tablets leaning back on the wall (some missing, some fallen forward). The small,
  // repeated human-sized unit is what gives the 108 m sphere its scale; the seams stay clear as the light's roads.
  {
    const idx: THREE.BufferGeometry[] = [], bay = (Math.PI * 2) / SEAMS;
    let tier = 0;
    const place = (g: THREE.BufferGeometry, a: number, tilt: number, r: number, y: number) => {
      g.rotateX(-tilt); g.rotateY(a); g.translate(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r); return g;
    };
    for (let y = bot + 7.5; y < top - 4; y += 6.4) {
      const r0 = sphR(y), tilt = Math.asin(THREE.MathUtils.clamp((y - VAULT.cy) / VAULT.r, -1, 1));
      tier++;
      if (Math.abs(tilt) > 1.05) continue;
      for (let k = 0; k < SEAMS; k++) {
        const a = (k + 0.5) * bay, chord = 2 * r0 * Math.sin(bay / 2) - 1.6;
        if (chord < 3) continue;
        const rnd = (j: number) => hash1(k * 131 + Math.round(y) * 17 + j);
        // the ledge: a dressed cornice, its top a little worn
        idx.push(place(rockBox(V(chord, 0.55, 1.9), V(0, 0, 0), V(Math.ceil(chord / 1.2), 1, 2), { chipR: 0.14, chip: 0.14, erosion: 0.35, seed: k + y }), a, 0, r0 * Math.cos(bay / 2) - 0.2, y));
        // a keeper's lamp on some ledges: points of warm light across the sphere (they give the dark its depth)
        if (hash1(k * 71 + tier * 13 + 3) < 0.16) { const al = a + (hash1(k + tier * 5) - 0.5) * bay * 0.6, rl = r0 * Math.cos(bay / 2) - 1.0; indexLamps.push(V(cx + Math.sin(al) * rl, y + 0.55, cz + Math.cos(al) * rl)); }
        // tablets standing on it, leaning back toward the wall
        const nT = Math.max(2, Math.floor(chord / 1.9));
        for (let j = 0; j < nT; j++) {
          const rr = rnd(j);
          if (rr < 0.12) continue; // a gap: taken
          const h = 2.6 + 0.9 * rnd(j + 40), w = 1.15 + 0.35 * rnd(j + 80), off = -chord / 2 + (j + 0.5) * (chord / nT) + (rnd(j + 120) - 0.5) * 0.3;
          const g = rockBox(V(w, h, 0.26), V(0, 0, 0), V(2, 3, 1), { chipR: 0.08, chip: 0.1, erosion: 0.25, seed: k * 7 + j + y });
          const fallen = rr > 0.95, aj = a + off / r0, lean = tilt > 0 ? -tilt - 0.05 : 0.1 - tilt * 0.9;
          g.translate(0, h / 2, 0);
          g.rotateX(fallen ? -1.25 : lean + 0.05 * (rnd(j + 160) - 0.5));
          g.translate(0, 0, fallen ? -0.4 : 0);
          const rIn = r0 - 0.5;
          g.rotateY(aj); g.translate(cx + Math.sin(aj) * rIn, y + 0.27, cz + Math.cos(aj) * rIn);
          idx.push(g);
        }
      }
    }
    rock.push({ key: 'v-index', geo: merge(idx) });
  }
  // ---------------------------------------------------------------- the seams' light lines (lit from below in S6)
  const seamParts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < SEAMS; k++) {
    const a = (k / SEAMS) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    for (let y = bot + 1; y <= top - 1; y += 1.5) { const r = sphR(y) - 0.08; pts.push(V(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r)); }
    seamParts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 70, 0.07, 4, false));
  }
  // ---------------------------------------------------------------- observation ring and its spokes
  const alloy: THREE.BufferGeometry[] = [], bronze: THREE.BufferGeometry[] = [];
  const ry = VAULT.ringY, rr = VAULT.ringR, n = 96;
  const P = (a: number, r: number, y: number) => V(cx + Math.sin(a) * r, y, cz + Math.cos(a) * r);
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    alloy.push(beam(P(a0, rr, ry), P(a1, rr, ry), 1.6, 0.07));
    for (const w of [-0.78, 0.78]) {
      alloy.push(beam(P(a0, rr + w, ry + 1.06), P(a1, rr + w, ry + 1.06), 0.045, 0.045));
      alloy.push(beam(P(a0, rr + w, ry - 0.1), P(a1, rr + w, ry - 0.1), 0.07, 0.18));
      if (i % 2 === 0) alloy.push(rod(P(a0, rr + w, ry), P(a0, rr + w, ry + 1.08), 0.024));
    }
  }
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.13;
    alloy.push(beam(P(a, rr + 0.8, ry - 0.2), P(a, sphR(ry) - 0.2, ry - 0.2), 0.3, 0.45));
    alloy.push(beam(P(a, rr + 0.8, ry - 0.5), P(a, sphR(ry - 9) - 0.2, ry - 9), 0.18, 0.18));
  }
  // ---------------------------------------------------------------- the OPEN SPINE: core, hoops, helical rails, plates
  // the core: a fluted bronze shaft; light lives in its eight vertical seams (dormant: a faint thread; S6: a rising front)
  const coreH = SPINE.y1 - SPINE.y0 + 8, coreY = (SPINE.y0 + SPINE.y1) / 2 + 1;
  const body = new THREE.CylinderGeometry(1.4, 1.55, coreH, 32, 1, false); body.translate(cx, coreY, cz); bronze.push(body);
  const strips: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + 0.2;
    const st = new THREE.BoxGeometry(0.16, coreH - 1, 0.08); st.rotateY(a); st.translate(cx + Math.sin(a) * 1.47, coreY, cz + Math.cos(a) * 1.47); strips.push(st);
  }
  const core = mergeMetal(strips);
  // lanterns on the observation ring (the Keepers' lamps): small warm globes on short posts, every 45°
  const lanterns: THREE.Vector3[] = [];
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.39; const L = P(a, rr + 0.95, ry + 1.45); lanterns.push(L); alloy.push(rod(P(a, rr + 0.95, ry + 1.06), L.clone().add(V(0, -0.12, 0)), 0.03)); }
  for (let y = SPINE.y0 - 3; y <= SPINE.y1 + 2; y += 5.5) {
    const hoop = new THREE.TorusGeometry(2.7, 0.17, 8, 40); hoop.rotateX(Math.PI / 2); hoop.translate(cx, y, cz); bronze.push(hoop);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + y * 0.1; bronze.push(beam(P(a, 2.6, y), P(a, 1.5, y), 0.12, 0.12)); }
  }
  const plates: VaultBuild['plates'] = [], records: ExtraRecord[] = [];
  const H = SPINE.y1 - SPINE.y0;
  let id = idBase;
  for (let s = 0; s < 2; s++) {
    const rail: THREE.Vector3[] = [], rail2: THREE.Vector3[] = [];
    for (let k = 0; k <= 160; k++) {
      const u = k / 160, a = s * Math.PI + u * SPINE.turns * Math.PI * 2, y = SPINE.y0 + u * H;
      rail.push(P(a, SPINE.r - 1.7, y - 0.4)); rail2.push(P(a, SPINE.r + 1.3, y + 3.4));
    }
    alloy.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail), 360, 0.15, 6, false), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail2), 360, 0.09, 6, false));
    for (let k = 0; k < SPINE.plates / 2; k++) {
      const u = (k + 0.5) / (SPINE.plates / 2), a = s * Math.PI + u * SPINE.turns * Math.PI * 2, y = SPINE.y0 + u * H;
      const w = 4.4 + 0.8 * hash1(k * 7 + s), h = 3.3 + 0.6 * hash1(k * 3 + s * 11), t = 0.55;
      const pos = P(a, SPINE.r, y);
      // a plate: a slab with chipped edges; its outer face is a record (engraved, woken by light)
      const g = rockBox(V(w, h, t), V(0, 0, 0), V(6, 4, 1), { chipR: 0.07, chip: 0.05, erosion: 0.3, seed: k * 17 + s });
      const recA = g.attributes.aRec as THREE.BufferAttribute, pa = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pa.count; i++) {
        if (pa.getZ(i) > t / 2 - 0.03) recA.setXYZW(i, id, 0.01 + 0.97 * hash1(id * 3 + 5), pa.getX(i) + w / 2, pa.getY(i) + h / 2);
      }
      // stand-offs to the rail
      bronze.push(beam(pos.clone().add(V(0, -h / 2, 0)), P(a, SPINE.r - 1.7, y - 0.4), 0.13, 0.13));
      const rec: ExtraRecord = {
        id, side: 0, seg: 0, band: 0, row: k, col: s, kind: 0, seed: recA.getY(pa.count - 1) || 0.5, depth: 0, center: pos.clone().add(V(Math.sin(a) * t / 2, 0, Math.cos(a) * t / 2)),
        normal: V(Math.sin(a), 0, Math.cos(a)), w, h, s0: 0, s1: w, y0: 0, y1: h, pin: false, mergeNext: false, tilt: [0, 0], master: id, span: null,
        facade: null as unknown as Facade, stratum: 'S5', label: `Index plate ${s === 0 ? 'A' : 'B'}-${String(k + 1).padStart(2, '0')}`,
      };
      // seed must match what the shader reads (aRec.y of the face vertices)
      for (let i = 0; i < pa.count; i++) if (recA.getX(i) === id) { rec.seed = recA.getY(i); break; }
      records.push(rec); plates.push({ geo: g, pos, ang: a, rec });
      id++;
    }
  }
  return { rock, metal: [{ key: 'v-alloy', geo: mergeMetal(alloy), kind: 'alloy' }, { key: 'v-bronze', geo: mergeMetal(bronze), kind: 'bronze' }], seams: mergeMetal(seamParts), core, lanterns, indexLamps, plates, records };
}

/** Seam and core light: unlit, additive, a front that rises with uProg (0..1 over the vault's height), from below. */
export function makeEnergyMaterial(color: THREE.Color, y0: number, y1: number) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: color }, uProg: { value: 0 }, uBase: { value: 0.0 }, uY: { value: new THREE.Vector2(y0, y1) }, uTime: { value: 0 } },
    vertexShader: 'varying float vY; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 uCol; uniform float uProg; uniform float uBase; uniform vec2 uY; uniform float uTime; varying float vY;
void main(){ float h = (vY - uY.x) / (uY.y - uY.x); float f = uProg * 1.15 - h;
  float lit = smoothstep(0.0, 0.08, f); float front = exp(-pow(f / 0.03, 2.0)) * step(0.0, uProg - 0.001);
  float k = uBase + lit * 0.9 + front * 2.5 + lit * 0.12 * sin(uTime * 3.0 - vY * 0.4);
  gl_FragColor = vec4(uCol * k, 1.0); }`,
  });
}
export { sphR };
