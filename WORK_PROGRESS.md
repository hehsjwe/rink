# WORK PROGRESS

**STEP 3 (S3 high-fidelity vertical slice): COMPLETE 2026-12-03, waiting for user review.** Report: `docs/STEP_3_REPORT.md`. Artifact: https://claude.ai/artifact/HtfDCvh8M9Rf1EADU1Vu8N Only S3 is in scope. Do not start other scenes.

## User decisions for STEP 3 (keep after any context reset)
- B-1 verdicts and the overall direction are approved. The architecture is a **round main Bore with rectilinear inner passages and galleries**.
- KB-01 piers become monolithic (not stacked blocks). KB-02 mobile must match the round Bore. KB-06 basalt becomes natural hexagonal columnar jointing. OPEN SPINE stays.
- **KB-03** (scale and architecture), **KB-04** and **KB-05** (record wall, Seeker, close exploration) are the S3 visual targets.
- S3 has no audio. First-person only: no third-person figure. Design bible and forbidden elements unchanged.
- Records are carved into the rock, not framed displays. Metal rims are rare. Each record has its own engraving and weathering. No chart-like patterns. Gold rises in the grooves under the Seeker. Real light and glow stay separate. Keep the 1.7 s afterglow and click / approach / return. No white clipping.
- No full-screen brightening, heavy bloom or neon. Mobile gets cheaper look-alike effects and quality profiles.
- Experience: narrow passage → reveal of the gallery → scale → explore records → Seeker → activate → approach the selected record → return to the path.
- Targets: 60 fps desktop and ≥ 30 fps mobile, only claimed after real-device checks. SwiftShader is never performance.
- Blender is not installed here. Do not report it as used.
- **Higgsfield budget for STEP 3: 0 credits.** Project total stays at **24.5 / 400**. B-2, more images, video, 3D generation and upscaling all need separate approval.
- Never commit generated originals, private material, references or secrets. The repo stays public.
- Keep the graybox and the record module unchanged. The S3 slice is a separate preview.

## Done in STEP 3
- B-1 backup ZIP (originals, prompts, job IDs, sheets) sent to the user. Not in the repo.
- **3-A assets and space: done.** In `prototype/s3-slice/`.
  - Gallery 48 m wide, 180 m long, 166 m tall, with an abyss below.
  - Heightfield walls with real niche geometry; 4032 records, 4 kinds.
  - Monolithic piers, 4 bridges at 3 heights, ledges and natural metal railings.
  - Narrow passage in, throat to the round Bore beyond.
  - 5 skylight wells over the bridges.
  - Chunked LOD0/LOD1 streaming.
- **3-B visuals: done, tuning iterated.** Sheets 1–10 are kept locally in `test-output/` (gitignored).
  - Rock shader: triplanar ORM and normal maps, strata, meandering fractures, minerals, dust, crease detection.
  - Procedural engraving and gold fill in the grooves, driven by a record-state texture.
  - Seeker SpotLight with a cookie, shadows and bounce.
  - Near-field cap: the cursor hit plus 8 rim rays, so a rail at arm's length cannot blow out.
  - Half-resolution atmosphere ray march (sun shadow map shafts, Seeker cone, height fog, Bore) with bilateral upsample.
  - Lit dust; AgX tone mapping; bloom on high only.
  - Fixed: inverted shadow bias (speckle), shaft veil, haze-cone blow-out in the abyss view.
  - Rejected: a per-sample penumbra jitter for the shafts. It made speckle on every wall.
- **3-C camera and interaction: done.**
  - Focus approach (~1.2 s) and return (~0.9 s) to the same scroll position.
  - Reverse scroll is identical.
  - Afterglow is 1.7 s.
  - Portrait targets centre a record.
- **3-D optimisation and verification: done.**
  - 11/11 functional checks pass, with 0 errors.
  - Fixed: Low black frame (shared depth texture) and sun leaks (shadow-only rock mass).
  - Sheets are in `docs/s3-slice/`. The KB comparison is local only (scratchpad) and was sent to the user.
- **Open items** (see report §6):
  - close-up rock reads as plaster
  - flat throat and Bore
  - Low draws 1.2 M triangles
  - Low shaft dither
  - portrait abyss framing
  - no real-device test
- **Do not start S1–S6 or the next step without user approval.**

## Earlier steps
- STEP 2-D report: `docs/STEP_2D_REPORT.md`. Asset test: https://claude.ai/artifact/NiyDc5K8qdFX371wmNxvyW (`prototype/asset-test/`)
- Graybox (STEP 2-C): https://claude.ai/artifact/WpjM6rC93iKjH35iSBVAxz (`prototype/graybox/`)
