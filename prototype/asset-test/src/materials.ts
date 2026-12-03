import * as THREE from 'three';
import type { RockMaps, EngraveMaps } from './textures';

export const GOLD = new THREE.Color(1.0, 0.48, 0.1);

/**
 * Carved rock: world-space triplanar sampling (no UV seams across modules, works on any rotation),
 * two scales mixed against tiling, strata bands from world height, chamfer edge wear, dust on
 * up-facing surfaces, and a cheap "baked" niche occlusion from the module's local depth.
 */
export function makeRockMaterial(maps: RockMaps) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 });
  const uniforms = {
    tORM: { value: maps.orm }, tNrm: { value: maps.normal },
    uScale: { value: 0.42 }, uNrmStrength: { value: 1.0 },
    uLime: { value: new THREE.Color(0x8a8378) }, uSand: { value: new THREE.Color(0x7a6150) }, uBasalt: { value: new THREE.Color(0x3a3a3c) },
    uSeam: { value: new THREE.Color(1.0, 0.55, 0.2).multiplyScalar(0.14) },
    uFlat: { value: 0 },
  };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vOPos; varying vec3 vONrm;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
  wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
  #endif
  wp = modelMatrix * wp;
  vWPos = wp.xyz; vWNrm = normalize(mat3(modelMatrix) * wn);
  vOPos = transformed; vONrm = objectNormal;
}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vOPos; varying vec3 vONrm;
uniform sampler2D tORM; uniform sampler2D tNrm; uniform float uScale; uniform float uNrmStrength;
uniform vec3 uLime; uniform vec3 uSand; uniform vec3 uBasalt; uniform vec3 uSeam; uniform float uFlat;
vec4 tri(sampler2D t, vec3 p, vec3 w) {
  return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z;
}`)
      .replace('#include <map_fragment>', `
vec3 triW = pow(abs(vWNrm), vec3(4.0)); triW /= (triW.x + triW.y + triW.z);
vec3 tp = vWPos * uScale;
vec4 ormA = tri(tORM, tp, triW);
vec4 ormB = tri(tORM, tp * 0.173 + 0.37, triW);
vec4 triORM = mix(ormA, ormB, 0.35);
// strata: bands follow world height with a slow horizontal warp
float sy = vWPos.y + 0.9 * sin(vWPos.x * 0.06) + 0.4 * sin(vWPos.x * 0.21 + 1.3);
float band = 0.5 + 0.5 * sin(sy * 1.7 + 2.1 * sin(sy * 0.31));
float dark = smoothstep(0.82, 0.95, 0.5 + 0.5 * sin(sy * 0.53 + 0.7));
vec3 rockCol = mix(uLime, uSand, band);
rockCol = mix(rockCol, uBasalt, dark * 0.85);
// fine sedimentary layering (a few cm to dm) on top of the large bands
float fine = sin(sy * 19.0 + 3.0 * triORM.b) * 0.5 + sin(sy * 7.3 + 1.1) * 0.5;
rockCol *= 1.0 + 0.10 * fine;
rockCol *= 0.55 + 0.75 * triORM.b;
// edge wear: chamfer faces (object normal not axis-aligned) are lighter and chipped
vec3 an = abs(normalize(vONrm));
float edge = smoothstep(0.12, 0.3, 1.0 - max(an.x, max(an.y, an.z)));
rockCol = mix(rockCol, rockCol * 1.35 + 0.03, edge * (0.6 + 0.4 * ormA.b));
// dust on up-facing surfaces
float up = smoothstep(0.6, 0.95, vWNrm.y);
rockCol = mix(rockCol, vec3(0.62, 0.58, 0.52), up * 0.45);
// cracks darken
rockCol *= 1.0 - triORM.a * 0.25;
diffuseColor.rgb = uFlat > 0.5 ? vec3(0.42) : rockCol;
`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = uFlat > 0.5 ? 0.9 : clamp(0.55 + 0.4 * triORM.g + up * 0.1 - edge * 0.08, 0.3, 1.0);`)
      .replace('#include <normal_fragment_maps>', `
if (uFlat < 0.5) {
  vec3 wn = normalize(vWNrm);
  vec3 nX = (texture2D(tNrm, tp.zy).xyz * 2.0 - 1.0); nX.xy *= uNrmStrength;
  vec3 nY = (texture2D(tNrm, tp.xz).xyz * 2.0 - 1.0); nY.xy *= uNrmStrength;
  vec3 nZ = (texture2D(tNrm, tp.xy).xyz * 2.0 - 1.0); nZ.xy *= uNrmStrength;
  nX = vec3(nX.xy + wn.zy, abs(nX.z) * wn.x);
  nY = vec3(nY.xy + wn.xz, abs(nY.z) * wn.y);
  nZ = vec3(nZ.xy + wn.xy, abs(nZ.z) * wn.z);
  vec3 bw = normalize(nX.zyx * triW.x + nY.xzy * triW.y + nZ.xyz * triW.z);
  normal = normalize((viewMatrix * vec4(bw, 0.0)).xyz);
}`)
      .replace('#include <aomap_fragment>', `
// cavity AO from texture + niche depth occlusion (module-local z: 0 at the face, -0.8 at the back)
float nicheAO = mix(1.0, 0.35, smoothstep(-0.05, -0.75, vOPos.z));
float ambientOcclusion = (uFlat > 0.5 ? 1.0 : mix(1.0, triORM.r, 0.9)) * nicheAO;
reflectedLight.indirectDiffuse *= ambientOcclusion;
reflectedLight.indirectSpecular *= ambientOcclusion;
reflectedLight.directDiffuse *= mix(1.0, nicheAO, 0.35);
`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
// dormant amber seams at the boundaries of dark strata
float seamD = 0.5 - abs(fract(sy * 0.41 + 0.11) - 0.5); // 0 on the seam line
float seam = 1.0 - smoothstep(0.0, 0.006, seamD);
totalEmissiveRadiance += uFlat > 0.5 ? vec3(0.0) : uSeam * seam * (0.5 + triORM.b);`);
  };
  m.customProgramCacheKey = () => 'strata-rock-v1';
  return { material: m, uniforms };
}

/**
 * Honed basalt record slab. Per-instance attributes: aExposure (Seeker), aSelected, aVariant (atlas row).
 * The engraving grooves are both a normal map (real relief, lit by the Seeker) and the only place
 * the record glows — the face itself never glows.
 */
export function makeSlabMaterial(eng: EngraveMaps, rock: RockMaps) {
  const m = new THREE.MeshStandardMaterial({ color: 0x1f2022, roughness: 0.42, metalness: 0, normalMap: eng.normal });
  m.normalScale.set(1.2, 1.2);
  const uniforms = {
    tMask: { value: eng.mask }, tORM: { value: rock.orm }, uVariants: { value: eng.variants },
    uGold: { value: GOLD.clone() }, uDormant: { value: 0.06 }, uGain: { value: 1.05 }, uSelGain: { value: 0.8 }, uTime: { value: 0 },
    uFlat: { value: 0 },
  };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aExposure; attribute float aSelected; attribute float aVariant;
uniform float uVariants;
varying float vExposure; varying float vSelected; varying vec2 vAtlasUv; varying vec2 vFaceUv; varying float vFront;`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
vExposure = aExposure; vSelected = aSelected;
vFaceUv = uv;
vAtlasUv = vec2(uv.x, (uv.y + (uVariants - 1.0 - aVariant)) / uVariants);
#ifdef USE_NORMALMAP
vNormalMapUv = vAtlasUv;
#endif
vFront = step(0.9, normal.z);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D tMask; uniform sampler2D tORM; uniform vec3 uGold; uniform float uDormant; uniform float uGain; uniform float uSelGain; uniform float uTime; uniform float uFlat;
varying float vExposure; varying float vSelected; varying vec2 vAtlasUv; varying vec2 vFaceUv; varying float vFront;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
vec4 so = texture2D(tORM, vFaceUv * vec2(1.6, 1.0) * 0.9);
float groove = texture2D(tMask, vAtlasUv).r * vFront;
diffuseColor.rgb = uFlat > 0.5 ? vec3(0.2) : diffuseColor.rgb * (0.75 + 0.5 * so.b) * (1.0 - groove * 0.4);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = uFlat > 0.5 ? 0.9 : clamp(0.34 + 0.25 * so.g + groove * 0.35, 0.2, 1.0);`)
      .replace('#include <normal_fragment_maps>', `
#ifdef USE_NORMALMAP
if (vFront > 0.5 && uFlat < 0.5) {
  vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
  mapN.xy *= normalScale;
  normal = normalize(tbn * mapN);
}
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float e = vExposure * vExposure;
float pulse = 0.85 + 0.15 * sin(uTime * 2.2);
float level = uDormant + e * uGain + vSelected * uSelGain * pulse;
totalEmissiveRadiance += uFlat > 0.5 ? vec3(0.0) : uGold * groove * level;`);
  };
  m.customProgramCacheKey = () => 'strata-slab-v1';
  return { material: m, uniforms };
}

/** Oxidised bronze rim. Real metal: only reflects light and environment, never glows on its own. */
export function makeBronzeMaterial(rock: RockMaps) {
  const m = new THREE.MeshStandardMaterial({ color: 0x8a6440, metalness: 1, roughness: 0.5, roughnessMap: rock.orm });
  const uniforms = { uFlat: { value: 0 }, uSel: { value: 0 } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uFlat;`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
if (uFlat > 0.5) { metalnessFactor = 0.0; roughnessFactor = 0.9; diffuseColor.rgb = vec3(0.35); }`);
  };
  m.customProgramCacheKey = () => 'strata-bronze-v1';
  return { material: m, uniforms };
}
