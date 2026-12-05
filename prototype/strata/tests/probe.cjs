const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: 960, height: 540 } })).newPage();
  p.on('pageerror', (e) => console.log('PAGEERR', e.message, (e.stack||'').slice(0,600)));
  p.on('console', (m) => console.log('CON', m.type(), m.text().slice(0, 300)));
  await p.goto(process.argv[2]);
  for (let i = 0; i < (+process.argv[3] || 20); i++) {
    await p.waitForTimeout(5000);
    const s = await p.evaluate(() => ({ msg: document.getElementById('load-msg')?.textContent, st: document.getElementById('status')?.textContent, ready: !!(window.__strata && window.__strata.ready) }));
    console.log(i * 5, JSON.stringify(s));
    if (s.ready) break;
  }
  await b.close();
})();
