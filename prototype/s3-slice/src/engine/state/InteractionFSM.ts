import { easeInOutCubic } from '../camera/CameraRig';

export type State = 'IDLE' | 'SCROLL_NAV' | 'SCENE_TRANSITION' | 'HOVER' | 'FOCUS_ENTERING' | 'FOCUS' | 'FOCUS_EXITING';

export interface FocusTarget {
  id: string;
  kind: 'record' | 'codex';
  title: string;
  meta: string;
  body: string;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

/**
 * Interaction state machine. One focus weight (0..1) is the only thing focus transitions change,
 * so reversing mid-tween continues from the current value and the camera never jumps.
 * Clicks during a tween: at most ONE is queued; the rest are ignored.
 */
export class InteractionFSM {
  state: State = 'IDLE';
  weight = 0; // eased focus weight read by the CameraRig
  private lin = 0; // linear tween parameter
  current: FocusTarget | null = null;
  private queued: FocusTarget | null = null;
  private stillTime = 0;
  readonly log: string[] = [];
  onEnterFocus: ((t: FocusTarget) => void) | null = null;
  onFocused: ((t: FocusTarget) => void) | null = null;
  onExitStart: (() => void) | null = null;
  onExited: (() => void) | null = null;
  ignoredClicks = 0;

  private set(s: State) { if (s !== this.state) { this.log.push(`${this.state}→${s}`); if (this.log.length > 60) this.log.shift(); this.state = s; } }
  get focusing() { return this.state === 'FOCUS_ENTERING' || this.state === 'FOCUS' || this.state === 'FOCUS_EXITING'; }

  /** Called every frame with scroll velocity and whether the camera is inside a transition (throat) segment. */
  tick(dt: number, scrollSpeed: number, inTransition: boolean, hovering: boolean) {
    const enterDur = 1.4, exitDur = 1.1;
    if (this.state === 'FOCUS_ENTERING') {
      this.lin = Math.min(1, this.lin + dt / enterDur);
      this.weight = easeInOutCubic(this.lin);
      if (this.lin >= 1) { this.set('FOCUS'); this.current && this.onFocused?.(this.current); }
      return;
    }
    if (this.state === 'FOCUS') { this.weight = 1; return; }
    if (this.state === 'FOCUS_EXITING') {
      this.lin = Math.max(0, this.lin - dt / exitDur);
      this.weight = easeInOutCubic(this.lin);
      if (this.lin <= 0) {
        this.current = null; this.onExited?.();
        const q = this.queued; this.queued = null;
        this.set('IDLE');
        if (q) this.enter(q);
      }
      return;
    }
    this.weight = 0;
    if (inTransition) { this.set('SCENE_TRANSITION'); return; }
    if (scrollSpeed > 0.02) { this.stillTime = 0; this.set('SCROLL_NAV'); return; }
    this.stillTime += dt;
    if (this.state === 'SCROLL_NAV' && this.stillTime < 0.3) return;
    this.set(hovering ? 'HOVER' : 'IDLE');
  }

  /** Request focus on a target. Returns what happened, for testing. */
  request(t: FocusTarget, scrollSpeed: number): 'enter' | 'queued' | 'ignored' {
    if (this.state === 'SCENE_TRANSITION' || (this.state === 'SCROLL_NAV' && scrollSpeed > 0.08)) { this.ignoredClicks++; return 'ignored'; }
    if (this.state === 'FOCUS_ENTERING') { this.ignoredClicks++; return 'ignored'; }
    if (this.state === 'FOCUS') { if (this.current?.id === t.id) return 'ignored'; this.queued = t; this.exit(); return 'queued'; }
    if (this.state === 'FOCUS_EXITING') { if (this.queued) { this.ignoredClicks++; return 'ignored'; } this.queued = t; return 'queued'; }
    this.enter(t); return 'enter';
  }
  private enter(t: FocusTarget) {
    this.current = t; this.lin = 0; this.set('FOCUS_ENTERING'); this.onEnterFocus?.(t);
  }
  exit() {
    if (this.state !== 'FOCUS' && this.state !== 'FOCUS_ENTERING') return;
    this.set('FOCUS_EXITING'); this.onExitStart?.();
  }
  /** Snap any running tween to its end state (used when the tab becomes hidden). */
  snap() {
    if (this.state === 'FOCUS_ENTERING') { this.lin = 1; this.weight = 1; this.set('FOCUS'); this.current && this.onFocused?.(this.current); }
    else if (this.state === 'FOCUS_EXITING') { this.lin = 0; this.weight = 0; this.current = null; this.onExited?.(); this.set('IDLE'); }
  }
}
