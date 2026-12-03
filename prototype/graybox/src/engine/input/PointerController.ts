import { damp } from '../camera/CameraRig';

export type TouchMode = 'longpress' | 'explore';

/**
 * Normalised pointer (-1..1), smoothed, plus touch handling for the Seeker Light:
 *  - longpress: hold ~350 ms without moving, then drag to aim; a normal swipe keeps scrolling the page.
 *  - explore:   a toggle; while on, every touch aims the light and the page does not scroll.
 * The light keeps its last position after the finger lifts. After 3 s idle on touch devices it sweeps slowly.
 */
export class PointerController {
  readonly raw = { x: 0.35, y: -0.1 };
  readonly smooth = { x: 0.35, y: -0.1 };
  hasMouse = false;
  aiming = false; // touch is currently steering the light
  exploreMode = false;
  touchMode: TouchMode = 'longpress';
  lastInput = 0;
  capture = false;
  private pressTimer = 0;
  private pressStart: { x: number; y: number } | null = null;
  private lastTouch: { x: number; y: number } | null = null;
  onTap: ((cx: number, cy: number) => void) | null = null;
  onMove: ((cx: number, cy: number) => void) | null = null;

  constructor(el: HTMLElement) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') { this.hasMouse = true; this.set(e.clientX, e.clientY); this.onMove?.(e.clientX, e.clientY); }
    });
    window.addEventListener('mouseleave', () => { /* keep last aim */ });
    el.addEventListener('touchstart', (e) => this.touchStart(e), { passive: true });
    el.addEventListener('touchmove', (e) => this.touchMove(e), { passive: false });
    el.addEventListener('touchend', () => this.touchEnd(), { passive: true });
    el.addEventListener('touchcancel', () => this.touchEnd(), { passive: true });
  }

  set(cx: number, cy: number) {
    this.raw.x = (cx / window.innerWidth) * 2 - 1;
    this.raw.y = -((cy / window.innerHeight) * 2 - 1);
    this.lastInput = performance.now();
  }

  private touchStart(e: TouchEvent) {
    const t = e.touches[0]; if (!t) return;
    this.pressStart = { x: t.clientX, y: t.clientY }; this.lastTouch = { ...this.pressStart };
    if (this.exploreMode) { this.aiming = true; this.set(t.clientX, t.clientY); return; }
    window.clearTimeout(this.pressTimer);
    this.pressTimer = window.setTimeout(() => {
      if (!this.pressStart) return;
      this.aiming = true; this.set(this.pressStart.x, this.pressStart.y);
      document.documentElement.classList.add('aiming');
    }, 350);
  }
  private touchMove(e: TouchEvent) {
    const t = e.touches[0]; if (!t || !this.pressStart) return;
    this.lastTouch = { x: t.clientX, y: t.clientY };
    if (this.aiming) { e.preventDefault(); this.set(t.clientX, t.clientY); return; }
    // moved before the long-press fired → this is a scroll gesture
    if (Math.hypot(t.clientX - this.pressStart.x, t.clientY - this.pressStart.y) > 8) {
      window.clearTimeout(this.pressTimer); this.pressStart = null;
    }
  }
  private touchEnd() {
    window.clearTimeout(this.pressTimer);
    const s = this.pressStart, l = this.lastTouch;
    const still = !!s && !!l && Math.hypot(l.x - s.x, l.y - s.y) < 10;
    // a short, still touch is a tap (select); in explore mode a still touch also counts as a tap
    if (s && still && (!this.aiming || this.exploreMode)) this.onTap?.(s.x, s.y);
    this.pressStart = null;
    if (!this.exploreMode) { this.aiming = false; document.documentElement.classList.remove('aiming'); }
  }

  setExplore(on: boolean) { this.exploreMode = on; this.aiming = false; document.documentElement.classList.toggle('explore', on); }

  update(dt: number, timeSec: number) {
    const idle = performance.now() - this.lastInput > 3000;
    if (!this.hasMouse && idle && !this.aiming && !this.capture) {
      // slow automatic sweep so records still wake on touch devices without input
      this.raw.x = 0.25 + 0.45 * Math.sin(timeSec * 0.35);
      this.raw.y = -0.05 + 0.25 * Math.sin(timeSec * 0.23 + 1.3);
    }
    if (this.capture) { this.smooth.x = this.raw.x; this.smooth.y = this.raw.y; return; }
    const a = damp(9, dt);
    this.smooth.x += (this.raw.x - this.smooth.x) * a;
    this.smooth.y += (this.raw.y - this.smooth.y) * a;
  }
}
