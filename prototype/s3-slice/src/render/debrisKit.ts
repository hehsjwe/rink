import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { parseKit } from '../world/debris';

/**
 * The Blender debris kit: debris.glb (six fractured slabs, blocks and chips, LOD0 + LOD1) and its baked atlas
 * debris_nao.ktx2 (RG tangent normal, B ambient occlusion; UASTC). Both are our own output (tools/blender_debris.py).
 * Resolves to null when either is missing, and the hall is built without fallen rock.
 */
export interface DebrisKit { kit: Record<string, THREE.BufferGeometry>; nao: THREE.Texture }
export function loadDebrisKit(renderer: THREE.WebGLRenderer, enabled: boolean): Promise<DebrisKit | null> {
  if (!enabled) return Promise.resolve(null);
  const ktx = new KTX2Loader().setTranscoderPath('./basis/').detectSupport(renderer);
  return Promise.all([
    fetch('./debris/debris.glb').then((r) => { if (!r.ok) throw new Error(`debris.glb ${r.status}`); return r.arrayBuffer(); }),
    ktx.loadAsync('./debris/debris_nao.ktx2'),
  ]).then(([glb, nao]) => {
    nao.colorSpace = THREE.NoColorSpace; nao.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); nao.needsUpdate = true;
    return { kit: parseKit(glb), nao };
  }).catch((e) => { console.warn('debris kit unavailable', e?.message ?? e); return null; })
    .finally(() => ktx.dispose());
}
