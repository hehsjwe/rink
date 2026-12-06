import { KEYS } from '../src/path';
import { StrataTimeline, TURN_CAP } from '../src/camera';
const tl = new StrataTimeline(KEYS);
const N = 12000; let tot = 0, totDeg = 0;
const segs: [string, number, number][] = [['S1', 0, 0.11], ['S2', 0.11, 0.3], ['S3', 0.3, 0.565], ['S4', 0.565, 0.81], ['S5', 0.81, 0.94], ['S6', 0.94, 1]];
const out: string[] = [];
for (const [n, a, b] of segs) {
  let deg = 0, mx = 0, at = 0;
  for (let i = Math.ceil(a * N); i < b * N; i++) { const r = tl.rate.turnU[i]; deg += r * 100 / N; if (r > mx) { mx = r; at = i / N; } }
  totDeg += deg;
  out.push(`${n} u ${a}-${b} total ${deg.toFixed(0)} deg, peak ${mx.toFixed(0)}/1%u at ${at.toFixed(3)}, scroll share ${(tl.sOfU(b) - tl.sOfU(a)).toFixed(3)} (was ${(b - a).toFixed(3)})`);
}
console.log(out.join('\n')); console.log('total deg', totDeg.toFixed(0), 'stretch', tl.stretch.toFixed(2), 'cap', TURN_CAP);
// peaks per 1% scroll
let mx = 0, at = 0; const step = 0.0005;
const p = { pos: new (require('three').Vector3)(), target: new (require('three').Vector3)(), fov: 50 };
let prev: any = null;
for (let s = 0; s <= 1; s += step) { tl.sample(tl.uOfS(s), false, p); const d = p.target.clone().sub(p.pos).normalize(); if (prev) { const t = d.angleTo(prev) * 180 / Math.PI * 0.01 / step; if (t > mx) { mx = t; at = s; } } prev = d; }
console.log('max per 1% scroll', mx.toFixed(1), 'at s', at.toFixed(4), 'u', tl.uOfS(at).toFixed(4));
// per key segment
const ks = KEYS; const rows: string[] = [];
for (let k = 0; k < ks.length - 1; k++) {
  let deg = 0, mx = 0; for (let i = Math.ceil(ks[k].p * N); i < ks[k + 1].p * N; i++) { const r = tl.rate.turnU[i]; deg += r * 100 / N; mx = Math.max(mx, r); }
  if (deg > 25 || mx > 60) rows.push(`${ks[k].p.toFixed(4)}-${ks[k + 1].p.toFixed(4)} ${deg.toFixed(0)}deg peak ${mx.toFixed(0)} ${ks[k].label ?? ''}`);
}
console.log(rows.join('\n'));
// STEP 6 report: the STEP 4+ problem points, per 1 % of the new scroll and per screen height (pages = 60 * stretch)
{
  const pages = Math.round(60 * tl.stretch), scr = pages / 100; // screens per 1 % of scroll
  const win = (u0: number, u1: number) => { let m = 0, prev: any = null; const s0 = tl.sOfU(u0), s1 = tl.sOfU(u1); for (let s = s0; s <= s1; s += step) { tl.sample(tl.uOfS(s), false, p); const d = p.target.clone().sub(p.pos).normalize(); if (prev) m = Math.max(m, d.angleTo(prev) * 180 / Math.PI * 0.01 / step); prev = d; } return m; };
  const pts: [string, number, number][] = [['Throat 1 (u 0.288-0.300)', 0.288, 0.300], ['S3 exit (0.536-0.546)', 0.536, 0.546], ['S4 0.600', 0.595, 0.605], ['S4 0.737 region (0.728-0.746)', 0.728, 0.746], ['S4 0.787 region (0.780-0.795)', 0.780, 0.795], ['whole path', 0, 1]];
  console.log(`pages ${pages} (1 % scroll = ${scr.toFixed(2)} screens)`);
  for (const [n, a, b] of pts) { const m = win(a, b); console.log(`${n}: ${m.toFixed(1)} deg/1% scroll = ${(m / scr).toFixed(1)} deg/screen`); }
  // portrait too
  let mp = 0, prev: any = null; for (let s = 0; s <= 1; s += step) { tl.sample(tl.uOfS(s), true, p); const d = p.target.clone().sub(p.pos).normalize(); if (prev) mp = Math.max(mp, d.angleTo(prev) * 180 / Math.PI * 0.01 / step); prev = d; }
  console.log(`portrait whole path: ${mp.toFixed(1)} deg/1% scroll = ${(mp / scr).toFixed(1)} deg/screen`);
  // share of the scroll above 30 deg / 1 %
  let over = 0, tot2 = 0; prev = null; for (let s = 0; s <= 1; s += step) { tl.sample(tl.uOfS(s), false, p); const d = p.target.clone().sub(p.pos).normalize(); if (prev) { tot2++; if (d.angleTo(prev) * 180 / Math.PI * 0.01 / step > 30) over++; } prev = d; }
  console.log(`scroll share above 30 deg/1%: ${(100 * over / tot2).toFixed(1)} %`);
}
