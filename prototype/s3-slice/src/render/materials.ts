import * as THREE from 'three';
import { BED_GLSL } from './bedlut';
import type { RockMaps, RockSet } from './textures';

export const GOLD = new THREE.Color(1.0, 0.47, 0.1);

/**
 * One rock shader for every carved surface (walls, piers, ledges, bridges, passage, Bore).
 * The record faces are part of the same mesh (aRec.x ≥ 0), so a whole wall segment is one draw call.
 *
 * Layers, all in world space (no UV seams, no repetition across modules):
 *  - triplanar detail maps at two scales (grain, pitting, micro-fractures, chisel marks)
 *  - strata: bands of varying thickness and lithology chosen per band, warped by low-frequency noise
 *  - large fractures: sparse Voronoi borders in metres, rendered as depth (bump + occlusion), never as black lines
 *  - mineral traces: iron-oxide seepage streaks, calcite crust, dust on up-facing surfaces
 *  - baked occlusion from the geometry builder (aAO)
 *  - records: honed face, procedural engraving (contours, arcs, notches, drill points) unique per record,
 *    weathering per record, and gold that rises inside the grooves with the Seeker exposure.
 */
export const SKY_GLSL = /* glsl */ `
// Diffuse sky that enters through the ceiling openings: strongest high up and under the five wells, fading into the
// abyss. Light from the openings arrives from above and from the hall's centre line, so surfaces facing up or
// facing across the hall take more of it. (Shared with the haze in the atmosphere pass.)
float skyField(vec3 p) {
  // falls off with depth, but light keeps bouncing down the shaft walls: the galleries 30–60 m down stay readable
  float hgt = smoothstep(-150.0, 46.0, p.y);
  float pools = 0.0;
  pools += exp(-pow((p.z + 14.0) / 16.0, 2.0)); pools += exp(-pow((p.z + 41.0) / 16.0, 2.0));
  pools += exp(-pow((p.z + 83.0) / 16.0, 2.0)); pools += exp(-pow((p.z + 125.0) / 16.0, 2.0));
  pools += exp(-pow((p.z + 163.0) / 16.0, 2.0));
  float inHall = smoothstep(4.0, -6.0, p.z) * smoothstep(-200.0, -178.0, p.z);
  return hgt * hgt * 1.2 * (0.4 + 0.8 * min(pools, 1.0)) * inHall;
}
`;

export function makeRockMaterial(maps: RockMaps, set: RockSet, stateTex: THREE.DataTexture, beds: { xz: THREE.Texture; y: THREE.Texture }) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 });
  const uniforms = {
    tORM: { value: set.wallA }, tNrm: { value: set.wallN }, tFloorA: { value: set.floorA }, tFloorN: { value: set.floorN }, tNoise: { value: maps.noise }, tState: { value: stateTex },
    tBedXZ: { value: beds.xz }, tBedY: { value: beds.y },
    uScale: { value: 0.4 }, uScaleF: { value: 1 / 3 }, uAlbGain: { value: 1 }, uCav: { value: 0.9 }, uNrmStrength: { value: 1.0 }, uDetail: { value: 1 },
    uGold: { value: GOLD.clone() }, uDormant: { value: 0.035 }, uGain: { value: 1.55 }, uSelGain: { value: 0.9 },
    uTime: { value: 0 }, uDirScale: { value: 1 }, uAmbScale: { value: 1 }, uCrack: { value: 1 },
    uBore: { value: 0 }, uSkyFill: { value: new THREE.Color(0.5, 0.58, 0.7).multiplyScalar(0.75) }, uBounce: { value: new THREE.Color(0.55, 0.47, 0.38).multiplyScalar(0.25) },
  };
  // the texture set is known once loaded; the program is compiled after that (main awaits rockSet.ready)
  const bind = () => {
    uniforms.tORM.value = set.wallA; uniforms.tNrm.value = set.wallN; uniforms.tFloorA.value = set.floorA; uniforms.tFloorN.value = set.floorN;
    uniforms.uScale.value = set.kind === 'scan' ? 0.5 : 0.4; // scan tiles: 2 m (Cliff Side is 1.83 m in reality)
    // the graded scans sit ~20% under the procedural set's albedo, and the Blender AO now darkens every recess on top of
    // the scan's own cavity map: 1.35 brings near/mid exposure back to ~0.85-0.9 of STEP 3+ (measured, same poses)
    uniforms.uAlbGain.value = set.kind === 'scan' ? 1.35 : 1;
  };
  const patch = (sh: THREE.WebGLProgramParametersWithUniforms, debris: boolean) => {
    bind();
    const SCAN = set.kind === 'scan';
    if (SCAN) sh.defines = { ...(sh.defines ?? {}), ROCK_SCAN: '' };
    if (debris) sh.defines = { ...(sh.defines ?? {}), ROCK_DEBRIS: '' };
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aAO; attribute vec4 aRec;
uniform highp sampler2D tState;
varying vec3 vWPos; varying vec3 vWNrm; varying float vAO; varying vec4 vRec; varying float vRecW; varying vec4 vState;
#ifdef ROCK_DEBRIS
varying vec2 vUvD;
#endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{
#ifdef ROCK_DEBRIS
  vUvD = uv;
#endif
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vWPos = wp.xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vAO = aAO; vRec = aRec; vRecW = aRec.x >= 0.0 ? 1.0 : 0.0;
  int id = int(max(aRec.x, 0.0) + 0.5);
  vState = aRec.x >= 0.0 ? texelFetch(tState, ivec2(id % 64, id / 64), 0) : vec4(0.0);
}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
#ifdef ROCK_DEBRIS
varying vec2 vUvD; uniform sampler2D tDebNAO;
#endif
varying vec3 vWPos; varying vec3 vWNrm; varying float vAO; varying vec4 vRec; varying float vRecW; varying vec4 vState;
uniform sampler2D tORM; uniform sampler2D tNrm; uniform sampler2D tFloorA; uniform sampler2D tFloorN; uniform sampler2D tNoise;
uniform float uScale; uniform float uScaleF; uniform float uAlbGain; uniform float uCav; uniform float uDetail; uniform float uNrmStrength; uniform vec3 uGold; uniform float uDormant; uniform float uGain; uniform float uSelGain;
uniform float uTime; uniform float uDirScale; uniform float uAmbScale; uniform float uCrack; uniform vec3 uSkyFill; uniform vec3 uBounce; uniform float uBore;
${SKY_GLSL}
${BED_GLSL}
// one scan sample from the wall atlas: lower half hard beds, upper half soft beds. Gradients come from the continuous
// coordinate, so bed offsets and the atlas wrap never pick a wrong mip level.
vec4 atl(sampler2D t, vec2 uv, float hf, vec2 gx, vec2 gy) {
  return textureGrad(t, vec2(uv.x, fract(uv.y) * 0.5 + hf * 0.5), gx * vec2(1.0, 0.5), gy * vec2(1.0, 0.5));
}
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p) { float n = h21(p); return vec2(n, h21(p + n * 17.0)); }
float lowN(vec2 p) { return texture2D(tNoise, p).r; }
vec3 perturbN(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection) {
  vec3 vSigmaX = dFdx(surf_pos); vec3 vSigmaY = dFdy(surf_pos); vec3 vN = surf_norm;
  vec3 R1 = cross(vSigmaY, vN); vec3 R2 = cross(vN, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDirection;
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(fDet) * surf_norm - vGrad);
}
// distance from p to the iso-line of f nearest to it, in metres (f varies ~linearly)
float isoDist(float f, float k) { float d = abs(fract(f) - 0.5); return (0.5 - d) / max(k, 1e-4); }
// procedural engraving: returns (groove 0..1, centre 0..1 = depth inside the groove, keep = weathering)
vec3 engrave(vec2 p, vec2 size, float seed) {
  float s1 = fract(seed * 7.13), s2 = fract(seed * 13.7), s3 = fract(seed * 29.3), s4 = fract(seed * 51.1);
  vec2 q = p / size; // 0..1
  float margin = 0.085;
  vec2 dm = min(p, size - p);
  float inside = smoothstep(margin - 0.01, margin + 0.01, min(dm.x, dm.y));
  float g = 0.0, c = 0.0;
  // 1. strata contours: wavy, uneven spacing, broken into runs
  {
    vec2 np = p * (0.55 + s1 * 0.5) + seed * 9.0;
    float warp = (texture2D(tNoise, np * 0.08).g - 0.5) * (0.5 + s2 * 0.9) + (texture2D(tNoise, np * 0.21 + 0.3).b - 0.5) * 0.18;
    float dens = 4.5 + s3 * 5.0; // lines per metre
    float f = (p.y + warp) * dens + (texture2D(tNoise, vec2(p.y * 0.07, seed)).r - 0.5) * 2.0;
    float k = dens * 1.15;
    float w = 0.008 + 0.006 * s4;
    float d = isoDist(f, k);
    float runs = smoothstep(0.38, 0.47, texture2D(tNoise, vec2(p.x * 0.09 + floor(f) * 0.137, floor(f) * 0.071 + seed)).r);
    float gl = (1.0 - smoothstep(w * 0.35, w, d)) * runs * step(0.18, s2 + 0.25);
    c = max(c, gl * (1.0 - d / w));
    g = max(g, gl);
    // tally notches on a few contours
    float lineId = floor(f);
    float notchRow = step(0.82, h21(vec2(lineId, seed * 31.0)));
    float nx = fract(p.x * (26.0 + s1 * 18.0) + lineId * 0.37);
    float nm = (1.0 - smoothstep(0.08, 0.16, abs(nx - 0.5))) * (1.0 - smoothstep(0.0, 0.03, d - 0.016)) * notchRow * runs;
    g = max(g, nm); c = max(c, nm * 0.7);
  }
  // 2. arcs: concentric partial rings around one or two centres (the "light ring" motif)
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    if (fi > 0.5 && s3 < 0.55) break;
    vec2 ce = vec2(fract(s2 * 3.1 + fi * 0.43), fract(s1 * 5.3 + fi * 0.71)) * size;
    vec2 dv = p - ce; float r = length(dv);
    float ringN = 6.0 + s4 * 10.0;
    float f = r * ringN;
    float d = isoDist(f, ringN);
    float ang = atan(dv.y, dv.x);
    float arc = smoothstep(0.42, 0.52, texture2D(tNoise, vec2(ang * 0.25 + fi, floor(f) * 0.093 + seed)).a);
    float lim = 1.0 - smoothstep(0.18 + s1 * 0.3, 0.24 + s1 * 0.3, r);
    float w = 0.008;
    float gr = (1.0 - smoothstep(w * 0.35, w, d)) * arc * lim * step(0.3, s4 + fi * 0.0);
    g = max(g, gr); c = max(c, gr * (1.0 - d / w));
  }
  // 3. drilled points along a band
  {
    vec2 cell = floor(p / 0.06); vec2 fp = fract(p / 0.06) - 0.5 + (h22(cell + seed) - 0.5) * 0.5;
    float pick = step(0.965 - s1 * 0.03, h21(cell + seed * 13.0)) * step(0.55, texture2D(tNoise, p * 0.05 + seed).b);
    float d = length(fp) * 0.06;
    float gd = (1.0 - smoothstep(0.006, 0.011, d)) * pick;
    g = max(g, gd); c = max(c, gd * (1.0 - d / 0.011));
  }
  // 4. chiselled border groove, slightly wobbly
  {
    float wob = (texture2D(tNoise, p * 0.11 + seed).r - 0.5) * 0.02;
    float d = abs(min(dm.x, dm.y) - margin - wob);
    float gb = (1.0 - smoothstep(0.004, 0.011, d)) * step(0.25, s3);
    g = max(g, gb); c = max(c, gb * (1.0 - d / 0.011));
  }
  g *= mix(1.0, inside, 0.92);
  // weathering per record: worn-away patches, calcite crust, a chipped corner
  float wear = texture2D(tNoise, p * 0.18 + seed * 3.7).g + texture2D(tNoise, p * 0.6 + seed).b * 0.4;
  float keep = smoothstep(0.42, 0.62, wear + 0.25 * q.y - 0.12 * s2);
  return vec3(g * keep, c * keep, keep);
}`)
      .replace('#include <map_fragment>', `
vec3 wn0 = normalize(vWNrm);
// projection weights: on creases (niche lintels, sills, chamfers) the smoothed vertex normal leans toward the
// neighbouring face and would project the scan edge-on (streaks); there the triangle's own normal decides
vec3 nFl = normalize(cross(dFdx(vWPos), dFdy(vWPos))); nFl *= sign(dot(nFl, wn0) + 1e-4);
vec3 wnP = normalize(mix(nFl, wn0, smoothstep(0.86, 0.96, dot(nFl, wn0))));
vec3 triW = pow(abs(wnP), vec3(4.0)); triW /= (triW.x + triW.y + triW.z);
// ---- strata first: the beds also offset the detail maps, so the 2.5 m tile never repeats along a bed ----
vec2 hz = vWPos.xz * 0.0035;
float sy = vWPos.y + (lowN(hz + 0.1) - 0.5) * 9.0 + (texture2D(tNoise, vWPos.xz * 0.011 + vWPos.y * 0.004).g - 0.5) * 2.2;
float bf = sy * 0.11 + (lowN(vec2(sy * 0.006, 0.3)) - 0.5) * 1.6;
float bid = floor(bf), bt = fract(bf);
float mb = sy * 0.8 + (texture2D(tNoise, vec2(sy * 0.02, vWPos.x * 0.003 + vWPos.z * 0.003)).r - 0.5) * 1.2;
float bedR = h21(vec2(floor(mb), bid + 3.0)), bedR2 = h21(vec2(floor(mb) + 0.5, bid + 9.0));
vec2 bo = vec2(bedR * 17.3, bedR2 * 0.37);
vec3 tp = vWPos * uScale;
bool upF = wnP.y > 0.0;
#ifdef ROCK_SCAN
// ---- scanned rock, chosen per geometric bed: hard beds stand proud (Rock022), soft beds are recessed (Cliff Side) ----
float gt = bedT(vWPos);
float gbid = floor(gt), gfr = fract(gt);
float sHalf = bedHard(gbid) > 0.55 ? 0.0 : 1.0;
// real scale: Rock022 2.0 m (no published size; set from its lamina thickness), Cliff Side 1.83 m (published)
float gS = (sHalf > 0.5 ? 1.0 / 1.83 : 0.5) / uScale;
// dressed: the carved zone and the piers were cut back to a tooled face, so the scan's macro relief is shaved off
// there while its grain stays; the raw rock above and below the carved zone keeps the full relief
float dressed = uBore > 0.5 ? 0.0 : smoothstep(33.0, 30.0, vWPos.y) * smoothstep(-38.0, -35.0, vWPos.y);
#ifdef ROCK_DEBRIS
dressed = 0.0; // fallen rock is broken, never tooled
#endif
vec2 gbo = vec2(h21(vec2(gbid, 1.7)) * 13.1, h21(vec2(gbid, 5.3)));
// along a bed, runs of 5-9 m show different parts of the scan; runs meet in a height-blended seam (no 2 m repeat)
vec2 gXx = dFdx(tp.zy) * gS, gXy = dFdy(tp.zy) * gS, gZx = dFdx(tp.xy) * gS, gZy = dFdy(tp.xy) * gS, gYx = dFdx(tp.xz) * gS, gYy = dFdy(tp.xz) * gS;
vec3 tf = vWPos * uScaleF; vec2 gFx = dFdx(tf.xz), gFy = dFdy(tf.xz);
vec4 cX = vec4(0.0), nX4 = vec4(0.5, 0.5, 1.0, 1.0), cY = cX, nY4 = nX4, cZ = cX, nZ4 = nX4;
#define RUN(U, V, GX, GY, C, N) { \
  float ru = (U) / 7.0 + h21(vec2(gbid, 2.9)); float rid = floor(ru), rf = fract(ru); \
  vec2 o1 = gbo + h22(vec2(rid, gbid)) * vec2(7.3, 0.83); \
  C = atl(tORM, vec2(U, V) * uScale * gS + o1, sHalf, GX, GY); N = atl(tNrm, vec2(U, V) * uScale * gS + o1, sHalf, GX, GY); \
  if (rf < 0.09) { \
    vec2 o0 = gbo + h22(vec2(rid - 1.0, gbid)) * vec2(7.3, 0.83); \
    vec4 C0 = atl(tORM, vec2(U, V) * uScale * gS + o0, sHalf, GX, GY), N0 = atl(tNrm, vec2(U, V) * uScale * gS + o0, sHalf, GX, GY); \
    float w = rf / 0.09; float b = clamp(w + (C.a - C0.a) * w * (1.0 - w) * 4.0, 0.0, 1.0); /* 0 at the run boundary, 1 at the end of the seam; height decides in between */ \
    C = mix(C0, C, b); N = mix(N0, N, b); \
  } }
if (triW.x > 0.004) RUN(vWPos.z, vWPos.y, gXx, gXy, cX, nX4)
if (triW.z > 0.004) RUN(vWPos.x, vWPos.y, gZx, gZy, cZ, nZ4)
#ifdef ROCK_DEBRIS
// a fallen piece is wall rock on every face (no walkway gravel on its top)
if (triW.y > 0.004) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
#else
// sills and soffits inside the wall (niche floors and lintels, bed steps on the face) are cut rock, not walkway: the wall
// scan as a bedding plane (the gravel read as fur on these narrow strips seen edge-on)
bool inWall = dressed > 0.5 && abs(vWPos.x) > 24.05;
if (triW.y > 0.004 && inWall) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
else if (triW.y > 0.004) {
  if (upF) { cY = textureGrad(tFloorA, tf.xz, gFx, gFy); nY4 = textureGrad(tFloorN, tf.xz, gFx, gFy); }
  // undersides (lintels, ledge soffits) show a bedding plane, not the laminae edge-on: use the isotropic scan, rock-tinted
  else { cY = textureGrad(tFloorA, tf.xz * 1.3 + gbo, gFx * 1.3, gFy * 1.3); cY.rgb *= vec3(1.6, 1.48, 1.36); nY4 = textureGrad(tFloorN, tf.xz * 1.3 + gbo, gFx * 1.3, gFy * 1.3); }
}
#endif
vec4 scC = cX * triW.x + cY * triW.y + cZ * triW.z;
vec4 scN = nX4 * triW.x + nY4 * triW.y + nZ4 * triW.z;
{
  // tooled face: contrast toward the material's mean, cavities half filled
  vec3 meanC = sHalf > 0.5 ? vec3(0.30, 0.243, 0.19) : vec3(0.336, 0.297, 0.255);
  float dz = dressed * (1.0 - smoothstep(0.55, 0.92, wn0.y));
  // record faces were dressed finer still (KB-04: smooth panels): keep the grain, lose the scan's blocky joints
  float rf2 = dz * 0.3 + vRecW * 0.45;
  scC.rgb = mix(scC.rgb, meanC, rf2); scN.a = mix(scN.a, 1.0, dz * 0.5 + vRecW * 0.3);
}
float scTone = clamp(dot(scC.rgb, vec3(0.2126, 0.7152, 0.0722)) * 2.2, 0.0, 1.0);
// the rest of the shader reads (cavity, roughness, tone, height)
vec4 triORM = vec4(scN.a, 0.35 + 0.65 * scN.b, scTone, scC.a);
#else
vec4 aX = texture2D(tORM, tp.zy + bo), aZ = texture2D(tORM, tp.xy + bo);
vec4 aY = upF ? texture2D(tFloorA, tp.xz) : texture2D(tORM, tp.xz + bo);
vec4 triORM = aX * triW.x + aY * triW.y + aZ * triW.z;
#endif
float lith = h21(vec2(bid, 7.0)), lith2 = h21(vec2(bid + 1.0, 7.0));
vec3 cLime = vec3(0.42, 0.39, 0.34), cSand = vec3(0.45, 0.37, 0.285), cMud = vec3(0.2, 0.19, 0.175), cChalk = vec3(0.55, 0.53, 0.48), cBas = vec3(0.13, 0.13, 0.135);
vec3 colA = lith < 0.38 ? cLime : lith < 0.66 ? cSand : lith < 0.84 ? cMud : lith < 0.94 ? cChalk : cBas;
vec3 colB = lith2 < 0.38 ? cLime : lith2 < 0.66 ? cSand : lith2 < 0.84 ? cMud : lith2 < 0.94 ? cChalk : cBas;
vec3 rockCol = mix(colA, colB, smoothstep(0.9, 0.99, bt + (triORM.b - 0.5) * 0.08));
// mid-scale beds (0.5–2 m) inside each band: tone and a slight hue shift between ochre and grey
rockCol *= 0.8 + 0.4 * bedR;
rockCol = mix(rockCol, rockCol * vec3(1.06, 0.98, 0.9), smoothstep(0.55, 0.95, bedR2) * 0.6);
rockCol = mix(rockCol, vec3(dot(rockCol, vec3(0.33))), smoothstep(0.7, 1.0, 1.0 - bedR2) * 0.35);
#ifdef ROCK_SCAN
// the scan carries the near and mid detail; the procedural bands only tint it, so the strata still read at 100 m
rockCol = scC.rgb * mix(vec3(1.0), rockCol / vec3(0.384, 0.347, 0.297), 0.55) * uAlbGain;
#else
rockCol *= 0.42 + 1.16 * triORM.b;
#endif
float isUp = smoothstep(0.55, 0.92, wn0.y);
float isVert = 1.0 - smoothstep(0.35, 0.7, abs(wn0.y));
// ---- large fractures: long meandering lines (iso-lines of warped low-frequency noise), in metres ----
vec2 pc = abs(wn0.x) > abs(wn0.z) ? (abs(wn0.y) > abs(wn0.x) ? vWPos.xz : vWPos.zy) : (abs(wn0.y) > abs(wn0.z) ? vWPos.xz : vWPos.xy);
vec2 fq = pc * 0.016 + (vec2(texture2D(tNoise, pc * 0.05).r, texture2D(tNoise, pc * 0.05 + 0.5).g) - 0.5) * 0.06;
float fn = texture2D(tNoise, fq).a;
float fe = 0.15;
float fgx = (texture2D(tNoise, fq + vec2(fe * 0.016, 0.0)).a - fn) / fe, fgy = (texture2D(tNoise, fq + vec2(0.0, fe * 0.016)).a - fn) / fe;
float fdist = abs(fn - 0.5) / max(length(vec2(fgx, fgy)), 1e-4); // metres to the fracture line
float cw = 0.012 + 0.03 * texture2D(tNoise, pc * 0.021).b;
float crackOn = smoothstep(0.52, 0.62, texture2D(tNoise, pc * 0.0071 + 0.31).g) * uCrack;
#ifdef ROCK_DEBRIS
crackOn = 0.0; // the hall's fracture network is in the walls, not in the pieces that fell out of them
#endif
float crack = (1.0 - smoothstep(cw * 0.25, cw, fdist)) * crackOn;
float lip = (smoothstep(cw, cw * 1.8, fdist) - smoothstep(cw * 1.8, cw * 5.0, fdist)) * crackOn;
float microC = 0.0;
rockCol *= 1.0 - crack * 0.42 - microC * 0.1;
rockCol *= 1.0 + lip * 0.06;
// ---- mineral traces ----
float along = abs(wn0.x) > abs(wn0.z) ? vWPos.z : vWPos.x;
float streakN = texture2D(tNoise, vec2(along * 0.35, vWPos.y * 0.018)).g;
float rust = smoothstep(0.66, 0.8, streakN) * isVert * smoothstep(0.2, 0.7, texture2D(tNoise, vec2(along * 0.05, vWPos.y * 0.004 + 0.4)).r);
rockCol = mix(rockCol, rockCol * vec3(1.18, 0.82, 0.58), rust * 0.65);
float calc = smoothstep(0.7, 0.82, texture2D(tNoise, vWPos.xz * 0.05 + vWPos.y * 0.03).b + 0.15 * triORM.b) * (1.0 - isUp * 0.5);
rockCol = mix(rockCol, cChalk * 1.15, calc * 0.45);
#ifdef ROCK_SCAN
rockCol = mix(rockCol, vec3(0.3, 0.29, 0.27) * (0.8 + 0.4 * triORM.b), isUp * 0.22);
#ifdef ROCK_DEBRIS
{
  // fallen rock has lain in the hall's dust: its top takes the walkway's colour, the rest is a shade duller than the face
  vec3 flo = textureGrad(tFloorA, tf.xz, gFx, gFy).rgb;
  rockCol = mix(rockCol * 0.74, flo * 1.1, smoothstep(0.15, 0.85, wn0.y) * 0.65);
}
#endif
#else
rockCol = mix(rockCol, vec3(0.34, 0.325, 0.3) * (0.85 + 0.3 * triORM.b), isUp * 0.5);
#endif
// ---- records ----
float isRec = step(0.999, vRecW);
float kindN = floor(vRec.y / 10.0 + 0.001);
float seedR = fract(vRec.y);
vec2 rsz = vState.ba;
vec3 eng = vec3(0.0);
float level = vState.r, sel = vState.g;
if (isRec > 0.5) {
  vec2 rp = vRec.zw * rsz;
  if (kindN < 0.5) eng = engrave(rp, rsz, seedR);
  // honed face: darker, finer, slightly cooler than the surrounding rock, with a tooled margin
  vec2 dm = min(rp, rsz - rp);
  float edgeZone = 1.0 - smoothstep(0.03, 0.08, min(dm.x, dm.y));
  rockCol = mix(rockCol * 0.78 + vec3(0.0, 0.004, 0.008), rockCol, edgeZone * 0.7);
  rockCol *= 1.0 - eng.x * 0.35;
}
diffuseColor.rgb = rockCol;
`)
      .replace('#include <roughnessmap_fragment>', `
float roughnessFactor = clamp(0.05 + 0.95 * triORM.g + isUp * 0.04 + crack * 0.15 - calc * 0.1, 0.35, 1.0);
if (isRec > 0.5) roughnessFactor = mix(clamp(0.42 + 0.22 * triORM.g, 0.3, 0.7), 0.85, eng.x);`)
      .replace('#include <normal_fragment_maps>', `
{
  vec3 wn = wn0;
  float ns = uNrmStrength * (isRec > 0.5 ? 0.35 : 1.0);
#ifdef ROCK_SCAN
  float nsD = ns * (1.0 - 0.5 * dressed);
  // gravel normals belong on the walkways; on carved sills and soffits (narrow strips seen edge-on) they read as fur
  float nsY = ns * (upF ? mix(1.0, 0.3, dressed) : 0.3);
  vec3 nX = vec3((nX4.xy * 2.0 - 1.0) * nsD, 1.0), nY = vec3((nY4.xy * 2.0 - 1.0) * nsY, 1.0), nZ = vec3((nZ4.xy * 2.0 - 1.0) * nsD, 1.0);
  nX.z = sqrt(max(1.0 - dot(nX.xy, nX.xy), 0.05)); nY.z = sqrt(max(1.0 - dot(nY.xy, nY.xy), 0.05)); nZ.z = sqrt(max(1.0 - dot(nZ.xy, nZ.xy), 0.05));
#else
  vec3 nX = texture2D(tNrm, tp.zy + bo).xyz * 2.0 - 1.0; nX.xy *= ns;
  vec3 nY = (upF ? texture2D(tFloorN, tp.xz) : texture2D(tNrm, tp.xz + bo)).xyz * 2.0 - 1.0; nY.xy *= ns;
  vec3 nZ = texture2D(tNrm, tp.xy + bo).xyz * 2.0 - 1.0; nZ.xy *= ns;
#endif
  nX = vec3(nX.xy + wn.zy, abs(nX.z) * wn.x);
  nY = vec3(nY.xy + wn.xz, abs(nY.z) * wn.y);
  nZ = vec3(nZ.xy + wn.xy, abs(nZ.z) * wn.z);
  vec3 bw = normalize(nX.zyx * triW.x + nY.xzy * triW.y + nZ.xyz * triW.z);
  // keep the interpolated (smooth) geometric normal's shading, add detail as a delta
  vec3 geoV = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  vec3 detV = normalize((viewMatrix * vec4(bw, 0.0)).xyz);
  // crisp creases: where the triangle's own normal departs from the smoothed vertex normal (chamfers,
  // niche sides, broken edges), shade with the triangle normal; elsewhere keep the smooth normal
  vec3 flatN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
#ifdef ROCK_DEBRIS
  {
    // baked high-poly relief (Blender, tangent space, OpenGL green; glTF UVs run downward, hence -y), with a
    // derivative-built tangent frame (the kit carries no tangents); the scan adds grain at a third of its strength
    vec3 mn = texture2D(tDebNAO, vUvD).xyz * 2.0 - 1.0; mn.y = -mn.y; mn.z = sqrt(max(1.0 - dot(mn.xy, mn.xy), 0.0));
    vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 st0 = dFdx(vUvD), st1 = dFdy(vUvD);
    vec3 N = normal, q1p = cross(q1, N), q0p = cross(N, q0);
    vec3 T = q1p * st0.x + q0p * st1.x, B = q1p * st0.y + q0p * st1.y;
    float det = max(dot(T, T), dot(B, B)), sc = det == 0.0 ? 0.0 : inversesqrt(det);
    normal = normalize(T * sc * mn.x + B * sc * mn.y + N * mn.z);
    normal = normalize(normal + (detV - geoV) * 0.35);
  }
#else
  float crease = smoothstep(0.08, 0.3, 1.0 - dot(normal, flatN));
  normal = normalize(mix(normal, flatN, crease));
  normal = normalize(normal + (detV - geoV));
#endif
  // procedural relief: fractures and engraved grooves are real height for the lighting (world metres)
  float hb = -crack * 0.03 - eng.y * 0.009; // V-shaped grooves: one wall catches the light, the other falls into shadow
  vec2 dH = vec2(dFdx(hb), dFdy(hb));
  normal = perturbN(-vViewPosition, normal, dH, faceDirection);
}`)
      .replace('#include <aomap_fragment>', `
float cav = mix(1.0, triORM.r, uCav);
#ifdef ROCK_DEBRIS
{ float dao = texture2D(tDebNAO, vUvD).b; cav = mix(1.0, triORM.r, 0.5) * dao * dao; }
#endif
float ambientOcclusion = clamp(vAO * cav * (1.0 - crack * 0.6) * (1.0 - eng.x * 0.4), 0.0, 1.0);
{
  vec3 nW = normalize(inverseTransformDirection(normal, viewMatrix));
  float facing = clamp(0.22 + 0.58 * nW.y + 0.4 * (-sign(vWPos.x) * nW.x), 0.05, 1.0);
  float sk = skyField(vWPos);
  if (uBore > 0.5) {
    // inside the Bore: top light from the open shaft 1 km above, falling off with depth; surfaces that face up
    // (ledges, ring decks) catch it, the gallery recesses do not
    float g = smoothstep(-170.0, 150.0, vWPos.y);
    sk = g * g * 1.6; facing = clamp(0.15 + 0.85 * nW.y + 0.25 * dot(nW.xz, normalize(vec2(0.0, -246.0) - vWPos.xz)), 0.04, 1.0);
  }
  reflectedLight.indirectDiffuse += uSkyFill * sk * facing * BRDF_Lambert(material.diffuseColor);
  // warm-grey bounce from lit walkways and floors onto surfaces facing down (ledge undersides, niche lintels)
  reflectedLight.indirectDiffuse += uBounce * sk * clamp(-nW.y, 0.0, 1.0) * BRDF_Lambert(material.diffuseColor);
}
reflectedLight.indirectDiffuse *= ambientOcclusion * uAmbScale;
reflectedLight.indirectSpecular *= ambientOcclusion * uAmbScale;
reflectedLight.directDiffuse *= mix(1.0, ambientOcclusion, 0.45) * uDirScale * (uBore > 0.5 ? smoothstep(30.0, 140.0, vWPos.y) : 1.0);
reflectedLight.directSpecular *= mix(1.0, ambientOcclusion, 0.6) * uDirScale;
`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (isRec > 0.5 && kindN < 0.5) {
  // gold rises inside the grooves: deepest part first, lower part of the record first, then upward and outward
  float fill = clamp(level * 1.35 - vRec.w * 0.32 + 0.05, 0.0, 1.0);
  float inGroove = smoothstep(1.0 - fill, 1.0 - fill + 0.3, eng.y) * step(0.001, eng.x);
  float pulse = 0.82 + 0.18 * sin(uTime * 2.1);
  float lv = level * uGain + sel * uSelGain * pulse;
  float dormant = uDormant * smoothstep(0.72, 0.95, eng.y);
  totalEmissiveRadiance += uGold * (inGroove * lv + dormant) * eng.x;
}`);
  };
  m.onBeforeCompile = (sh) => patch(sh, false);
  m.customProgramCacheKey = () => 'strata-s3-rock-v3-' + set.kind;
  /** Fallen rock from the debris kit: the same rock (shared uniforms, so lighting and profile changes follow) plus the kit's baked normal and AO. */
  const debrisMaterial = (nao: THREE.Texture) => {
    const d = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 });
    (uniforms as Record<string, { value: unknown }>).tDebNAO = { value: nao };
    d.onBeforeCompile = (sh) => patch(sh, true);
    d.customProgramCacheKey = () => 'strata-s3-rock-v3-debris-' + set.kind;
    return d;
  };
  return { material: m, uniforms, debrisMaterial };
}

/** Pale alloy (railings) and oxidised bronze (sill bars): metal reflects only, never glows. */
export function makeMetalMaterial(color: number, rough: number, env: THREE.Texture | null, maps: RockMaps) {
  const m = new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMap: env, envMapIntensity: 0.4 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.tORM = { value: maps.orm };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vMW;`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 w = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
w = instanceMatrix * w;
#endif
vMW = (modelMatrix * w).xyz; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMW; uniform sampler2D tORM;`).replace('#include <roughnessmap_fragment>', `
vec4 mo = texture2D(tORM, vMW.xz * 0.7 + vMW.y * 0.31);
float roughnessFactor = clamp(roughness + (mo.g - 0.8) * 0.5 + mo.a * 0.2, 0.15, 0.95);`)
      .replace('#include <map_fragment>', `#include <map_fragment>
vec4 mo2 = texture2D(tORM, vMW.zy * 1.3);
diffuseColor.rgb *= 0.82 + 0.3 * mo2.b;
// grime collects low on posts and plates
float relY = min(abs(vMW.y), min(abs(vMW.y + 18.0), abs(vMW.y - 16.0)));
diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 0.22, relY));`);
  };
  m.customProgramCacheKey = () => 'strata-s3-metal-' + color;
  return m;
}

/** A dim procedural environment for metal reflections: cold slot light above, dark rock around, warm floor glow. */
export function makeEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const geo = new THREE.SphereGeometry(10, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP; void main(){ vec3 d = normalize(vP);
      vec3 c = mix(vec3(0.012,0.012,0.014), vec3(0.03,0.034,0.04), smoothstep(-0.2, 0.8, d.y));
      c += vec3(0.5,0.58,0.7) * smoothstep(0.985, 0.998, d.y) * 2.0;
      c += vec3(0.05,0.035,0.02) * smoothstep(0.0, -0.8, d.y);
      gl_FragColor = vec4(c, 1.0); }`,
  });
  scene.add(new THREE.Mesh(geo, mat));
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(scene, 0, 0.1, 100);
  pm.dispose(); geo.dispose(); mat.dispose();
  return rt.texture;
}
