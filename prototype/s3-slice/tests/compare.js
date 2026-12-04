// Fixed-pose comparison set (same camera, same aspect, same Seeker aim) for STEP 3 vs STEP 3+.
// Needs `P` (file prefix) and `MOBILE` defined before this text. Poses are world coordinates.
const STEPS = typeof POSE_STEPS === "number" ? POSE_STEPS : 3; // STEP 3+ uses 10 so the temporal haze settles (STEP 3 has no history; 3 frames)
const DESK = [
  ['reveal',   [0, 1.66, -1.5],    [-1, 8, -80],   56, [0.2, -0.1]],
  ['scale',    [0.4, 1.68, -5.4],  [-6, 13, -90],  60, [0.2, -0.1]],
  ['abyss',    [0.6, 1.72, -6.85], [3, -21, -55],  60, [0.2, -0.1]],
  ['walkway',  [21.8, 1.7, -28],   [23.2, 1.0, -62], 55, [0.35, -0.05]],
  ['rockclose',[22.6, 1.75, -45.0],[24.2, 1.7, -46.6], 45, [0, 0]],
  ['crossing', [12, 1.66, -78],    [0, 3, -180],   56, [0.2, -0.1]],
  ['end',      [1.5, 1.68, -78.3], [0, 3.5, -180], 56, [0.2, -0.1]],
];
const MOB = [
  ['reveal',   [0, 1.66, -1.5],    [-1, 8, -80],   56, [0.1, -0.15]],
  ['abyss',    [0.6, 1.72, -6.85], [9, -26, -42],  60, [0.1, -0.15]],
  ['walkway',  [21.8, 1.7, -28],   [23.2, 1.0, -62], 55, [0.2, -0.1]],
  ['rockclose',[22.6, 1.75, -45.0],[24.2, 1.7, -46.6], 45, [0, 0]],
];
const out = {};
for (const [n, pos, tgt, fov, a] of (MOBILE ? MOB : DESK)) {
  s.pose(pos, tgt, fov); s.aim(a[0], a[1]); s.step(STEPS); await shot(P + n);
}
s.pose(null);
// record sequence on the path dwell: whichever carved record is under the screen centre
s.setProgress(0.72); s.aim(0, 0); s.step(3);
let id = -1;
for (const [x, y] of [[0,0],[0.1,0],[-0.1,0],[0,0.1],[0,-0.1],[0.2,0.05],[0.3,0],[-0.3,0]]) { const r = s.recordAt(x, y); if (r >= 0) { id = r; break; } }
out.id = id;
if (id >= 0) {
  const pr = s.project(id);
  s.aim(-0.95, 0.9); s.step(90); await shot(P + 'rec1_inactive');
  s.aim(pr.x, pr.y); s.step(60); out.level = s.level(id); await shot(P + 'rec2_active');
  s.aim(-0.95, 0.9); s.step(51); await shot(P + 'rec3_afterglow');
  s.aim(pr.x, pr.y); s.step(20); s.select(pr.x, pr.y); s.step(90); await new Promise((r) => setTimeout(r, 800)); await shot(P + 'rec4_focus', true);
}
out.state = s.state();
return out;
