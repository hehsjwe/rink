// STRATA graybox — shared constants. Units: 1 = 1 metre. y = 0 at the rim, negative is deeper.

export const SCENES = [
  { id: 'S1', name: 'The Entrance', title: 'STRATA', sub: 'An archive of light, settled in stone.', p0: 0.0, p1: 0.15 },
  { id: 'S2', name: 'The Iron Stratum', title: 'I · The Iron Stratum', sub: 'They built to reach deeper.', p0: 0.15, p1: 0.35 },
  { id: 'S3', name: 'The Carved Stratum', title: 'II · The Carved Stratum', sub: 'Move the light. Records wake where it lands.', p0: 0.35, p1: 0.55 },
  { id: 'S4', name: 'The Deep Stratum', title: 'III · The Deep Stratum', sub: 'Below words, the stone still remembers.', p0: 0.55, p1: 0.75 },
  { id: 'S5', name: 'The Codex', title: 'IV · The Index', sub: 'Every seam runs here.', p0: 0.75, p1: 0.95 },
  { id: 'S6', name: 'Light Carries Time', title: 'Light carries time.', sub: '', p0: 0.95, p1: 1.0 },
] as const;

export type SceneId = (typeof SCENES)[number]['id'];

/** Shaft wall profile, top to bottom: [radius, y]. Chambers are wide, throats are narrow. */
export const PROFILE: [number, number][] = [
  [90, 0], [90, -40], [80, -40], [80, -220],
  [22, -220], [22, -260],
  [110, -260], [110, -580],
  [17, -580], [17, -640],
  [58, -640], [58, -900],
  [12, -900], [12, -951],
];
export const INDEX_CENTER_Y = -1015;
export const INDEX_RADIUS = 65;
export const FLOOR_Y = INDEX_CENTER_Y - INDEX_RADIUS; // -1080

/** Free radius the camera may use at depth y (wall radius minus a safety margin for wall detail). */
export function freeRadiusAt(y: number): number {
  if (y > 0) return 200;
  if (y >= -40) return 90 - 6;
  if (y >= -220) return 80 - 8; // scaffold rings sit at r 74
  if (y >= -260) return 22 - 4;
  if (y >= -580) return 110 - 6;
  if (y >= -640) return 17 - 4;
  if (y >= -900) return 58 - 14; // rocks protrude up to ~12 m
  if (y >= -951) return 12 - 4;
  const dy = y - INDEX_CENTER_Y;
  return Math.sqrt(Math.max(0, INDEX_RADIUS * INDEX_RADIUS - dy * dy)) - 5;
}

export const STRATA_BANDS = [
  { id: 'rim', y0: 30, y1: -40, base: 0x8e877c, alt: 0x6f6a61 },
  { id: 'iron', y0: -40, y1: -220, base: 0x7a6550, alt: 0x5e4e3e },
  { id: 'throat1', y0: -220, y1: -260, base: 0x5a524a, alt: 0x433d37 },
  { id: 'carved', y0: -260, y1: -580, base: 0x3d3e41, alt: 0x2c2d30 },
  { id: 'throat2', y0: -580, y1: -640, base: 0x26282a, alt: 0x1c1d1f },
  { id: 'deep', y0: -640, y1: -900, base: 0x2c2e32, alt: 0x1f2124 },
  { id: 'index', y0: -900, y1: -1090, base: 0x25272a, alt: 0x1a1b1d },
];

export const FOG_KEYS: [number, number, number][] = [
  // [y, colour, density]
  [10, 0x2a3038, 0.0042],
  [-120, 0x2b2722, 0.0050],
  [-420, 0x1d1f22, 0.0030], // was 0.0046: the 220 m Carved chamber must read across on the S3 reveal
  [-760, 0x0e1416, 0.0072],
  [-1010, 0x0a0b0d, 0.0062],
];

export const COLORS = {
  gold: 0xe8b872,
  dormant: 0xc98b4a,
  seeker: 0xffe2be,
  lumen: 0x7fe6d6,
  alloy: 0xb4b6b8,
  bronze: 0x8a6b44,
};

export const SEEKER = { calibratedDistance: 24,
  intensity: 5000, // candela (was 8000: lit stone around records read near-white) (three.js physical units)
  distance: 70,
  angleDeg: 22,
  focusAngleDeg: 14,
  penumbra: 0.7,
  followTime: 0.16, // seconds — "hand-held" lag
  afterglow: 1.75, // seconds for a lit record to fade back to dormant
  handOffset: [0.35, -0.3, -0.1] as [number, number, number],
};
