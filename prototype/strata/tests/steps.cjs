// node tests/steps.cjs <url> <outDir> <q> <w> <h> <touch 0|1> <steps.json>
// steps: [[jsExpression, shotName|null, showUi?], ...]; each js runs with `s = window.__strata`; results are logged
const { chromium } = require('playwright');
const fs = require('fs');
const [url, out, q, w, h, touch, file] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: touch === '1', isMobile: touch === '1' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
  await p.goto(`${url}/?capture&q=${q}${process.env.QS || ''}`);
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 240000 });
  const steps = JSON.parse(fs.readFileSync(file, 'utf8')); const res = [];
  let si = 0;
  for (const [js, shot, ui] of steps) {
    const t0 = Date.now();
    const r = await p.evaluate(`(() => { const s = window.__strata; return (${js}); })()`);
    console.log('STEP', si++, Date.now() - t0, 'ms', JSON.stringify(r ?? null).slice(0, 300));
    if (r !== undefined && r !== null) res.push(r);
    if (shot) {
      if (!ui) await p.evaluate(() => { document.getElementById('ui').style.display = 'none'; });
      try { await p.screenshot({ path: `${out}/${shot}.png`, timeout: +(process.env.SHOT_MS || 120000) }); }
      catch (e) { res.push({ shotFailed: shot }); console.log('SHOTFAIL', shot); }
      await p.evaluate(() => { document.getElementById('ui').style.display = ''; });
    }
  }
  console.log(JSON.stringify({ res, errs }));
  await b.close();
})();
