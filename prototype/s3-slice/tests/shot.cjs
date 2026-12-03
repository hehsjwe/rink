// Usage: node tests/shot.cjs <url> <outDir> '<json: [[name, q, w, h, js], ...]>'
// js runs with `s = window.__s3`; capture mode = deterministic stepping. SwiftShader: functional only, no fps claims.
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:4175', out = process.argv[3] || 'test-output';
const shots = JSON.parse(process.argv[4]);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [name, q, w, h, fn, touch] of shots) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch });
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 300)); });
    const t0 = Date.now();
    await p.goto(`${url}/?capture&q=${q}`);
    await p.waitForFunction(() => window.__s3 && window.__s3.ready, null, { timeout: 240000 });
    const res = await p.evaluate(`(async () => { const s = window.__s3; ${fn} })()`);
    if (!name.startsWith('_')) {
      await p.evaluate(() => { document.getElementById('ui').style.visibility = 'hidden'; });
      await p.screenshot({ path: `${out}/${name}.png` });
    }
    console.log(JSON.stringify({ name, ms: Date.now() - t0, res, errs }));
    await ctx.close();
  }
  await b.close();
})();
