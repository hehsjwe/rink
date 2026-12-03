/* STRATA graybox — review & validation run (STEP 2-C).
 * Usage: NODE_PATH=<playwright node_modules> node tests/review.cjs http://localhost:4173 <outDir>
 * Runs in headless Chromium. In a GPU-less container WebGL comes from SwiftShader (software):
 * functional results are valid, frame rates are NOT representative of real devices.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = process.argv[3] || 'test-output';
const ONLY = process.argv[4]; // optional: 'spine' re-runs only the Spine/ending captures
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });
const R = { started: new Date().toISOString(), checks: [], console: [], notes: [] };
const check = (name, pass, detail) => { R.checks.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}  ${JSON.stringify(detail)}`); };
const shot = (p, name) => p.screenshot({ path: path.join(OUT, 'shots', name) });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const MOB = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

async function open(browser, ctxOpts, query) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|GL Driver/.test(m.text()))) R.console.push(`[${query}] ${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => R.console.push(`[${query}] pageerror: ${e.message}`));
  await page.goto(`${BASE}/?${query}`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__strata, null, { timeout: 30000 });
  return { ctx, page };
}
const S = (page, fn, arg) => page.evaluate(fn, arg);

async function spineSection(browser) {
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    R.spine = {};
    for (const v of ['A', 'B']) {
      await S(page, (x) => __strata.setSpine(x), v);
      for (const p of [0.82, 0.9, 0.95, 0.975, 0.99]) {
        await S(page, (q) => { __strata.setProgress(q); __strata.setPointer(0.15, 0.0); __strata.settle(0.5); }, p);
        await shot(page, `spine_${v}_${p}.png`);
        if (p === 0.9) R.spine[v] = await S(page, () => __strata.renderInfo());
      }
      await S(page, () => { __strata.setProgress(0.9); __strata.setPointer(-0.05, 0.05); __strata.settle(1.0); });
      await shot(page, `spine_${v}_seeker.png`);
    }
    await S(page, () => __strata.setSpine('B'));
    for (const p of [0.93, 0.945, 0.955, 0.965, 0.975, 0.985, 0.995, 1.0]) {
      await S(page, (q) => { __strata.setProgress(q); __strata.setPointer(0.1, 0.1); __strata.settle(0.4); }, p);
      await shot(page, `ending_B_${p}.png`);
    }
    // reverse: forward snapshot at 0.9 → play to 1.0 → scroll back to 0.9; camera and ending state must match
    const snap = () => S(page, () => ({ cam: __strata.camera(), act: __strata.activation(), awake: __strata.state().awake }));
    await S(page, () => { __strata.setProgress(0.9); __strata.setPointer(0.15, 0.0); __strata.settle(3); });
    const fwd = await snap();
    await S(page, () => { __strata.setProgress(1.0); __strata.settle(2); __strata.setProgress(0.9); __strata.setPointer(0.15, 0.0); __strata.settle(3); });
    const back = await snap();
    await shot(page, 'ending_reversed_to_0.9.png');
    const camDiff = Math.hypot(...fwd.cam.pos.map((v, i) => v - back.cam.pos[i]));
    const actDiff = Math.max(...Object.keys(fwd.act).map((k) => Math.abs(fwd.act[k] - back.act[k])));
    R.endingReverse = { camDiff_m: +camDiff.toFixed(4), activationMaxDiff: actDiff, fwd: fwd.act, back: back.act };
    check('ending rewinds: scroll 0.9 → 1.0 → 0.9 restores the same camera and a sleeping Codex', camDiff < 0.05 && actDiff < 1e-6 && back.act.core === 0, { camDiff_m: +camDiff.toFixed(4), activationMaxDiff: actDiff, atEnd: 'core/plates/pulse/type = 1', afterRewind: back.act });
    fs.writeFileSync(path.join(OUT, 'spine_stats.json'), JSON.stringify(R.spine, null, 1));
    await ctx.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  if (ONLY === 'spine') { await spineSection(browser); await browser.close(); return; }
  // ───────── A. environment + camera path
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    R.gl = await S(page, () => __strata.gl());
    const rep = await S(page, () => __strata.pathReport(4000));
    fs.writeFileSync(path.join(OUT, 'camera_path.json'), JSON.stringify({ keys: await S(page, () => __strata.keys), scenes: await S(page, () => __strata.scenes), rows: rep.rows }));
    const maxSpeed = Math.max(...rep.rows.map((r) => r[8])), maxTurn = Math.max(...rep.rows.slice(1).map((r) => r[9]));
    check('camera path never enters walls, bridges, platforms, rings, deck or the Codex', rep.violationCount === 0, { violations: rep.violations, minClearance_m: +rep.minClear.toFixed(2), at_p: rep.minAt });
    R.path = { minClear: rep.minClear, minAt: rep.minAt, maxSpeed_m_per_1pct: +maxSpeed.toFixed(1), maxTurn_deg_per_1pct: +maxTurn.toFixed(1) };
    check('no abrupt view turn (≤ 30° per 1% of scroll, before smoothing)', maxTurn <= 30, { maxTurn_deg_per_1pct: +maxTurn.toFixed(1) });

    // ───────── B. keyframe screenshots, desktop (start / mid / end of each scene)
    const scenes = await S(page, () => __strata.scenes);
    const aims = { S2: 'record-I', S3: 'record-II', S4: 'record-III' };
    R.keyframes = [];
    for (const sc of scenes) {
      for (const [tag, f] of [['start', 0.06], ['mid', 0.55], ['end', 0.97]]) {
        const p = sc.id === 'S6' && tag === 'end' ? 1 : sc.p0 + (sc.p1 - sc.p0) * f;
        await S(page, (q) => { __strata.setProgress(q); __strata.setPointer(0.28, -0.12); __strata.settle(0.4); }, p);
        if (tag === 'mid' && aims[sc.id]) await S(page, (id) => { __strata.aimAtRecord(id); __strata.settle(0.8); }, aims[sc.id]);
        const cam = await S(page, () => __strata.camera());
        await shot(page, `desk_${sc.id}_${tag}.png`);
        R.keyframes.push({ scene: sc.id, tag, p: +p.toFixed(3), cam });
      }
    }
    // path view (side cut-away)
    await page.setViewportSize({ width: 900, height: 1500 });
    await S(page, () => { __strata.setProgress(0.508); __strata.settle(0.2); __strata.setPathView(true); });
    await shot(page, 'path_view.png');
    await S(page, () => __strata.setPathView(false));
    await ctx.close();
  }

  // ───────── C. reverse scroll determinism (capture: no smoothing)
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    const ps = Array.from({ length: 41 }, (_, i) => i / 40);
    const fwd = [], back = [];
    for (const p of ps) fwd.push(await S(page, (q) => { __strata.setProgress(q); __strata.settle(0.1); return __strata.camera(); }, p));
    for (const p of [...ps].reverse()) back.unshift(await S(page, (q) => { __strata.setProgress(q); __strata.settle(0.1); return __strata.camera(); }, p));
    let maxD = 0;
    fwd.forEach((a, i) => { const b = back[i]; maxD = Math.max(maxD, Math.hypot(a.pos[0] - b.pos[0], a.pos[1] - b.pos[1], a.pos[2] - b.pos[2]), Math.hypot(a.target[0] - b.target[0], a.target[1] - b.target[1], a.target[2] - b.target[2])); });
    check('reverse scroll reproduces the forward camera exactly (41 checkpoints)', maxD < 1e-3, { maxDifference_m: maxD });
    await ctx.close();
  }
  // real wheel input with smoothing on
  {
    const { ctx, page } = await open(browser, DESK, 'nointro');
    await page.mouse.move(720, 450); // pointer centred → no pointer offset
    await sleep(600);
    const start = await S(page, () => __strata.camera());
    for (let i = 0; i < 24; i++) { await page.mouse.wheel(0, 420); await sleep(40); }
    await sleep(2500);
    const mid = await S(page, () => __strata.state());
    for (let i = 0; i < 24; i++) { await page.mouse.wheel(0, -420); await sleep(40); }
    // wait until the camera has settled (software rendering runs at a few fps, so this can take a while)
    for (let k = 0; k < 60; k++) { await sleep(500); const st = await S(page, () => { const s = __strata.state(); const c = __strata.camera(); const b = __strata.basePose(s.p); return Math.hypot(...c.pos.map((v, i) => v - b.pos[i])); }); if (st < 0.05) break; }
    R.realtimeFps = await S(page, () => __strata.state().fps);
    const end = await S(page, () => { const s = __strata.state(); return { s, c: __strata.camera(), base: __strata.basePose(s.p) }; });
    const d = Math.hypot(...end.c.pos.map((v, i) => v - start.pos[i]));
    const drift = Math.hypot(...end.c.pos.map((v, i) => v - end.base.pos[i]));
    R.notes.push(`Real wheel test: SwiftShader frames are slow, so some wheel events are coalesced; the page ended at p=${end.s.p.toFixed(4)}.`);
    check('real wheel down then up: camera settles exactly on the timeline pose for the scroll position (no drift)', mid.p > 0.1 && end.s.p < 0.02 && drift < 0.05, { pAfterDown: +mid.p.toFixed(3), pAfterUp: +end.s.p.toFixed(4), cameraVsTimeline_m: +drift.toFixed(4), cameraVsStart_m: +d.toFixed(3) });
    await ctx.close();
  }

  // ───────── D. pointer vs scroll camera (single rig)
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    const res = await S(page, () => {
      __strata.setProgress(0.47);
      const at = (x, y) => { __strata.setPointer(x, y); __strata.settle(0.1); const c = __strata.camera(); return { c, p: __strata.state().p }; };
      return [at(0, 0), at(1, 1), at(-1, -1)];
    });
    const dir = (c) => { const v = c.target.map((t, i) => t - c.pos[i]); const n = Math.hypot(...v); return v.map((x) => x / n); };
    const ang = (a, b) => (Math.acos(Math.min(1, dir(a).reduce((s, v, i) => s + v * dir(b)[i], 0))) * 180) / Math.PI;
    const a1 = ang(res[0].c, res[1].c), a2 = ang(res[0].c, res[2].c);
    const dp = Math.max(...res.map((r) => Math.abs(r.p - 0.47)));
    check('pointer only nudges the view (≤ 3°) and never changes scroll progress', a1 <= 3.1 && a2 <= 3.1 && dp < 1e-6, { maxTurn_deg: +Math.max(a1, a2).toFixed(2), progressChange: dp });
    await ctx.close();
  }

  // ───────── E. click → focus → return; rapid clicks; scroll during focus; Codex + wake
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    await S(page, () => { __strata.setProgress(0.508); __strata.setPointer(0.2, -0.1); __strata.settle(0.5); });
    const before = await S(page, () => ({ c: __strata.camera(), y: __strata.scrollY() }));
    let pt = await S(page, () => __strata.project('record-II'));
    await page.mouse.click(pt.x, pt.y);
    const s1 = await S(page, () => __strata.state());
    await S(page, () => __strata.settle(1.6));
    const focused = await S(page, () => ({ s: __strata.state(), c: __strata.camera() }));
    await shot(page, 'desk_focus_record_II.png');
    check('click on a framed record enters focus (raycast hit, camera moves in)', s1.fsm === 'FOCUS_ENTERING' && focused.s.fsm === 'FOCUS' && focused.s.locked, { afterClick: s1.fsm, afterTween: focused.s.fsm, scrollLocked: focused.s.locked });
    await page.mouse.wheel(0, 400); await page.mouse.wheel(0, 400);
    await S(page, () => __strata.settle(1.4));
    const after = await S(page, () => ({ s: __strata.state(), c: __strata.camera(), y: __strata.scrollY() }));
    const back = Math.hypot(...after.c.pos.map((v, i) => v - before.c.pos[i]));
    check('scrolling in focus exits and returns to the same scroll position and camera', after.s.fsm !== 'FOCUS' && !after.s.locked && Math.abs(after.y - before.y) < 2 && back < 0.05 && Math.abs(after.s.p - 0.508) < 0.002, { state: after.s.fsm, scrollYBefore: before.y, scrollYAfter: after.y, cameraOffset_m: +back.toFixed(4) });
    // rapid clicks
    pt = await S(page, () => __strata.project('record-II'));
    for (let i = 0; i < 8; i++) await page.mouse.click(pt.x, pt.y, { delay: 5 });
    const rapid = await S(page, () => __strata.state());
    await S(page, () => __strata.settle(1.6));
    const rapid2 = await S(page, () => __strata.state());
    check('8 rapid clicks: one focus, extra clicks ignored, ends in a clean FOCUS', rapid.fsm === 'FOCUS_ENTERING' && rapid2.fsm === 'FOCUS' && rapid2.ignoredClicks >= 7, { during: rapid.fsm, after: rapid2.fsm, ignoredClicks: rapid2.ignoredClicks });
    await page.keyboard.press('Escape'); await S(page, () => __strata.settle(1.4));
    // scroll while the focus tween is still running
    await page.mouse.click(pt.x, pt.y);
    await S(page, () => __strata.settle(0.4));
    await page.mouse.wheel(0, 500);
    await S(page, () => __strata.settle(1.5));
    const mid = await S(page, () => ({ s: __strata.state(), c: __strata.camera() }));
    const back2 = Math.hypot(...mid.c.pos.map((v, i) => v - before.c.pos[i]));
    check('scroll during the focus tween reverses smoothly to the timeline', mid.s.fsm !== 'FOCUS' && !mid.s.locked && back2 < 0.05, { state: mid.s.fsm, log: mid.s.log.slice(-4), cameraOffset_m: +back2.toFixed(4) });
    // Codex focus + wake
    await S(page, () => { __strata.setProgress(0.9); __strata.settle(0.6); });
    pt = await S(page, () => __strata.project('codex'));
    await page.mouse.click(pt.x, pt.y);
    await S(page, () => __strata.settle(1.6));
    const cf = await S(page, () => __strata.state());
    await shot(page, 'desk_focus_codex_B.png');
    const wake = await page.$('button[data-k="wake"]');
    const wakeVisible = wake && (await wake.isVisible());
    if (wakeVisible) await wake.click();
    await S(page, () => __strata.settle(1.4));
    await sleep(300);
    await S(page, () => __strata.settle(0.2));
    const woke = await S(page, () => __strata.state());
    check('click the Codex → focus; "Wake the Codex" returns and scrolls to the ending', cf.fsm === 'FOCUS' && wakeVisible && woke.p > 0.98, { codexFocus: cf.fsm, wakeButton: !!wakeVisible, pAfterWake: +woke.p.toFixed(3) });
    await ctx.close();
  }

  // ───────── F. Seeker light: real light vs record state, afterglow timing
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    await S(page, () => { __strata.setProgress(0.508); __strata.settle(0.3); __strata.aimAtRecord('record-II'); __strata.settle(0.8); });
    const on = await S(page, () => ({ e: __strata.exposure('record-II'), s: __strata.state() }));
    await shot(page, 'seeker_on_record.png');
    await S(page, () => { __strata.setPointer(-0.85, 0.55); });
    const curve = [];
    for (let t = 0; t <= 2.5; t += 0.25) { curve.push([+t.toFixed(2), +(await S(page, () => __strata.exposure('record-II'))).toFixed(3)]); await S(page, () => __strata.settle(0.25)); }
    await S(page, () => { __strata.aimAtRecord('record-II'); __strata.settle(0.8); __strata.setPointer(-0.85, 0.55); __strata.settle(0.5); });
    await shot(page, 'seeker_afterglow_0.5s.png');
    const zero = curve.find((c) => c[1] <= 0.001);
    check('records wake only in the beam; afterglow fades out in about 1.5–2 s', on.e > 0.5 && zero && zero[0] >= 1.25 && zero[0] <= 2.25, { exposureLit: +on.e.toFixed(2), awakeRecords: on.s.awake, fadeCurve: curve });
    // real light test: luminance of the lit wall area with the Seeker on vs off (records excluded by aiming at bare wall)
    await S(page, () => { __strata.setProgress(0.29); __strata.setPointer(-0.2, 0.25); __strata.settle(0.8); });
    const a = await page.screenshot({ clip: { x: 520, y: 150, width: 400, height: 300 } });
    await S(page, () => { __strata.setSeeker(false); __strata.settle(0.3); });
    const b = await page.screenshot({ clip: { x: 520, y: 150, width: 400, height: 300 } });
    await S(page, () => { __strata.setSeeker(true); __strata.settle(0.3); });
    fs.writeFileSync(path.join(OUT, 'shots', 'light_on_crop.png'), a); fs.writeFileSync(path.join(OUT, 'shots', 'light_off_crop.png'), b);
    R.notes.push('Seeker real-light test: compare shots/light_on_crop.png vs light_off_crop.png (luminance computed in report step).');
    await ctx.close();
  }

  // ───────── G/H. Spine A vs B: same frames + stats; ending frames
  await spineSection(browser);

  // ───────── I. mobile: keyframes, long-press aim vs swipe scroll, explore mode, tap to focus
  {
    const { ctx, page } = await open(browser, MOB, 'capture');
    const scenes = await S(page, () => __strata.scenes);
    for (const sc of scenes) for (const [tag, f] of [['start', 0.06], ['mid', 0.55]]) {
      const p = sc.p0 + (sc.p1 - sc.p0) * f;
      await S(page, (q) => { __strata.setProgress(q); __strata.setPointer(0.1, -0.15); __strata.settle(0.4); }, p);
      await shot(page, `mob_${sc.id}_${tag}.png`);
    }
    await S(page, () => { __strata.setProgress(1); __strata.settle(0.4); });
    await shot(page, 'mob_S6_end.png');
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, MOB, 'nointro');
    const cdp = await ctx.newCDPSession(page);
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
    await S(page, () => { __strata.setProgress(0.47); });
    await sleep(1500);
    const y0 = await S(page, () => __strata.scrollY());
    await touch('touchStart', [[195, 420]]); await sleep(500);
    for (let i = 1; i <= 8; i++) { await touch('touchMove', [[195 + i * 12, 420 - i * 20]]); await sleep(30); }
    const lp = await S(page, () => ({ ptr: __strata.pointer(), y: __strata.scrollY() }));
    await touch('touchEnd', []); await sleep(300);
    check('mobile long-press then drag aims the light and does not scroll', lp.ptr.aiming && Math.abs(lp.y - y0) < 2, { aiming: lp.ptr.aiming, scrollDelta: lp.y - y0, aim: lp.ptr.raw });
    const y1 = await S(page, () => __strata.scrollY());
    await touch('touchStart', [[195, 650]]);
    for (let i = 1; i <= 8; i++) { await touch('touchMove', [[195, 650 - i * 45]]); await sleep(16); }
    await touch('touchEnd', []); await sleep(900);
    const sw = await S(page, () => ({ ptr: __strata.pointer(), y: __strata.scrollY() }));
    check('mobile quick swipe scrolls the page normally (no aiming)', !sw.ptr.aiming && sw.y - y1 > 100, { aiming: sw.ptr.aiming, scrollDelta: sw.y - y1 });
    await page.tap('button[data-k="explore"]'); await sleep(200);
    const y2 = await S(page, () => __strata.scrollY());
    await touch('touchStart', [[120, 500]]);
    for (let i = 1; i <= 8; i++) { await touch('touchMove', [[120 + i * 15, 500 - i * 30]]); await sleep(16); }
    const ex = await S(page, () => ({ ptr: __strata.pointer(), y: __strata.scrollY() }));
    await touch('touchEnd', []);
    check('mobile Explore mode: every drag aims the light, page does not scroll', ex.ptr.explore && ex.ptr.aiming && Math.abs(ex.y - y2) < 2, { explore: ex.ptr.explore, aiming: ex.ptr.aiming, scrollDelta: ex.y - y2 });
    await page.tap('button[data-k="explore"]'); await sleep(200);
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, MOB, 'capture');
    await S(page, () => { __strata.setProgress(0.508); __strata.settle(0.5); });
    const pt = await S(page, () => __strata.project('record-II'));
    const inView = pt && pt.inFront && pt.x > 0 && pt.x < 390 && pt.y > 0 && pt.y < 844;
    if (inView) await page.tap('canvas', { position: { x: pt.x, y: pt.y } });
    await S(page, () => __strata.settle(1.6));
    const st = await S(page, () => __strata.state());
    await shot(page, 'mob_focus_record_II.png');
    check('mobile tap on a framed record enters focus', inView && st.fsm === 'FOCUS', { recordOnScreen: pt, state: st.fsm });
    await ctx.close();
  }

  // ───────── J. resize during focus
  {
    const { ctx, page } = await open(browser, DESK, 'capture');
    await S(page, () => { __strata.setProgress(0.508); __strata.settle(0.4); });
    const pt = await S(page, () => __strata.project('record-II'));
    await page.mouse.click(pt.x, pt.y); await S(page, () => __strata.settle(1.6));
    await page.setViewportSize({ width: 390, height: 844 }); await sleep(200); await S(page, () => __strata.settle(0.5));
    const s1 = await S(page, () => ({ s: __strata.state(), c: __strata.camera() }));
    await shot(page, 'resize_focus_to_mobile.png');
    await page.setViewportSize({ width: 1440, height: 900 }); await sleep(200);
    await page.keyboard.press('Escape'); await S(page, () => __strata.settle(1.4));
    const s2 = await S(page, () => __strata.state());
    check('resize desktop → mobile during focus keeps focus; exit still works', s1.s.fsm === 'FOCUS' && s1.c.aspect < 0.5 && s2.fsm !== 'FOCUS' && !s2.locked, { duringResize: s1.s.fsm, aspect: +s1.c.aspect.toFixed(3), afterEsc: s2.fsm });
    await ctx.close();
  }

  check('no console errors or page errors during the whole run', R.console.length === 0, { messages: R.console.slice(0, 10) });
  R.finished = new Date().toISOString();
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 1));
  await browser.close();
  const failed = R.checks.filter((c) => !c.pass).length;
  console.log(`\n${R.checks.length - failed}/${R.checks.length} checks passed`);
})().catch((e) => { console.error(e); process.exit(1); });
