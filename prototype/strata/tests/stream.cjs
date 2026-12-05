// Streaming check in normal (non-capture) mode with the real rAF loop: start at the top, jump deep, sample the screen.
// node tests/stream.cjs <url> <outDir> <q> <w> <h>
const { chromium } = require('playwright');
const fs = require('fs');
const [url, out, q, w, h] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const T = Date.now(); const log = [];
  await p.goto(`${url}/?q=${q}`);
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 240000 });
  log.push(['ready', Date.now() - T, await p.evaluate(() => window.__strata.state().built)]);
  log.push(['path', await p.evaluate(() => window.__strata.pathReport(0.001))]);
  await p.click('#begin');
  const plan = [[0.2, 4], [0.45, 6], [0.72, 6], [0.9, 6], [0.3, 4], [0.05, 3]];
  let k = 0;
  for (const [pp, n] of plan) {
    await p.evaluate((pp) => { const m = document.documentElement.scrollHeight - innerHeight; scrollTo(0, pp * m); }, pp);
    for (let i = 0; i < n; i++) {
      await p.waitForTimeout(1500);
      const st = await p.evaluate(() => { const s = window.__strata.state(); return { p: s.p, built: s.built, status: document.getElementById('status').textContent }; });
      const f = `${out}/m${String(k++).padStart(2, '0')}.png`; await p.screenshot({ path: f, timeout: 120000 });
      log.push([pp, Date.now() - T, st, f]);
    }
  }
  console.log(JSON.stringify({ log, errs }));
  await b.close();
})();
