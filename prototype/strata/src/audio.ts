/**
 * STRATA sound: entirely procedural (Web Audio), no files, no external services.
 *
 * Layers (docs/SOUND_DESIGN.md):
 *   L1 depth ambience  wind (filtered brown noise; gusts follow scroll speed), its band closing and the reverb
 *                      lengthening with depth; distant drips in S3; grains of rock (tiny filtered noise ticks) in S3/S4
 *   L2 drone           30-60 Hz fundamentals + 80-170 Hz partials (phones cannot play below ~100 Hz) rising with depth;
 *                      opens and climbs when the Codex wakes and in S6
 *   L2b iron           rare, quiet metallic resonance in S1/S2 (inharmonic partials, long decay)
 *   L3/L4 Seeker       a soft resonant tone while a record is lit; a two-partial chime when a record is first woken;
 *                      a filtered breath on focus in / out
 *   L5 wake / ending   a slow swell and shimmer; the ending's long tail
 * Every continuous parameter is a function of world progress p and interaction state, so reverse scroll is
 * consistent. Nothing plays before a user gesture (click, tap or key); mute (M) and volume are remembered.
 */
type Strat = 'upper' | 's3' | 'deep' | 'vault';

const store = {
  get(k: string, d: string) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

export class StrataAudio {
  ctx: AudioContext | null = null;
  muted = store.get('strata.mute', '0') === '1';
  volume = +store.get('strata.vol', '0.7');
  private master!: GainNode;
  private dry!: GainNode;
  private wet!: GainNode;
  private verb!: ConvolverNode;
  private wind!: { src: AudioBufferSourceNode; bp: BiquadFilterNode; lp: BiquadFilterNode; g: GainNode };
  private drone!: { oscs: OscillatorNode[]; g: GainNode; lp: BiquadFilterNode };
  private tone!: { osc: OscillatorNode; osc2: OscillatorNode; g: GainNode };
  private noiseBuf!: AudioBuffer;
  private nextEvent = { iron: 4, drip: 3, grain: 2 };
  private lastWoken = 0;
  private started = false;
  onState: ((on: boolean) => void) | null = null;

  /** Call from a user gesture. Creates (or resumes) the context. */
  start() {
    if (this.started) { void this.ctx?.resume(); return; }
    const AC = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx; this.started = true;
    this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(ctx.destination);
    // a gentle bus compressor keeps the swells under control on small speakers
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.05; comp.release.value = 0.4;
    comp.connect(this.master);
    this.dry = ctx.createGain(); this.dry.connect(comp);
    this.wet = ctx.createGain(); this.wet.gain.value = 0.35;
    this.verb = ctx.createConvolver(); this.verb.buffer = this.impulse(5.5, 2.6); this.verb.connect(this.wet); this.wet.connect(comp);
    this.noiseBuf = this.brown(6);
    // wind
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.7;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    const g = ctx.createGain(); g.gain.value = 0;
    src.connect(bp).connect(lp).connect(g); g.connect(this.dry); g.connect(this.verb); src.start();
    this.wind = { src, bp, lp, g };
    // drone: two low fundamentals, slightly detuned, and three partials a phone can reproduce
    const dg = ctx.createGain(); dg.gain.value = 0; const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 220; dlp.Q.value = 0.5;
    const oscs = [[41.2, 'sine', 1], [41.6, 'sine', 0.8], [82.4, 'triangle', 0.35], [123.6, 'sine', 0.22], [164.8, 'sine', 0.12]].map(([f, t, a]) => {
      const o = ctx.createOscillator(); o.type = t as OscillatorType; o.frequency.value = f as number; const og = ctx.createGain(); og.gain.value = a as number; o.connect(og).connect(dlp); o.start(); return o;
    });
    dlp.connect(dg); dg.connect(this.dry); dg.connect(this.verb);
    this.drone = { oscs, g: dg, lp: dlp };
    // Seeker tone
    const to = ctx.createOscillator(); to.type = 'sine'; to.frequency.value = 659.3;
    const to2 = ctx.createOscillator(); to2.type = 'sine'; to2.frequency.value = 988.9;
    const tg = ctx.createGain(); tg.gain.value = 0; const t2g = ctx.createGain(); t2g.gain.value = 0.35;
    to.connect(tg); to2.connect(t2g).connect(tg); tg.connect(this.verb); const tdry = ctx.createGain(); tdry.gain.value = 0.25; tg.connect(tdry).connect(this.dry);
    to.start(); to2.start();
    this.tone = { osc: to, osc2: to2, g: tg };
    this.applyMaster(1.5);
    document.addEventListener('visibilitychange', () => { if (!this.ctx) return; if (document.hidden) void this.ctx.suspend(); else if (!this.muted) void this.ctx.resume(); });
    this.onState?.(!this.muted);
  }
  setMuted(m: boolean) { this.muted = m; store.set('strata.mute', m ? '1' : '0'); if (m) this.applyMaster(0.3); else { if (!this.started) this.start(); else { void this.ctx?.resume(); this.applyMaster(1.2); } } this.onState?.(!m); }
  setVolume(v: number) { this.volume = Math.min(1, Math.max(0, v)); store.set('strata.vol', String(this.volume)); this.applyMaster(0.15); }
  private applyMaster(t: number) {
    if (!this.ctx) return; const g = this.master.gain, now = this.ctx.currentTime;
    g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(this.muted ? 0 : 0.9 * this.volume * this.volume, now + t);
  }

  private brown(sec: number) {
    const ctx = this.ctx!, n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    // crossfade the loop seam
    const f = Math.floor(ctx.sampleRate * 0.25); for (let i = 0; i < f; i++) { const t = i / f; d[n - f + i] = d[n - f + i] * (1 - t) + d[i] * t; }
    return b;
  }
  private impulse(sec: number, decay: number) {
    const ctx = this.ctx!, n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (i < 200 ? i / 200 : 1); } }
    return b;
  }
  private ping(freqs: number[], amp: number, decay: number, wet = 0.8, when = 0) {
    const ctx = this.ctx!, t0 = ctx.currentTime + when, g = ctx.createGain();
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(amp, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    const dry = ctx.createGain(); dry.gain.value = 1 - wet; g.connect(dry).connect(this.dry); const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(this.verb);
    for (const [i, f] of freqs.entries()) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; const og = ctx.createGain(); og.gain.value = 1 / (1 + i * 0.8); o.connect(og).connect(g); o.start(t0); o.stop(t0 + decay + 0.1); }
  }
  private burst(f: number, q: number, amp: number, dur: number, wet = 0.6, sweep = 0) {
    const ctx = this.ctx!, t0 = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(f, t0); if (sweep) bp.frequency.exponentialRampToValueAtTime(f * sweep, t0 + dur); bp.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(amp, t0 + Math.min(0.02, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(bp).connect(g); const dry = ctx.createGain(); dry.gain.value = 1 - wet; g.connect(dry).connect(this.dry); const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(this.verb);
    s.start(t0, Math.random() * 4); s.stop(t0 + dur + 0.05);
  }

  /** Focus in / out: a filtered breath (sweeps up going in, down coming out). */
  focus(entering: boolean) { if (!this.live()) return; this.burst(entering ? 300 : 900, 1.2, 0.18, entering ? 1.1 : 0.8, 0.7, entering ? 3 : 0.33); }
  /** Wake the Codex: a slow swell with a shimmer of partials. */
  wake() { if (!this.live()) return; this.ping([110, 165, 220, 330, 440], 0.16, 7, 0.85); this.ping([659.3, 988.9, 1318.5], 0.05, 6, 0.95, 1.2); }

  private live() { return !!this.ctx && !this.muted && this.ctx.state === 'running'; }
  private sm(param: AudioParam, v: number, tc = 0.25) { param.setTargetAtTime(v, this.ctx!.currentTime, tc); }

  /** Per frame. p world progress, speed |dp/dt|, strat the light key, lit = strongest record glow (0..1),
   *  woken = records woken so far, wake = Codex/S6 rise (0..1), ending 0..1. */
  update(dt: number, p: number, speed: number, strat: Strat, lit: number, woken: number, wake: number, ending: number) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const sm = (x: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const depth = sm(p, 0, 0.95);
    // wind: strong on the rim and in the open shaft, a draught in S3, almost nothing deep down; gusts with scroll speed
    const windAmt = (p < 0.12 ? 0.55 : p < 0.3 ? 0.45 : p < 0.56 ? 0.22 : p < 0.66 ? 0.32 : p < 0.81 ? 0.12 : 0.05) + Math.min(0.35, speed * 6);
    this.sm(this.wind.g.gain, windAmt * 0.5, 0.6);
    this.sm(this.wind.bp.frequency, 520 - 330 * depth + 260 * Math.min(1, speed * 8), 0.8);
    this.sm(this.wind.lp.frequency, 2400 - 1900 * depth, 0.8);
    // reverb grows with the size of the space: big shaft and cavern and vault
    this.sm(this.wet.gain, strat === 'upper' ? (p < 0.12 ? 0.18 : 0.42) : strat === 's3' ? 0.38 : strat === 'deep' ? 0.55 : 0.7, 1.0);
    // drone: rises with depth, swells and climbs an octave-fifth when the Codex wakes / in S6
    const dAmt = 0.05 + 0.35 * depth + 0.25 * wake - 0.2 * sm(ending, 0.85, 1);
    this.sm(this.drone.g.gain, Math.max(0, dAmt) * 0.6, 0.8);
    this.sm(this.drone.lp.frequency, 160 + 260 * wake + 80 * depth, 1.2);
    const det = 1 + 0.5 * wake; this.drone.oscs.forEach((o, i) => this.sm(o.frequency, [41.2, 41.6, 82.4, 123.6, 164.8][i] * (i > 1 ? det : 1), 2.0));
    // Seeker resonance while a record is lit
    this.sm(this.tone.g.gain, 0.06 * Math.min(1, lit * 1.4), 0.35);
    // first wake of a record: a chime (never on reverse replays: woken only grows)
    if (woken > this.lastWoken) { this.ping([784, 1176, 1568 * 1.003], 0.08, 3.2, 0.75); this.lastWoken = woken; }
    // sparse events, by stratum
    const ev = this.nextEvent;
    ev.iron -= dt; ev.drip -= dt; ev.grain -= dt;
    if (strat === 'upper' && ev.iron < 0) { const f = 180 + Math.random() * 90; this.ping([f, f * 2.76, f * 5.4, f * 8.9], 0.035, 5, 0.85); ev.iron = 7 + Math.random() * 9; }
    if (strat === 's3' && ev.drip < 0) { const f = 1400 + Math.random() * 900; this.ping([f, f * 1.5], 0.025, 0.5, 0.9); ev.drip = 2.5 + Math.random() * 6; }
    if ((strat === 's3' || strat === 'deep') && ev.grain < 0) { this.burst(2200 + Math.random() * 1800, 4, 0.03, 0.08, 0.5); ev.grain = 3 + Math.random() * 7; }
    if (ending > 0.98 && !this.endRung) { this.endRung = true; this.ping([55, 82.5, 110, 165, 220, 330], 0.12, 9, 0.9); }
    if (ending < 0.9) this.endRung = false;
  }
  private endRung = false;
}
