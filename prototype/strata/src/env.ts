import * as THREE from 'three';

/**
 * Light and air per stratum, keyed on scroll progress so reverse scrolling replays it exactly. Continuous values
 * (fog, ambient, practical lights) blend across each throat; the key light (direction + shadow camera) switches once,
 * inside a throat where neither side is visible, and its shadow map re-renders then.
 *   upper (S1/S2): cold dusk sky, key light steep from above down the shaft, one warm lamp on its plinth
 *   s3: the approved S3 set-up (slot shafts, sky field, warm fills and bounce)
 *   bore + deep (Throat 2, S4): a cold column of light down the Bore into the cavern, three teal veins, the Seeker warm
 *   vault (S5/S6): near darkness, a thin cold shaft from the fissure, the gold core rising
 */
export type KeyId = 'upper' | 's3' | 'deep' | 'vault';
export interface Key {
  id: KeyId; dir: THREE.Vector3; color: THREE.Color; intensity: number; shaft: number;
  target: THREE.Vector3; box: [number, number, number, number]; sunBox: THREE.Vector4; sunCyl?: THREE.Vector3;
}
export const KEYS: Record<KeyId, Key> = {
  upper: { id: 'upper', dir: new THREE.Vector3(-0.42, -1, 0.2).normalize(), color: new THREE.Color(0.62, 0.72, 1.0), intensity: 1.5, shaft: 2.4,
    target: new THREE.Vector3(0, 110, 140), box: [-70, 70, 112, -112], sunBox: new THREE.Vector4(52, 133, -20, 186) },
  s3: { id: 's3', dir: new THREE.Vector3(-0.3, -1, 0.11).normalize(), color: new THREE.Color(0.72, 0.83, 1.0), intensity: 3.1, shaft: 12,
    target: new THREE.Vector3(0, 0, -80), box: [-62, 62, 128, -128], sunBox: new THREE.Vector4(-196, 38, -1e6, 1e6) },
  deep: { id: 'deep', dir: new THREE.Vector3(-0.16, -1, 0.1).normalize(), color: new THREE.Color(0.72, 0.79, 0.92), intensity: 2.0, shaft: 1.8,
    target: new THREE.Vector3(0, -150, -246), box: [-66, 66, 66, -66], sunBox: new THREE.Vector4(-330, -190, -345, 140) },
  vault: { id: 'vault', dir: new THREE.Vector3(0.05, -1, -0.03).normalize(), color: new THREE.Color(0.55, 0.66, 0.9), intensity: 0.4, shaft: 2.0, sunCyl: new THREE.Vector3(0, -246, 2.2),
    target: new THREE.Vector3(0, -420, -246), box: [-60, 60, 60, -60], sunBox: new THREE.Vector4(-320, -170, -480, -330) },
};
export interface Env {
  p: number;
  hemiSky: THREE.Color; hemiGround: THREE.Color; hemi: number; fill: number;
  fogCol: THREE.Color; density: number; fogY0: number; fogH: number; skyAmb: number; maxDist: number;
  bore: THREE.Vector3; boreCol: THREE.Color; boreY: THREE.Vector2;
  bounce: number; exposure: number; sky: number;
}
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
const E = (p: number, o: Partial<Env>): Env => ({
  p, hemiSky: C(0.35, 0.38, 0.42), hemiGround: C(0.23, 0.17, 0.11), hemi: 0.6, fill: 0, fogCol: C(0.0125, 0.0117, 0.0106), density: 0.0045, fogY0: 0, fogH: 45,
  skyAmb: 3.4, maxDist: 260, bore: new THREE.Vector3(0, -246, 50), boreCol: C(0.026, 0.031, 0.04), boreY: new THREE.Vector2(-160, 140), bounce: 1, exposure: 1.28, sky: 0, ...o,
});
const upper = (p: number) => E(p, { hemiSky: C(0.42, 0.47, 0.56), hemiGround: C(0.2, 0.16, 0.12), hemi: 0.75, fogCol: C(0.024, 0.028, 0.036), density: 0.0021, fogY0: 150, fogH: 110, exposure: 1.12, skyAmb: 0, maxDist: 420, bore: new THREE.Vector3(0, 92, 37), boreCol: C(0.03, 0.036, 0.048), boreY: new THREE.Vector2(-30, 210), bounce: 0, sky: 1 });
const shaft = (p: number) => E(p, { hemiSky: C(0.36, 0.4, 0.46), hemiGround: C(0.2, 0.15, 0.1), hemi: 0.62, fogCol: C(0.014, 0.0145, 0.016), density: 0.0042, fogY0: 40, fogH: 70, skyAmb: 0, maxDist: 300, bore: new THREE.Vector3(0, 92, 60), boreCol: C(0.014, 0.017, 0.023), boreY: new THREE.Vector2(-30, 200), bounce: 0, sky: 1 });
const s3 = (p: number) => E(p, { fill: 1 });
const boreE = (p: number) => E(p, { hemiSky: C(0.3, 0.34, 0.4), hemiGround: C(0.12, 0.1, 0.08), hemi: 0.5, fogCol: C(0.0075, 0.0085, 0.0105), density: 0.0026, fogY0: -165, fogH: 60, skyAmb: 0, maxDist: 300, bore: new THREE.Vector3(0, -246, 15), boreCol: C(0.0042, 0.005, 0.0066), boreY: new THREE.Vector2(-330, 140), bounce: 0 }); // the lit haze is a 15 m column of daylight falling through the oculus (it continues as the pit's light column in S4), not a pale 50 m disc over the whole floor
const deep = (p: number) => E(p, { hemiSky: C(0.22, 0.27, 0.33), hemiGround: C(0.07, 0.075, 0.08), hemi: 0.58, exposure: 1.5, fogCol: C(0.0042, 0.0052, 0.0066), density: 0.0022, fogY0: -240, fogH: 110, skyAmb: 0, maxDist: 220, bore: new THREE.Vector3(0, -246, 16), boreCol: C(0.0035, 0.0048, 0.0066), boreY: new THREE.Vector2(-360, -120), bounce: 0 });
const vault = (p: number) => E(p, { hemiSky: C(0.2, 0.22, 0.27), hemiGround: C(0.16, 0.1, 0.05), hemi: 1.0, exposure: 1.55, fogCol: C(0.008, 0.008, 0.009), density: 0.0046, fogY0: -460, fogH: 50, skyAmb: 0, maxDist: 200, bore: new THREE.Vector3(0, -246, 7), boreCol: C(0.0035, 0.0045, 0.006), boreY: new THREE.Vector2(-395, -330), bounce: 0 });
// Throat 3: the column narrows into a thread down the fissure, so the drop reads as light going on down, not a black hole
const fissureE = (p: number) => E(p, { hemiSky: C(0.22, 0.26, 0.32), hemiGround: C(0.1, 0.08, 0.06), hemi: 1.1, exposure: 1.6, fogCol: C(0.005, 0.006, 0.0075), density: 0.004, fogY0: -400, fogH: 80, skyAmb: 0, maxDist: 200, bore: new THREE.Vector3(0, -246, 9), boreCol: C(0.014, 0.018, 0.024), boreY: new THREE.Vector2(-430, -220), bounce: 0 });
export const ENVS: Env[] = [
  upper(0), upper(0.1), shaft(0.15), shaft(0.296), s3(0.302), s3(0.612), boreE(0.626), boreE(0.65), deep(0.668), deep(0.798), fissureE(0.812), vault(0.832), vault(1),
];
export function keyAt(p: number): KeyId { return p < 0.299 ? 'upper' : p < 0.62 ? 's3' : p < 0.81 ? 'deep' : 'vault'; }
/** Fade of the key light near a switch (it goes to 0 inside the throat, the map re-renders, it comes back). */
export function keyFade(p: number) {
  const sw = [0.299, 0.62, 0.81];
  let f = 1; for (const s of sw) f = Math.min(f, THREE.MathUtils.smoothstep(Math.abs(p - s), 0.0, 0.004));
  return f;
}
const lerpC = (a: THREE.Color, b: THREE.Color, t: number, o: THREE.Color) => o.copy(a).lerp(b, t);
export function envAt(p: number, out: Env): Env {
  let i = 0; while (i < ENVS.length - 2 && p > ENVS[i + 1].p) i++;
  const a = ENVS[i], b = ENVS[i + 1];
  const t = THREE.MathUtils.smoothstep(p, a.p, b.p);
  const L = (x: number, y: number) => x + (y - x) * t;
  out.p = p;
  lerpC(a.hemiSky, b.hemiSky, t, out.hemiSky); lerpC(a.hemiGround, b.hemiGround, t, out.hemiGround); lerpC(a.fogCol, b.fogCol, t, out.fogCol); lerpC(a.boreCol, b.boreCol, t, out.boreCol);
  out.hemi = L(a.hemi, b.hemi); out.fill = L(a.fill, b.fill); out.density = L(a.density, b.density); out.fogY0 = L(a.fogY0, b.fogY0); out.fogH = L(a.fogH, b.fogH);
  out.skyAmb = L(a.skyAmb, b.skyAmb); out.maxDist = L(a.maxDist, b.maxDist); out.bounce = L(a.bounce, b.bounce); out.exposure = L(a.exposure, b.exposure); out.sky = L(a.sky, b.sky);
  // the column jumps between shafts (it only matters inside its own shaft): take the nearer key's
  const n = t < 0.5 ? a : b; out.bore.copy(n.bore); out.boreY.copy(n.boreY);
  return out;
}
export const newEnv = () => E(0, {});

/** Dusk sky for S1 (and seen up the shaft from S2): cold zenith, a pale band low in the west where the sun has set. */
export function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false,
    uniforms: { uK: { value: 1 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform float uK; varying vec3 vD;
float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main(){ vec3 d = normalize(vD); float y = d.y;
  vec3 zen = vec3(0.016, 0.024, 0.05), mid = vec3(0.045, 0.06, 0.095), hor = vec3(0.13, 0.11, 0.105);
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.2, y)); c = mix(c, zen, smoothstep(0.14, 0.75, y));
  // afterglow: the sun has set to the north-west, just left of the colonnade's axis
  vec3 wd = normalize(vec3(-0.55, 0.0, -1.0)); float wdot = max(0.0, dot(wd, normalize(vec3(d.x, 0.0, d.z))));
  float west = pow(wdot, 3.0), wide = pow(wdot, 1.2);
  float yl = max(y, 0.0);
  c += vec3(0.36, 0.165, 0.06) * west * exp(-yl * 11.0) + vec3(0.12, 0.06, 0.035) * west * exp(-yl * 5.0);            // the burning band on the horizon
  c += vec3(0.16, 0.085, 0.05) * wide * exp(-yl * 3.5);             // the warm wash over the west quarter
  c += vec3(0.05, 0.035, 0.03) * exp(-abs(y) * 12.0);               // haze all round the horizon
  // a deck of high stratocumulus: fbm on the cloud plane, lit warm from below toward the west, cold overhead
  float cv = 0.0;
  if (y > 0.0) {
    vec2 cp = d.xz / (y + 0.06) * 1.6;
    float n = 0.0, a = 0.55; vec2 q = cp + vec2(3.1, 7.7);
    for (int i = 0; i < 5; i++) { n += a * vn(q); q = q * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
    float streak = vn(vec2(cp.x * 0.35 + cp.y * 0.9, cp.y * 0.25) + 11.0);
    float cov = smoothstep(0.42, 0.78, n * 0.8 + streak * 0.35);
    float fade = smoothstep(0.0, 0.05, y) * (1.0 - smoothstep(0.55, 0.95, y) * 0.6);
    float edge = smoothstep(0.5, 0.95, n);                              // thick cores darker, thin edges lit
    vec3 lit = mix(vec3(0.07, 0.075, 0.095), vec3(0.62, 0.3, 0.13), west * exp(-yl * 4.0));
    lit += vec3(0.1, 0.06, 0.04) * wide * exp(-yl * 2.0);
    vec3 cloud = mix(lit, lit * 0.45 + vec3(0.01, 0.012, 0.02), edge);
    cv = cov * fade * 0.92; c = mix(c, cloud, cv);
  }
  // a few cold stars high up (they never twinkle, they are far)
  vec3 q = floor(d * 380.0); float s = step(0.9985, h(q)) * smoothstep(0.35, 0.8, y);
  c += vec3(0.5, 0.55, 0.65) * s * 0.35 * (1.0 - cv);
  c *= uK; if (y < -0.05) c *= 0.3;
  gl_FragColor = vec4(c, 1.0); }`,
  });
  const g = new THREE.SphereGeometry(600, 48, 24);
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.renderOrder = -10;
  return mesh;
}
