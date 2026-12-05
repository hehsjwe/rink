const out = {};
// 1 camera continuity over the whole path (desktop and portrait use the same report)
out.path = s.pathReport(0.001);
// 2 black-frame sweep: every 1 % of the descent, after a short settle
const lum = []; let minL = 1e9, minAt = -1;
for (let i = 0; i <= 100; i++) { const p = i / 100; s.setProgress(p); s.step(3, 1/10); const L = s.meanLuma(); lum.push(Math.round(L)); if (L < minL) { minL = L; minAt = p; } }
out.luma = { min: Math.round(minL * 10) / 10, at: minAt, darkFrames: lum.filter((l) => l < 3).length, all: lum.join(',') };
// 3 reverse scroll: the same pose arrived at from above and from below
const rev = [];
for (const p of [0.11, 0.297, 0.62, 0.75, 0.9]) {
  s.setProgress(p - 0.05); s.step(5, 1/10); s.setProgress(p); s.step(10, 1/10); const a = s.camera();
  s.setProgress(Math.min(1, p + 0.05)); s.step(5, 1/10); s.setProgress(p); s.step(10, 1/10); const b = s.camera();
  rev.push([p, Math.hypot(a.pos[0] - b.pos[0], a.pos[1] - b.pos[1], a.pos[2] - b.pos[2]).toFixed(4), Math.hypot(a.dir[0] - b.dir[0], a.dir[1] - b.dir[1], a.dir[2] - b.dir[2]).toFixed(4)]);
}
out.reverse = rev;
// 4 interaction timings on the new strata (approach ~1.2-1.4 s, return ~0.9-1.1 s, afterglow 1.7 s unchanged)
const ids = s.extraIds();
s.setProgress(0.284); s.step(6, 1/10);
out.selI = s.selectRecord(ids.wallI[0]);
const appr = []; for (let i = 0; i < 16; i++) { s.step(1, 0.1); appr.push([s.state().fsm, s.state().weight]); } out.approachI = appr;
out.panelI = s.state().panel;
s.exit(); const ret = []; for (let i = 0; i < 13; i++) { s.step(1, 0.1); ret.push([s.state().fsm, s.state().weight]); } out.returnI = ret;
out.scrollKept = s.state().p;
// afterglow on a woken record of wall I: aim at it, then away
s.setProgress(0.284); s.step(4, 1/10); s.aim(0, 0); s.step(20, 0.1);
const lit = ids.wallI.map((id) => [id, s.level(id)]).sort((a, b) => b[1] - a[1])[0];
s.aim(-0.95, 0.9); const ag = []; for (let i = 0; i < 22; i++) { s.step(1, 0.1); ag.push(+s.level(lit[0]).toFixed(3)); } out.afterglowWallI = { id: lit[0], start: +lit[1].toFixed(3), every01s: ag };
// 5 records at every stratum are pickable from their dwell keys
const pick = [];
for (const [n, p, list] of [['wallI', 0.284, ids.wallI], ['recIII', 0.782, ids.recIII], ['plates', 0.872, ids.plates]]) {
  s.setProgress(p); s.step(4, 1/10);
  let hit = 0; for (const id of list) { const v = s.project(id); if (Math.abs(v.x) < 0.95 && Math.abs(v.y) < 0.95 && v.z < 1) { if (s.recordAt(v.x, v.y) === id) hit++; } }
  pick.push([n, list.length, hit]);
}
out.pick = pick;
// 6 codex: the core opens the Codex
s.setProgress(0.888); s.step(6, 1/10); out.codex = s.select(0.0, -0.1); s.step(16, 0.1); out.codexKind = s.state().focusKind; s.exit(); s.step(14, 0.1);
// 7 chapter index (keyboard-focusable buttons) jumps
const nav = [...document.querySelectorAll('#nav .n')]; out.navButtons = nav.length; out.navFocusable = nav.every((b) => b.tabIndex >= 0);
nav[3].click(); s.step(30, 1/10); out.navJumpS4 = s.state().p;
nav[0].click(); s.step(30, 1/10); out.navJumpS1 = s.state().p;
// 8 quality switch and the same world in both
s.setProgress(0.705); s.quality('low'); s.step(3, 1/10); const lo = s.stats(); s.quality('high'); s.step(3, 1/10); const hi = s.stats();
out.quality = { lowRecords: lo.records, highRecords: hi.records, lowGeoms: lo.geometries, highGeoms: hi.geometries };
out.stats = s.stats();
return out;
