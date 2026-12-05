// Frame-by-frame recording of the running site (real engine, real UI) for the demo video.
// node tests/record.cjs <url> <outDir> <q> <w> <h> <segment.json>
// segment: { fps, t0, t1, keys: [[t, p], ...], actions: [[t, js], ...], aims: [[ta, tb, x, y], ...] }
//   p eases between keys; frames t0..t1 are written; actions before t0 are skipped; aims override the slow idle sway
const { chromium } = require('playwright');
const fs = require('fs');
const [url, out, q, w, h, file] = process.argv.slice(2);
const seg = JSON.parse(fs.readFileSync(file, 'utf8'));
const ease = (x) => x * x * (3 - 2 * x);
function pAt(t) {
  const k = seg.keys; if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) { const u = (t - k[i][0]) / (k[i + 1][0] - k[i][0]); return k[i][1] + (k[i + 1][1] - k[i][1]) * ease(u); }
  return k[k.length - 1][1];
}
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`${url}/?capture&q=${q}`);
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 240000 });
  const dt = 1 / seg.fps; const acts = (seg.actions || []).filter((a) => a[0] >= seg.t0 - 1e-6);
  const aimAt = (t) => { for (const [a, b, x, y] of seg.aims || []) if (t >= a && t < b) return [x, y]; return [0.22 * Math.sin(t * 0.35) + 0.05, -0.06 + 0.1 * Math.sin(t * 0.23 + 1)]; };
  // settle at the segment's first pose (temporal effects converge)
  await p.evaluate(([p0]) => { const s = window.__strata; s.setProgress(p0); s.step(30, 1 / 24); }, [pAt(seg.t0)]);
  const n0 = Math.round(seg.t0 * seg.fps), n1 = Math.round(seg.t1 * seg.fps); const T = Date.now();
  for (let n = n0; n < n1; n++) {
    const t = n * dt;
    while (acts.length && acts[0][0] <= t) { const [, js] = acts.shift(); await p.evaluate(`(() => { const s = window.__strata; ${js} })()`); }
    const [ax, ay] = aimAt(t);
    await p.evaluate(([pp, ax, ay, dt]) => { const s = window.__strata; if (!s.state().locked) s.setProgress(pp); s.aim(ax, ay); s.step(1, dt); }, [pAt(t), ax, ay, dt]);
    await p.screenshot({ path: `${out}/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90, timeout: 120000 });
    if (n % 50 === 0) console.log('frame', n, '/', n1, Math.round((Date.now() - T) / 1000) + 's');
  }
  console.log(JSON.stringify({ frames: n1 - n0, errs }));
  await b.close();
})();
