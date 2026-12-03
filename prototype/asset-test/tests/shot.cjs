// Deterministic captures of the asset test (SwiftShader in this container: functional only, not performance).
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:4174';
const out = process.argv[3] || 'test-output';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const errors = [];
  async function shot(name, q, w, h, fn) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => errors.push(name + ': ' + e.message));
    p.on('console', (m) => m.type() === 'error' && errors.push(name + ': ' + m.text()));
    await p.goto(`${url}/?capture&q=${q}`);
    await p.waitForFunction(() => window.__asset, null, { timeout: 60000 });
    const r = await p.evaluate(fn);
    await p.evaluate(() => document.getElementById('ui').style.display = 'none');
    await p.screenshot({ path: `${out}/${name}.png` });
    const s = await p.evaluate(() => { const s = window.__asset.stats(); delete s.text; return s; });
    await p.close();
    return { name, r, s };
  }
  const res = [];
  const A = (fn) => `(() => { const a = window.__asset; ${fn} })()`;
  // close view: seeker on a record, one selected
  res.push(await shot('close_lit', 'high', 1440, 900, A(`a.setView('close'); const i = a.nearestSlab(1.2,5.0,0); const c=a.slabCenter(i); a.aim(c[0],c[1],c[2]); a.step(1.0); return i;`)));
  res.push(await shot('close_dark', 'high', 1440, 900, A(`a.setView('close'); a.seeker(false); a.step(2.5); return 0;`)));
  res.push(await shot('close_graybox', 'high', 1440, 900, A(`a.setView('close'); a.setFlat(true); const i = a.nearestSlab(1.2,5.0,0); const c=a.slabCenter(i); a.aim(c[0],c[1],c[2]); a.step(1.0); return i;`)));
  res.push(await shot('afterglow', 'high', 1440, 900, A(`a.setView('close'); let i = a.nearestSlab(-1.2,5.0,0); let c=a.slabCenter(i); a.aim(c[0],c[1],c[2]); a.step(1.0); i = a.nearestSlab(3.6,5.0,0); c=a.slabCenter(i); a.aim(c[0],c[1],c[2]); a.step(0.6); return i;`)));
  res.push(await shot('selected', 'high', 1440, 900, A(`a.setView('close'); const i = a.nearestSlab(1.2,6.8,0); a.select(i); const c=a.slabCenter(a.nearestSlab(-1.2,3.2,0)); a.aim(c[0],c[1],c[2]); a.step(1.0); return i;`)));
  res.push(await shot('wide', 'high', 1440, 900, A(`a.setView('wide'); a.aim(0,5,0); a.step(1.0); return 0;`)));
  res.push(await shot('grazing', 'high', 1440, 900, A(`a.setView('grazing'); a.aim(-6,5,0); a.step(1.0); return 0;`)));
  res.push(await shot('corner', 'high', 1440, 900, A(`a.setView('corner'); a.aim(16,5,-2); a.step(1.0); return 0;`)));
  res.push(await shot('mobile_close_low', 'low', 390, 844, A(`a.setView('close'); const i = a.nearestSlab(1.2,5.0,0); const c=a.slabCenter(i); a.aim(c[0],c[1],c[2]); a.step(1.0); return i;`)));
  require('fs').writeFileSync(`${out}/asset_stats.json`, JSON.stringify({ res, errors }, null, 1));
  console.log(JSON.stringify(res.map((x) => [x.name, x.s.calls, x.s.triangles, x.s.awake]), null, 0), 'errors', errors);
  await b.close();
})();
