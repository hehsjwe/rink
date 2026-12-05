// One page load, many screenshots: node tests/multi.cjs <url> <outDir> <q> <w> <h> <touch 0|1> '<js using s and await shot(name)>'
const { chromium } = require('playwright');
const [url, out, q, w, h, touch, js] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: touch === '1', isMobile: touch === '1' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); if (m.type() === 'log') console.log('LOG', m.text().slice(0, 500)); });
  await p.exposeFunction('shot', async (name, ui) => {
    if (!ui) await p.evaluate(() => { document.getElementById('ui').style.display = 'none'; });
    await p.screenshot({ path: `${out}/${name}.png`, timeout: 240000 });
    await p.evaluate(() => { document.getElementById('ui').style.display = ''; });
    return true;
  });
  const t0 = Date.now();
  await p.goto(`${url}/?capture&q=${q}${process.env.QS || ''}`);
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 240000 });
  const res = await p.evaluate(`(async () => { const s = window.__strata; ${js} })()`);
  console.log(JSON.stringify({ ms: Date.now() - t0, res, errs }, null, 0));
  await b.close();
})();
