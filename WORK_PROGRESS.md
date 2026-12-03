# WORK PROGRESS — STEP 2-C (paused 2026-12-03, session usage limit)

## Done
- **Graybox prototype** `prototype/graybox/` (three.js 0.170 + TS + Vite). Shaft blockout, 32-key camera timeline, single CameraRig, InteractionFSM, real SpotLight Seeker with afterglow, records I/II/III and Codex click-focus/return, SPINE A/B, 7-step ending as a pure function of scroll, mobile long-press / Explore modes, path view. How to run: `prototype/graybox/README.md`.
- **Validation:** `tests/review.cjs` on the final build gives **18/18 PASS** (adds a new check: the ending rewinds 0.9→1.0→0.9 with camera diff 0 and a sleeping Codex). Results are in `test-output/results.json`, which is gitignored and stays local. SwiftShader software WebGL only: functional checks, not GPU performance.
- **Docs written:** `docs/STORYBOARD.md`, `docs/CAMERA_TIMELINE.md` (+ `docs/graybox/*.png` path charts), `docs/PHASE_B_KEYFRAME_PLAN.md`, `docs/CODEX_COMPARISON.md` (B OPEN recommended, not final).
- **Docs updated:** `docs/DESIGN_BIBLE.md` (STEP 2-C decisions, U7/U15/U16, changelog), `docs/LIGHTING_DESIGN.md` (approved darkness criteria), `prototype/graybox/README.md`.
- **Phase A originals:** zip of the 12 images and logs, 19 MB, sent to the user as a download. It is **not** in the repo.

## Rendering status (stopped by worker restart; not resumed, per user instruction)
| Video (`prototype/graybox/test-output/video/`, gitignored) | Status |
|---|---|
| `ending_A.mp4` (24 fps) | done |
| `interaction.mp4` (12 fps) | done |
| `journey_mobile.mp4` (12 fps) | done |
| `ending_B.mp4` | **incomplete**: 286/337 frames in `frames_end_B/`, so `ending_A_vs_B.mp4` was not made |
| `journey_desktop.mp4` (12 fps) | **incomplete**: 551/601 frames in `frames_journey_desktop/` |

Videos and test output exist only in this container. They are lost if the container is reclaimed, and can be regenerated with `tests/video.cjs`.

## Not done
1. Finish or re-render `ending_B` and `journey_desktop` (`FPS=12 node tests/video.cjs http://localhost:4173 test-output/video ending|journey`), then build `ending_A_vs_B`.
2. Rebuild contact sheets from the final `test-output/shots/`. Copy a curated, small set of screenshots to `docs/graybox/`. Compute the darkness side-metrics with `scratchpad/tools/dark.py` (shots dir → json). This is optional.
3. Write `docs/GRAYBOX_TEST_REPORT.md`: the 18 checks with values, real-light luminance (194.7 lit vs 9.7 unlit), and what was not tested (real GPU, iOS/Android devices).
4. Write `docs/STEP_2C_REPORT.md`, covering:
   - deliverables
   - mobile light comparison: long-press is the default and Explore is optional
   - Higgsfield terms check (https://higgsfield.ai/terms, updated Oct 23 2026). §4.4 says the company does not claim ownership of outputs, and there is no restriction on commercial use. Outputs may not be unique, and Higgsfield gets a training license. See also §5.5 on AI disclosure. **Checking the terms does not approve a public upload.**
   - asset safekeeping
   - known issues
   - decisions needed from the user
5. Publish a private Artifact: the prototype (`dist/index.html` body + `assets/*` via `files`) and a review page with shots and videos.
6. Final STEP 2-C report to the user. **Do not start STEP 2-D.**

## Errors and fixes (this step)
- Video script: `FPS` was used inside `page.evaluate`, which gave a ReferenceError, so all renders failed. Fixed by passing the frame step in as an argument. FPS can now be set with the `FPS` env var.
- SwiftShader capture is slow (about 8–10 frames/min per process), so the journey and interaction videos were switched to 12 fps.
- The old ending-reverse screenshot was taken before the camera settled. It was replaced by a quantitative check, and the review script's dead duplicate block was removed.
- Known visual issue: in SPINE B just after activation (p 0.975–0.985), plates near the camera clip to white. This is still to fix; see `CODEX_COMPARISON.md §4`.
- Earlier fixes are listed in `docs/CAMERA_TIMELINE.md` and the transcript: yaw/pitch view interpolation, OBB colliders, spine frustum culling and so on.

## Exact restart point
```bash
cd /home/user/rink/prototype/graybox && npm install && npx vite build
(cd dist && python3 -m http.server 4173 &)
# then "Not done" item 1 → 2 → 3 → 4 → 5 → 6
```

## Higgsfield credits
**Cumulative 12 / 400** (all 12 were Phase A in STEP 2-B). STEP 2-C used **0**. Remaining 388. No paid generation is authorized.
