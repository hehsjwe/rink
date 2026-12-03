const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:4174', out = process.argv[3] || 'test-output';
const shots = JSON.parse(process.argv[4]);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [name, q, w, h, fn] of shots) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', (e) => console.log('ERR', name, e.message));
    await p.goto(`${url}/?capture&q=${q}`);
    await p.waitForFunction(() => window.__asset, null, { timeout: 60000 });
    await p.evaluate(`(() => { const a = window.__asset; ${fn} })()`);
    await p.evaluate(() => document.getElementById('ui').style.display = 'none');
    await p.screenshot({ path: `${out}/${name}.png` });
    await p.close();
  }
  await b.close();
})();
