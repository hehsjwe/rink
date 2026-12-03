import { damp } from '../camera/CameraRig';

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
    this.read();
  }

  private intent(a: number) { this.accum += a; this.onLockedIntent?.(this.accum); }
  private maxScroll() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  read() { this.raw = Math.min(1, Math.max(0, window.scrollY / this.maxScroll())); }

  update(dt: number) {
    if (this.locked) { if (Math.abs(window.scrollY - this.lockY) > 1) window.scrollTo(0, this.lockY); return; }
    this.read();
    if (this.capture) this.p = this.raw;
    else this.p += (this.raw - this.p) * damp(5.5, dt);
    if (Math.abs(this.raw - this.p) < 1e-5) this.p = this.raw;
  }

  lock() {
    this.locked = true; this.lockY = window.scrollY; this.accum = 0;
    document.documentElement.classList.add('scroll-locked');
  }
  unlock() {
    this.locked = false; this.accum = 0; this.touchY = null;
    document.documentElement.classList.remove('scroll-locked');
    window.scrollTo(0, this.lockY);
  }
  scrollToProgress(p: number, smooth = false) {
    window.scrollTo({ top: p * this.maxScroll(), behavior: smooth ? 'smooth' : 'instant' as ScrollBehavior });
    if (this.capture) { this.read(); this.p = this.raw; }
  }
}
