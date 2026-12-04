import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import * as THREE from 'three';

/** Procedural textures generated at load (our own code; no downloaded images). All tileable. */
function hash(x: number, y: number, seed: number) {
  let h = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
function vnoise(x: number, y: number, p: number, seed: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const m = (a: number) => ((a % p) + p) % p;
  const a = hash(m(xi), m(yi), seed), b = hash(m(xi + 1), m(yi), seed), c = hash(m(xi), m(yi + 1), seed), d = hash(m(xi + 1), m(yi + 1), seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number, base: number, oct: number, seed: number) {
  let s = 0, amp = 0.5, f = 1, norm = 0;
  for (let o = 0; o < oct; o++) { s += amp * vnoise(x * base * f, y * base * f, base * f, seed + o * 17); norm += amp; amp *= 0.5; f *= 2; }
  return s / norm;
}
/** Tileable Worley: returns F2 - F1 (0 on cell borders) and the cell id. */
function worley(x: number, y: number, p: number, seed: number) {
  const X = x * p, Y = y * p, xi = Math.floor(X), yi = Math.floor(Y);
  let f1 = 9, f2 = 9, id = 0, id2 = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = xi + i, cy = yi + j;
    const mx = ((cx % p) + p) % p, my = ((cy % p) + p) % p;
    const px = cx + hash(mx, my, seed), py = cy + hash(mx, my, seed + 1);
    const d = Math.hypot(px - X, py - Y);
    const h = hash(mx, my, seed + 2);
    if (d < f1) { f2 = f1; id2 = id; f1 = d; id = h; } else if (d < f2) { f2 = d; id2 = h; }
  }
  // one value per border (shared by both cells), so borders can be switched on or off individually
  const border = hash(Math.floor(Math.min(id, id2) * 9973), Math.floor(Math.max(id, id2) * 9973), seed + 5);
  return { e: f2 - f1, id, border };
}

function dataTex(data: Uint8Array, w: number, h: number) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

export interface RockMaps { orm: THREE.DataTexture; normal: THREE.DataTexture; noise: THREE.DataTexture; size: number; ms: number }

/**
 * Rock detail at the 2–60 cm scale:
 *   R = cavity AO, G = roughness, B = albedo variation, A = micro-fracture mask.
 * Micro-fractures follow Worley cell borders (angular, branching, interrupted), not smooth veins,
 * so they read as broken stone rather than marble. Pitting and chisel strokes live in the height.
 */
export function makeRockMaps(n: number): RockMaps {
  const t0 = performance.now();
  const h = new Float32Array(n * n), orm = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n;
    const g = fbm(u, v, 5, 6, 1);
    const fine = fbm(u, v, 40, 3, 7);
    // pitting: small dark pores where a high-frequency noise dips
    const pit = Math.max(0, 0.32 - fbm(u, v, 64, 2, 31)) * 3.0;
    // fracture network: borders of irregular cells, only in some regions, with varying width
    const w1 = worley(u + 0.04 * fbm(u, v, 6, 2, 41), v + 0.04 * fbm(u, v, 6, 2, 43), 6, 5);
    // only a few borders, only in some regions: sparse hairline fractures, not a crazing net
    const region = fbm(u, v, 3, 2, 21);
    const width = 0.006 + 0.012 * fbm(u, v, 12, 2, 51);
    const crack = Math.max(0, 1 - w1.e / width) * (region > 0.6 ? Math.min(1, (region - 0.6) * 6) : 0) * (w1.border > 0.72 ? 1 : 0);
    const w2 = worley(u, v, 14, 9);
    const hair = Math.max(0, 1 - w2.e / 0.006) * (fbm(u, v, 5, 2, 61) > 0.66 ? 0.5 : 0) * (w2.border > 0.6 ? 1 : 0);
    // chisel strokes: short diagonal tool marks in patches
    const chisel = (0.5 + 0.5 * Math.sin((u * 2 + v) * Math.PI * 2 * 22 + fbm(u, v, 9, 2, 9) * 7)) * Math.max(0, fbm(u, v, 4, 2, 77) - 0.45) * 2;
    const ht = g * 0.75 + fine * 0.08 + chisel * 0.045 - pit * 0.1 - crack * 0.16 - hair * 0.06;
    h[y * n + x] = ht;
    const i = (y * n + x) * 4;
    orm[i + 1] = Math.min(255, (0.7 + 0.24 * fine + pit * 0.1 - crack * 0.05) * 255);
    orm[i + 2] = Math.max(0, Math.min(255, (0.76 + 0.34 * (g - 0.5) + 0.12 * fine - pit * 0.25 - crack * 0.18 + (w1.id - 0.5) * 0.06) * 255));
    orm[i + 3] = Math.min(255, Math.max(crack, hair) * 255);
  }
  const rad = Math.max(2, n >> 6);
  const tmp = new Float32Array(n * n), blur = new Float32Array(n * n);
  for (let y = 0; y < n; y++) { let s = 0; for (let k = -rad; k <= rad; k++) s += h[y * n + ((k + n) % n)]; for (let x = 0; x < n; x++) { tmp[y * n + x] = s / (2 * rad + 1); s += h[y * n + ((x + rad + 1) % n)] - h[y * n + ((x - rad + n) % n)]; } }
  for (let x = 0; x < n; x++) { let s = 0; for (let k = -rad; k <= rad; k++) s += tmp[((k + n) % n) * n + x]; for (let y = 0; y < n; y++) { blur[y * n + x] = s / (2 * rad + 1); s += tmp[((y + rad + 1) % n) * n + x] - tmp[((y - rad + n) % n) * n + x]; } }
  for (let i = 0; i < n * n; i++) orm[i * 4] = Math.max(0, Math.min(255, (0.86 + (h[i] - blur[i]) * 2.4) * 255));
  const nrm = new Uint8Array(n * n * 4), st = n / 56;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const l = h[y * n + ((x - 1 + n) % n)], r = h[y * n + ((x + 1) % n)], d = h[((y - 1 + n) % n) * n + x], u = h[((y + 1) % n) * n + x];
    let nx = (l - r) * st, ny = (d - u) * st, nz = 1; const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
    const i = (y * n + x) * 4; nrm[i] = (nx * 0.5 + 0.5) * 255; nrm[i + 1] = (ny * 0.5 + 0.5) * 255; nrm[i + 2] = (nz * 0.5 + 0.5) * 255; nrm[i + 3] = 255;
  }
  // low-frequency noise for shader warps: four independent tileable channels
  const N = 256, nd = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, i = (y * N + x) * 4;
    nd[i] = fbm(u, v, 4, 4, 101) * 255; nd[i + 1] = fbm(u, v, 8, 4, 202) * 255; nd[i + 2] = fbm(u, v, 16, 3, 303) * 255; nd[i + 3] = fbm(u, v, 2, 4, 404) * 255;
  }
  return { orm: dataTex(orm, n, n), normal: dataTex(nrm, n, n), noise: dataTex(nd, N, N), size: n, ms: performance.now() - t0 };
}

/**
 * Offline-generated rock sets (tools/gen_rock.py, our own code): laminated wall rock and dusty floor.
 * A: R cavity/AO, G roughness, B albedo tone, A height. N: tangent-space normal.
 */
/**
 * Rock texture sets. Preferred: CC0 scan sets (STEP 3+ P1) as KTX2, packed by tools/prep_scans.py.
 *   wallC  RGBA: sRGB albedo + height. An atlas: v 0..0.5 hard beds (Rock022), v 0.5..1 soft beds (Cliff Side). 2 m tile.
 *   wallN  RGBA: normal XY (OpenGL), roughness, AO. Same atlas.
 *   floorC / floorN: Rocks Ground 09, 3 m tile, same packing.
 * Desktop loads 2K albedo, touch devices 1K; the data maps are 1K for both.
 * If the scan set is missing, falls back to our own generated set (kind 'gen', the STEP 3+ maps).
 */
export interface RockSet {
  kind: 'scan' | 'gen';
  wallA: THREE.Texture; wallN: THREE.Texture; floorA: THREE.Texture; floorN: THREE.Texture;
  ready: Promise<void>;
}
export function loadRockSet(renderer: THREE.WebGLRenderer, small: boolean): RockSet {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const ph = () => new THREE.Texture();
  const set: RockSet = { kind: 'scan', wallA: ph(), wallN: ph(), floorA: ph(), floorN: ph(), ready: Promise.resolve() };
  const prep = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.needsUpdate = true; return t; };
  const ktx = new KTX2Loader().setTranscoderPath('./basis/').detectSupport(renderer);
  // desktop: 2K colour, 1K data; touch devices: 1K colour, 512 data (a phone screen does not resolve more)
  const c = small ? '1k' : '2k', d = small ? '512' : '1k';
  const scan = Promise.all([`wall_c_${c}`, `wall_n_${d}`, `floor_c_${c}`, `floor_n_${d}`].map((n) => ktx.loadAsync(`./tex/${n}.ktx2`)))
    .then(([wc, wn, fc, fn]) => {
      // albedo carries the sRGB transfer in its file; data maps are linear
      wc.colorSpace = fc.colorSpace = THREE.SRGBColorSpace; wn.colorSpace = fn.colorSpace = THREE.NoColorSpace;
      set.wallA = prep(wc); set.wallN = prep(wn); set.floorA = prep(fc); set.floorN = prep(fn);
      ktx.dispose();
    });
  set.ready = scan.catch((e) => {
    console.warn('scan rock set unavailable, using the generated set', e?.message ?? e);
    set.kind = 'gen';
    const loader = new THREE.TextureLoader();
    const load = (name: string) => new Promise<THREE.Texture>((res) => loader.load(`./tex/${name}.webp`, (t) => { t.colorSpace = THREE.NoColorSpace; res(prep(t)); }, undefined, () => { console.warn('rock texture missing', name); res(ph()); }));
    return Promise.all(['rock_wall_a', 'rock_wall_n', 'rock_floor_a', 'rock_floor_n'].map(load)).then(([a, n, fa, fn]) => { set.wallA = a; set.wallN = n; set.floorA = fa; set.floorN = fn; });
  });
  return set;
}
