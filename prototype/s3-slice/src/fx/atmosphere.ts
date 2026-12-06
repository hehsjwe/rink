import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { BEAM_GLSL } from '../seeker';
import { SKY_GLSL } from '../render/materials';

/**
 * Depth-aware atmosphere, a cheap stand-in for true volumetrics:
 *   - ray-marched in half resolution from the camera to the depth-buffer surface
 *   - cold light shafts from the ceiling slot use the SUN SHADOW MAP, so beams, bridges and slot beams
 *     really cut the shafts (volumetric shadows)
 *   - the Seeker beam is the same SpotLight cone (position, direction, angle) seen in the haze
 *   - height/distance fog with an abyss that thickens with depth, drifting density variation
 * Composited with a joint-bilateral upsample so silhouettes stay clean.
 */
const marchFrag = /* glsl */ `
#include <packing>
${BEAM_GLSL}
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform sampler2D tNoise;
uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform vec3 uCamPos; uniform mat4 uShadowMat; uniform float uShadowOn;
uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform float uSpotAngle; uniform vec3 uSpotCol;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uFogCol; uniform float uDensity; uniform float uFogY0; uniform float uFogH;
uniform vec3 uBore; uniform vec3 uBoreCol; uniform float uSteps; uniform float uTime; uniform float uMaxDist; uniform vec2 uRes;
uniform float uSkyAmb; uniform float uFrame; uniform vec2 uBoreY; uniform vec4 uSunBox; uniform vec3 uSunCyl;
varying vec2 vUv;
${SKY_GLSL}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / (4.0 * 3.14159 * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
vec3 worldAt(vec2 uv, float d) { vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w; return (uCamWorld * v).xyz; }
float density(vec3 p) {
  float h = exp(-(p.y - uFogY0) / uFogH);
  float n = texture2D(tNoise, p.xz * 0.012 + vec2(uTime * 0.004, p.y * 0.006)).r * 0.8 + texture2D(tNoise, p.zy * 0.03 + uTime * 0.006).g * 0.5;
  return uDensity * (0.55 + min(h, 6.0)) * (0.45 + n);
}
void main() {
  float d = texture2D(tDepth, vUv).x;
  vec3 wp = worldAt(vUv, d);
  vec3 rd = wp - uCamPos; float dist = length(rd); rd /= dist;
  if (d >= 0.99999) dist = uMaxDist;
  // open sky above a shaft (strata S1/S2, skyAmb 0): the haze column ends where the ray leaves the shaft top; beyond
  // it is open air that the sky dome already shows. Without this, looking up integrated 300 m of lit column (white).
  bool openTop = uSkyAmb < 0.01 && uBoreY.y > 150.0 && rd.y > 0.05; // strata S1/S2 envs only
  if (openTop) dist = min(dist, max(uBoreY.y - uCamPos.y, 0.0) / rd.y + 12.0);
  dist = min(dist, uMaxDist);
  int N = int(uSteps);
  float ds = dist / uSteps;
  // jitter changes every frame (golden-ratio sequence); the resolve pass accumulates it over time
  float jit = fract(ign(gl_FragCoord.xy) + uFrame * 0.61803);
  float jr = fract(ign(gl_FragCoord.yx + 17.0) + uFrame * 0.7548) * 6.2832;
  vec3 sOff = vec3(cos(jr), 0.0, sin(jr)) * 0.35; // soft shaft edges: the shadow lookup wanders inside a 0.35 m disk
  vec3 L = vec3(0.0); float T = 1.0;
  float cSun = dot(rd, -uSunDir);
  float phSun = mix(0.08, hg(cSun, 0.62) * 4.0, 0.7);
  // looking up out of a shaft into open sky (S1/S2): no forward-scatter peak toward the top light, otherwise 100 m of
  // lit haze against the light clips to white; the sky disc stays a soft, cool glow brighter than the rock
  if (openTop) phSun = min(phSun, 0.3);
  // samples are spaced quadratically: dense near the camera (where the Seeker beam and nearby shafts change
  // fastest), sparse far away. This removes most of the dither noise for the same number of steps.
  for (int i = 0; i < 48; i++) {
    if (i >= N) break;
    float u0 = float(i) / uSteps, u1 = float(i + 1) / uSteps, uj = (float(i) + jit) / uSteps;
    float t = dist * uj * uj;
    ds = dist * (u1 * u1 - u0 * u0);
    vec3 p = uCamPos + rd * t;
    float rho = density(p);
    if (openTop) rho *= mix(1.0, 0.4, smoothstep(10.0, 60.0, t)); // looking up a shaft at dusk: the far column thins so the sky and clouds read through it (STEP 5)
    // ambient light in the haze: diffuse sky from the openings, pooled under the wells and fading with depth, so
    // distance reads as layers of lighter air (aerial perspective) while the abyss still goes dark, not grey
    vec3 S = uFogCol * (0.04 + skyField(p) * uSkyAmb * (0.3 + 1.5 * exp(-p.x * p.x / 70.0)));
    // sun through the slot: lit only where the sun shadow map says so
    if (uShadowOn > 0.5 && p.z > uSunBox.x && p.z < uSunBox.y && p.y > uSunBox.z && p.y < uSunBox.w && (uSunCyl.z <= 0.0 || length(p.xz - uSunCyl.xy) < uSunCyl.z)) { // the sun shadow map covers the hall; the Bore gets its own top-light column below
      vec4 sc = uShadowMat * vec4(p + sOff * fract(jit * 7.0 + 0.3), 1.0);
      if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
        float occ = unpackRGBAToDepth(texture2D(tShadow, sc.xy));
        S += uSunCol * phSun * step(sc.z, occ - 0.0004); // lit only in front of the first occluder
      }
    }
    // Seeker cone
    vec3 v = p - uSpotPos; float dl = length(v);
    float cone = beamProfile(acos(clamp(dot(v / dl, uSpotDir), -1.0, 1.0)) / uSpotAngle);
    S += uSpotCol * cone / max(dl * dl, 6.0) * (0.3 + hg(dot(rd, v / dl), 0.5) * 3.0);
    // the round Bore beyond the throat: light falls from 1 km above
    float br = length(p.xz - uBore.xy);
    // a column of light down the middle (the open shaft above), thin ambient toward the walls: depth reads as a
    // bright core with darker rock behind it, not a flat grey card
    if (br < uBore.z) { float g = smoothstep(uBoreY.x, uBoreY.y, p.y); S += uBoreCol * g * (0.12 + 1.6 * exp(-br * br / 200.0)); }
    float ext = rho * ds;
    L += T * S * rho * ds;
    T *= exp(-ext);
  }
  gl_FragColor = vec4(L, T);
}`;

/**
 * Temporal resolve: the half-res march result is blended with last frame's, reprojected through the surface
 * point. The history is clamped to the current 3×3 neighbourhood (variance clip), so when the camera moves or
 * the Seeker swings, stale light cannot linger as a ghost; it can only converge where the current frame agrees.
 */
const resolveFrag = /* glsl */ `
uniform sampler2D tCur; uniform sampler2D tHist; uniform sampler2D tDepth;
uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform mat4 uPrevViewProj; uniform vec2 uLowRes; uniform float uBlend; uniform float uMaxDist; uniform vec3 uCamPos;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tCur, vUv);
  vec4 m1 = vec4(0.0), m2 = vec4(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec4 v = texture2D(tCur, vUv + vec2(float(i), float(j)) / uLowRes);
    m1 += v; m2 += v * v;
  }
  m1 /= 9.0; vec4 sd = sqrt(max(m2 / 9.0 - m1 * m1, 0.0));
  float d = texture2D(tDepth, vUv).x;
  vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w;
  vec3 wp = (uCamWorld * v).xyz;
  vec3 rd = wp - uCamPos; float L = length(rd);
  if (d >= 0.99999 || L > uMaxDist) wp = uCamPos + rd / max(L, 1e-4) * uMaxDist;
  vec4 pc = uPrevViewProj * vec4(wp, 1.0);
  vec2 puv = pc.xy / pc.w * 0.5 + 0.5;
  float valid = step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0) * step(0.0, pc.w);
  vec4 h = texture2D(tHist, puv);
  h = clamp(h, m1 - sd * 1.25, m1 + sd * 1.25);
  // fast motion in screen space: trust the current frame more
  float motion = length((puv - vUv) * uLowRes);
  float a = uBlend * valid * (1.0 - smoothstep(2.0, 12.0, motion));
  gl_FragColor = mix(c, h, a);
}`;

const compFrag = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tAtm; uniform sampler2D tDepth; uniform vec2 uLowRes; uniform float uNear; uniform float uFar;
uniform float uSSR; uniform mat4 uProj; uniform mat4 uProjInv; uniform mat4 uView; uniform float uTime; uniform vec2 uRes;
varying vec2 vUv;
float lin(float d) { float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec3 viewAt(vec2 uv, float d) { vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
/**
 * Screen-space reflection for standing water (P3). Water is horizontal, so the reflected ray is the view ray mirrored
 * about world up. It marches in view space with growing steps against the depth buffer, refines the hit, and returns
 * what the screen shows there after the haze (so the skylight shafts and the lit hall appear in the puddles).
 * Misses (ray leaves the screen or passes behind everything) return nothing: the material's analytic sky stays.
 */
vec4 ssr(vec2 uv, float d) {
  vec3 vp = viewAt(uv, d);
  vec3 nV = normalize((uView * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 vd = normalize(vp);
  vec3 r = reflect(vd, nV);
  float t = 0.18;
  vec3 q; vec2 huv = vec2(-1.0); float prevT = 0.0;
  for (int i = 0; i < 30; i++) {
    q = vp + r * t;
    if (q.z > -uNear) break;
    vec4 cl = uProj * vec4(q, 1.0); vec2 suv = cl.xy / cl.w * 0.5 + 0.5;
    if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) break;
    float sz = lin(texture2D(tDepth, suv).x), rz = -q.z;
    if (rz > sz + 0.03) {
      if (rz - sz < 0.6 + t * 0.12) {
        // refine between the last miss and this hit
        float a = prevT, b = t;
        for (int k = 0; k < 5; k++) { float m = 0.5 * (a + b); vec3 qm = vp + r * m; vec4 cm = uProj * vec4(qm, 1.0); vec2 um = cm.xy / cm.w * 0.5 + 0.5;
          if (-qm.z > lin(texture2D(tDepth, um).x) + 0.03) b = m; else a = m; }
        vec3 qh = vp + r * b; vec4 ch = uProj * vec4(qh, 1.0); huv = ch.xy / ch.w * 0.5 + 0.5; t = b;
      }
      break;
    }
    prevT = t; t *= 1.24; t += 0.05;
  }
  if (huv.x < 0.0) return vec4(0.0);
  vec2 e = smoothstep(0.0, 0.08, huv) * smoothstep(1.0, 0.92, huv);
  float fade = e.x * e.y * (1.0 - smoothstep(30.0, 70.0, t));
  vec4 hc = texture2D(tColor, huv); vec4 ha = texture2D(tAtm, huv);
  return vec4(hc.rgb * ha.a + ha.rgb, fade);
}
void main() {
  vec4 c = texture2D(tColor, vUv);
  float d0 = texture2D(tDepth, vUv).x;
  float dz = lin(d0);
  if (uSSR > 0.5 && c.a < 0.995 && d0 < 0.99999) {
    float m = clamp((1.0 - c.a) * 2.0, 0.0, 1.0);
    vec4 rf = ssr(vUv, d0);
    vec3 vd = normalize(viewAt(vUv, d0)); vec3 nV = normalize((uView * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-vd, nV), 0.0, 1.0), 5.0);
    c.rgb += rf.rgb * rf.a * F * m;
    if (uSSR > 1.5) c.rgb = vec3(m, rf.a, F);
  }
  // joint bilateral upsample: weight the four nearest low-res texels by depth similarity
  vec2 lp = vUv * uLowRes; vec2 b = (floor(lp) + 0.5) / uLowRes; vec2 f = lp - floor(lp) - 0.5;
  vec4 acc = vec4(0.0); float wsum = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 uv = b + o / uLowRes;
    vec2 dd = o - f; float bw = exp(-dot(dd, dd) * 0.9);
    float sz = lin(texture2D(tDepth, uv).x);
    float w = bw * (1.0 / (0.02 + abs(sz - dz) / max(dz, 0.1) * 40.0)) + 1e-5;
    acc += texture2D(tAtm, uv) * w; wsum += w;
  }
  vec4 a = acc / wsum;
  gl_FragColor = vec4(c.rgb * a.a + a.rgb, 1.0);
}`;

const vert = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

export class AtmospherePass extends Pass {
  readonly march: THREE.ShaderMaterial;
  readonly comp: THREE.ShaderMaterial;
  readonly resolve: THREE.ShaderMaterial;
  private rt: THREE.WebGLRenderTarget;
  private hist: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private qM: FullScreenQuad; private qC: FullScreenQuad; private qR: FullScreenQuad;
  private prevVP = new THREE.Matrix4(); private hasHist = false; private frame = 0;
  scale = 0.5;
  /** temporal accumulation of the haze (0 = off); the resolve clamps history to the current neighbourhood */
  temporal = 0.88;
  constructor(private camera: THREE.PerspectiveCamera, noise: THREE.Texture) {
    super();
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    const mk = () => new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.hist = [mk(), mk()];
    this.march = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: marchFrag, depthTest: false, depthWrite: false,
      uniforms: {
        tDepth: { value: null }, tShadow: { value: null }, tNoise: { value: noise },
        uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uCamPos: { value: new THREE.Vector3() },
        uShadowMat: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 },
        uSpotPos: { value: new THREE.Vector3() }, uSpotDir: { value: new THREE.Vector3(0, 0, -1) }, uSpotAngle: { value: 0.4 }, uSpotCol: { value: new THREE.Color(0, 0, 0) },
        uSunDir: { value: new THREE.Vector3(0, -1, 0) }, uSunCol: { value: new THREE.Color(0, 0, 0) },
        uFogCol: { value: new THREE.Color(0.0125, 0.0117, 0.0106) }, uDensity: { value: 0.0045 }, uFogY0: { value: 0 }, uFogH: { value: 45 },
        uBore: { value: new THREE.Vector3(0, -246, 50) }, uBoreCol: { value: new THREE.Color(0.026, 0.031, 0.04) },
        uSkyAmb: { value: 3.4 }, uFrame: { value: 0 }, uBoreY: { value: new THREE.Vector2(-160, 140) }, uSunBox: { value: new THREE.Vector4(-196, 1e6, -1e6, 1e6) }, uSunCyl: { value: new THREE.Vector3(0, 0, 0) }, uSteps: { value: 24 }, uTime: { value: 0 }, uMaxDist: { value: 260 }, uRes: { value: new THREE.Vector2() },
      },
    });
    this.comp = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: compFrag, depthTest: false, depthWrite: false,
      uniforms: { tColor: { value: null }, tAtm: { value: this.rt.texture }, tDepth: { value: null }, uLowRes: { value: new THREE.Vector2(1, 1) }, uNear: { value: 0.1 }, uFar: { value: 1000 },
        uSSR: { value: 1 }, uProj: { value: new THREE.Matrix4() }, uProjInv: { value: new THREE.Matrix4() }, uView: { value: new THREE.Matrix4() }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) } },
    });
    this.resolve = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: resolveFrag, depthTest: false, depthWrite: false,
      uniforms: {
        tCur: { value: this.rt.texture }, tHist: { value: null }, tDepth: { value: null }, uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() },
        uPrevViewProj: { value: new THREE.Matrix4() }, uLowRes: { value: new THREE.Vector2(1, 1) }, uBlend: { value: 0 }, uMaxDist: { value: 260 }, uCamPos: { value: new THREE.Vector3() },
      },
    });
    this.qM = new FullScreenQuad(this.march); this.qC = new FullScreenQuad(this.comp); this.qR = new FullScreenQuad(this.resolve);
  }
  setSize(w: number, h: number) {
    const lw = Math.max(2, Math.round(w * this.scale)), lh = Math.max(2, Math.round(h * this.scale));
    this.rt.setSize(lw, lh); this.hist[0].setSize(lw, lh); this.hist[1].setSize(lw, lh); this.hasHist = false;
    this.comp.uniforms.uLowRes.value.set(lw, lh); this.resolve.uniforms.uLowRes.value.set(lw, lh);
    this.march.uniforms.uRes.value.set(lw, lh);
  }
  render(renderer: THREE.WebGLRenderer, writeBuffer: THREE.WebGLRenderTarget, readBuffer: THREE.WebGLRenderTarget) {
    const cam = this.camera, u = this.march.uniforms;
    u.tDepth.value = readBuffer.depthTexture;
    u.uProjInv.value.copy(cam.projectionMatrixInverse);
    u.uCamWorld.value.copy(cam.matrixWorld);
    u.uCamPos.value.setFromMatrixPosition(cam.matrixWorld);
    u.uFrame.value = this.temporal > 0 ? this.frame % 64 : 0;
    renderer.setRenderTarget(this.rt);
    this.qM.render(renderer);
    // temporal resolve into the history ping-pong
    let atm: THREE.Texture = this.rt.texture;
    if (this.temporal > 0) {
      const r = this.resolve.uniforms, src = this.hist[this.frame & 1], dst = this.hist[(this.frame + 1) & 1];
      r.tHist.value = src.texture; r.tDepth.value = readBuffer.depthTexture;
      r.uProjInv.value.copy(cam.projectionMatrixInverse); r.uCamWorld.value.copy(cam.matrixWorld); r.uCamPos.value.copy(u.uCamPos.value);
      r.uPrevViewProj.value.copy(this.prevVP); r.uBlend.value = this.hasHist ? this.temporal : 0; r.uMaxDist.value = u.uMaxDist.value;
      renderer.setRenderTarget(dst);
      this.qR.render(renderer);
      atm = dst.texture; this.hasHist = true;
    }
    this.prevVP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.frame++;
    const c = this.comp.uniforms;
    c.tAtm.value = atm;
    c.tColor.value = readBuffer.texture; c.tDepth.value = readBuffer.depthTexture; c.uNear.value = cam.near; c.uFar.value = cam.far;
    c.uProj.value.copy(cam.projectionMatrix); c.uProjInv.value.copy(cam.projectionMatrixInverse); c.uView.value.copy(cam.matrixWorldInverse); c.uTime.value = u.uTime.value;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.qC.render(renderer);
  }
  /** forget the history (after a cut or a profile switch) */
  reset() { this.hasHist = false; }
  dispose() { this.hist.forEach((h) => h.dispose()); this.resolve.dispose(); this.qR.dispose(); this.rt.dispose(); this.march.dispose(); this.comp.dispose(); this.qM.dispose(); this.qC.dispose(); }
}

/** Film grain and a light vignette, after tone mapping (display space). */
export const GrainShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.035 }, uVig: { value: 0.32 }, uCurve: { value: 0.5 }, uSat: { value: 1.22 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uGrain; uniform float uVig; uniform float uCurve; uniform float uSat; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main(){ vec4 c = texture2D(tDiffuse, vUv);
  vec2 q = vUv - 0.5; float v = 1.0 - uVig * smoothstep(0.25, 0.85, dot(q, q) * 2.2);
  float g = (h(vUv * 1000.0 + fract(uTime) * 91.0) - 0.5) * uGrain;
  vec3 col = c.rgb * v;
  // grade: a gentle S-curve around mid-grey (keeps detail at both ends) and a split tone, cool shadows / warm highlights
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // AgX rolls highlights off gently but leaves the image grey: recover saturation in the mids, then the S-curve
  col = max(mix(vec3(l), col, uSat), 0.0);
  vec3 sc = mix(col, col * col * (3.0 - 2.0 * col), uCurve);
  // split tone: cool teal shadows (the cold air), warm amber highlights (the stone in light)
  sc += vec3(-0.008, 0.002, 0.014) * (1.0 - smoothstep(0.0, 0.3, l)) + vec3(0.02, 0.007, -0.016) * smoothstep(0.35, 0.85, l);
  gl_FragColor = vec4(sc + g * (0.35 + c.rgb), c.a); }`,
};
