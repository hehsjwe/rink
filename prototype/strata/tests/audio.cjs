// Sound checks: no AudioContext before a gesture; Descend starts it; "in silence" and M mute; the graph runs through
// every stratum without errors; the volume and mute are remembered. node tests/audio.cjs <url>
// (Headless: --autoplay-policy=no-user-gesture-required only lets the context run after our click; it does not
// create one by itself, so "ctx: null before the click" is a real check of the code path.)
const { chromium } = require('playwright');
const [url] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 480, height: 270 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  await p.goto(`${url}/?q=low`);
  await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 300000 });
  const out = {};
  await p.waitForTimeout(1500);
  out.beforeGesture = await p.evaluate(() => window.__strata.audio());
  await p.click('#begin');
  await p.waitForTimeout(1500);
  out.afterDescend = await p.evaluate(() => window.__strata.audio());
  // through the strata (the update path for every key and the vault wake/ending)
  for (const u of [0.2, 0.45, 0.7, 0.86, 0.97, 1.0]) { await p.evaluate((u) => window.__strata.setProgress(u), u); await p.waitForTimeout(1200); }
  out.afterDescent = await p.evaluate(() => window.__strata.audio());
  await p.keyboard.press('m'); await p.waitForTimeout(300);
  out.afterM = await p.evaluate(() => window.__strata.audio());
  await p.keyboard.press('m'); await p.waitForTimeout(300);
  out.afterM2 = await p.evaluate(() => window.__strata.audio());
  await p.evaluate(() => { const v = document.getElementById('vol'); v.value = '0.3'; v.dispatchEvent(new Event('input')); });
  await p.keyboard.press('m'); await p.waitForTimeout(200);
  // reload: mute and volume remembered, still no context before a gesture
  await p.evaluate(() => { window.__strata.setProgress(0); window.scrollTo(0, 0); }); await p.waitForTimeout(800);
  await p.reload(); await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 300000 }); await p.waitForTimeout(1000);
  out.afterReload = await p.evaluate(() => window.__strata.audio());
  await p.click('#begin-quiet'); await p.waitForTimeout(800);
  out.afterQuiet = await p.evaluate(() => window.__strata.audio());
  out.sndButton = await p.evaluate(() => ({ pressed: document.getElementById('snd').getAttribute('aria-pressed'), label: document.getElementById('snd').textContent }));
  out.errors = errs;
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
