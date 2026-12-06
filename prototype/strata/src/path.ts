import type { CameraKey } from '@s3/engine/camera/timeline';
import { S3_KEYS } from '@s3/world/path';
import { RANGES, BOREX, VAULT } from './world/zones';
import { walkwayPoints, BRIDGE_START, BRIDGE_END, FLOOR_Y, BRIDGE } from './scenes/deep';

/**
 * The whole descent as one camera path on scroll progress p. Each scene keeps its STEP 2-C/2-D direction:
 *   S1 forward dolly between the piers at eye height, narrow-to-wide reveal, tip down, over the lip
 *   S2 descent along the wall past the ring galleries, low angle up through the grating, controlled orbit around the
 *      hoist counterweight, record wall I dwell from the truss walkway, step back facing the wall, down into Throat 1
 *   S3 the approved S3 path, unchanged, remapped into 0.30-0.56
 *   S4 along the west walkway to the far stair, the throat, the Bore's lit core (the one long vertical drop), out among
 *      the column tops, lateral tracking along the walkway, the bridge over the pit, record III, down the pit
 *   S5 the fissure, reveal from above, the observation ring with a limited orbit, low under the ring looking up
 *   S6 almost still, looking up while the light climbs
 * Speed is set by key spacing (S1 ≈ 7 m per 1 %, throats fast, dwells slow). Portrait gets its own vantage where needed.
 */
type K = CameraKey;
const E = 1.66; // eye height over a deck
const { cx, cz } = BOREX;
const cyl = (r: number, a: number, y: number): [number, number, number] => [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r];

const S1: K[] = [
  { p: 0.0, pos: [0, 197.7, 238], target: [0, 206, 92], fov: 46, label: 'I · The Rim', mTarget: [0, 214, 92] },
  { p: 0.035, pos: [-0.4, 197.7, 205], target: [0, 207, 92], fov: 46, mTarget: [1.6, 205, 92] },
  { p: 0.065, pos: [0.4, 197.75, 170], target: [0, 199, 92], fov: 48, mTarget: [12, 196, 92] } /* portrait: keep the lamp on its plinth in frame */,
  { p: 0.085, pos: [1.0, 197.6, 156.5], target: [-1, 178, 80], fov: 52, mTarget: [-1, 170, 86] },
  { p: 0.102, pos: [1.6, 191.7, 141], target: [-4, 152, 76], fov: 54, mPos: [3.0, 191.7, 142], mTarget: [-2, 120, 86] },
];
const S2: K[] = [
  { p: 0.12, pos: [2.2, 181.5, 127.6], target: [-8, 150, 60], fov: 54, label: 'II · The Iron Stratum', mTarget: [-4, 110, 72] },
  { p: 0.15, pos: [4.2, 161, 126.5], target: [-12, 150, 56], fov: 52, mTarget: [-8, 132, 60] },
  { p: 0.18, pos: [5.0, 148 + E, 127.0], target: [-22, 146, 60], fov: 50, mTarget: [-16, 160, 64] },
  { p: 0.205, pos: [12.5, 121.2, 116.5], target: [17, 142, 119], fov: 56, label: 'Iron under the sky' },
  { p: 0.225, pos: [6.5, 103.5, 99.5], target: [-5.2, 98, 89], fov: 50 },
  { p: 0.24, pos: [-1.5, 101, 102.6], target: [-5.2, 97, 89], fov: 48 },
  { p: 0.255, pos: [-12.5, 99, 100.0], target: [-5.2, 96.5, 89], fov: 48 },
  { p: 0.27, pos: [-11, 63.6 + 0.4, 92.4], target: [-35.6, 61.4, 92], fov: 46, label: 'Record wall I', mTarget: [-35.6, 61.4, 92] },
  { p: 0.284, pos: [-15.8, 60.74 + E, 91.4], target: [-35.6, 61.0, 91.2], fov: 44, mTarget: [-35.6, 60.6, 91.2] },
  { p: 0.2905, pos: [-6.5, 60.74 + E, 92.0], target: [-20, 40, 80], fov: 48 }, // STEP 4+: halfway between the wall and the drop
  { p: 0.2955, pos: [-0.8, 18, 65.5], target: [0, -2, 34], fov: 52 },
  { p: 0.2985, pos: [0, 1.66, 50.5], target: [0, 1.7, 20], fov: 52 },
];
const s3Map = (p: number) => RANGES.s3[0] + p * (RANGES.s3[1] - RANGES.s3[0]);
const S3: K[] = S3_KEYS.map((k, i) => ({ ...k, p: s3Map(k.p), label: i === 0 ? 'III · The Carved Stratum' : k.label }));

const walk = walkwayPoints();
const wk = (i: number, dy = E): [number, number, number] => [walk[i].x, walk[i].y + 0.04 + dy, walk[i].z];
const bA = BRIDGE_START(), bB = BRIDGE_END();
const bridgeEye = (u: number): [number, number, number] => { const x = bA.x + (bB.x - bA.x) * u, z = bA.z + (bB.z - bA.z) * u; return [x, bA.y + 0.04 - 0.45 * Math.sin(Math.PI * u) + E, z]; };
/** Straight down from pos, leaning `lean` toward record III's facing (keeps yaw, so tipping down is a pure pitch). */
const downFrom = (pos: [number, number, number], lean: number): [number, number, number] => { const t = recIII(); const dx = t[0] - pos[0], dz = t[2] - pos[2], l = Math.hypot(dx, dz); return [pos[0] + (dx / l) * lean * 30, pos[1] - 30, pos[2] + (dz / l) * lean * 30]; };
/** A point along the bridge line at u, dy below the deck, `side` metres off to the right (over the railing). */
const bridgeAt = (u: number, dy: number, side = 0): [number, number, number] => { const tx = bB.x - bA.x, tz = bB.z - bA.z, l = Math.hypot(tx, tz); return [bA.x + tx * u + (tz / l) * side, bA.y + dy, bA.z + tz * u - (tx / l) * side]; };
/** Look target from walk point i: ahead along the ledge and in across the cavern (r 22, 0.9 rad further on). */
const wkLook = (i: number, dy = 0, inward = 0): [number, number, number] => { const q = walk[Math.min(i, walk.length - 1)]; const a = Math.atan2(q.x - cx, q.z - cz) - 0.9 + inward * 0.5; return cyl(22 - inward * 8, a, q.y - 12 + dy); };
/** Centre of record III's face (same construction as deep.ts: the fissure in the basalt mass beyond the bridge). */
const recIII = (dy = 0, out = 0): [number, number, number] => {
  const fa = BRIDGE.a + Math.PI, mx = cx + Math.sin(fa) * 27, mz = cz + Math.cos(fa) * 27;
  const tx = cx - mx, tz = cz - mz, tl = Math.hypot(tx, tz), nx = tx / tl, nz = tz / tl, sx = nz, sz = -nx;
  const ox = mx - nx * 2.2 + sx * 2.05, oz = mz - nz * 2.2 + sz * 2.05; // facade origin; it runs 3.9 m along -side
  return [ox - sx * 1.95 + nx * out, FLOOR_Y + 1.0 + 3.05 + dy, oz - sz * 1.95 + nz * out];
};
const S4: K[] = [
  { p: 0.565, pos: [-8, 1.66, -78.0], target: [-22, 1.6, -112], fov: 54 },
  { p: 0.573, pos: [-21.7, 1.65, -84], target: [-21.6, 1.6, -132], fov: 54 },
  { p: 0.588, pos: [-21.8, 1.65, -140], target: [-19, 1.5, -175], fov: 54 },
  { p: 0.596, pos: [-18.5, 1.65, -157.9], target: [-4, 1.2, -164], fov: 54 }, // STEP 4+: look round the corner early (two ~60 deg turns, not two 90s)
  { p: 0.603, pos: [-1.0, 1.66, -158.6], target: [0, -6, -192], fov: 56 },
  { p: 0.611, pos: [0, -4.4, -175.5], target: [0, -8.3, -205], fov: 56 },
  { p: 0.619, pos: [0, -8.34, -191], target: [0, -12, -246], fov: 56 },
  { p: 0.626, pos: [0, -8.3, -199.0], target: [0, -90, -238], fov: 58, label: 'Throat II · The Bore', mTarget: [0, -110, -240] },
  { p: 0.638, pos: [0.5, -45, -236], target: [-26, -160, -272], fov: 60 } /* oblique: the far wall's benches and the floor's lit crescent, not a target-like disc */,
  { p: 0.652, pos: [1.2, -128, -244.5], target: [2, -250, -246], fov: 60 },
  { p: 0.664, pos: [5, -176, -240], target: [30, -204, -228], fov: 56, label: 'IV · The Deep Stratum' },
  // STEP 5: glide out under the roof over the column field to the ledge (the slot shafts cross the frame)
  { p: 0.674, pos: [30, -190, -233], target: wkLook(0, -6), fov: 56 },
  // the ledge along the wall: looking ahead and in across the terraces to the shafts and the far wall's galleries
  { p: 0.684, pos: wk(0), target: wkLook(0), fov: 54 },
  { p: 0.693, pos: wk(2), target: wkLook(2), fov: 54 },
  { p: 0.702, pos: wk(4), target: wkLook(4), fov: 54, label: 'The ledge' },
  { p: 0.711, pos: wk(6), target: wkLook(6), fov: 54 },
  { p: 0.72, pos: wk(8), target: wkLook(8), fov: 54 },
  { p: 0.729, pos: wk(10), target: wkLook(10), fov: 54 },
  { p: 0.737, pos: wk(12), target: wkLook(12, 0, 0.55), fov: 54 },
  // the causeway: straight in over the column tops, through two shafts, the bridge and record III's mass on axis
  { p: 0.745, pos: wk(14), target: [bB.x, bB.y + 2, bB.z], fov: 54, label: 'The causeway' },
  { p: 0.753, pos: wk(17), target: [bB.x, bB.y + 1, bB.z], fov: 54 },
  { p: 0.762, pos: bridgeEye(0.3), target: bridgeAt(0.62, -24, 13), fov: 56, label: 'Over the abyss', mTarget: bridgeAt(0.62, -27, 10) } /* forward and down into the pit: the light column falling past the lit columnar wall */,
  { p: 0.772, pos: bridgeEye(0.7), target: recIII(1.2), fov: 50 },
  { p: 0.782, pos: bridgeEye(0.8), target: recIII(0.2), fov: 46, label: 'Record III' } /* square on to the face, the fissure walls framing it */,
  // STEP 6: down the pit without turning round: from record III the view tips straight down (yaw held), the camera
  // steps off the bridge end into the shaft and sinks past the lit columnar wall to the fissure
  { p: 0.792, pos: bridgeEye(0.8), target: downFrom(bridgeEye(0.8), 0.35), fov: 56 },
  { p: 0.802, pos: cyl(5, Math.atan2(bB.x - cx, bB.z - cz), FLOOR_Y - 22), target: downFrom(cyl(5, Math.atan2(bB.x - cx, bB.z - cz), FLOOR_Y - 22), 0.12), fov: 58 },
];
const R = VAULT.ringR, RY = VAULT.ringY + 0.04 + E;
const toDeg = Math.PI / 180;
const S5: K[] = [
  { p: 0.812, pos: [cx + 0.8, -306, cz + 0.5], target: [cx, -420, cz], fov: 58 },
  { p: 0.826, pos: [cx + 0.5, -362, cz + 0.4], target: [cx, -470, cz + 2], fov: 56, label: 'V · The Index' },
  { p: 0.84, pos: [cx + 3, -383, cz + 3.5], target: [cx, -440, cz], fov: 54 },
  { p: 0.856, pos: cyl(R + 0.2, 141 * toDeg, RY + 2.5), target: [cx, -418, cz], fov: 48, mTarget: [cx, -414, cz] },
  { p: 0.872, pos: cyl(R, 120 * toDeg, RY), target: [cx, -420, cz], fov: 46 },
  { p: 0.888, pos: cyl(R, 95 * toDeg, RY), target: [cx, -422, cz], fov: 46, label: 'The Codex' },
  { p: 0.902, pos: cyl(R, 70 * toDeg, RY), target: [cx, -424, cz], fov: 46 },
  { p: 0.914, pos: cyl(R - 6, 52 * toDeg, -430), target: [cx, -410, cz], fov: 48 },
  { p: 0.926, pos: cyl(22, 45 * toDeg, -452), target: [cx, -400, cz], fov: 50 },
];
const S6: K[] = [
  { p: 0.955, pos: cyl(19, 43 * toDeg, -458), target: [cx, -392, cz], fov: 52, label: 'VI · Light carries time' },
  { p: 0.98, pos: cyl(17.5, 41 * toDeg, -461), target: [cx, -378, cz], fov: 54 },
  { p: 1.0, pos: cyl(17, 40 * toDeg, -462), target: [cx, -350, cz], fov: 56 },
];
void FLOOR_Y;
export const KEYS: K[] = [...S1, ...S2, ...S3, ...S4, ...S5, ...S6];
export const CHAPTERS = KEYS.filter((k) => k.label).map((k) => ({ p: k.p, label: k.label! }));
