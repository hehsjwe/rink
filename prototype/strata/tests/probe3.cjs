const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: 960, height: 540 } })).newPage();
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:4180/?capture&q=high');
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 240000 });
  await p.evaluate(() => { const s = window.__strata; const ids = s.extraIds(); s.setProgress(0.284); s.step(5, 1/30); s.selectRecord(ids.wallI[0]); s.step(100, 1/60); });
  const tries = [
    ['as-is', () => {}],
    ['no-text', () => { document.querySelectorAll('#panel p').forEach(e => e.textContent = ''); }],
    ['no-buttons', () => { document.querySelector('#panel .acts').remove(); }],
    ['no-panel', () => { document.getElementById('panel').remove(); }],
  ];
  for (const [n, f] of tries) {
    await p.evaluate(`(${f.toString()})()`);
    const t0 = Date.now();
    try { await p.screenshot({ path: `test-output/ui/p3-${n}.png`, timeout: 25000 }); console.log(n, 'OK', Date.now() - t0); }
    catch (e) { console.log(n, 'FAIL', Date.now() - t0); }
  }
  await b.close();
})();
