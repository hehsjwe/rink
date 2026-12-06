import { damp } from '../camera/CameraRig';
const THREE_clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/**
 * Native document scroll → raw progress → smoothed progress p.
 * Native scroll keeps accessibility, keyboard paging and deep links working; smoothing only affects the camera.
 * While locked (object focus), the page cannot scroll; wheel/touch deltas are accumulated so the FSM can exit focus.
 */
export class ScrollController {
  raw = 0;
  p = 0;
  locked = false;
  private lockY = 0;
  private accum = 0;
  private touchY: number | null = null;
  onLockedIntent: ((amount: number) => void) | null = null;
  capture = false;
  /** Camera speed limit in progress per second (Infinity = the plain exponential follow); jumps may go faster. */
  maxRate = Infinity; jumpRate = Infinity; maxAccel = 0.12; v = 0; jumping = false;

  constructor(spacer: HTMLElement, pages = 14) {
    spacer.style.height = `${pages * 100}vh`;
    window.addEventListener('wheel', (e) => { if (this.locked) { e.preventDefault(); this.intent(Math.abs(e.deltaY)); } }, { passive: false });
    window.addEventListener('touchstart', (e) => { if (this.locked) this.touchY = e.touches[0]?.clientY ?? null; }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!this.locked || this.touchY === null) return;
      const y = e.touches[0]?.clientY ?? this.touchY;
      this.intent(Math.abs(y - this.touchY) * 2);
      this.touchY = y;
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (this.locked && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) { e.preventDefault(); this.intent(140); }
    });
    // a resize (rotation, window drag, the mobile URL bar) changes the scroll height: keep the progress, not the pixels
    window.addEventListener('resize', () => {
      const keep = this.locked ? this.lockRaw : this.raw;
      const y = keep * this.maxScroll();
      if (this.locked) this.lockY = y;
      window.scrollTo(0, y); this.raw = keep;
    });
    this.read();
  }
  private lockRaw = 0;

  private intent(a: number) { this.accum += a; this.onLockedIntent?.(this.accum); }
  private maxScroll() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  read() { this.raw = Math.min(1, Math.max(0, window.scrollY / this.maxScroll())); }

  update(dt: number) {
    if (this.locked) { if (Math.abs(window.scrollY - this.lockY) > 1) window.scrollTo(0, this.lockY); return; }
    this.read();
    if (this.capture) { this.p = this.raw; this.v = 0; }
    else if (!isFinite(this.maxRate)) this.p += (this.raw - this.p) * damp(5.5, dt);
    else {
      // STEP 6: the same 5.5/s follow, but as a velocity with a speed and an acceleration limit, so a fling or a jump
      // across strata becomes a continuous fly-through that eases in and out instead of a near-teleport
      const lim = this.jumping ? this.jumpRate : this.maxRate;
      const want = THREE_clamp((this.raw - this.p) * 5.5, -lim, lim);
      const dv = THREE_clamp(want - this.v, -this.maxAccel * dt, this.maxAccel * dt);
      // braking must always be allowed in time: never carry more speed than can be shed before the target
      this.v += dv;
      const dist = this.raw - this.p, vStop = Math.sqrt(2 * this.maxAccel * Math.abs(dist)) * Math.sign(dist);
      if (Math.abs(this.v) > Math.abs(vStop)) this.v = vStop;
      this.p += this.v * dt;
      if ((dist > 0 && this.p > this.raw) || (dist < 0 && this.p < this.raw)) { this.p = this.raw; this.v = 0; }
      if (this.jumping && Math.abs(this.raw - this.p) < 0.002) this.jumping = false;
    }
    if (Math.abs(this.raw - this.p) < 1e-5) { this.p = this.raw; this.v = 0; }
  }

  lock() {
    this.locked = true; this.lockY = window.scrollY; this.lockRaw = this.raw; this.accum = 0;
    document.documentElement.classList.add('scroll-locked');
  }
  unlock() {
    this.locked = false; this.accum = 0; this.touchY = null;
    document.documentElement.classList.remove('scroll-locked');
    window.scrollTo(0, this.lockY);
  }
  /** A navigation jump (chapter index, return to the surface): may fly at jumpRate. */
  jumpTo(p: number) { this.jumping = true; this.scrollToProgress(p); }
  scrollToProgress(p: number, smooth = false) {
    window.scrollTo({ top: p * this.maxScroll(), behavior: smooth ? 'smooth' : 'instant' as ScrollBehavior });
    if (this.capture) { this.read(); this.p = this.raw; }
  }
}
