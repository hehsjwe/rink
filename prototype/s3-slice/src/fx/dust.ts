import * as THREE from 'three';
import { BEAM_GLSL } from '../seeker';

/**
 * Suspended dust: points in a box that wraps around the camera (so density is constant without
 * millions of particles). Each mote is only visible where real light reaches it: inside the Seeker
 * cone, or inside a slot shaft (tested against the sun shadow map, like the atmosphere pass).
 */
export function makeDust(count: number, box = 26) {
  const pos = new Float32Array(count * 3), rnd = new Float32Array(count);
  let s = 99;
  const r = () => ((s = (Math.imul(s, 48271) % 2147483647) >>> 0) / 2147483647);
  for (let i = 0; i < count; i++) { pos[i * 3] = r() * box; pos[i * 3 + 1] = r() * box; pos[i * 3 + 2] = r() * box; rnd[i] = r(); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aR', new THREE.BufferAttribute(rnd, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {
      uCam: { value: new THREE.Vector3() }, uBox: { value: box }, uTime: { value: 0 }, uPx: { value: 1 },
      uSpotPos: { value: new THREE.Vector3() }, uSpotDir: { value: new THREE.Vector3(0, 0, -1) }, uSpotAngle: { value: 0.4 }, uSpotCol: { value: new THREE.Color() },
      tShadow: { value: null }, uShadowMat: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uSunCol: { value: new THREE.Color() },
    },
    vertexShader: /* glsl */ `
#include <packing>
${BEAM_GLSL}
attribute float aR;
uniform vec3 uCam; uniform float uBox; uniform float uTime; uniform float uPx;
uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform float uSpotAngle; uniform vec3 uSpotCol;
uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform float uShadowOn; uniform vec3 uSunCol;
varying vec3 vCol; varying float vA;
void main() {
  vec3 drift = vec3(sin(uTime * 0.07 + aR * 40.0) * 0.6, -uTime * (0.02 + aR * 0.05), cos(uTime * 0.05 + aR * 17.0) * 0.6);
  vec3 p = mod(position + drift - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec3 v = p - uSpotPos; float dl = length(v);
  float cone = beamProfile(acos(clamp(dot(v / dl, uSpotDir), -1.0, 1.0)) / uSpotAngle);
  vec3 c = uSpotCol * cone / max(dl * dl, 0.8);
  if (uShadowOn > 0.5) {
    vec4 sc = uShadowMat * vec4(p, 1.0);
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0)
      c += uSunCol * step(sc.z, unpackRGBAToDepth(texture2D(tShadow, sc.xy)) - 0.0004);
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dcam = -mv.z;
  float fadeBox = 1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p - uCam));
  vA = fadeBox * smoothstep(0.25, 1.2, dcam) * (0.4 + 0.6 * fract(aR * 13.0));
  vCol = c;
  gl_PointSize = clamp((0.010 + 0.016 * aR) * uPx * 900.0 / max(dcam, 0.3), 1.0, 7.0);
}`,
    fragmentShader: /* glsl */ `
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float r = dot(q, q); if (r > 0.25) discard; float s = exp(-r * 18.0); gl_FragColor = vec4(vCol * s * vA, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  return { points: pts, material: mat, count };
}
