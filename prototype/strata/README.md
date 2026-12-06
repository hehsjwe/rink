# STRATA — full site (final, STEP 5–7)

A real-time three.js descent through six strata: S1 The Rim → S2 The Iron Stratum → S3 The Carved Stratum → S4 The Deep Stratum → S5 The Index → S6 Light carries time. Every frame is rendered live (no image or video backgrounds).

## Run locally

```bash
cd prototype/s3-slice && npm install        # shared S3 modules and their assets
cd ../strata && npm install
npm run dev                                  # http://localhost:5173
npm run build && npm run preview             # production build on http://localhost:4180
```

`npm run assets` (run by `dev` and `build`) copies `tex/ bake/ debris/ basis/` from `../s3-slice/public`. The CC0 scan textures (`public/tex/*.ktx2`) are not in the public repository; they come with the delivered build zip. Without them the site falls back to the procedural rock maps.

## Deploy

`dist/` is a static site with relative paths (`base: './'`). Copy it to any static host (Netlify, GitHub Pages, S3, nginx). Serve `.ktx2`, `.wasm`, `.bin` with their normal MIME types (`application/wasm` for wasm). It needs WebGL 2.

## URL options

| option | effect |
| --- | --- |
| `?q=high` / `?q=medium` / `?q=low` | quality profile (default: High on desktop, Low on touch; the choice is remembered) |
| `?bench` / `?bench=60` | real-time benchmark: scrolls the whole descent in N seconds (default 90, min 20) and reports fps / p95 frame time per scene with the GPU name; copy the JSON from the overlay |
| `?stats` | frame-time / draw-call overlay |
| `?reduced` | reduced motion (also follows the OS setting) |
| `?all` | build every stratum before starting (no streaming) |
| `?capture` | deterministic stepping for tests (`window.__strata`) |

## Controls

Scroll or swipe to descend; reverse scroll replays the path exactly. The camera has a speed and acceleration limit, so a fling or a chapter jump becomes a continuous fly-through (a cut only with reduced motion). Point to aim the Seeker light (on touch, press **Aim**, then drag). Click or tap an engraved record to approach it; `Enter` inspects the record under the light (screen centre when using only the keyboard); `Esc` or the button returns to the path. The strata index on the right jumps between scenes (keyboard reachable). In S5, click the Spine to open the Codex and **Wake the Codex**. Sound is procedural (Web Audio) and starts only from **Descend** (or the Sound button); **in silence** enters muted; `M` toggles, the slider sets the volume.

## Tests

```bash
npx vite preview --port 4180 &
node tests/multi.cjs http://localhost:4180 test-output/run high 960 540 0 "$(cat tests/scenes.js)"
```
