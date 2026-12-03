// Real pointer click selects the record under the cursor; a drag does not select.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto((process.argv[2] || 'http://localhost:4174') + '/?capture&q=low');
  await p.waitForFunction(() => window.__asset);
  const i = await p.evaluate(() => { const a = window.__asset; a.setView('close'); a.render(); return a.nearestSlab(1.2, 5.0, 0); });
  const [x, y] = await p.evaluate((i) => window.__asset.project(i), i);
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up();
  const sel1 = await p.evaluate(() => window.__asset.stats().selected);
  await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(400); await p.mouse.move(x + 200, y, { steps: 5 }); await p.mouse.up();
  const sel2 = await p.evaluate(() => window.__asset.stats().selected);
  console.log(JSON.stringify({ target: i, afterClick: sel1, afterDrag: sel2, pass: sel1 === i && sel2 === i }));
  await b.close();
})();
