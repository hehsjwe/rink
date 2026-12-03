# STRATA — graybox prototype (STEP 2-C)

**Graybox. Not final visuals.** Every shape here is a blockout for camera, scale, lighting logic and interaction. No generated or third-party assets are used.

## Run
```bash
cd prototype/graybox
npm install
npm run dev          # http://localhost:5173
npm run build        # → dist/ (static, relative paths; any static server works)
npx vite preview     # serve dist/
```

## URL options
| Option | Effect |
|---|---|
| `?nointro` | skip the intro overlay |
| `?spine=A` / `?spine=B` | start with SOLID or OPEN spine (default B) |
| `?path` | start in the path view (side cut-away of the shaft and the camera path) |
| `?capture` | deterministic test mode: no real-time update; time only advances via `__strata.settle(s)` / `__strata.step(dt)` |

## Controls
- **Scroll / swipe**: descend (reverse scroll rewinds everything, including the ending).
- **Mouse** (desktop): aim the Seeker Light (a real SpotLight from the lower right); records in the beam wake and keep an afterglow for about 1.7 s.
- **Click / tap** a record with a metal rim (`EXTRACT`) or the Codex: the camera approaches. Scroll, `Esc` or *Back* returns to the same scroll position.
- **Mobile**: long-press (350 ms) then drag aims the light; a quick swipe scrolls. *Explore light* toggles a mode where every drag aims the light (scroll with the S1–S6 buttons). After 3 s without input the light sweeps slowly by itself.
- Top-right toggles: Spine A/B, Path view, Light shadows, Explore light. Bottom: jump to S1–S6.

## Code map
```
src/config.ts                     scenes, shaft profile, fog, colours, Seeker settings
src/engine/camera/timeline.ts     32 camera keys; Catmull-Rom positions + yaw/pitch view interpolation
src/engine/camera/CameraRig.ts    the only camera writer: base(p) → focus blend → pointer offset → damping
src/engine/input/                 ScrollController (native scroll, lock during focus), PointerController (mouse/touch/explore)
src/engine/state/InteractionFSM.ts IDLE / SCROLL_NAV / SCENE_TRANSITION / HOVER / FOCUS_ENTERING / FOCUS / FOCUS_EXITING
src/engine/lighting/SeekerLight.ts SpotLight aim (analytic wall ray-march + proxy raycast)
src/world/Bore.ts                 shaft blockout, props, records, colliders, region culling
src/world/Spine.ts                CODEX A (SOLID) and B (OPEN)
src/world/Records.ts, materials.ts instanced records with per-instance exposure (afterglow)
src/main.ts                       wiring, UI, ending (pure function of scroll), test API window.__strata
```

## Tests (headless Chromium; Playwright must be resolvable)
```bash
npm run build && (cd dist && python3 -m http.server 4173) &
node tests/review.cjs http://localhost:4173 test-output        # checks + screenshots → test-output/results.json, shots/
node tests/review.cjs http://localhost:4173 test-output spine   # only spine A/B + ending frames
FPS=12 node tests/video.cjs http://localhost:4173 test-output/video journey|mobile|interaction|ending
python3 tests/plot_path.py test-output/camera_path.json ../../docs/graybox
```
In a GPU-less container WebGL runs on SwiftShader (software). Tests are functional only; frame rates there say nothing about real GPUs.
