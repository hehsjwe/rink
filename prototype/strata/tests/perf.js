const out = [];
for (const q of ['high', 'low']) {
  s.quality(q);
  for (const [n, p] of [['s1', 0.03], ['s2', 0.2], ['s2wall', 0.284], ['s3a', 0.36], ['s3b', 0.45], ['bore', 0.64], ['s4walk', 0.705], ['s4bridge', 0.76], ['s5ring', 0.872], ['s6', 0.99]]) {
    s.setProgress(p); s.step(4, 1/10);
    const r = s.passReport(false);
    out.push([q, n, r.totalCalls, Math.round(r.totalTris / 1000) + 'k', 'main', r.mainCalls, Math.round(r.mainTris / 1000) + 'k', 'shadow', r.shadowCalls, Math.round(r.shadowTris / 1000) + 'k']);
  }
}
return out;
