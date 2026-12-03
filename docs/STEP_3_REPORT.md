# STEP 3 REPORT: S3 The Carved Stratum, high-fidelity vertical slice

> 2026-12-03 · Status: **complete, waiting for review.** No other scene was started.
> Credits: **0 cr** in STEP 3. Project total **24.5 / 400**.

## 1. Deliverables

| Item | Where |
|---|---|
| Running slice | Private artifact https://claude.ai/artifact/HtfDCvh8M9Rf1EADU1Vu8N · source `prototype/s3-slice/` |
| Local run, if WebGL does not start in the artifact viewer | `prototype/s3-slice/README.md`: `npm install && npm run dev` |
| Desktop and mobile key screenshots, Seeker states, High/Low | `docs/s3-slice/` (our own renders only) |
| Graybox → asset test → STEP 3 | `docs/s3-slice/progression.jpg` |
| KB-03/04/05 vs web render | Sent to you directly. **Not committed**, because it contains generated images |
| Test script and raw results | `prototype/s3-slice/tests/verify.js`, `docs/s3-slice/verify_results.txt` |
| B-1 backup ZIP | Sent earlier. Not in the repo |
| Progress log | `WORK_PROGRESS.md` (checkpoints 3-A to 3-D) |

The graybox (`prototype/graybox/`) and the record-module asset test (`prototype/asset-test/`) are unchanged.

## 2. What was built

### 2.1 Space (3-A)
- **Round main Bore, rectilinear inner galleries**, as you decided.
  - The gallery is 48 m wide and 180 m long.
  - The carved walls rise 64 m, from −34.8 m to +29.8 m. The ceiling is at +46 m, and the abyss drops below −120 m.
  - At the far end, a 14 m throat opens into the round Bore: 100 m across, running from −160 m to +140 m.
- **Sequence:** a 36 m narrow cut (3.2 m wide, 4.2 m high) → landing → the gallery opens → the abyss.
  - Then it runs along the east walkway, past the record wall, and across a bridge.
- **Scale elements**
  - Four monolithic piers (4.5 m square, the full height, with corbels).
  - Four bridges at three heights (−18, 0, +16 m).
  - Ledges with corbels every 4 m, pilasters every 20 m with doorways, and railings 1.08 m high.
- **Rock walls**
  - One continuous heightfield per 20 m × band chunk, with real niche geometry: mouths, chamfers, chipped arrises and recessed backs.
  - World-space noise displacement, so no two niches are alike.
- **4032 records**, with four kinds clustered by noise: carved, empty, collapsed, never cut.
- **Five skylight wells**, each placed so its shaft lands on a bridge deck or falls past the landing into the abyss.
- No Blender (not installed). Everything is procedural TypeScript.

### 2.2 Visuals (3-B)

| Area | Technique |
|---|---|
| Rock | Triplanar procedural ORM + normal maps generated at load (Worley pits, sparse micro-cracks, chisel marks). Strata bands 6–15 m with a 5-rock palette (limestone, sandstone, mudstone, chalk, basalt). Meandering large fractures from noise iso-lines (bump, darkening, lip), kept separate from micro-cracks, never drawn as black lines. Rust streaks, calcite crust, dust on up-facing surfaces. Crease shading from the triangle normal, so chamfers and breaks stay crisp. Baked vertex AO in niches |
| Records | Engraving computed in the shader per record (contour lines, partial rings, drill points, a border, worn patches, calcite, chipped corners). A seed is shared with the record text. Honed face, almost no metal: about 14 % of carved records carry a small bronze pin |
| Activation | A 64×64 state texture feeds the vertex shader. Gold fills the groove centres from the bottom up as the level rises. The glow is emissive in the grooves only; the face never glows. The real light is the Seeker. A small separate warm point light enters only the selected niche |
| Seeker | SpotLight (24°, focus 28°) with a canvas cookie (core, spill, faint ring), shadows, and a near-field cap (the cursor hit plus 8 rim rays), so a rail at arm's length cannot blow out. A warm bounce light sits at the lit patch |
| Volumetrics | Half-resolution depth ray march: sun shafts tested against the sun shadow map (bridges and beams cut them), the Seeker cone with the same profile as the light, height fog whose ambient fades with depth, and the Bore column. Quadratic sample spacing and a 3×3 joint-bilateral upsample |
| Dust | GPU points around the camera, lit only inside the beam or the shafts |
| Post | AgX tone mapping, exposure 1.12. Bloom only on High (threshold 1.05, strength 0.3). Grain and a light vignette |
| Shadows | Shadow-only rock mass behind the walls and above the ceiling closes the seams of the single-sheet walls |

### 2.3 Camera and interaction (3-C)
- Built on the graybox engine: CameraTimeline, CameraRig, ScrollController, PointerController and the InteractionFSM.
- 17 keys, with separate portrait targets.
- Moves are forward, lateral and gaze turns. The descent is not repeated.
- Click (desktop) or tap (touch) a carved record. The camera approaches to 1.85 m (2.0 m portrait) and the panel opens.
- Esc, "Return to the path" or a strong scroll returns to the same scroll position.
- Touch: hold for 350 ms, then drag to aim. Explore keeps aim mode on, so scrolling and the Seeker never compete.

### 2.4 Optimisation (3-D)
- **Wall LOD:** 9 segments × 5 bands per wall. LOD1 is built at load; LOD0 streams in time slices (7 ms per frame on High, 4 ms on Low) within 34 m (High) or 20 m (Low).
- **Instancing and merging:** railing posts and plates are instanced; rails and structures are merged.
- **Static sun shadow:** refreshed only when LODs swap.
- **Adaptive DPR.**
- **Quality profiles**, switched live: render target, MSAA, bloom, march steps, shadow map sizes, bounce lights, dust count, DPR.

## 3. Verification (headless Chromium + SwiftShader: behaviour only, never performance)
Raw output: `docs/s3-slice/verify_results.txt`. Script: `prototype/s3-slice/tests/verify.js`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Camera clearance along the whole path (≥ 0.35 m), desktop and portrait | **PASS** | minimum 0.558 m (both), at p 0.506 by the near end wall, 501 samples |
| 2 | No abrupt view turn (≤ 30° per 1 % of scroll, the graybox criterion) | **PASS** | max 25.5°/1 % at p 0.936 (turning onto the bridge) |
| 3 | Focus poses for every record within reach of the path: clear of structures, sight line open | **PASS** | 149 records, minimum 0.95 m from any pier, rail or bridge, 0 blocked sight lines (desktop and portrait) |
| 4 | Inactive record blends with the rock | **PASS** | level 0.001 with the beam away. Grooves read as dark cuts in the rock (`s1_inactive`) |
| 5 | Gold rises gradually under the Seeker | **PASS** | level 0.20 → 0.45 → 0.58 → 0.65 → 0.70 at 0.1/0.3/0.5/0.7/1.0 s |
| 6 | Afterglow 1.7 s | **PASS** | from 0.695: 0.50 at 0.6 s, 0.20 at 1.1 s, 0.03 at 1.5 s, 0.001 at 1.7 s, 0 after |
| 7 | Click → approach → panel | **PASS** | `select` → `enter`. Weight reaches 1.0 in about 1.2 s (ease in and out). The camera stops 1.85 m in front of the record face (camera at 22.53, 1.40, −47.59), looking straight at it, fov 40. The panel opens on arrival (FOCUS) |
| 8 | Return to the path | **PASS** | weight 1 → 0 in about 0.9 s. The camera is back exactly on the path pose (22.05, 1.65, −46.2). scrollY 3888 → 3888 |
| 9 | Reverse scroll is consistent | **PASS** | p 0.6 reached from 0.3 and from 0.9: position and direction differ by 0 |
| 10 | High ↔ Low without blank frame or reload | **PASS** | mean luma (0–255) High 33.9 → Low 35.0 / 35.1 / 35.1 → High 33.8 / 33.9. The first frame after each switch is already correct. The call itself takes ≤ 1 ms. Navigation type stays `navigate` (no reload) |
| 11 | No console or page errors | **PASS** | 0 in every run (desktop High, desktop Low, mobile 390×844 touch Low) |

**Bugs found and fixed by these checks**
- **Low showed a black frame.** The composer clones its render target, and a cloned `DepthTexture` shares its GL source. Without MSAA, the atmosphere pass sampled the depth texture attached to the framebuffer it was writing: a feedback loop. Low mean luma was 0.31 before the fix and 35.0 after. The second target now has its own depth texture.
- **Sun light leaked through the single-sheet walls and ceiling.** It showed as thin white dashes on walkways and "snow" on niche sills. Confirmed by switching the sun off; fixed with shadow-only rock mass behind the walls, above the ceiling and around the passage.
- **The Seeker lit a nearby railing to white in the abyss view.** Fixed with the rim-ray near-field cap.

**Measured in SwiftShader** (these are not performance figures):
- High profile, 640×360:
  - 135 draw calls, including shadow passes
  - 1.32 M triangles drawn per frame, including shadow passes
  - 1.81 M scene triangles across all LODs, of which 0.99 M are LOD0
  - 24 textures, 32 programs
- Build at load: procedural textures 1.6 s, wall LOD1 0.22 s, shells 0.06 s, structures 0.10 s. LOD0 then streams in time slices.
- Low profile, 390×844 touch: 114–130 draw calls and **1.2 M triangles drawn**, including shadow passes. LOD0 is only 0.16 M; most of the rest is LOD1 walls drawn again into the shadow maps.
- **This is a mobile performance risk.** It has not been measured on a phone.

**Screenshots** (all our own renders, SwiftShader):
- `docs/s3-slice/desktop_key_views_high.jpg`
- `docs/s3-slice/seeker_states_high.jpg`
- `docs/s3-slice/high_vs_low.jpg`
- `docs/s3-slice/mobile_390x844_low.jpg`
- `docs/s3-slice/progression.jpg`

Capture note: `high_vs_low.jpg` and the mobile shots at p 0.04, 0.53 and 0.91 were taken with 12 Low march steps. The final build uses 16 (the other mobile shots).

## 4. Evaluation against the STEP 3 criteria (evidence-based)

| Criterion | Verdict | Evidence / what is still missing |
|---|---|---|
| Rock realism | **Improved, not yet final** | Regular blocks and the "giraffe" crack net of the asset test are gone (progression.jpg). Strata, fractures, chips and crisp arrises read at walkway distance. **Up close the rock reads as soft plaster or clay**: KB-04's layered, flaking sedimentary faces are not reached (KB sheet) |
| Scale and depth | **Good** | Passage → reveal → abyss → walkway → crossing. Piers and bridges at three heights and skylight shafts give clear FG / MG / BG (desktop_key_views). Darker overall than KB-03 |
| Architecture | **Good** | Rectilinear gallery inside the round Bore, monolithic piers, ledges, corbels, doorways, railings with base plates. The far throat and Bore read as a **flat grey window** (p 1.00) |
| Volumetric light | **Good on High, acceptable on Low** | Discrete skylight shafts cut by bridges, a Seeker cone matching the light, depth fog. Low (16 steps) shows a regular dither pattern inside the shafts |
| Record activation | **Meets the spec** | Carved into the rock, unique engravings, inactive blends in, gradual gold in the grooves, 1.7 s afterglow, separate real light, no white clipping, no full-screen glow (seeker_states) |
| Repetition | **Mostly solved** | World-space displacement, per-record seeds, clustered empty, collapsed and never-cut niches. At distance the niche grid still reads as a regular facade |
| Framing | **Good on desktop, mixed on portrait** | Portrait record views now centre the niche. The portrait abyss view (p 0.35) is mostly void and rail |
| Mobile immersion | **Functional** | Same world, bottom-sheet panel, hold-to-aim and Explore. Not tested on a real phone |
| Interaction stability | **Good** | 11/11 functional checks pass (§3) |
| Performance | **Unknown** | Only software-rendered. 60 fps desktop and ≥ 30 fps mobile are **not claimed** |

## 5. Verified / not verified

**Verified (headless, functional):** everything in the §3 table, 0 errors, rendering on High and Low, and mobile layout and focus at 390×844.

**Not verified**
- Real frame rate on any GPU or phone
- WebGL inside the claude.ai artifact viewer
- Real touch gestures (long-press, drag, swipe) with a finger: only the code paths through the test API
- Safari / iOS, Firefox
- Thermal behaviour and memory on mobile
- Real wheel and trackpad feel

## 6. Shortfalls and next plan

1. **Close-up rock material** (largest gap to KB-04)
   - Free: add a layered-sediment height function: thin beds that flake and step back per bed, as real relief in the near heightfield, plus per-bed albedo and roughness.
   - Also free: sharper micro-normal at short range (a second detail normal at 4× frequency, distance-faded).
   - Paid / external, **proposal only, not done:**
     - scanned rock material sets (Quixel Megascans or Poly Haven style; check the licence)
     - or a Blender sculpt and bake of 4–6 tileable rock trims on a machine with Blender
2. **Throat and Bore background:** model the Bore's inner wall with strata and rings, light it from far above, and add a depth-faded silhouette layer instead of the flat lit wall.
3. **Mobile cost:**
   - Exclude far LOD1 wall chunks from the Seeker shadow pass (they are outside its 70 m range anyway).
   - Use a smaller sun-shadow frustum on Low.
   - Merge the bridge and pier parts per profile.
   - Then measure on real phones.
4. **Low shafts:** temporal accumulation (reprojection) or a blue-noise jitter over frames instead of the fixed dither.
5. **Portrait abyss framing:** a dedicated portrait key that looks along the east wall into the depth.

## 7. Credit log

| Step | Credits | Note |
|---|---|---|
| STEP 3 | **0** | No Higgsfield calls. Everything is procedural code |
| Project total | **24.5 / 400** | Unchanged since STEP 2-D |

## 8. Repository hygiene
- **Committed:** source code, docs, and our own renders only.
- **Kept local:** the KB concept images, the B-1 originals and the concept-vs-web sheet, plus `test-output/` (all gitignored).
- **Never committed:** keys or credentials.
- **Git history:** no force pushes and no history rewrites.
