# WORK PROGRESS

## >>> CURRENT MANDATE (2026-12-06): FINAL PRODUCTION — STEP 5 → 6 → 7 → FINAL QUALITY REVIEW (continuous, no interim approval)
- Approved: S5 environment rebuild (S4 first: move walkway/bridge, columns, slots, Record III, abyss), S6 camera system (spline/slerp/arc-length, re-time scroll, target 30°/1 % site-wide), transitions, Seeker, procedural sound + mute/volume, UI; S7 optimisation, Medium profile, compatibility, release candidate; final 100-point review per scene (target 80), up to 3 focused re-improvement cycles per scene, revert what does not help.
- **Credits: 0 cr approved** (project 24.5/400). No Higgsfield / paid AI / paid assets / paid APIs / paid hosting. If a paid tool would help, only record cost/effect/free alternative in the final report.
- **Repo is PUBLIC (checked 2026-12-06): do NOT push new work.** Local commits + tags only; private source backup ZIP to the user. Already public: everything up to f1f95f8 (STEP 4+). Never change visibility. No KB images / KB sheets / builds / videos / keys in the repo.
- Checkpoint: tag `checkpoint-step4plus` = f1f95f8.
- Deliverables: STRATA_FINAL_BUILD.zip, STRATA_FINAL_SOURCE.zip, RUN_KO.md, README.md, licences; STRATA_FINAL_DEMO.mp4 (1920×1080 30 fps if feasible, frame-by-frame vs real-time stated); comparison sheets (KB ones private); STEP_5/6/7_REPORT.md, FINAL_QUALITY_REPORT.md, FINAL_PERFORMANCE_REPORT.md, FINAL_ASSET_LICENSES.md.
- No GPU claims from SwiftShader; untested browsers/devices marked unverified; give the user a runnable benchmark.

### Final mandate log
- 2026-12-06 start: visibility public → local-only commits. Tag checkpoint-step4plus.
- 3a01691 S4 rebuilt (ledge + causeway + bridge axis), StrataTimeline turn-budget camera (pages 83, stretch 1.38; abs. metric 51.6°/screen max).
- Uncommitted → next commit: procedural audio (src/audio.ts, mute/vol, gesture-only start), Medium profile, ?bench mode, context-loss handling, rock shadow gate (Bore floor), FIX: comment had swallowed deepMat tint/sat/laminae (S4 white column tops), deepMat uUpTint 0.7.
- S1 poster pass: dusk sky with cloud deck + afterglow band (env.ts makeSky), roofed portico over the last 3 bays (beams + slabs, one fallen), flagstone paving + pier rubble, two lintel pairs fallen (headframe apex visible), hoist houses + chimney beyond the shaft, darker far plateau.
- S2: jointed/bedded shaft wall (blocks, chamfers, dropped blocks), finer shaft mesh (0.85 m × 380), iron deck plates/seams/tread in ironmat (v3), upper shaft volumetric 3.2→2.4.
- S5: THE INDEX tiers (ledges + leaning tablets) inside the vault; S6: thread of light up the fissure + stronger final light in the funnel.
- Camera: look-ahead on fast flights (>30 m/1 %u) in camera.ts.
- Render helper: scratchpad run_list.sh (MODE list in tests/deliver.js). Renders: test-output/e6a, e6b (S1/S4/Bore).
- Later commits 64db3b9, d61433b, ae74804 (local only): exact turn-budget camera (PAGES 96, max 29.7°/1 %, 0 % above 30), ScrollController braking + resize keeps progress, Bore floor = `d-roof` → roofMat with aperture gate + gSky (indirect ×0.22), S6 black disc = fissure underside behind deepMat Y gate → fissMat, funnel lamps (11, lit bottom-up) + 2 bounce lights (240/90 cd), capHalo point-size cap, S5 fill rebalance, debug API scene3/cam3/uOfS/sOfU, record.cjs s-space keys, record_final.sh, tests resize/audio/robust.
- Final verification (dist-final): results in `prototype/strata/tests/*_final.result.txt`; S3 slice regression `prototype/s3-slice/tests/verify_final2.result.txt`. Sheets (no KB) `docs/strata_final/`. KB sheets local only (scratchpad cmpA/B/C).
- Reports: `docs/STEP_5_REPORT.md`, `STEP_6_REPORT.md`, `STEP_7_REPORT.md`, `FINAL_QUALITY_REPORT.md`, `FINAL_PERFORMANCE_REPORT.md`. Scores /100: S1 55, S2 55, S3 65, Bore 60, S4 55, S5 53, S6 60 (avg 57.6; target 80 not met — causes in FINAL_QUALITY_REPORT §3).
- Demo DONE 10:35: 1280×720 30 fps 104 s 3120 frames, frame-by-frame; interrupted at 1262 frames by the usage limit, missing pieces re-rendered (scratchpad resume_demo.sh, record.cjs `replay` for the post-Wake chunk), seams checked. Frames sheet docs/strata_final/demo_frames.jpg.
- Deliverables (scratchpad `deliverables/`, never in repo): STRATA_FINAL_BUILD.zip, STRATA_FINAL_SOURCE.zip, STRATA_FINAL_DEMO.mp4, KB_COMPARE_LOCAL_ONLY_*.jpg.
- 2026-12-06 user request (explicit): publish the STEP 7 final build for mobile viewing via GitHub Pages, push to the public repo allowed, CC0 KTX2 textures included. Build copied to `docs/play/` (+ `docs/.nojekyll`), pushed with the 10 local STEP 5–7 commits. User enables Settings → Pages (branch ccr-5bcd4f89-il5ueb, /docs). URL: https://hehsjwe.github.io/rink/play/ (public, anyone with the link). Not uploaded: KB images/sheets, demo video, keys.
- RESUME POINT (if the user asks for more): S4 pit/fissure dark frames (bounce light on pit floor), S5 wall albedo 0.3→0.45 + rib rim light, s4-ledge shaft too wide/white, S3 regular niche grid (jitter niches keeping record IDs, rerun 11 checks), more CC0 scans for near-field rock/iron, real-GPU `?bench` numbers.

## PREVIOUS MANDATE (2026-12-05 evening): STEP 4+ CINEMATIC QUALITY REFINEMENT — run without interim approval (COMPLETE 2026-12-05 21:25, waiting for user review)
- Improve visuals only (no new features). S4 first, then Bore, S2 sky, S1/S2 iron, S5/S6, camera (p 0.737), mobile framing.
- **Credit limit for this step: 0 cr. Higgsfield and any paid AI image/video/3D generation forbidden.** If something would need money, hold only that item and ask.
- Keep repo/results private: repo is PUBLIC (unchanged by us, reported). No KB originals, references, scan KTX2, zips or videos in the repo.
- Do not fix by raising exposure/saturation. Score honestly (target 8/10, record causes when missed). Real renders after each change, same poses as STEP 4 (`docs/strata/` is the "before" set, `prototype/strata/dist-step4/` the before build).

### STEP 4+ log
- Commits 5ca8215 (S4 roof slots, sandstone band + galleries, tilted deep key), next (Bore benches/talus + shadow mask, S2 open-sky haze fix in `s3-slice/src/fx/atmosphere.ts` `openTop`, I-beam trusses + bolts + bearing shoes, `src/ironmat.ts`, p 0.737 split, S5/S6 vault fill lights, portrait targets), throat-1/S3-exit turn softening + `pathReport().peaks`, d04b6a4 (S1 lip railing, lower S4 galleries, pit view to the light column, moment labels expire).
- Tried and reverted: S4 walk camera pitched up (walkway left the frame).
- Captures: `prototype/strata/test-output/d4p/{high,low,mobile,seeker}` (gitignored) → copied to `docs/strata4p/`. Before/after sheets `docs/strata4p/before_after_*.jpg`.
- Pipeline script for validation + demo: scratchpad `pipeline.sh` (captures → site_verify → perf → stream → S3 verify → demo).
- Report: `docs/STEP_4PLUS_REPORT.md`. Credits this step: 0 cr (project 24.5/400).
- Final pit target reverted to FLOOR_Y-22 (FLOOR_Y-10 pushed the turn peak to 157°/1 %): final path max 141.5°/1 % at p 0.787; p 0.737 region 114; Throat 1 134/138 (reduced, not removed). Pit view ≈ STEP 4.
- Bolts reduced to a 20-tri hex prism, Bore floor grid 0.6 m (triangle counts in `prototype/strata/tests/perf_4plus.result.txt`).
- Validation (2026-12-05 19:00–19:25, final build `dist-final` in scratchpad): site_verify (`tests/site_verify_4plus.result.txt`, run one build earlier; only its path block differs), perf + pathReport (`perf_4plus`), stream (`stream_4plus`, 0 empty frames), S3 slice regression identical to STEP 4 except timings (`s3-slice/tests/verify_4plus.result.txt`).
- Deliverables (scratchpad `deliverables/`, not in repo): `STRATA_STEP4PLUS_build.zip` (smoke-tested), `STRATA_STEP4PLUS_demo_800x450.mp4` (frame-by-frame render), `kb_vs_step4_vs_step4plus_LOCAL_ONLY.jpg` (contains KB, never commit).
- Scores STEP 4 → 4+: S1 4.0→4.5, S2 4.0→5.0, S3 6.5, Bore 3.0→5.0, S4 3.5→4.5, S5 4.5→5.0, S6 5.0→5.5. Target 8 not met; causes in report §3.2.
- RESUME POINT (if the user asks for more): (1) S4 layout change so the walkway sees the galleries and slot shafts (move walkway toward the cavern wall or thin the column forest), (2) multiply the fake shaft term in the rock shader by the shadow map (Bore floor crescent), (3) lengthen scroll around turn peaks (0.217, 0.288/0.298, 0.6, 0.671, 0.787), (4) S1/S2 headframe still bronze box beams, dusk sky colour, cables/cranes.

## PREVIOUS MANDATE (2026-12-05): S3 final production + STEP 4 full site — APPROVED, run continuously without stopping
Order: P1/P2 refinement → P3 wet/reflection → P4 lighting/grade/Seeker → P5 architecture → S3 final validation (+fix) → STEP 4 (S1–S6 full site) → interaction → optimisation → full validation → final report (Korean).
- Do not stop between stages or ask for approval. Not approved: cash payments, going over 400 cr project total, making the repo public/private change, new external-service permissions, permanent deletion, core world changes, force-push/history rewrite.
- **Repo is PUBLIC** (checked 2026-12-05). The user allowed CC0 KTX2 commits to a *private* repo only → keep `public/tex/*.ktx2` gitignored; deliver the production build with assets as a zip to the user. Never commit KB images, references, keys, big originals.
- Artifact stays v4. Do not work around host limits. Deliver a local production build instead.
- Higgsfield: project cap 400 cr, used 24.5 before this mandate (account balance 2165.51 on 2026-12-05, i.e. the account is larger than the project cap; track project spend here). Free methods first; log every paid job (purpose, cost, scene).
- Keep: afterglow 1.7 s, approach ~1.2 s, return ~0.9 s, record IDs consistent, 11 functional checks. No fps claims without real devices.
- Checkpoint before this mandate: P1/P2 = commit 6aeaef3.
- Plan: S3 work in `prototype/s3-slice` (keeps same-pose comparisons); STEP 4 full site in `prototype/strata`, importing S3 world modules from s3-slice.

### Mandate log (append; newest last)
- 2026-12-05 start: read docs, checked repo (public), credits (project 24.5/400).
- P1/P2 refinement, P3 (wet + reflection), P4 (lighting/Seeker states) done and committed earlier in this mandate (see git log).
- P5 architecture: mixed record modules, blank masses, collapsed panels, AO rebake (188 pieces). 11 functional checks pass (verify run 1004 s, no errors). Commit 2f7597e (with STEP 4 scaffolding).
- STEP 4: `prototype/strata` builds (tsc + vite OK). Scenes: S1/S2 `scenes/upper.ts`, S3 `scenes/s3.ts` (S3 modules via `@s3`), S4 `scenes/deep.ts`, S5/S6 `scenes/vault.ts`; path `path.ts`, light/air `env.ts`, runtime `main.ts`. Preview: `npx vite preview --port 4180` (assets synced from s3-slice/public, gitignored). Capture: `node tests/multi.cjs http://localhost:4180 <out> high 960 540 0 "$(cat tests/scenes.js)"`.
- Credits this mandate: 0 cr.
- 2026-12-05 user instruction (2nd): continue STEP 4 without interim approval. **Paid credits (Higgsfield or any external AI image/video/3D service) are NOT approved.** Use existing assets, CC0, Blender, own code and free tools. If paid use seems needed: report purpose, expected cost, expected effect, free alternative, and wait for approval (keep doing free work meanwhile). Keep private settings and repo security policy. Final report must state credits used this mandate and project total.
- Visual passes so far (commit b5254e4): floors faced down (fixed), S1 haze (column/sun box limited), S4 roof + oculus, walkway ramp to bridge (old 19 m drop), basalt/obsidian material mode, Spine x2 with fluted core, ring lanterns.
- 2026-12-05 later: site_verify run (tests/site_verify.js, result in tests/site_verify.result.txt): reverse 0/0, approach 1.4 s, return 1.0 s, afterglow 1.7 s, scroll kept, codex opens, same world High/Low. Fixed: record III camera aim (x sign), nav jumps under capture, Throat 1 + pit turns, lit fissure throat (fissureE env). Enter key inspects the record under the light; reduced-motion CSS. Visuals frozen in `dist-demo/` (gitignored) for the deliverables.
- 2026-12-05 11:30: **S3 final + STEP 4 mandate COMPLETE, waiting for user review.** Report: `docs/STEP_4_REPORT.md` (Korean, status table, scores, credits 0 / project 24.5/400). Screenshots `docs/strata/`. S3 regression 11/11 identical to P5. Normal-mode streaming check found and fixed a resize-after-render empty frame (1679cce). Deliverables outside the repo (scratchpad `deliverables/`): `STRATA_STEP4_build.zip` (site + RUN_KO.md, smoke-tested with python http.server), `STRATA_STEP4_demo_800x450.mp4` (94 s, frame-by-frame headless render of the real build, not a real-time recording), `kb_vs_final_LOCAL_ONLY.jpg` (contains KB, never commit).
- RESUME POINT (if the user asks for more): visual passes listed in report §8 — S4 light onto column tops + pit wall bounce, Bore throat texture, S2 sky clipping, S5/S6 readability, S1/S2 iron detail, split the 191°/1 % turn at p 0.737. Re-record the video with `tests/record_demo.sh` (≈2 h on SwiftShader; chunks re-runnable with `tests/record_chunk.sh`).

**STEP 3+ extension P1/P2 (CC0 scan rock + KTX2, Blender AO bake + debris kit): COMPLETE 2026-12-05, waiting for user review.** Report: `docs/STEP_3PLUS_P1P2_REPORT.md`, assets/licences: `docs/STEP_3PLUS_ASSETS.md`. **P3/P4/P5 and STEP 4 are not approved.** The private Artifact stays at v4 (STEP 3+): the artifact host does not serve .ktx2/.glb/.bin; a JSON-packing workaround was blocked by the environment and reverted. User decision needed (report §7). Scan KTX2 files are gitignored (public upload not approved).

## P1/P2 notes (keep after any context reset)
- Scan sets: 2K originals in the scratchpad `cc0/src2k` (checksums in the assets doc). Rebuild KTX2: `bash tools/build_scans.sh <src2k> <work>`.
- Desktop: 2K colour + 1K data maps; touch: 1K colour + 512 data. Scan albedo gain 1.35 (measured; same-pose exposure 0.87–1.0 of STEP 3+, record sequence 0.80–0.84).
- AO bake: export with esbuild `tools/export_geo.ts` (run from `prototype/s3-slice`), bake `blender -b --factory-startup -P tools/blender_ao_bake.py -- <geo> <out> 64 2.5` (~5 min CPU), copy `ao.bin/ao.json` to `public/bake/`. Re-bake whenever geometry or debris placement changes (keys are `key#count`).
- Captures: `test-output/run_q.sh` (s3q_* vs s3p_*), sheets `tools/sheets2.py` in the scratchpad; functional checks at 640×360 to match the STEP 3+ baseline.
- Credits: 0 cr in P1/P2. Project total 24.5 / 400.

**STEP 3+ (S3 cinematic visual quality upgrade): COMPLETE 2026-12-04, waiting for user review.** Report: `docs/STEP_3PLUS_REPORT.md`. Preview: v4 of https://claude.ai/artifact/HtfDCvh8M9Rf1EADU1Vu8N STEP 3 is conditionally approved (functional). **Do not start STEP 4 or other scenes. Next-pass proposals P1–P5 (report §7) all need approval.**

## STEP 3+ decisions and constraints (keep after any context reset)
- Goal: S3 must read as a real, filmed underground ruin, not a 3D website or low-end game. Judge by the image, not by code or tests.
- Problems to fix (user list): plaster/clay rock; missing strata/flaking/erosion; record wall reads as a window grid; too dark to read structure; dithered shafts; Seeker looks like a game flashlight; no bounce light; flat grey throat/Bore; mobile abyss is empty black; too regular; lacks KB grandeur; Low 1.2 M tris / 114–130 calls.
- Fix root causes (modelling, material, lighting, layout, camera, post). Never fix by global brightness alone.
- Compare pipelines A procedural / B scanned PBR / C scanned meshes / D Blender sculpt+bake / E AI 3D (quality, availability, licence, size, mobile, cost).
- **External free assets (CC0 etc.): research only; download and use need separate approval.**
- **No paid generation of any kind without approval** (images, 3D, video, upscale, asset purchase, B-2, paid 3D comparisons, hero props). Budget 400 cr, used 24.5, left 375.5.
- If free methods cannot reach the target, stop repeating tweaks: propose the better method with exact cost and ask.
- Blender 5.3 CPU headless exists in the scratchpad (`blender/blender-5.3.0-linux-x64/blender`, runs). It was approved as the base 3D environment in STEP 2 (`docs/BLENDER_ENVIRONMENT.md`). Report only what is really done with it.
- Same-condition comparisons: `tests/compare.js` with fixed poses (`__s3.pose`) on the STEP 3 checkpoint build (worktree at commit 555b5ac, scratchpad `step3-base`, port 4176) vs the new build (port 4175). Required: KB-03/04/05 vs STEP 3 vs STEP 3+, rock close-up, record states, High/Low, mobile portrait, runnable preview.
- Never paste concept images into the web render. KB/B-1 images and comparison sheets containing them stay local.
- **STEP 3 checkpoint: commit 555b5ac** (restore with `git checkout 555b5ac -- prototype/s3-slice`). Artifact v3 of https://claude.ai/artifact/HtfDCvh8M9Rf1EADU1Vu8N is STEP 3.
- Keep the 11 functional checks passing (`tests/verify.js`). Never claim 60/30 fps without real devices.
- Stop after STEP 3+ and wait for review. Report in Korean.

## STEP 3+ checkpoints
- 3+0 (2026-12-04): baseline worktree, pose hook, comparison script, CC0 licence research started.
  - Fixed: the pose patch skipped `main.ts`, because `'pose('` matched `dispose(`. The baseline re-capture was restarted.
  - Pipeline comparison A–E is written in `docs/STEP_3PLUS_PIPELINES.md`. Nothing was downloaded or generated.
- 3+A (2026-12-04): environment art.
  - Rock maps: offline set generated by `tools/gen_rock.py`. Laminated sandstone walls, dusty gravel floor; 2.5 m tile; about 2.6 MB of WebP in `public/tex`.
  - Wall maps use a per-bed UV offset.
  - Geometry:
    - Bed relief in world y on all dressed and raw rock.
    - Macro ledges in the raw zones.
    - Long uncut courses (941 of 4032 niches).
    - Collapse patches and clusters of empty niches.
    - 47 long alcoves made of merged empty pairs.
    - Tilted niche backs.
    - Continuous sills, with the mullions cut back.
  - Bore rebuilt: bedded wall, recessed gallery band behind each ring, rectangular passage mouths.
- 3+B (2026-12-04): lighting.
  - Sky field from the 5 wells, fading with depth.
  - Warm bounce on down-facing surfaces.
  - Aerial in-scatter in the haze, concentrated under the slot.
  - Temporal resolve of the haze: per-frame jitter, reprojection, 3×3 variance clip, motion fallback.
  - Shaft edges softened by a jittered shadow lookup.
  - Sun in-scatter limited to the hall; the Bore has its own top-light column.
  - Seeker: a profile that falls to zero with zero slope at the edge (no ring), an uneven reflector, and a colour-temperature cookie.
  - Grade: gentle S-curve and split tone.
- 3+C (2026-12-04): portrait path with its own positions and targets (`mPos`/`mTarget`): reveal looks up, abyss from the landing edge, niche column, crossing, throat.
- 3+D (2026-12-04): performance.
  - Seeker shadow casters on their own layer: wall chunks only within 26 m.
  - Lamp range 48 m.
  - Shells grouped; long structures split by z.
  - Tiny metal casts no shadow and is hidden on Low.
  - Sun map uses LOD1 permanently, so there is no re-render on LOD swap.
  - Low renders the Seeker shadow every other frame while the lamp is steady.
- 3+E (2026-12-04): final tuning, then stop.
  - More uncut courses: 1483 of 4032 cells; 34 merged alcoves.
  - Floor dust and band colours toned down.
  - Sky fill reaches deeper (falloff to y −150), so the mobile abyss shows the piers and walls.
  - Fixed: the High→Low switch dropped one dark frame (the Seeker map was skipped right after a resize). The haze history resets on a profile switch.
  - Stopped tuning per §9; next-pass proposals are in the report §7.
  - Credits: 0 cr in STEP 3+. Project total 24.5 / 400.

**STEP 3 (S3 high-fidelity vertical slice): COMPLETE 2026-12-03, conditionally approved 2026-12-04.** Report: `docs/STEP_3_REPORT.md`. Artifact: https://claude.ai/artifact/HtfDCvh8M9Rf1EADU1Vu8N Only S3 is in scope. Do not start other scenes.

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
