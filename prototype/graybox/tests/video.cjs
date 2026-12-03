/* STRATA graybox — deterministic review videos (frame-by-frame capture, then ffmpeg).
 * The prototype runs in ?capture mode: time advances exactly 1/FPS s per frame (FPS env, default 24), so the videos show the intended motion
 * even though the cloud container renders with SwiftShader at a few frames per second. Not a performance recording.
 * Usage: NODE_PATH=<playwright node_modules> node tests/video.cjs http://localhost:4173 <outDir> [journey|mobile|interaction|ending]
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const BASE = process.argv[2] || 'http://localhost:4173';
const OUT = process.argv[3] || 'test-output';
const ONLY = process.argv[4];
const FPS = +(process.env.FPS || 24); // frames per second of the output video; each frame advances the prototype by 1/FPS s
const DT = 1 / FPS;
const N = (sec) => Math.round(sec * FPS);
const ss = (t) => t * t * (3 - 2 * t);

function timeline(segs) { // [[t, p], ...] → p(t) with smoothstep between points
  return (t) => {
    for (let i = 0; i < segs.length - 1; i++) {
      const [t0, p0] = segs[i], [t1, p1] = segs[i + 1];
      if (t <= t1) return p0 + (p1 - p0) * ss(Math.max(0, (t - t0) / (t1 - t0)));
    }
    return segs[segs.length - 1][1];
  };
}
const JOURNEY = [[0, 0], [6, 0.1], [9, 0.19], [14, 0.295], [16, 0.295], [19, 0.39], [24, 0.508], [27, 0.508], [30, 0.62], [33, 0.705], [35, 0.705], [39, 0.86], [43, 0.95], [48, 1.0], [50, 1.0]];
const HOLDS = [[14, 16, 'record-I'], [24, 27, 'record-II'], [33, 35, 'record-III']];

async function encode(dir, file) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', '-movflags', '+faststart', file]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('wrote', file);
}

async function journey(browser, name, ctxOpts, seconds = 50) {
  const ctx = await browser.newContext(ctxOpts); const page = await ctx.newPage();
  await page.goto(`${BASE}/?capture`); await page.waitForFunction(() => window.__strata);
  const dir = path.join(OUT, `frames_${name}`); fs.mkdirSync(dir, { recursive: true });
  const pAt = timeline(JOURNEY);
  for (let f = 0; f <= seconds * FPS; f++) {
    const t = f / FPS, p = pAt(t);
    const hold = HOLDS.find(([a, b]) => t >= a && t <= b);
    await page.evaluate(({ p, t, hold, DT }) => {
      __strata.setProgress(p);
      if (hold && t - hold[0] < 1.3) __strata.aimAtRecord(hold[2]); // light on the record, then sweep away → afterglow
      else __strata.setPointer(0.2 + 0.4 * Math.sin(t * 0.7), -0.1 + 0.22 * Math.sin(t * 0.47 + 1));
      __strata.step(DT);
    }, { p, t, hold, DT });
    await page.screenshot({ path: path.join(dir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 85 });
  }
  await ctx.close();
  await encode(dir, path.join(OUT, `${name}.mp4`));
}

async function interaction(browser) {
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } }); const page = await ctx.newPage();
  await page.goto(`${BASE}/?capture`); await page.waitForFunction(() => window.__strata);
  const dir = path.join(OUT, 'frames_interaction'); fs.mkdirSync(dir, { recursive: true });
  let f = 0;
  const frame = async (fn, arg) => { await page.evaluate(fn, arg); await page.evaluate((dt) => __strata.step(dt), DT); await page.screenshot({ path: path.join(dir, String(f++).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 85 }); };
  // 1) Seeker sweep across the gallery: records wake in the beam, afterglow behind it
  await page.evaluate(() => { __strata.setProgress(0.508); __strata.settle(0.5); });
  for (let i = 0; i < N(8.75); i++) await frame((t) => __strata.setPointer(-0.7 + 1.4 * (0.5 - 0.5 * Math.cos(t * 0.9)), -0.05 + 0.3 * Math.sin(t * 1.3)), (i / FPS) * 0.8);
  // 2) click the framed record → focus → hold → scroll to return
  await page.evaluate(() => __strata.aimAtRecord('record-II'));
  for (let i = 0; i < N(0.85); i++) await frame(() => {});
  const pt = await page.evaluate(() => __strata.project('record-II'));
  await page.mouse.click(pt.x, pt.y);
  for (let i = 0; i < N(4.2); i++) await frame(() => {});
  await page.mouse.wheel(0, 500);
  for (let i = 0; i < N(2.1); i++) await frame(() => {});
  // 3) the Codex: click, focus, wake → ending runs on scroll
  await page.evaluate(() => { __strata.setProgress(0.9); __strata.settle(0.5); });
  const cp = await page.evaluate(() => __strata.project('codex'));
  for (let i = 0; i < N(0.6); i++) await frame(() => __strata.setPointer(0.05, 0.05));
  await page.mouse.click(cp.x, cp.y);
  for (let i = 0; i < N(2.9); i++) await frame(() => {});
  await page.evaluate(() => __strata.exit());
  for (let i = 0; i < N(1.7); i++) await frame(() => {});
  for (let i = 0; i <= N(11.25); i++) await frame((q) => __strata.setProgress(q), 0.9 + 0.1 * (0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, i / N(10)))));
  await ctx.close();
  await encode(dir, path.join(OUT, 'interaction.mp4'));
}

async function ending(browser) {
  for (const v of ['A', 'B']) {
    const ctx = await browser.newContext({ viewport: { width: 640, height: 720 } }); const page = await ctx.newPage();
    await page.goto(`${BASE}/?capture&spine=${v}&nointro`); await page.waitForFunction(() => window.__strata);
    const dir = path.join(OUT, `frames_end_${v}`); fs.mkdirSync(dir, { recursive: true });
    const pAt = timeline([[0, 0.88], [3, 0.93], [12, 1.0], [14, 1.0]]);
    for (let f = 0; f <= 14 * FPS; f++) {
      await page.evaluate(({ p, DT }) => { __strata.setProgress(p); __strata.setPointer(0.1, 0.1); __strata.step(DT); }, { p: pAt(f / FPS), DT });
      await page.screenshot({ path: path.join(dir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 85 });
    }
    await ctx.close();
    await encode(dir, path.join(OUT, `ending_${v}.mp4`));
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(OUT, 'ending_A.mp4'), '-i', path.join(OUT, 'ending_B.mp4'), '-filter_complex',
    "[0:v]drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='A  SOLID SPINE':x=16:y=16:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.5[a];[1:v]drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf:text='B  OPEN SPINE':x=16:y=16:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.5[b];[a][b]hstack",
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', path.join(OUT, 'ending_A_vs_B.mp4')]);
  console.log('wrote ending_A_vs_B.mp4');
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  if (!ONLY || ONLY === 'journey') await journey(browser, 'journey_desktop', { viewport: { width: 960, height: 540 } });
  if (!ONLY || ONLY === 'mobile') await journey(browser, 'journey_mobile', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  if (!ONLY || ONLY === 'interaction') await interaction(browser);
  if (!ONLY || ONLY === 'ending') await ending(browser);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
