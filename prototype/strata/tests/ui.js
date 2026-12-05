// UI states with the interface visible; interaction checks on the new strata
const out = {};
s.setProgress(0); s.step(20, 1/30); await shot('ui-intro', true);
s.setProgress(0.06); s.step(20, 1/30); out.introGone = document.getElementById('intro').classList.contains('gone');
await shot('ui-s1', true);
// record wall I (S2): focus the largest record
const ids = s.extraIds();
s.setProgress(0.284); s.step(30, 1/30);
out.wallI = s.selectRecord(ids.wallI[0]); s.step(80, 1/60); out.wallIState = s.state(); await shot('ui-wallI', true);
s.exit(); s.step(70, 1/60); out.afterExit = s.state().fsm;
// record III (S4)
s.setProgress(0.782); s.step(30, 1/30);
out.recIII = s.selectRecord(ids.recIII[0]); s.step(80, 1/60); out.recIIIState = s.state().panel; await shot('ui-recIII', true);
s.exit(); s.step(70, 1/60);
// the Codex (S5): click the spine
s.setProgress(0.888); s.step(30, 1/30);
const c = s.camera(); out.codexCam = c;
out.codexSel = s.select(0, 0); s.step(80, 1/60); out.codexState = s.state(); await shot('ui-codex', true);
s.wake(); s.step(60, 1/30); await shot('ui-woken', true);
s.exit(); s.step(70, 1/60);
// plate record
out.plate = s.selectRecord(ids.plates[10]); s.step(80, 1/60); out.plateState = s.state().panel; await shot('ui-plate', true);
s.exit(); s.step(70, 1/60);
// ending
s.setProgress(0.99); s.step(40, 1/30); out.end = document.getElementById('end').className + ' | ' + document.getElementById('end-count').textContent; await shot('ui-end', true);
return out;
