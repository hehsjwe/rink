import * as THREE from 'three';
import { COLORS } from '../config';

/** Shared graybox materials. Graybox = flat PBR values only, no textures; the point is form, light and motion. */
export const M = {
  wall: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, side: THREE.DoubleSide }),
  stoneLight: new THREE.MeshStandardMaterial({ color: 0x8e877c, roughness: 0.88 }),
  stoneTerrace: new THREE.MeshStandardMaterial({ color: 0x5e5951, roughness: 0.9 }), // rim terraces: darker than stoneLight so the opening floor does not dominate
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x2c2d2f, roughness: 0.8 }),
  basaltHoned: new THREE.MeshStandardMaterial({ color: 0x1e1f21, roughness: 0.38 }),
  obsidian: new THREE.MeshStandardMaterial({ color: 0x34363b, roughness: 0.32, flatShading: true }), // graybox: lighter than final so form reads
  alloy: new THREE.MeshStandardMaterial({ color: COLORS.alloy, roughness: 0.28, metalness: 1 }),
  bronze: new THREE.MeshStandardMaterial({ color: COLORS.bronze, roughness: 0.55, metalness: 1 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x5a534c, roughness: 0.6, metalness: 1 }),
  figure: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 }),
  crystal: new THREE.MeshStandardMaterial({ color: 0x3c4a4a, roughness: 0.08, metalness: 0, emissive: COLORS.lumen, emissiveIntensity: 0.35, flatShading: true }),
};

/**
 * Record material for instanced slabs. Each instance carries aExposure (0..1) written by the CPU from the
 * Seeker Light test; the shader adds a gold emissive term proportional to it. This is the RECORD STATE,
 * kept separate from the real SpotLight that actually lights the surrounding surfaces.
 */
export function makeRecordMaterial(base = 0x232426, dormant = 0) {
  const mat = new THREE.MeshStandardMaterial({ color: base, roughness: 0.42, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRecordGold = { value: new THREE.Color(COLORS.gold) };
    shader.uniforms.uRecordGain = { value: 1.25 }; // was 2.4: awake records clipped to white under ACES; gold must stay gold
    shader.uniforms.uDormant = { value: dormant }; // faint sleeping glow: lets a far gallery read as a field of records
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aExposure;\nvarying float vExposure;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvExposure = aExposure;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRecordGold;\nuniform float uRecordGain;\nuniform float uDormant;\nvarying float vExposure;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uRecordGold * (uDormant + (vExposure * vExposure) * uRecordGain);');
  };
  return mat;
}

/** Seam (dormant light between strata). Each seam gets its own material so the ending can light them by depth. */
export function makeSeamMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0x1a1612, emissive: COLORS.dormant, emissiveIntensity: 0.35, roughness: 0.9 });
}
