import * as THREE from 'three';

/**
 * Procedural texture generation (our own, no third-party images).
 * Everything is tileable so it can repeat with RepeatWrapping; anti-tiling is done in the shader
 * by mixing two scales.
 */

function hash(x: number, y: number, seed: number) {
  let h = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

/** Tileable value noise with period p (in lattice cells). */
function vnoise(x: number, y: number, p: number, seed: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const m = (a: number) => ((a % p) + p) % p;
  const a = hash(m(xi), m(yi), seed), b = hash(m(xi + 1), m(yi), seed);
  const c = hash(m(xi), m(yi + 1), seed), d = hash(m(xi + 1), m(yi + 1), seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, base: number, oct: number, seed: number) {
  let s = 0, amp = 0.5, f = 1, norm = 0;
  for (let o = 0; o < oct; o++) {
    s += amp * vnoise(x * base * f, y * base * f, base * f, seed + o * 17);
    norm += amp; amp *= 0.5; f *= 2;
  }
  return s / norm;
}

function heightToNormal(h: Float32Array, n: number, strength: number) {
  const out = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const l = h[y * n + ((x - 1 + n) % n)], r = h[y * n + ((x + 1) % n)];
    const d = h[((y - 1 + n) % n) * n + x], u = h[((y + 1) % n) * n + x];
    let nx = (l - r) * strength, ny = (d - u) * strength, nz = 1;
    const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
    const i = (y * n + x) * 4;
    out[i] = (nx * 0.5 + 0.5) * 255; out[i + 1] = (ny * 0.5 + 0.5) * 255; out[i + 2] = (nz * 0.5 + 0.5) * 255; out[i + 3] = 255;
  }
  return out;
}

function dataTex(data: Uint8Array, w: number, h: number, srgb = false) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export interface RockMaps { orm: THREE.DataTexture; normal: THREE.DataTexture; size: number; ms: number }

/**
 * Rock: one ORM-style texture (R = cavity AO, G = roughness, B = albedo variation, A = crack mask)
 * plus a tangent-space normal map derived from the same height field.
 */
export function makeRockMaps(n: number): RockMaps {
  const t0 = performance.now();
  const h = new Float32Array(n * n);
  const orm = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n;
    // grain + layered pitting, slightly stretched horizontally (sedimentary)
    const g = fbm(u, v * 1.0, 6, 6, 1);
    const fine = fbm(u, v, 48, 3, 7);
    // ridged noise → thin cracks
    const r = 1 - Math.abs(fbm(u, v, 4, 5, 3) * 2 - 1);
    const region = Math.max(0, fbm(u, v, 2, 2, 21) - 0.45) / 0.55; // cracks only in some areas
    const crack = Math.max(0, (r - 0.975) / 0.025) * Math.min(1, region * 2.2);
    // chisel marks: faint diagonal strokes
    const chisel = 0.5 + 0.5 * Math.sin((u * 3 + v) * Math.PI * 2 * 18 + fbm(u, v, 8, 2, 9) * 6);
    const ht = g * 0.7 + fine * 0.22 + chisel * 0.05 - crack * 0.6;
    h[y * n + x] = ht;
    const i = (y * n + x) * 4;
    orm[i + 1] = Math.min(255, (0.72 + 0.22 * fine - crack * 0.1) * 255);
    orm[i + 2] = Math.min(255, (0.78 + 0.3 * (g - 0.5) + 0.12 * fine - crack * 0.35) * 255);
    orm[i + 3] = crack * 255;
  }
  // cavity AO = height minus its local mean (box blur radius ~ n/64)
  const rad = Math.max(2, n >> 6);
  const tmp = new Float32Array(n * n), blur = new Float32Array(n * n);
  for (let y = 0; y < n; y++) { let s = 0; for (let k = -rad; k <= rad; k++) s += h[y * n + ((k + n) % n)]; for (let x = 0; x < n; x++) { tmp[y * n + x] = s / (2 * rad + 1); s += h[y * n + ((x + rad + 1) % n)] - h[y * n + ((x - rad + n) % n)]; } }
  for (let x = 0; x < n; x++) { let s = 0; for (let k = -rad; k <= rad; k++) s += tmp[((k + n) % n) * n + x]; for (let y = 0; y < n; y++) { blur[y * n + x] = s / (2 * rad + 1); s += tmp[((y + rad + 1) % n) * n + x] - tmp[((y - rad + n) % n) * n + x]; } }
  for (let i = 0; i < n * n; i++) orm[i * 4] = Math.max(0, Math.min(255, (0.85 + (h[i] - blur[i]) * 2.2) * 255));
  const normal = heightToNormal(h, n, n / 64);
  return { orm: dataTex(orm, n, n), normal: dataTex(normal, n, n), size: n, ms: performance.now() - t0 };
}

export interface EngraveMaps { mask: THREE.Texture; normal: THREE.DataTexture; variants: number; ms: number }

/**
 * Engraving atlas: `variants` rows, each one slab face. The pattern is abstract (grooves, notches,
 * flowing strata lines) — never letters. R = groove mask (also the glow mask).
 */
export function makeEngravingAtlas(w: number, variants: number): EngraveMaps {
  const t0 = performance.now();
  const rowH = Math.round(w * 0.62);
  const H = rowH * variants;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = H;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#000'; g.fillRect(0, 0, w, H);
  g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineCap = 'round';
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let v = 0; v < variants; v++) {
    const y0 = v * rowH, m = w * 0.06;
    // inset border groove
    g.lineWidth = w * 0.006;
    g.strokeRect(m, y0 + m, w - 2 * m, rowH - 2 * m);
    // flowing strata lines (the record's "light curve")
    const lines = 4 + Math.floor(rnd() * 4);
    for (let l = 0; l < lines; l++) {
      const by = y0 + m * 2 + (rowH - m * 4) * (l + 0.5) / lines;
      const amp = rowH * (0.03 + rnd() * 0.06), ph = rnd() * 6, fr = 1 + rnd() * 2.5;
      g.lineWidth = w * (0.003 + rnd() * 0.004);
      g.beginPath();
      for (let x = m * 1.6; x <= w - m * 1.6; x += 4) {
        const t = x / w;
        const y = by + Math.sin(t * Math.PI * fr + ph) * amp + Math.sin(t * 17 + ph * 3) * amp * 0.15;
        if (x === m * 1.6) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      // tick notches along the line (abstract "counts")
      const ticks = Math.floor(rnd() * 14);
      const tx0 = m * 2 + rnd() * w * 0.4;
      for (let k = 0; k < ticks; k++) {
        const x = tx0 + k * w * 0.018;
        if (x > w - m * 2) break;
        const t = x / w;
        const y = by + Math.sin(t * Math.PI * fr + ph) * amp;
        const len = rowH * (0.015 + rnd() * 0.04);
        g.lineWidth = w * 0.0025;
        g.beginPath(); g.moveTo(x, y - len); g.lineTo(x, y - len * 0.2); g.stroke();
      }
    }
    // a few drilled points
    for (let k = 0; k < 10; k++) {
      g.beginPath();
      g.arc(m * 2 + rnd() * (w - m * 4), y0 + m * 2 + rnd() * (rowH - m * 4), w * 0.003, 0, Math.PI * 2);
      g.fill();
    }
  }
  const img = g.getImageData(0, 0, w, H).data;
  // height = -blurred mask → normal map (grooves read as cut into the stone)
  const hgt = new Float32Array(w * H);
  for (let i = 0; i < w * H; i++) hgt[i] = -img[i * 4] / 255;
  const b = new Float32Array(w * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    b[i] = (hgt[i] * 4 + hgt[i - 1] + hgt[i + 1] + hgt[i - w] + hgt[i + w]) / 8;
  }
  const nrm = new Uint8Array(w * H * 4);
  const s = 3.0;
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    const l = b[y * w + Math.max(0, x - 1)], r = b[y * w + Math.min(w - 1, x + 1)];
    const d = b[Math.max(0, y - 1) * w + x], u = b[Math.min(H - 1, y + 1) * w + x];
    // canvas rows run top→bottom while texture v runs bottom→top: flip y
    let nx = (l - r) * s, ny = (u - d) * s, nz = 1;
    const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
    const o = ((H - 1 - y) * w + x) * 4;
    nrm[o] = (nx * 0.5 + 0.5) * 255; nrm[o + 1] = (ny * 0.5 + 0.5) * 255; nrm[o + 2] = (nz * 0.5 + 0.5) * 255; nrm[o + 3] = 255;
  }
  const mask = new THREE.CanvasTexture(cv);
  mask.flipY = true;
  mask.anisotropy = 8;
  const normal = new THREE.DataTexture(nrm, w, H, THREE.RGBAFormat);
  normal.magFilter = THREE.LinearFilter; normal.minFilter = THREE.LinearMipmapLinearFilter; normal.generateMipmaps = true; normal.anisotropy = 8;
  normal.needsUpdate = true;
  return { mask, normal, variants, ms: performance.now() - t0 };
}
