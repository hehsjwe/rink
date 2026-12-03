// Functional verification (SwiftShader: behaviour only, never performance). Runs inside the page as `s` = window.__s3.
// Each section logs as soon as it finishes, so a slow software renderer cannot lose earlier results.
const L = (k, v) => console.log(JSON.stringify({ [k]: v }));
L('path', s.pathReport()); L('focusReport', s.focusReport());
s.setProgress(0.72); s.aim(0, 0); s.step(3);
let id = -1;
for (const [x, y] of [[0,0],[0.1,0],[-0.1,0],[0,0.1],[0,-0.1],[0.2,0.05],[-0.2,0.05],[0.3,0],[-0.3,0]]) { const r = s.recordAt(x, y); if (r >= 0) { id = r; break; } }
L('id', id);
s.aim(-0.95, 0.9); s.step(90); L('inactive', +s.level(id).toFixed(3));
const pr = s.project(id); s.aim(pr.x, pr.y);
const rise = []; for (let i = 0; i < 10; i++) { s.step(6); rise.push(+s.level(id).toFixed(3)); } L('rise_every_0.1s', rise);
s.aim(-0.95, 0.9); const after = []; for (let i = 0; i < 25; i++) { s.step(6); after.push(+s.level(id).toFixed(3)); } L('afterglow_every_0.1s', after);
s.aim(pr.x, pr.y); s.step(30);
L('select', s.select(pr.x, pr.y));
const tr = []; for (let i = 0; i < 12; i++) { s.step(6); const st = s.state(); tr.push([st.fsm, st.weight, +st.selT.toFixed(2)]); } L('approach_every_0.1s', tr);
L('focusCam', s.camera()); L('panel', getComputedStyle(document.getElementById('panel')).opacity + ' ' + document.querySelector('#panel .t').textContent);
const before = s.state().scrollY;
s.exit(); const rt = []; for (let i = 0; i < 12; i++) { s.step(6); const st = s.state(); rt.push([st.fsm, st.weight]); } L('return_every_0.1s', rt);
L('returnCam', s.camera()); L('scrollPreserved', [before, s.state().scrollY, s.state().p]);
s.aim(0, 0);
s.setProgress(0.3); s.step(2); s.setProgress(0.6); s.step(60); const a = s.camera();
s.setProgress(0.9); s.step(2); s.setProgress(0.6); s.step(60); const b = s.camera();
L('reverse', { fwd: a, back: b, dPos: Math.hypot(a.pos[0]-b.pos[0], a.pos[1]-b.pos[1], a.pos[2]-b.pos[2]), dDir: Math.hypot(a.dir[0]-b.dir[0], a.dir[1]-b.dir[1], a.dir[2]-b.dir[2]) });
s.setProgress(0.53); s.aim(0.2, -0.1); s.step(4);
const q = { high: +s.meanLuma().toFixed(2), toLow: [], toHigh: [] };
let t0 = performance.now(); s.quality('low'); q.lowCallMs = Math.round(performance.now() - t0);
for (let i = 0; i < 3; i++) { s.step(1); q.toLow.push(+s.meanLuma().toFixed(2)); }
t0 = performance.now(); s.quality('high'); q.highCallMs = Math.round(performance.now() - t0);
for (let i = 0; i < 3; i++) { s.step(1); q.toHigh.push(+s.meanLuma().toFixed(2)); }
L('qualitySwitch', q);
L('navigation', performance.getEntriesByType('navigation')[0].type);
const st = s.stats(); delete st.timings; L('stats', st); L('timings', s.timings);
return 'done';
