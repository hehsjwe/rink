# STEP 2-C REPORT — Storyboard, Camera Choreography & Graybox Prototype

> 2026-12-03 · Status: **complete, waiting for user review** · Credits used in 2-C: **0** (project total 12 / 400) · STEP 2-D not started

## 1. Deliverables
| Item | Where |
|---|---|
| **Live graybox (scroll, light, click, SPINE A/B)** | Private artifact https://claude.ai/artifact/WpjM6rC93iKjH35iSBVAxz. Local copy: `prototype/graybox/` (`npm install && npm run dev`) |
| Storyboard S1–S6, ending timeline, final light-propagation design | `STORYBOARD.md` |
| Camera keys, interpolation rules, path charts | `CAMERA_TIMELINE.md`, `graybox/camera_path_views.png`, `graybox/camera_speed_turn.png` |
| Scene screenshots | `graybox/sheet_desktop.jpg`, `graybox/sheet_mobile.jpg`, `graybox/sheet_seeker_interaction.jpg`, `graybox/before_after.jpg` |
| SOLID vs OPEN spine | `CODEX_COMPARISON.md`, `graybox/sheet_spine_A_vs_B.jpg`, `graybox/sheet_ending_B.jpg` |
| Test results | `GRAYBOX_TEST_REPORT.md` (18/18 automated checks; untested items listed) |
| Phase B keyframe plan | `PHASE_B_KEYFRAME_PLAN.md`: 13 images, about **23.75 cr**, three batches each approved separately, total cap 55 cr |
| Videos (sent earlier as files; not in the repo) | `journey_mobile.mp4`, `interaction.mp4`, `ending_A.mp4`. These predate the finalization fixes |

Controls: scroll or swipe to descend. Mouse aims the light. Click a record with a metal rim, or the Codex. On mobile, long-press then drag aims the light, or use *Explore light*. Toggles top-right: Spine A/B, Path view, shadows. The S1–S6 buttons jump between scenes.

## 2. Finalization changes (this round)
| Problem | Change | Result |
|---|---|---|
| Opening floor covered about 40% of the frame | Opening view raised from -52° to -31°. The camera looks across the void first and tips down as you scroll. Rim terraces darker | Floor is a thin strip. On mobile the lamp and figure stay as the foreground |
| S3 scale reveal did not read | Camera turns toward the gallery inside Throat 1 and exits off-axis. Sleeping records carry a faint dormant gold (world rule: records sleep, not vanish) | The 220 m chamber appears as a wall of thousands of records |
| Black frame on the drop out of S3 | Lit seams on the chamber floor converge on Throat 2. Lit lips on Throats 2 and 3 | The drop has a target |
| Lit records and SPINE B plates clipped to white | Seeker calibrated to 24 m: closer surfaces get proportionally less, by inverse-square (floor 12%). Seeker 8000 → 5000 cd. Record glow gain 2.4 → 1.25. Codex core light 560 → 320. Plate exposure cap 0.75 → 0.55 | Awake records and plates read gold. The real-light spot and the record glow are now distinct |
| A browser without WebGL showed a blank page | Explicit "needs WebGL 2" message | — |

All camera changes were re-measured: 0 collisions, max turn 28.4°/1%, no roll, exact reverse.

## 3. Decisions recorded
- SPINE: **B OPEN preferred, not final.** Toggle both in the preview.
- Mobile light: **long-press + drag by default**, with Explore mode as an option, plus an idle auto-sweep. Headless tests pass. Not tested on real devices.
- Darkness criteria: the approved readability criteria are now in `LIGHTING_DESIGN.md §2`.
- Ending: the graybox keeps the rising ring. The final version propagates light along a graph of real structures (seams, cables, bridges, crystal veins), driven by scroll so it can still rewind (`STORYBOARD.md`).

## 4. Higgsfield output terms (checked, not an upload approval)
Source: https://higgsfield.ai/terms (last updated Oct 23, 2026; read 2026-12-03).
- §4.4: "Company does not claim ownership of any of your Inputs or Outputs." There is no restriction on commercial use.
- You grant Higgsfield a license to your inputs and outputs. On non-Enterprise plans, outputs may be used for training.
- "Outputs … may not be unique across users." Uniqueness is not guaranteed.
- §5.5: AI disclosure is required where the law requires it. §5.2(xi): do not present outputs as human-made. §6.4: watermarks and provenance. §5.2(iv): outputs may not be used to train other ML models.
- Terms of the third-party models behind Higgsfield were **not verified**.
- **Conclusion:** the terms allow use on the site. Publishing the concept originals in the public repo is still **your decision**, and nothing was uploaded.

## 5. Asset safekeeping
- Phase A originals and logs were sent to you as a 19 MB zip. They stay out of the public repo (gitignored).
- They also remain in your Higgsfield generation history.
- Code, docs and our own graybox screenshots are committed on branch `ccr-5bcd4f89-il5ueb`.

## 6. Remaining issues
Repeated throat-ring views (S4 and S5 starts), a dark S4 end, mostly vertical motion between dwells, a Codex reveal that is not yet a hero frame, and real-GPU performance not measured. Details are in `GRAYBOX_TEST_REPORT.md §3–4`.

## 7. Needs your decision
1. Approve the storyboard and camera direction, or list scenes to change.
2. SPINE B as the base form for STEP 2-D modeling, or keep both open.
3. Mobile light default: long-press or Explore.
4. Phase B batch B-1 (structure keyframes, 12.5 cr), if and when you want it.
5. Start STEP 2-D.
