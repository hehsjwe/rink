import * as THREE from 'three';
import { SEEKER } from '../config';
import { makeRecordMaterial } from './materials';

/**
 * A set of instanced record slabs. Exposure per slab is computed on the CPU from the real Seeker SpotLight
 * (cone angle, distance falloff, facing) and decays linearly over SEEKER.afterglow seconds once the light leaves.
 */
export class RecordSet {
  readonly mesh: THREE.InstancedMesh;
  readonly centers: Float32Array;
  readonly normals: Float32Array;
  readonly exposure: Float32Array;
  private attr: THREE.InstancedBufferAttribute;
  readonly woken: Uint8Array;
  count: number;

  constructor(readonly name: string, size: [number, number, number], transforms: { pos: THREE.Vector3; normal: THREE.Vector3 }[], baseColor = 0x232426) {
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    this.count = transforms.length;
    this.exposure = new Float32Array(this.count);
    this.attr = new THREE.InstancedBufferAttribute(this.exposure, 1);
    this.attr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aExposure', this.attr);
    this.mesh = new THREE.InstancedMesh(geo, makeRecordMaterial(baseColor, 0.07), this.count);
    this.mesh.name = name;
    this.centers = new Float32Array(this.count * 3);
    this.normals = new Float32Array(this.count * 3);
    this.woken = new Uint8Array(this.count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
    const fwd = new THREE.Vector3(0, 0, 1);
    transforms.forEach((t, i) => {
      q.setFromUnitVectors(fwd, t.normal);
      m.compose(t.pos, q, s);
      this.mesh.setMatrixAt(i, m);
      this.centers.set([t.pos.x, t.pos.y, t.pos.z], i * 3);
      this.normals.set([t.normal.x, t.normal.y, t.normal.z], i * 3);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.computeBoundingSphere();
  }

  /** Returns how many records are currently awake (exposure > 0.05). */
  update(dt: number, light: THREE.SpotLight, lightOn: boolean): number {
    const lp = light.position, lt = light.target.position;
    const dx = lt.x - lp.x, dy = lt.y - lp.y, dz = lt.z - lp.z;
    const dl = Math.hypot(dx, dy, dz) || 1;
    const ux = dx / dl, uy = dy / dl, uz = dz / dl;
    const cosCone = Math.cos(light.angle), range = light.distance || SEEKER.distance;
    const decay = dt / SEEKER.afterglow;
    const rise = Math.min(1, dt * 8);
    let awake = 0;
    const c = this.centers, n = this.normals, e = this.exposure;
    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      const vx = c[i3] - lp.x, vy = c[i3 + 1] - lp.y, vz = c[i3 + 2] - lp.z;
      const d = Math.hypot(vx, vy, vz);
      let target = 0;
      if (lightOn && d < range) {
        const cos = (vx * ux + vy * uy + vz * uz) / d;
        const facing = -(vx * n[i3] + vy * n[i3 + 1] + vz * n[i3 + 2]) / d;
        if (cos > cosCone && facing > 0.05) {
          const coneT = (cos - cosCone) / (1 - cosCone); // 0 at edge → 1 at centre
          const fall = 1 - d / range;
          target = Math.min(1, Math.sqrt(coneT) * fall * 1.6 * facing);
        }
      }
      let v = e[i];
      if (target > v) v += (target - v) * rise;
      else v = Math.max(target, v - decay);
      e[i] = v;
      if (v > 0.05) awake++;
      if (target > 0.55) this.woken[i] = 1; // only the Seeker wakes a record (ending glow does not count)
    }
    this.attr.needsUpdate = true;
    return awake;
  }

  /** Ending: records below the rising energy glow again (does not touch the woken count). */
  applyFloor(pulseY: number, amount: number) {
    if (amount <= 0) return;
    const c = this.centers, e = this.exposure;
    for (let i = 0; i < this.count; i++) {
      const lit = Math.min(1, Math.max(0, (pulseY - c[i * 3 + 1]) / 30)) * amount;
      if (lit > e[i]) e[i] = lit * 0.8;
    }
    this.attr.needsUpdate = true;
  }

  wokenCount() { let k = 0; for (let i = 0; i < this.count; i++) k += this.woken[i]; return k; }
}
