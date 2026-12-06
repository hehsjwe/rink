// STEP 6 camera robustness with real input events (not the capture API): node tests/robust.cjs <url> [w h]
// Slow / fast / reverse / stop / direction change / touch swipe / focus+return / chapter jumps / resize / freeze+resume.
// Every rendered frame logs the camera; per scenario we report peak angular and linear speed (per second of wall
// time, so SwiftShader's slow frames do not inflate them), the largest single-frame turn, NaNs and overshoot.
// SwiftShader frames are slow (100-400 ms): a per-frame turn here is several real 60 fps frames; read the per-second
// numbers, and treat the frame numbers as an upper bound.
const { chromium } = require('playwright');
const [url, W = '480', H = '270'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const run = async (touch) => {
    const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await p.goto(`${url}/?q=low`);
    await p.waitForFunction(() => window.__strata && window.__strata.ready, null, { timeout: 300000 });
    await p.evaluate(() => {
      const s = window.__strata; window.__log = [];
      const f = () => { const c = s.camera(); window.__log.push([performance.now(), ...c.pos, ...c.dir, s.state().p]); requestAnimationFrame(f); }; requestAnimationFrame(f);
    });
    const cdp = await ctx.newCDPSession(p);
    const res = {};
    const scen = async (name, fn) => {
      await p.evaluate(() => { window.__log.length = 0; });
      await fn();
      const L = await p.evaluate(() => window.__log.slice());
      let maxW = 0, maxV = 0, maxFrameDeg = 0, nan = 0, frames = L.length, maxDt = 0;
      for (let i = 1; i < L.length; i++) {
        const a = L[i - 1], c = L[i], dt = Math.max(1e-3, (c[0] - a[0]) / 1000); maxDt = Math.max(maxDt, dt);
        if (c.some((v) => !Number.isFinite(v))) { nan++; continue; }
        const dot = Math.min(1, Math.max(-1, a[4] * c[4] + a[5] * c[5] + a[6] * c[6])), deg = Math.acos(dot) * 180 / Math.PI;
        const dpos = Math.hypot(c[1] - a[1], c[2] - a[2], c[3] - a[3]);
        maxFrameDeg = Math.max(maxFrameDeg, deg); maxW = Math.max(maxW, deg / dt); maxV = Math.max(maxV, dpos / dt);
      }
      const pEnd = L.length ? L[L.length - 1][7] : null;
      res[name] = { frames, maxDegPerS: +maxW.toFixed(1), maxMPerS: +maxV.toFixed(1), maxFrameDeg: +maxFrameDeg.toFixed(2), maxFrameDt: +maxDt.toFixed(3), nan, pEnd };
      return L;
    };
    const wheel = async (dy, n, gap) => { for (let i = 0; i < n; i++) { await p.mouse.wheel(0, dy); await p.waitForTimeout(gap); } };
    await p.mouse.move(+W / 2, +H / 2);
    if (!touch) {
      await p.evaluate(() => { document.getElementById('intro')?.classList.add('gone'); });
      await scen('slow', () => wheel(60, 40, 100));
      await scen('fast_fling', async () => { await wheel(2500, 6, 30); await p.waitForTimeout(2500); });
      const stopL = await scen('stop_settle', () => p.waitForTimeout(6000));
      // overshoot: after the input stops, progress must approach the target monotonically
      { let dirs = new Set(); for (let i = 1; i < stopL.length; i++) { const d = stopL[i][7] - stopL[i - 1][7]; if (Math.abs(d) > 1e-6) dirs.add(Math.sign(d)); } res.stop_settle.monotonic = dirs.size <= 1; }
      await scen('reverse', async () => { await wheel(-2500, 4, 30); await p.waitForTimeout(3000); });
      await scen('direction_change', async () => { for (let i = 0; i < 10; i++) { await p.mouse.wheel(0, i % 2 ? -900 : 900); await p.waitForTimeout(200); } await p.waitForTimeout(2000); });
      await scen('focus_return', async () => {
        await p.evaluate(() => { const s = window.__strata; s.setProgress(0.284); });
        await p.waitForTimeout(1500);
        res.focusSel = await p.evaluate(() => { const s = window.__strata; return s.selectRecord(s.extraIds().wallI[0]); });
        await p.waitForTimeout(2500); res.focusState = await p.evaluate(() => window.__strata.state().fsm);
        await p.keyboard.press('Escape'); await p.waitForTimeout(2500); res.returnState = await p.evaluate(() => window.__strata.state().fsm);
      });
      await scen('jump_S5', async () => { await p.evaluate(() => document.querySelectorAll('#nav .n')[4].click()); await p.waitForFunction(() => Math.abs(window.__strata.state().p - 0.826) < 0.004, null, { timeout: 120000 }).catch(() => {}); await p.waitForTimeout(500); });
      res.jump_S5.arrivedP = await p.evaluate(() => window.__strata.state().p);
      await scen('jump_S1', async () => { await p.evaluate(() => document.querySelectorAll('#nav .n')[0].click()); await p.waitForFunction(() => window.__strata.state().p < 0.004, null, { timeout: 120000 }).catch(() => {}); await p.waitForTimeout(500); });
      res.jump_S1.arrivedP = await p.evaluate(() => window.__strata.state().p);
      await scen('resize', async () => {
        await p.evaluate(() => window.__strata.setProgress(0.45)); await p.waitForTimeout(800);
        const a = await p.evaluate(() => window.__strata.camera());
        await p.setViewportSize({ width: +H, height: +W }); await p.waitForTimeout(1500);
        const port = await p.evaluate(() => ({ cam: window.__strata.camera(), cw: document.querySelector('#app canvas').clientWidth, ch: document.querySelector('#app canvas').clientHeight, p: window.__strata.state().p }));
        await p.setViewportSize({ width: +W, height: +H }); await p.waitForTimeout(1500);
        const c = await p.evaluate(() => ({ cam: window.__strata.camera(), p: window.__strata.state().p }));
        res.resizeCheck = { landscapeP: 0.45, portraitP: port.p, backP: c.p, canvasPortrait: [port.cw, port.ch], poseRestored: Math.hypot(...a.pos.map((v, i) => v - c.cam.pos[i])).toFixed(3) };
      });
      await scen('freeze_resume', async () => {
        await cdp.send('Page.setWebLifecycleState', { state: 'frozen' }); await p.waitForTimeout(3000);
        await cdp.send('Page.setWebLifecycleState', { state: 'active' }); await p.waitForTimeout(2000);
      });
    } else {
      await p.evaluate(() => { document.getElementById('intro')?.classList.add('gone'); });
      const swipe = async (dy, steps = 8) => {
        const x = +W / 2, y0 = +H * 0.7;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
        for (let i = 1; i <= steps; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y0 - (dy * i) / steps }] }); await p.waitForTimeout(16); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      };
      await scen('touch_swipes', async () => { for (let i = 0; i < 6; i++) { await swipe(+H * 0.5); await p.waitForTimeout(300); } await p.waitForTimeout(2500); });
      await scen('touch_reverse', async () => { for (let i = 0; i < 4; i++) { await swipe(-H * 0.5); await p.waitForTimeout(300); } await p.waitForTimeout(2500); });
    }
    res.errors = errs;
    await ctx.close();
    return res;
  };
  const desk = await run(false);
  const mob = await run(true);
  console.log(JSON.stringify({ desktop: desk, touch: mob }, null, 1));
  await b.close();
})();
