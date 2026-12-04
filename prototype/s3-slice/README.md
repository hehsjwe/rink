# STRATA S3 vertical slice: The Carved Stratum

STEP 3 high-fidelity vertical slice, upgraded in STEP 3+ (cinematic visual quality). It is a separate preview; the graybox and the record-module asset test are unchanged.

Everything comes from our own code. It uses no AI-generated images, no downloaded assets and no credits.
- Geometry, engravings and lighting are built in the browser at load time.
- The rock detail maps in `public/tex/` (laminated wall rock, dusty gravel floor; about 2.6 MB of WebP) are generated offline by our own script, `tools/gen_rock.py` (numpy + Pillow). Run it with `python3 tools/gen_rock.py`; it takes about 50 s.

## Run locally

The app needs WebGL2. If the Artifact preview cannot start WebGL, run it locally:

```bash
cd prototype/s3-slice
npm install
npm run dev                          # http://localhost:5173
# or a production build:
npx vite build && npx vite preview --port 4175
```

## URL options

| Option | Effect |
|---|---|
| `?q=high` or `?q=low` | Quality profile. Low is the default on touch devices. Switch live with the High/Low buttons; no reload. |
| `?stats` | On-screen frame time, draw calls, triangles, LOD state |
| `?capture` | Deterministic mode for tests. The page stops its own loop and is stepped through `window.__s3`. |

## Controls

**Desktop**
- Scroll to move along the path.
- Move the pointer to aim the Seeker.
- Click a record to approach it.
- Press Esc or "Return to the path" to come back. A strong scroll also returns you.

**Touch**
- Swipe to move.
- Hold for 350 ms, then drag to aim the Seeker. The Explore button keeps aim mode on.
- Tap a record to approach it.

## Source layout

| Path | What it does |
|---|---|
| `src/world/layout.ts` | Dimensions of the gallery, passage, piers, bridges, skylights, throat and Bore; the record table; analytic colliders |
| `src/world/heightfield.ts`, `walls.ts` | Non-uniform-grid heightfield walls with real niches, chips, record faces and baked AO; chunked for LOD |
| `src/world/structures.ts` | Monolithic piers, ledges, bridges, skylight wells, rubble, Bore rings, railings (instanced posts) |
| `src/world/path.ts` | Camera keys (desktop and portrait) and chapter captions |
| `src/render/textures.ts` | Loader for the offline rock sets; procedural noise maps |
| `tools/gen_rock.py` | Offline generator of the rock sets: lamina sequence, differential erosion, spalls along bedding, pits, joints, gravel chips |
| `src/render/materials.ts` | Triplanar rock shader (strata, fractures, minerals, dust, engraving and gold fill), metal |
| `src/seeker.ts` | Seeker SpotLight (cookie, shadow, near-field cap, bounce), beam profile shared with the haze |
| `src/records.ts` | Record exposure, rise and 1.7 s afterglow, picking, focus poses, record texts |
| `src/fx/atmosphere.ts` | Half-resolution ray-marched haze (sun shafts via the shadow map, Seeker cone, height fog) with bilateral upsample; grain |
| `src/fx/dust.ts` | GPU dust lit only by the beam or the shafts |
| `src/engine/` | Camera timeline, rig, scroll, pointer and interaction FSM (from the graybox) |
| `tests/multi.cjs`, `tests/verify.js` | Headless captures and the 11 functional checks |
| `tests/compare.js`, `tests/ghost.js` | Same-pose comparison set (`__s3.pose`) and the temporal-haze ghosting check |

Headless results come from SwiftShader (software rendering). They verify behaviour only. They are not performance figures. Results and limits: `docs/STEP_3_REPORT.md` and `docs/STEP_3PLUS_REPORT.md`.
