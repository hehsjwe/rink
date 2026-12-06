const { chromium } = require('playwright');
const [url] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 270 } }); const p = await ctx.newPage();
  await p.goto(`${url}/?q=low`); await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 300000 });
  await p.evaluate(() => document.getElementById('intro')?.classList.add('gone'));
  await p.evaluate(() => window.__strata.setProgress(0.45));
  const cam = () => p.evaluate(() => ({ c: window.__strata.camera(), p: window.__strata.state().p }));
  const d = (a, c) => Math.hypot(...a.c.pos.map((v, i) => v - c.c.pos[i])).toFixed(3);
  const out = {}; await p.waitForTimeout(6000); const a1 = await cam(); await p.waitForTimeout(3000); const a2 = await cam(); out.settleDrift = d(a1, a2);
  await p.setViewportSize({ width: 270, height: 480 }); await p.waitForTimeout(8000); const por = await cam(); out.portraitP = por.p; out.portraitMove = d(a2, por);
  await p.setViewportSize({ width: 480, height: 270 }); await p.waitForTimeout(8000); const back = await cam(); out.backP = back.p; out.poseRestored = d(a2, back);
  await p.waitForTimeout(4000); const back2 = await cam(); out.poseRestoredLater = d(a2, back2);
  console.log(JSON.stringify(out)); await b.close();
})();
