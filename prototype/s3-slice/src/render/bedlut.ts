import * as THREE from 'three';
import { noise3 } from '../world/noise';

/**
 * The geometry's rock beds (walls.ts bedRelief) as lookup textures, so the shader can pick the scanned material per bed
 * exactly where the carved relief puts each bed: a hard bed stands proud and gets the hard laminated rock, a soft bed is
 * recessed and gets the eroded one. bedRelief is:
 *   yw = y + 0.6 n(x*0.02+5, 0.3, z*0.02) + 0.15 n(x*0.09, 1.7, z*0.09)      -> BED_XZ holds the xz warp
 *   t  = yw*1.1 + 0.5 n(yw*0.31, 7.7, 0.5)                                   -> BED_Y holds the second term
 *   bed = floor(t), hard = hash1(bed*7919+13) > 0.55
 * Both terms are smooth (wavelengths of metres), so linear filtering at 0.5 m / 0.1 m reproduces them to about a millimetre.
 */
export const BED_XZ = { x0: -56, z0: -300, step: 0.5, nx: 225, nz: 641 };
export const BED_Y = { y0: -170, step: 0.1, n: 3200 };

export function makeBedLuts() {
  const xz = new Uint16Array(BED_XZ.nx * BED_XZ.nz);
  for (let j = 0; j < BED_XZ.nz; j++) for (let i = 0; i < BED_XZ.nx; i++) {
    const x = BED_XZ.x0 + i * BED_XZ.step, z = BED_XZ.z0 + j * BED_XZ.step;
    xz[j * BED_XZ.nx + i] = THREE.DataUtils.toHalfFloat(0.6 * noise3(x * 0.02 + 5, 0.3, z * 0.02) + 0.15 * noise3(x * 0.09, 1.7, z * 0.09));
  }
  const y = new Uint16Array(BED_Y.n);
  for (let i = 0; i < BED_Y.n; i++) { const yw = BED_Y.y0 + i * BED_Y.step; y[i] = THREE.DataUtils.toHalfFloat(0.5 * noise3(yw * 0.31, 7.7, 0.5)); }
  const mk = (data: Uint16Array, w: number, h: number) => {
    const t = new THREE.DataTexture(data, w, h, THREE.RedFormat, THREE.HalfFloatType);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.needsUpdate = true;
    return t;
  };
  return { xz: mk(xz, BED_XZ.nx, BED_XZ.nz), y: mk(y, BED_Y.n, 1) };
}

/** GLSL: bed coordinate t and hardness at a world position (needs uniforms tBedXZ, tBedY). */
export const BED_GLSL = /* glsl */ `
uniform sampler2D tBedXZ; uniform sampler2D tBedY;
float hash1u(int n) {
  uint h = uint(n) * 374761393u ^ 0x5bd1e995u;
  h = (h ^ (h >> 15u)) * 2246822519u; h ^= h >> 13u;
  return float(h) / 4294967296.0;
}
float bedT(vec3 p) {
  vec2 uv = (p.xz - vec2(${BED_XZ.x0.toFixed(1)}, ${BED_XZ.z0.toFixed(1)})) / ${BED_XZ.step.toFixed(2)};
  float yw = p.y + texture2D(tBedXZ, (uv + 0.5) / vec2(${BED_XZ.nx}.0, ${BED_XZ.nz}.0)).r;
  float u = (yw - (${BED_Y.y0.toFixed(1)})) / ${BED_Y.step.toFixed(2)};
  return yw * 1.1 + texture2D(tBedY, vec2((u + 0.5) / ${BED_Y.n}.0, 0.5)).r;
}
float bedHard(float bid) { return hash1u(int(bid) * 7919 + 13); }
`;
