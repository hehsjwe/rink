import * as THREE from 'three';

/**
 * Structural iron of the shaft (S1/S2 trusses, platform, hoist, S4 walkways): old lead-grey paint, mostly gone. Bare
 * steel shows on edges, rust blooms on upward faces where water and dust sat, and rust runs down vertical faces in
 * streaks. Rust is a non-metal (rough, dark orange-brown); paint is a dull dielectric; only scraped steel is metallic.
 * All of it is world-space noise from the shared ORM texture, so no two members look alike and nothing tiles.
 */
export function makeIronMaterial(env: THREE.Texture | null, orm: THREE.Texture) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.4, roughness: 0.7, envMap: env, envMapIntensity: 0.35 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.tORM = { value: orm };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vMW; varying vec3 vNW;`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 w = vec4(transformed, 1.0); vec3 nn = objectNormal;
#ifdef USE_INSTANCING
w = instanceMatrix * w; nn = mat3(instanceMatrix) * nn;
#endif
vMW = (modelMatrix * w).xyz; vNW = normalize(mat3(modelMatrix) * nn); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMW; varying vec3 vNW; uniform sampler2D tORM; float gRust; float gSteel;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
{
  vec3 n = normalize(vNW);
  // triplanar-ish lookup: pick the plane the face lies in, so streaks run down vertical faces
  vec2 uvV = abs(n.x) > abs(n.z) ? vMW.zy : vMW.xy;
  vec2 uvH = vMW.xz;
  float up = smoothstep(0.35, 0.9, n.y);
  float big = texture2D(tORM, (abs(n.y) > 0.6 ? uvH : uvV) * 0.11 + 0.37).b;
  float fine = texture2D(tORM, (abs(n.y) > 0.6 ? uvH : uvV) * 1.7).g;
  float streak = texture2D(tORM, vec2(uvV.x * 0.9, uvV.y * 0.045 + 0.2)).b; // stretched vertically: run-off
  float rust = smoothstep(0.6, 0.86, big * 0.6 + fine * 0.25 + up * 0.18 + streak * 0.3 * (1.0 - up));
  float steel = smoothstep(0.82, 0.95, fine + 0.15 * (1.0 - big)) * (1.0 - rust);
  vec3 paint = vec3(0.05, 0.052, 0.05) * (0.8 + 0.4 * fine);
  vec3 rustC = mix(vec3(0.075, 0.042, 0.025), vec3(0.15, 0.075, 0.038), fine) * (0.75 + 0.4 * streak);
  vec3 steelC = vec3(0.3, 0.29, 0.27);
  diffuseColor.rgb = mix(mix(paint, rustC, rust), steelC, steel);
  gRust = rust; gSteel = steel;
}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(mix(0.62, 0.93, gRust), 0.38, gSteel);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = mix(mix(0.25, 0.0, gRust), 0.95, gSteel);`);
  };
  m.customProgramCacheKey = () => 'strata-iron-v2';
  return m;
}
