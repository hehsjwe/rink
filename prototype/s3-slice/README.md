# STRATA S3 vertical slice: The Carved Stratum

STEP 3 high-fidelity vertical slice, upgraded in STEP 3+ (cinematic visual quality). It is a separate preview; the graybox and the record-module asset test are unchanged.

No AI-generated images and no credits. Geometry, engravings and lighting are built in the browser at load time.

**STEP 3+ P1/P2 (2026-12-04)** adds real material data (details: `docs/STEP_3PLUS_P1P2_REPORT.md`, sources and licences: `docs/STEP_3PLUS_ASSETS.md`):
- **CC0 scan rock** (ambientCG Rock022, Poly Haven Cliff Side and Rocks Ground 09), graded and packed by `tools/prep_scans.py`, encoded to KTX2 by `tools/encode_ktx2.mjs`. The `.ktx2` files are **not in the repository** (`public/tex/*.ktx2` is ignored until public upload is approved). Rebuild them from the 2K downloads with `bash tools/build_scans.sh <2K dir> <work dir>`. Without them the app falls back to the generated set below (`rockSet: 'gen'`).
- **Blender AO bake** of the whole rock geometry (`public/bake/`, our own output): `tools/export_geo.ts` → `tools/blender_ao_bake.py`. `?nobake` turns it off.
- **Blender debris kit** (`public/debris/`, our own output): `tools/blender_debris.py`; placed by `src/world/debris.ts` where rock falls. `?nodebris` turns it off.
- The earlier generated rock maps (`public/tex/rock_*.webp`, about 2.6 MB) come from our own script, `tools/gen_rock.py` (numpy + Pillow, about 50 s), and stay as the fallback.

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
| `?nobake`, `?nodebris` | Turn off the Blender AO bake or the debris kit (for comparisons) |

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
| `src/world/structures.ts` | Monolithic piers, ledges, bridges, skylight wells, Bore rings, railings (instanced posts) |
| `src/world/assemble.ts` | The rock geometry as named pieces, shared by the runtime and the AO bake export |
| `src/world/debris.ts` | Debris placement (collapsed niches, pilaster corners, wall-foot spall), kit GLB reader, merged LOD groups |
| `src/world/path.ts` | Camera keys (desktop and portrait) and chapter captions |
| `src/render/textures.ts` | KTX2 scan set loader (fallback: the generated WebP set); procedural noise maps |
| `src/render/bedlut.ts` | The geometry's bed function as LUTs + GLSL, so the shader picks the scan per real bed |
| `src/render/aobake.ts`, `debrisKit.ts` | Loaders for the Blender AO bake and the debris kit |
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
