import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { BEAM_GLSL } from '../seeker';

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
varying vec2 vUv;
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
  dist = min(dist, uMaxDist);
  int N = int(uSteps);
  float ds = dist / uSteps;
  float jit = ign(gl_FragCoord.xy);
  vec3 L = vec3(0.0); float T = 1.0;
  float cSun = dot(rd, -uSunDir);
  float phSun = mix(0.08, hg(cSun, 0.62) * 4.0, 0.7);
  // samples are spaced quadratically: dense near the camera (where the Seeker beam and nearby shafts change
  // fastest), sparse far away. This removes most of the dither noise for the same number of steps.
  for (int i = 0; i < 48; i++) {
    if (i >= N) break;
    float u0 = float(i) / uSteps, u1 = float(i + 1) / uSteps, uj = (float(i) + jit) / uSteps;
    float t = dist * uj * uj;
    ds = dist * (u1 * u1 - u0 * u0);
    vec3 p = uCamPos + rd * t;
    float rho = density(p);
    // ambient light in the haze fades with depth: the abyss goes dark, not grey
    vec3 S = uFogCol * mix(0.04, 1.0, smoothstep(-80.0, 25.0, p.y));
    // sun through the slot: lit only where the sun shadow map says so
    if (uShadowOn > 0.5) {
      vec4 sc = uShadowMat * vec4(p, 1.0);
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
    if (br < uBore.z) S += uBoreCol * smoothstep(-160.0, 140.0, p.y) * (0.6 + 0.4 * smoothstep(uBore.z, 0.0, br));
    float ext = rho * ds;
    L += T * S * rho * ds;
    T *= exp(-ext);
  }
  gl_FragColor = vec4(L, T);
}`;

const compFrag = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tAtm; uniform sampler2D tDepth; uniform vec2 uLowRes; uniform float uNear; uniform float uFar;
varying vec2 vUv;
float lin(float d) { float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
void main() {
  vec4 c = texture2D(tColor, vUv);
  float dz = lin(texture2D(tDepth, vUv).x);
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
  private rt: THREE.WebGLRenderTarget;
  private qM: FullScreenQuad; private qC: FullScreenQuad;
  scale = 0.5;
  constructor(private camera: THREE.PerspectiveCamera, noise: THREE.Texture) {
    super();
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.march = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: marchFrag, depthTest: false, depthWrite: false,
      uniforms: {
        tDepth: { value: null }, tShadow: { value: null }, tNoise: { value: noise },
        uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uCamPos: { value: new THREE.Vector3() },
        uShadowMat: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 },
        uSpotPos: { value: new THREE.Vector3() }, uSpotDir: { value: new THREE.Vector3(0, 0, -1) }, uSpotAngle: { value: 0.4 }, uSpotCol: { value: new THREE.Color(0, 0, 0) },
        uSunDir: { value: new THREE.Vector3(0, -1, 0) }, uSunCol: { value: new THREE.Color(0, 0, 0) },
        uFogCol: { value: new THREE.Color(0.0105, 0.011, 0.0125) }, uDensity: { value: 0.0065 }, uFogY0: { value: 0 }, uFogH: { value: 45 },
        uBore: { value: new THREE.Vector3(0, -246, 50) }, uBoreCol: { value: new THREE.Color(0.009, 0.011, 0.014) },
        uSteps: { value: 24 }, uTime: { value: 0 }, uMaxDist: { value: 260 }, uRes: { value: new THREE.Vector2() },
      },
    });
    this.comp = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: compFrag, depthTest: false, depthWrite: false,
      uniforms: { tColor: { value: null }, tAtm: { value: this.rt.texture }, tDepth: { value: null }, uLowRes: { value: new THREE.Vector2(1, 1) }, uNear: { value: 0.1 }, uFar: { value: 1000 } },
    });
    this.qM = new FullScreenQuad(this.march); this.qC = new FullScreenQuad(this.comp);
  }
  setSize(w: number, h: number) {
    const lw = Math.max(2, Math.round(w * this.scale)), lh = Math.max(2, Math.round(h * this.scale));
    this.rt.setSize(lw, lh);
    this.comp.uniforms.uLowRes.value.set(lw, lh);
    this.march.uniforms.uRes.value.set(lw, lh);
  }
  render(renderer: THREE.WebGLRenderer, writeBuffer: THREE.WebGLRenderTarget, readBuffer: THREE.WebGLRenderTarget) {
    const cam = this.camera, u = this.march.uniforms;
    u.tDepth.value = readBuffer.depthTexture;
    u.uProjInv.value.copy(cam.projectionMatrixInverse);
    u.uCamWorld.value.copy(cam.matrixWorld);
    u.uCamPos.value.setFromMatrixPosition(cam.matrixWorld);
    renderer.setRenderTarget(this.rt);
    this.qM.render(renderer);
    const c = this.comp.uniforms;
    c.tColor.value = readBuffer.texture; c.tDepth.value = readBuffer.depthTexture; c.uNear.value = cam.near; c.uFar.value = cam.far;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.qC.render(renderer);
  }
  dispose() { this.rt.dispose(); this.march.dispose(); this.comp.dispose(); this.qM.dispose(); this.qC.dispose(); }
}

/** Film grain and a light vignette, after tone mapping (display space). */
export const GrainShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.035 }, uVig: { value: 0.32 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uGrain; uniform float uVig; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main(){ vec4 c = texture2D(tDiffuse, vUv);
  vec2 q = vUv - 0.5; float v = 1.0 - uVig * smoothstep(0.25, 0.85, dot(q, q) * 2.2);
  float g = (h(vUv * 1000.0 + fract(uTime) * 91.0) - 0.5) * uGrain;
  gl_FragColor = vec4(c.rgb * v + g * (0.35 + c.rgb), c.a); }`,
};
