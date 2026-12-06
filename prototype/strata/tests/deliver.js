// Deliverable screenshots. window.MODE: 'scenes' (every key moment), 'subset' (comparison poses), 'seeker' (record states)
const MODE = window.MODE || 'scenes';
const ALL = [[0.0,'s1-far'],[0.06,'s1-mid'],[0.095,'s1-near'],[0.15,'s2-far'],[0.205,'s2-mid'],[0.28,'s2-near-wallI'],[0.297,'t1-throat'],[0.36,'s3-far'],[0.45,'s3-mid'],[0.52,'s3-near'],[0.58,'s4-ledge'],[0.632,'t2-bore'],[0.664,'s4-far'],[0.70,'s4-mid-walk'],[0.755,'s4-bridge'],[0.782,'s4-near-recIII'],[0.80,'s4-pit'],[0.812,'t3-fissure'],[0.826,'s5-far'],[0.856,'s5-mid-ring'],[0.89,'s5-near-codex'],[0.92,'s5-under'],[0.96,'s6-a'],[0.995,'s6-end']];
const SUB = ['s1-mid','s2-near-wallI','s3-mid','s4-mid-walk','s4-near-recIII','s5-mid-ring','s6-end'];
const out = [];
if (MODE === 'list') {
  for (const [p, n] of window.LIST) { s.setProgress(p); s.aim(0.1, -0.05); s.step(36, 1/30); await shot(n); out.push([n, Math.round(s.meanLuma())]); }
}
if (MODE === 'scenes' || MODE === 'subset') {
  for (const [p, n] of ALL) {
    if (MODE === 'subset' && !SUB.includes(n)) continue;
    s.setProgress(p); s.aim(0.1, -0.05); s.step(36, 1/30);
    await shot(n); out.push([n, Math.round(s.meanLuma())]);
  }
}
if (MODE === 'seeker') {
  // the four record states: inactive (light elsewhere), Seeker over (gold rises in the grooves), afterglow (0.8 s after the light left), focus (approach)
  for (const [tag, p] of [['wallI', 0.284], ['recIII', 0.782]]) {
    const ids = s.extraIds()[tag];
    s.setProgress(p); s.aim(-0.95, 0.9); s.step(30, 0.1);
    let best = ids[0], bd = 9; for (const id of ids) { const v = s.project(id); const d = Math.hypot(v.x, v.y); if (v.z < 1 && d < bd) { bd = d; best = id; } }
    const v = s.project(best);
    await shot(`${tag}-1-inactive`); const l1 = s.level(best);
    s.aim(v.x, v.y); s.step(20, 0.1); await shot(`${tag}-2-seeker`); const l2 = s.level(best);
    s.aim(-0.95, 0.9); s.step(8, 0.1); await shot(`${tag}-3-afterglow`); const l3 = s.level(best);
    s.aim(v.x, v.y); s.step(10, 0.1); s.selectRecord(best); s.step(16, 0.1); await shot(`${tag}-4-focus`, true);
    out.push([tag, best, +l1.toFixed(3), +l2.toFixed(3), +l3.toFixed(3), s.state().panel]);
    s.exit(); s.step(14, 0.1);
  }
}
return out;
