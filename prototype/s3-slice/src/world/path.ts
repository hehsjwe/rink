import type { CameraKey } from '../engine/camera/timeline';

/**
 * S3 camera path. Mostly lateral moves, forward walks and gaze turns at eye height (~1.65 m above a deck);
 * no repeated vertical descent. Speed is set by key spacing in p: the reveal and the record dwell are slow.
 *   passage → mouth → landing reveal → look into the abyss → along the end ledge → right walkway →
 *   records dwell (Seeker, activate, approach, return) → onto the y=0 bridge → down the hall to the far throat.
 * Portrait (phone) framing is its own path, not a crop: mPos/mTarget move the phone to vertical subjects —
 * the height of the pier and the slot overhead at the reveal, the drop beside the landing edge, a single niche
 * column rising past the walkway (wall as a vertical leading line), the void under the bridge, the tall throat.
 */
export const S3_KEYS: CameraKey[] = [
  { p: 0.0, pos: [0, 1.62, 31], target: [0, 1.75, 0], fov: 50, label: 'A narrow cut' },
  { p: 0.07, pos: [0, 1.62, 19], target: [0.1, 1.9, -20], fov: 50 },
  { p: 0.15, pos: [0, 1.64, 6], target: [0, 2.5, -40], fov: 52 },
  { p: 0.22, pos: [0, 1.66, -1.2], target: [-1, 6, -60], fov: 56, label: 'The gallery opens', mTarget: [-1, 17, -60] },
  { p: 0.29, pos: [0.4, 1.68, -5.4], target: [-6, 13, -90], fov: 60, mPos: [-1.2, 1.68, -5.0], mTarget: [-9, 30, -40] },
  { p: 0.35, pos: [0.6, 1.72, -6.85], target: [3, -21, -55], fov: 60, mPos: [3.0, 1.72, -7.1], mTarget: [13, -16, -30], label: 'A thousand metres of rock' },
  { p: 0.41, pos: [4.6, 1.66, -4.7], target: [20, -3, -32], fov: 56, mTarget: [20, -12, -26] },
  { p: 0.47, pos: [12, 1.65, -1.45], target: [23, 1.5, -30], fov: 54 },
  { p: 0.53, pos: [21.9, 1.65, -1.6], target: [22.6, 2.4, -40], fov: 54, label: 'Every niche a record', mPos: [21.4, 1.65, -1.8], mTarget: [23.6, 12, -26] },
  { p: 0.6, pos: [22.05, 1.65, -18], target: [22.6, 2.8, -60], fov: 54, mTarget: [23.2, 7, -45] },
  { p: 0.66, pos: [22.0, 1.65, -37.6], target: [24, 1.7, -47], fov: 50 },
  { p: 0.72, pos: [22.05, 1.65, -46.2], target: [24, 1.5, -48.6], fov: 48, label: 'Hold the light to them', mTarget: [24.4, 1.4, -47.61] },
  { p: 0.8, pos: [22.05, 1.65, -51.6], target: [24, 1.7, -52.4], fov: 48, mTarget: [24.4, 1.4, -52.43] },
  { p: 0.86, pos: [22.0, 1.65, -66], target: [19, 1.4, -78], fov: 52 },
  { p: 0.91, pos: [19.6, 1.65, -77.85], target: [0, 1.4, -78.4], fov: 54, label: 'The crossing', mTarget: [2, -6, -88] },
  { p: 0.96, pos: [6.0, 1.66, -78.1], target: [2, 1.6, -150], fov: 56, mTarget: [2, 10, -150] },
  { p: 1.0, pos: [1.5, 1.68, -78.3], target: [0, 3.5, -180], fov: 56, mTarget: [0, 8, -180] },
];
export const CHAPTERS = S3_KEYS.filter((k) => k.label).map((k) => ({ p: k.p, label: k.label! }));
