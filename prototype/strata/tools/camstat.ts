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
