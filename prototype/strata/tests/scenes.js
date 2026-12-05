// one frame per key moment of every scene (settled: 40 steps at that p)
const P = [[0.0,'s1-a'],[0.06,'s1-b'],[0.095,'s1-c'],[0.15,'s2-a'],[0.205,'s2-b'],[0.24,'s2-c'],[0.28,'s2-wallI'],[0.297,'t1'],[0.36,'s3-a'],[0.45,'s3-b'],[0.58,'s4-ledge'],[0.615,'t2-stair'],[0.632,'t2-bore'],[0.66,'s4-a'],[0.70,'s4-walk'],[0.755,'s4-bridge'],[0.78,'s4-recIII'],[0.80,'s4-pit'],[0.826,'s5-a'],[0.856,'s5-ring'],[0.89,'s5-codex'],[0.92,'s5-under'],[0.96,'s6-a'],[0.99,'s6-end']];
const only = (window.ONLY || '').split(',').filter(Boolean);
const out = [];
for (const [p, n] of P) {
  if (only.length && !only.includes(n)) continue;
  s.setProgress(p); s.aim(0.1, -0.05); s.step(40, 1/30);
  await shot(n);
  out.push([n, s.camera().pos, s.state().visible, Math.round(s.meanLuma())]);
}
return out;
