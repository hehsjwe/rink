/** Seeded gradient noise for geometry (JS side). Deterministic: the same world every load. */
const P = new Uint8Array(512);
const G = new Float32Array(256 * 3);
(function init(seed = 1337) {
  let s = seed >>> 0;
  const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  const perm = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) P[i] = perm[i & 255];
  for (let i = 0; i < 256; i++) {
    const z = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    G[i * 3] = r * Math.cos(a); G[i * 3 + 1] = r * Math.sin(a); G[i * 3 + 2] = z;
  }
})();

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
function grad(h: number, x: number, y: number, z: number) { const i = h * 3; return G[i] * x + G[i + 1] * y + G[i + 2] * z; }

/** 3D gradient noise, roughly in [-1, 1]. */
export function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const X = xi & 255, Y = yi & 255, Z = zi & 255;
  const u = fade(xf), v = fade(yf), w = fade(zf);
  const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z;
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(grad(P[AA], xf, yf, zf), grad(P[BA], xf - 1, yf, zf), u), l(grad(P[AB], xf, yf - 1, zf), grad(P[BB], xf - 1, yf - 1, zf), u), v),
    l(l(grad(P[AA + 1], xf, yf, zf - 1), grad(P[BA + 1], xf - 1, yf, zf - 1), u), l(grad(P[AB + 1], xf, yf - 1, zf - 1), grad(P[BB + 1], xf - 1, yf - 1, zf - 1), u), v),
    w) * 1.6;
}

export function fbm3(x: number, y: number, z: number, oct = 4, lac = 2.03, gain = 0.5) {
  let s = 0, a = 1, f = 1, n = 0;
  for (let o = 0; o < oct; o++) { s += a * noise3(x * f + o * 31.7, y * f, z * f); n += a; a *= gain; f *= lac; }
  return s / n;
}

/** Ridged: sharp creases at zero crossings, for erosion gullies and broken edges. */
export function ridged3(x: number, y: number, z: number, oct = 3) {
  let s = 0, a = 1, f = 1, n = 0;
  for (let o = 0; o < oct; o++) { s += a * (1 - Math.abs(noise3(x * f, y * f + o * 13.1, z * f))); n += a; a *= 0.5; f *= 2.1; }
  return s / n;
}

export function hash1(n: number) { let h = Math.imul(n | 0, 374761393) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; }

export function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
