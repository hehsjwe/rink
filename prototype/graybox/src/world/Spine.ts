import * as THREE from 'three';
import { COLORS, FLOOR_Y } from '../config';
import { M, makeRecordMaterial } from './materials';

/**
 * Two graybox CODEX candidates in the same place, same scale, for direct comparison.
 *  A — SOLID SPINE: the generated D2 image — one twisted column of stacked plates, light lines between plates.
 *  B — OPEN SPINE: two helical strands of free plates around a hollow core of gold energy; plates move on their own,
 *      respond to the Seeker Light, light up by height, and pass energy from bottom to top.
 * Both expose the same API so the rest of the prototype does not care which one is shown.
 */
const BASE = FLOOR_Y + 6; // top of the pedestal
const HEIGHT = 100;

function instanced(geo: THREE.BufferGeometry, mat: THREE.Material, n: number) {
  const exp = new Float32Array(n);
  const attr = new THREE.InstancedBufferAttribute(exp, 1); attr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aExposure', attr);
  const mesh = new THREE.InstancedMesh(geo, mat, n);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  return { mesh, exp, attr };
}

export interface SpineVariant {
  id: 'A' | 'B';
  group: THREE.Group;
  proxy: THREE.Mesh; // invisible click / light target
  update(dt: number, time: number, activation: { core: number; plates: number }, seekerHit: THREE.Vector3 | null, lightOn: boolean): void;
  stats(): { drawCalls: number; triangles: number; movableParts: number };
}

export function buildSolidSpine(): SpineVariant {
  const group = new THREE.Group(); group.name = 'spine-A-solid';
  const N = 64;
  const radius = (i: number) => 13 - (9.5 * i) / (N - 1);
  const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x34363a, roughness: 0.4 }), N);
  const linesMat = makeRecordMaterial(0x0b0b0c);
  const lines = instanced(new THREE.BoxGeometry(1, 1, 1), linesMat, N);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const pitch = HEIGHT / N;
  for (let i = 0; i < N; i++) {
    const r = radius(i), y = BASE + i * pitch + pitch / 2;
    q.setFromAxisAngle(up, i * 0.16);
    m.compose(new THREE.Vector3(0, y, 0), q, new THREE.Vector3(r * 2, pitch * 0.8, r * 1.45)); plates.setMatrixAt(i, m);
    m.compose(new THREE.Vector3(0, y + pitch * 0.45, 0), q, new THREE.Vector3(r * 1.9, pitch * 0.12, r * 1.35)); lines.mesh.setMatrixAt(i, m);
  }
  group.add(plates, lines.mesh);
  // helical alloy ribbon
  const pts: THREE.Vector3[] = [];
  for (let k = 0; k <= 200; k++) { const i = (k / 200) * (N - 1); const a = i * 0.16 + 0.7; const r = radius(i) * 1.12 + 0.4; pts.push(new THREE.Vector3(Math.cos(a) * r, BASE + i * pitch, Math.sin(a) * r)); }
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.28, 5), M.alloy));
  const proxy = new THREE.Mesh(new THREE.CylinderGeometry(9, 14, HEIGHT, 16, 1), new THREE.MeshBasicMaterial({ visible: false }));
  proxy.position.y = BASE + HEIGHT / 2; proxy.name = 'codex-proxy'; group.add(proxy);
  return {
    id: 'A', group, proxy,
    update(_dt, _t, act) {
      for (let i = 0; i < N; i++) {
        const h = i / (N - 1);
        lines.exp[i] = 0.18 + 0.82 * THREE.MathUtils.smoothstep(act.plates * 1.15 - h, 0, 0.15) + 0.1 * act.core;
      }
      lines.attr.needsUpdate = true;
    },
    stats: () => ({ drawCalls: 4, triangles: N * 12 * 2 + 400 * 5 * 2, movableParts: 0 }),
  };
}

export function buildOpenSpine(): SpineVariant {
  const group = new THREE.Group(); group.name = 'spine-B-open';
  const PER = 46, N = PER * 2;
  const helixR = (h: number) => 11 - 6.2 * h;
  const plateMat = makeRecordMaterial(0x34363a);
  const plates = instanced(new THREE.BoxGeometry(1, 1, 1), plateMat, N);
  const base: { y: number; a: number; h: number; w: number; d: number }[] = [];
  for (let s = 0; s < 2; s++) for (let i = 0; i < PER; i++) {
    const h = i / (PER - 1);
    base.push({ y: BASE + 2 + h * (HEIGHT - 6), a: i * 0.31 + s * Math.PI, h, w: 6 - 3.2 * h, d: 3 - 1.5 * h });
  }
  // plates move every frame: a bounding sphere computed before the first update would cull them forever
  plates.mesh.frustumCulled = false;
  group.add(plates.mesh);
  // gold energy core: stacked segments so energy can travel bottom → top
  const SEG = 24;
  const coreMat = makeRecordMaterial(0x15120c);
  coreMat.emissive = new THREE.Color(COLORS.gold); coreMat.emissiveIntensity = 0.04;
  const core = instanced(new THREE.CylinderGeometry(1, 1, 1, 16, 1), coreMat, SEG);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let k = 0; k < SEG; k++) {
    const h = k / (SEG - 1), seg = (HEIGHT - 4) / SEG;
    m.compose(new THREE.Vector3(0, BASE + 1 + k * seg + seg / 2, 0), q.identity(), new THREE.Vector3(1.9 - 1.0 * h, seg * 0.92, 1.9 - 1.0 * h));
    core.mesh.setMatrixAt(k, m);
  }
  group.add(core.mesh);
  // real light inside the core: lights the plates for real when the Codex wakes (emissive alone never lights anything)
  const coreLight = new THREE.PointLight(COLORS.gold, 0, 70, 1.4);
  coreLight.position.y = BASE + 30; group.add(coreLight);
  // alloy ribs (partial arcs) holding the strands
  for (let k = 0; k < 8; k++) {
    const h = (k + 0.5) / 8;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(helixR(h) + 2.4, 0.2, 5, 64, Math.PI * 1.4), M.alloy);
    rib.rotation.x = Math.PI / 2; rib.rotation.z = k * 0.9; rib.position.y = BASE + 2 + h * (HEIGHT - 6); group.add(rib);
  }
  const proxy = new THREE.Mesh(new THREE.CylinderGeometry(6, 13, HEIGHT, 16, 1), new THREE.MeshBasicMaterial({ visible: false }));
  proxy.position.y = BASE + HEIGHT / 2; proxy.name = 'codex-proxy'; group.add(proxy);
  const open = new Float32Array(N); // per-plate opening (Seeker / activation)
  const pos = new THREE.Vector3(), scl = new THREE.Vector3(), e = new THREE.Euler();
  return {
    id: 'B', group, proxy,
    update(dt, time, act, hit, lightOn) {
      for (let i = 0; i < N; i++) {
        const b = base[i];
        // breathing + Seeker response: plates near the lit point fan outward
        let target = 0.15 + 0.15 * Math.sin(time * 0.6 + b.h * 6 + (i >= PER ? 1.5 : 0));
        if (hit && lightOn) {
          const px = Math.cos(b.a) * helixR(b.h), pz = Math.sin(b.a) * helixR(b.h);
          const d = Math.hypot(px - hit.x, b.y - hit.y, pz - hit.z);
          if (d < 10) target += 1.0 * (1 - d / 10);
        }
        const lit = THREE.MathUtils.smoothstep(act.plates * 1.15 - b.h, 0, 0.12);
        target += 0.6 * lit;
        open[i] += (target - open[i]) * Math.min(1, dt * 4);
        const r = helixR(b.h) + 1.2 * open[i];
        pos.set(Math.cos(b.a) * r, b.y + 0.4 * open[i], Math.sin(b.a) * r);
        e.set(0.25 * open[i], -b.a, 0.12 * open[i]); q.setFromEuler(e);
        scl.set(b.d, 0.9, b.w);
        m.compose(pos, q, scl); plates.mesh.setMatrixAt(i, m);
        plates.exp[i] = Math.max(0.08, Math.min(0.55, lit * 0.5 + (hit && lightOn ? Math.max(0, open[i] - 0.3) * 0.5 : 0)));
      }
      plates.mesh.instanceMatrix.needsUpdate = true; plates.attr.needsUpdate = true;
      for (let k = 0; k < SEG; k++) {
        const h = k / (SEG - 1);
        core.exp[k] = 0.15 * act.core + 0.7 * THREE.MathUtils.smoothstep(act.plates * 1.15 - h, 0, 0.1);
      }
      core.attr.needsUpdate = true;
      coreLight.intensity = 100 * act.core + 220 * act.plates; // was 140/420: near plates clipped to white
      coreLight.position.y = BASE + 6 + (HEIGHT - 12) * Math.min(1, act.plates);
    },
    stats: () => ({ drawCalls: 2 + 8 + 1, triangles: N * 12 + SEG * 64 + 8 * 64 * 5 * 2, movableParts: N }),
  };
}
