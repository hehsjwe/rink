/**
 * Global layout of the full descent (1 unit = 1 m). S3, the Carved Stratum, keeps the coordinates it was built and
 * approved in (hall from z 0 to -180, passage z 0..36, far throat to the round Bore at z -246). The other strata are
 * placed around it so the whole site is one connected space the camera moves through without cuts:
 *
 *   S1 RIM      plateau y 196, colonnade along +z, headframe over the upper shaft (axis x 0, z 92)
 *   S2 IRON     the upper shaft itself, y 0..184: trusses, hoist, ring scaffolds, record wall I
 *   Throat 1    hand-cut tunnel from the shaft foot (z 54) to the S3 passage (z 36), the same 3.2 m cut
 *   S3 CARVED   unchanged; the path leaves along the west ledge and the far causeway into the Bore
 *   Throat 2    the round Bore (r 50, y -160..140): the only long vertical drop, down its lit core
 *   S4 DEEP     basalt cavern under the Bore, y -330..-160, walkway, bridge over the vertical abyss, record III
 *   Throat 3    a fissure from the pit, y -372..-330
 *   S5 INDEX    spherical vault, centre y -420, observation ring, the OPEN SPINE (the Codex) on the axis
 *   S6          the same vault: light rises up the Spine, the seams and the fissure; final typography
 *
 * The shafts are offset (upper shaft at +z, Bore at -z) because the approved S3 hall lies between them; the order
 * rim → iron → carved → deep → index and the narrow/wide rhythm of the plan are kept.
 */
export const UPPER = { cx: 0, cz: 92, r: 38, y0: 0, rim: 184, plateau: 196 };
export const TERRACE = { r0: 38, r1: 62, steps: 8 }; // concentric steps from the shaft lip (y 184) up to the plateau (196)
export const COLONNADE = { x: 8.5, z0: 140, z1: 232, every: 11.5, size: 2.4, h: 12.5 };
export const THROAT1 = { z0: 36, z1: 55.5, hw: 1.6, h: 4.2, hwOut: 2.6, hOut: 6 };
export const BOREX = { cx: 0, cz: -246, r: 50 };
export const DEEP = { y0: -330, y1: -160, pitR: 15, walkY: -206, bridgeY: -214 };
export const FISSURE = { y0: -372, y1: -330 };
export const VAULT = { cy: -420, r: 54, ringY: -404, ringR: 35, spineY0: -470, spineY1: -388 };

/** Scroll ranges per scene (STORYBOARD: S1 0-15 / S2 15-35 ...; the site uses the STEP 2-C keyframe split). */
export const RANGES = { s1: [0, 0.12], s2: [0.12, 0.3], s3: [0.3, 0.56], s4: [0.56, 0.8], s5: [0.8, 0.93], s6: [0.93, 1] } as const;
export type ChapterId = 'upper' | 's3' | 'deep' | 'vault';
