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
    uAOPow: { value: 1.6 }, uWetEnv: { value: 1 }, uDbg: { value: 0 }, uScale: { value: 0.4 }, uScaleF: { value: 1 / 3 }, uAlbGain: { value: 1 }, uCav: { value: 0.9 }, uNrmStrength: { value: 1.0 }, uDetail: { value: 1 },
    uGold: { value: GOLD.clone() }, uDormant: { value: 0.035 }, uGain: { value: 1.55 }, uSelGain: { value: 0.9 },
    uTime: { value: 0 }, uDirScale: { value: 1 }, uAmbScale: { value: 1 }, uCrack: { value: 1 },
    uBore: { value: 0 },
    // shaft top-light (uBore = 1): axis xz, light fades over y0..y1, direct light fades over dy0..dy1; tint/saturation/laminae for other strata (STEP 4)
    uShaftC: { value: new THREE.Vector2(0, -246) }, uShaftY: { value: new THREE.Vector2(-170, 150) }, uDirY: { value: new THREE.Vector2(30, 140) }, uShaftK: { value: 1.6 }, uGateTop: { value: new THREE.Vector2(140, 49) }, uShadowGate: { value: new THREE.Vector2(1e9, 0) },
    uTint: { value: new THREE.Color(1, 1, 1) }, uSatK: { value: 1 }, uLam: { value: 1 }, uMacro: { value: 0 }, uBasalt: { value: 0 }, uPolish: { value: 0 }, uUpTint: { value: 1 }, uFarAlb: { value: new THREE.Color(0.3, 0.26, 0.21) }, uFarD: { value: new THREE.Vector2(45, 240) }, uSkyFill: { value: new THREE.Color(0.55, 0.6, 0.68).multiplyScalar(0.9) }, uBounce: { value: new THREE.Color(0.62, 0.48, 0.33).multiplyScalar(0.5) }, uRadio: { value: new THREE.Color(0.52, 0.41, 0.29).multiplyScalar(0.3) },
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
uniform float uAOPow; uniform float uWetEnv; uniform float uDbg; uniform float uScale; uniform float uScaleF; uniform float uAlbGain; uniform float uCav; uniform float uDetail; uniform float uNrmStrength; uniform vec3 uGold; uniform float uDormant; uniform float uGain; uniform float uSelGain;
uniform float uTime; uniform float uDirScale; uniform float uAmbScale; uniform float uCrack; uniform vec3 uSkyFill; uniform vec3 uBounce; uniform vec3 uRadio; uniform float uBore;
uniform vec2 uShaftC; uniform vec2 uShaftY; uniform vec2 uDirY; uniform float uShaftK; uniform vec2 uShadowGate; uniform vec2 uGateTop; float gLit = 1.0; float gSky = 1.0; uniform vec3 uTint; uniform float uSatK; uniform float uLam; uniform float uMacro; uniform float uBasalt; uniform float uPolish; uniform float uUpTint; uniform vec3 uFarAlb; uniform vec2 uFarD;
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
vec3 engrave(vec2 p, vec2 size, float seed, float wy) {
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
    float rs = clamp(min(size.x, size.y) / 0.95, 1.0, 3.2); // large panels carry larger ring sets
    float lim = 1.0 - smoothstep((0.18 + s1 * 0.3) * rs, (0.24 + s1 * 0.3) * rs, r);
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
  // the lower bands are older: cut earlier, worn longer
  float age = smoothstep(14.0, -34.0, wy);
  float keep = smoothstep(0.42, 0.62, wear + 0.25 * q.y - 0.12 * s2 - 0.22 * age);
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
  if (upF && wnP.y > 0.9) {
    // decks are the bedrock bedding plane, dressed and walked on; grit and gravel lie only in the low points, along the
    // wall foot and in patches (KB-03: a hard stone floor), so standing water has a surface to sit on
    vec4 bC, bN; RUN(vWPos.x, vWPos.z, gYx, gYy, bC, bN)
    vec4 gC = textureGrad(tFloorA, tf.xz, gFx, gFy), gN = textureGrad(tFloorN, tf.xz, gFx, gFy);
    float grit = lowN(vWPos.xz * 0.045 + 0.3) * 0.7 + texture2D(tNoise, vWPos.xz * 0.29).g * 0.3 + 0.3 * smoothstep(22.4, 23.8, abs(vWPos.x)) - 0.2;
    float gb = smoothstep(0.35, 0.6, grit + (gC.a - bC.a) * 0.5);
    cY = mix(bC, gC, gb); nY4 = mix(bN, gN, gb);
    cY.rgb *= mix(vec3(1.0), vec3(0.93, 0.92, 0.9), 1.0 - gb);
  }
  // edge chamfers between a deck and its face: cut rock, not gravel seen edge-on (that read as fur along every lip)
  else if (upF) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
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
// ---- P1+: laminae, distance strata, edge wear, seeps (wetS also lowers roughness) ----
float camD = length(vWPos - cameraPosition);
float wetS = 0.0, lamH = 0.0;
#ifdef ROCK_SCAN
#ifndef ROCK_DEBRIS
{
  float hard = bedHard(gbid);
  float notRec = 1.0 - vRecW;
  // fine laminae: soft laminae weather back into thin grooves, spacing 3.5-11 cm per bed; they fade before they alias
  float lamY = vWPos.y + (lowN(vWPos.xz * 0.013 + 0.7) - 0.5) * 1.1 + (texture2D(tNoise, vWPos.xz * 0.09).r - 0.5) * 0.09;
  float sp = mix(0.04, 0.12, h21(vec2(gbid, 4.1)));
  // laminae undulate and pinch out along the face (never ruled lines)
  float lf = (lamY + (texture2D(tNoise, vec2(along * 0.37, lamY * 0.9)).g - 0.5) * sp * 0.8) / sp;
  float fw = fwidth(lf), lt = fract(lf);
  float amp = smoothstep(0.2, 0.75, texture2D(tNoise, vec2(along * 0.06 + floor(lf) * 0.173, floor(lf) * 0.031 + gbid * 0.11)).r)
            * (1.0 - smoothstep(0.12, 0.4, fw)) * isVert * notRec;
  // profile of one lamina: a hard top part, then the soft part weathered back into a rounded recess
  float rec = smoothstep(0.55, 0.72, lt) * (1.0 - smoothstep(0.88, 1.0, lt));
  float softK = mix(1.3, 0.7, hard);
  amp *= uLam;
  rockCol *= 1.0 - rec * amp * 0.2 * softK;
  lamH = -rec * amp * 0.006 * softK;
  // coarse laminae (18-45 cm): tone steps that still read at mid range
  float sp2 = mix(0.18, 0.45, h21(vec2(gbid, 6.3)));
  float lf2 = lamY / sp2, fw2 = fwidth(lf2);
  float tone2 = (h21(vec2(floor(lf2), gbid + 7.0)) - 0.5) * 0.26 * (1.0 - smoothstep(0.4, 0.9, fw2));
  float edge2 = smoothstep(0.0, 0.08, fract(lf2)) * smoothstep(1.0, 0.92, fract(lf2));
  rockCol *= 1.0 + tone2 * mix(1.0, edge2, 0.5) * isVert * notRec;
  // distance: whole beds carry the read (KB-03 piers: banded at 100 m), hard beds pale and warm, soft beds dark
  float far = smoothstep(18.0, 85.0, camD);
  vec3 tintB = mix(vec3(1.1, 0.99, 0.84), vec3(0.88, 0.9, 0.94), h21(vec2(gbid, 8.8)));
  rockCol *= mix(vec3(1.0), tintB * mix(0.8, 1.15, hard), (0.25 + 0.5 * far) * notRec);
  // edge wear: convex arrises are chipped back to fresher, paler rock; recesses keep grime
  float edgeK = smoothstep(0.06, 0.3, 1.0 - dot(nFl, wn0));
  float convex = smoothstep(0.72, 0.96, vAO);
  float chip = smoothstep(0.42, 0.7, texture2D(tNoise, vWPos.xz * 0.37 + vWPos.y * 0.21).g);
  rockCol = mix(rockCol, rockCol * 1.2 + 0.012, edgeK * convex * (0.3 + 0.45 * chip));
  rockCol *= mix(0.8, 1.0, smoothstep(0.2, 0.75, vAO));
  // seeps: water leaves the base of a permeable bed and runs a few metres down the face (patchy, never everywhere)
  float zone = smoothstep(0.52, 0.75, lowN(vec2(along * 0.0045 + gbid * 0.11, gbid * 0.13 + 0.4)));
  float col = smoothstep(0.58, 0.82, texture2D(tNoise, vec2(along * 0.19, gbid * 0.37)).r) * (0.6 + 0.4 * texture2D(tNoise, vec2(along * 1.7, vWPos.y * 0.05)).g);
  float fall = exp(-(1.0 - gfr) * mix(1.4, 4.5, h21(vec2(floor(along * 0.6), gbid))));
  wetS = clamp(zone * col * fall * isVert * 1.6, 0.0, 1.0) * notRec;
  rockCol *= 1.0 - wetS * 0.4;
  rockCol = mix(rockCol, vec3(0.6, 0.58, 0.53), clamp(zone * col * fall * (1.0 - fall) * 0.9, 0.0, 0.35) * isVert * notRec);
}
#endif
#endif
// ---- P3: water. Rain and condensation drip from the five skylight wells onto what lies under them (bridges, ledges);
// seeps from the walls pool along the wall foot. Puddles fill the low points of the walkway surface first. ----
float wetF = 0.0, puddle = 0.0, wellW = 0.0;
#ifndef ROCK_DEBRIS
if (uBore < 0.5 && wn0.y > 0.8 && abs(vWPos.x) < 24.05) {
  wellW = exp(-pow((vWPos.z + 14.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 41.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 83.0) / 4.0, 2.0))
        + exp(-pow((vWPos.z + 125.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 163.0) / 4.0, 2.0));
  wellW *= exp(-pow(vWPos.x / 5.5, 2.0));
  float footW = smoothstep(22.6, 23.7, abs(vWPos.x)) * smoothstep(0.5, 0.72, lowN(vec2(vWPos.z * 0.012 + sign(vWPos.x) * 0.31, vWPos.y * 0.013 + 0.2)));
  float wb = max(wellW * 1.25, footW * 0.9);
  float nz = texture2D(tNoise, vWPos.xz * 0.19).r * 0.6 + texture2D(tNoise, vWPos.xz * 0.83).g * 0.4;
  wetF = smoothstep(0.12, 0.55, wb + (nz - 0.5) * 0.45);
  puddle = smoothstep(0.5, 0.72, wb + (nz - 0.5) * 0.4 - (triORM.a - 0.5) * 0.7);
  rockCol *= mix(1.0, 0.58, wetF);
  rockCol *= mix(1.0, 0.7, puddle);
}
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
  if (kindN < 0.5) eng = engrave(rp, rsz, seedR, vWPos.y);
  // honed face: darker, finer, slightly cooler than the surrounding rock, with a tooled margin
  vec2 dm = min(rp, rsz - rp);
  float edgeZone = 1.0 - smoothstep(0.03, 0.08, min(dm.x, dm.y));
  rockCol = mix(rockCol * 0.78 + vec3(0.0, 0.004, 0.008), rockCol, edgeZone * 0.7);
  rockCol *= 1.0 - eng.x * 0.35;
}
// open ground (STEP 4, uMacro > 0): weathering patches at 20-80 m break the scan's repeat, and far away the texture gives
// way to its own mean albedo, so a 900 m plateau never shows a 2-3 m tile
if (uMacro > 0.0) {
  float m1 = lowN(vWPos.xz * 0.0041 + 0.37), m2 = lowN(vWPos.xz * 0.0137 + 0.71), m3 = lowN(vWPos.xz * 0.051);
  float mac = 0.62 + 0.55 * m1 * (0.6 + 0.8 * m2) + 0.18 * (m3 - 0.5);
  float ff = smoothstep(uFarD.x, uFarD.y, length(vWPos - cameraPosition)) * uMacro * (wn0.y > 0.6 ? 1.0 : 0.55);
  rockCol = mix(rockCol, uFarAlb * (0.8 + 0.4 * m2), ff) * mix(1.0, mac, uMacro);
}
{ float lu = dot(rockCol, vec3(0.299, 0.587, 0.114)); rockCol = mix(vec3(lu), rockCol, uSatK) * uTint; }
rockCol *= mix(1.0, uUpTint, smoothstep(0.6, 0.9, wn0.y)); // open ground: worn, dusty, darker than the faces
// basalt / obsidian (STEP 4): the sandstone scan's bedding is pressed down to a whisper and a fine, dark, slightly blue
// grain takes over; the joints and facets of the geometry carry the read
if (uBasalt > 0.0) {
  float luB = dot(rockCol, vec3(0.299, 0.587, 0.114)), luT = max(0.02, 0.26 * dot(uTint, vec3(0.333)));
  float n1 = lowN(vWPos.xz * 0.21 + vWPos.y * 0.071), n2 = lowN(vec2(vWPos.x + vWPos.y, vWPos.z - vWPos.y) * 1.13);
  vec3 bas = uTint * 0.62 * (0.78 + 0.44 * n1) * (0.9 + 0.2 * n2);
  rockCol = mix(rockCol, bas * mix(1.0, clamp(luB / luT, 0.55, 1.5), 0.32), uBasalt);
}
diffuseColor.rgb = rockCol;
if (uDbg > 0.5) diffuseColor.rgb = vec3(wetF, puddle, min(wellW, 1.0)) * 0.5;
`)
      .replace('#include <roughnessmap_fragment>', `
float roughnessFactor = clamp(0.05 + 0.95 * triORM.g + isUp * 0.04 + crack * 0.15 - calc * 0.1, 0.35, 1.0);
if (isRec > 0.5) roughnessFactor = mix(clamp(0.42 + 0.22 * triORM.g, 0.3, 0.7), 0.85, eng.x);
roughnessFactor = mix(roughnessFactor, 0.2, wetS * 0.85);
roughnessFactor = mix(roughnessFactor, 0.34, wetF);
roughnessFactor = mix(roughnessFactor, 0.035, puddle);
roughnessFactor = mix(roughnessFactor, 0.62 + 0.15 * triORM.g, uBasalt * 0.7);
roughnessFactor = mix(roughnessFactor, 0.2 + 0.12 * triORM.g, uPolish);`)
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
  // standing water is flat; drips from the well rim make rings in it
  normal = normalize(mix(normal, geoV, puddle * 0.92));
  float rip = 0.0;
  if (puddle * wellW > 0.01) {
    vec2 cc = floor(vWPos.xz / 0.7); vec2 fp = vWPos.xz - (cc + 0.5) * 0.7 - (h22(cc) - 0.5) * 0.4;
    float ph = fract(uTime * 0.55 + h21(cc + 3.0)); float rr = length(fp), r0 = ph * 0.32;
    rip = sin((rr - r0) * 90.0) * exp(-pow((rr - r0) / 0.03, 2.0)) * (1.0 - ph) * (1.0 - ph);
  }
  // procedural relief: fractures and engraved grooves are real height for the lighting (world metres)
  float hb = -crack * 0.03 - eng.y * 0.009 + lamH + rip * 0.0012 * puddle * min(wellW, 1.0); // V-shaped grooves: one wall catches the light, the other falls into shadow
  vec2 dH = vec2(dFdx(hb), dFdy(hb));
  normal = perturbN(-vViewPosition, normal, dH, faceDirection);
}`)
      .replace('#include <aomap_fragment>', `
float cav = mix(1.0, triORM.r, uCav);
#ifdef ROCK_DEBRIS
{ float dao = texture2D(tDebNAO, vUvD).b; cav = mix(1.0, triORM.r, 0.5) * dao * dao; }
#endif
float ambientOcclusion = clamp(pow(vAO, uAOPow) * cav * (1.0 - crack * 0.6) * (1.0 - eng.x * 0.4), 0.0, 1.0);
{
  vec3 nW = normalize(inverseTransformDirection(normal, viewMatrix));
  float facing = clamp(0.22 + 0.58 * nW.y + 0.4 * (-sign(vWPos.x) * nW.x), 0.05, 1.0);
  float sk = skyField(vWPos);
  if (uBore > 0.5) {
    // inside the Bore: top light from the open shaft 1 km above, falling off with depth; surfaces that face up
    // (ledges, ring decks) catch it, the gallery recesses do not
    float g = smoothstep(uShaftY.x, uShaftY.y, vWPos.y);
    sk = g * g * uShaftK; facing = clamp(0.15 + 0.85 * nW.y + 0.25 * dot(nW.xz, normalize(uShaftC - vWPos.xz + 1e-4)), 0.04, 1.0);
#if NUM_DIR_LIGHTS > 0
    // strata only (S3 keeps strength 0): above uShadowGate.x the floors and benches see the sky/sun only through the
    // shaft's open top (y uGateTop.x, radius uGateTop.y): trace toward the sun to that plane. Exact for a round shaft,
    // so the Bore floor gets a lit lens and a shadowed rest instead of an even disc.
    if (uShadowGate.y > 0.0 && vWPos.y > uShadowGate.x) {
      vec3 Ls = normalize(inverseTransformDirection(directionalLights[ 0 ].direction, viewMatrix));
      float tt = (uGateTop.x - vWPos.y) / max(Ls.y, 0.05);
      vec2 q = vWPos.xz + Ls.xz * tt - uShaftC;
      gLit = smoothstep(uGateTop.y + 3.0, uGateTop.y - 3.0, length(q));
      float upF = smoothstep(0.45, 0.85, nW.y);
      sk *= mix(1.0, mix(1.0 - uShadowGate.y, 1.0, gLit), upF);
      gLit = mix(1.0, mix(1.0 - uShadowGate.y, 1.0, gLit), upF);
      // the open top is a small disc 300 m up: an up-facing floor sees almost none of the sky, so the hemisphere fill
      // (which assumes a whole sky) is cut the same way, and the lens of sunlight is what reads
      gSky = mix(1.0, 0.22, upF * uShadowGate.y);
    }
#endif
  }
  reflectedLight.indirectDiffuse += uSkyFill * sk * facing * BRDF_Lambert(material.diffuseColor);
  // warm-grey bounce from lit walkways and floors onto surfaces facing down (ledge undersides, niche lintels)
  reflectedLight.indirectDiffuse += uBounce * sk * clamp(-nW.y, 0.0, 1.0) * BRDF_Lambert(material.diffuseColor);
  // light that has already bounced off warm stone: warm, from every side, wherever the sky reaches (rock radiosity)
  reflectedLight.indirectDiffuse += uRadio * sk * BRDF_Lambert(material.diffuseColor);
}
{
  // wet: the cold skylight and the lit hall above reflected in water (cheap analytic environment for every profile;
  // High adds screen-space reflections in the atmosphere pass, written through the alpha mask below)
  float wetR = max(wetF * 0.45, puddle) + wetS * 0.3;
  if (wetR > 0.001) {
    vec3 nW = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 vW = normalize(vWPos - cameraPosition), rW = reflect(vW, nW);
    float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-vW, nW), 0.0, 1.0), 5.0);
    vec3 envC = uSkyFill * skyField(vWPos + rW * 12.0) * (0.25 + 1.6 * smoothstep(0.3, 0.95, rW.y)) + vec3(0.006, 0.0065, 0.0075);
    // the five wells themselves, the brightest thing above: intersect the mirrored ray with the ceiling plane
    if (rW.y > 0.05 && uBore < 0.5) {
      vec3 hp = vWPos + rW * ((46.0 - vWPos.y) / rW.y);
      float wz = min(min(abs(hp.z + 14.0), abs(hp.z + 41.0)), min(min(abs(hp.z + 83.0), abs(hp.z + 125.0)), abs(hp.z + 163.0)));
      float inW = (1.0 - smoothstep(3.0, 3.6, wz)) * (1.0 - smoothstep(2.9, 3.5, abs(hp.x)));
      envC += vec3(0.62, 0.7, 0.82) * 2.6 * inW;
    }
    reflectedLight.indirectSpecular += envC * F * wetR * uWetEnv;
  }
}
reflectedLight.indirectDiffuse *= ambientOcclusion * uAmbScale * gSky;
reflectedLight.indirectSpecular *= ambientOcclusion * uAmbScale * gSky;
reflectedLight.directDiffuse *= mix(1.0, ambientOcclusion, 0.6) * uDirScale * (uBore > 0.5 ? smoothstep(uDirY.x, uDirY.y, vWPos.y) : 1.0) * gLit;
reflectedLight.directSpecular *= mix(1.0, ambientOcclusion, 0.6) * uDirScale;
`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
// SSR mask for the atmosphere pass: 1 = dry, 0.5 = standing water
gl_FragColor.a = 1.0 - 0.5 * clamp(max(puddle, wetF * 0.3), 0.0, 1.0);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (isRec > 0.5 && kindN < 0.5) {
  // gold rises inside the grooves: deepest part first, lower part of the record first, then upward and outward
  float fill = clamp(level * 1.35 - vRec.w * 0.32 + 0.05, 0.0, 1.0);
  float inGroove = smoothstep(1.0 - fill, 1.0 - fill + 0.3, eng.y) * step(0.001, eng.x);
  // the advancing front of the fill is brightest (light running along the cut), then settles
  float front = (smoothstep(1.0 - fill - 0.02, 1.0 - fill + 0.08, eng.y) - smoothstep(1.0 - fill + 0.08, 1.0 - fill + 0.32, eng.y)) * step(0.001, eng.x) * (1.0 - smoothstep(0.75, 1.0, fill));
  float pulse = 0.82 + 0.18 * sin(uTime * 2.1);
  float lv = level * uGain + sel * uSelGain * pulse;
  float dormant = uDormant * smoothstep(0.72, 0.95, eng.y);
  // colour: a dying record cools from gold to deep amber, like a cooling ember (afterglow), never white
  vec3 gc = mix(vec3(1.0, 0.3, 0.05), uGold, smoothstep(0.05, 0.7, level + sel * 0.6));
  totalEmissiveRadiance += gc * ((inGroove + front * 0.6) * lv + dormant) * eng.x;
}`);
  };
  m.onBeforeCompile = (sh) => patch(sh, false);
  m.customProgramCacheKey = () => 'strata-s3-rock-v5-' + set.kind;
  /** Fallen rock from the debris kit: the same rock (shared uniforms, so lighting and profile changes follow) plus the kit's baked normal and AO. */
  const debrisMaterial = (nao: THREE.Texture) => {
    const d = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 });
    (uniforms as Record<string, { value: unknown }>).tDebNAO = { value: nao };
    d.onBeforeCompile = (sh) => patch(sh, true);
    d.customProgramCacheKey = () => 'strata-s3-rock-v5-debris-' + set.kind;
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
float roughnessFactor = clamp(roughness + (mo.g - 0.8) * 0.5 + mo.a * 0.2, 0.15, 0.95);
// fine scratches run along the rails (horizontal); the handrail top is polished by hands; oxide is rough
float scr = texture2D(tORM, vec2((vMW.x + vMW.z) * 0.06, vMW.y * 7.0)).a;
roughnessFactor = clamp(roughnessFactor + (scr - 0.5) * 0.25, 0.12, 0.95);
roughnessFactor = mix(roughnessFactor, 0.2, handTop * 0.75);
roughnessFactor = mix(roughnessFactor, 0.9, oxide);`)
      .replace('#include <map_fragment>', `#include <map_fragment>
vec4 mo2 = texture2D(tORM, vMW.zy * 1.3);
diffuseColor.rgb *= 0.82 + 0.3 * mo2.b;
// grime collects low on posts and plates
float relY = min(abs(vMW.y), min(abs(vMW.y + 18.0), abs(vMW.y - 16.0)));
diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 0.22, relY));
float handTop = 1.0 - smoothstep(0.012, 0.05, abs(relY - 1.1));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.82), handTop * 0.6);
// oxide blooms: patchy, heavier near the deck where water and dust sit
float oxN = texture2D(tORM, vMW.xz * 0.23 + vMW.y * 0.17).b * 0.7 + texture2D(tORM, vMW.zy * 2.1).g * 0.3;
float oxide = smoothstep(0.62, 0.8, oxN + 0.25 * (1.0 - smoothstep(0.0, 0.5, relY))) * (1.0 - handTop);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.16, 0.11), oxide * 0.85);`);
  };
  m.customProgramCacheKey = () => 'strata-s3-metal-v2-' + color;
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
