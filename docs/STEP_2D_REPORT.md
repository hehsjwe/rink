# STEP 2-D REPORT — Final Visual Targets & 3D Asset Validation

> 2026-12-03 · Status: **complete, waiting for review** · STEP 3 not started
> Credits: B-1 **12.5 cr** (balance 2178.01 → 2165.51, exactly the approved cap). Project total **24.5 / 400**.

## 1. Deliverables
| Item | Where |
|---|---|
| Scene and camera direction, fixed **before** B-1 | `SCENE_DIRECTION_2D.md` |
| B-1 keyframes, 7 images | Sent to you as a contact sheet. Originals kept local (`art/concepts/phase-b1/originals/`, gitignored). Prompts and job IDs: `art/concepts/phase-b1/` |
| **Free 3D asset test (runs in the browser)** | Private artifact https://claude.ai/artifact/NiyDc5K8qdFX371wmNxvyW · source `prototype/asset-test/` |
| Asset test captures (our own renders) | `asset-test/sheet_asset_test.jpg`, `asset-test/close_lit.jpg`, `asset-test/mobile_close_low.jpg`, `asset-test/asset_stats.json` |
| Concept vs web render | Sent to you as `concept_vs_web.jpg`. Not committed, because it contains generated images |
| Full asset list with methods and credits | `ASSET_PLAN_2D.md` |
| OPEN SPINE modelling strategy, S3 vertical slice plan, quality profiles | §4–§6 below |

## 2. B-1 keyframes: verdicts
Judged on web buildability, composition, consistency and material reproducibility, not on beauty.

| ID | Scene | Verdict | Why / what to fix | Hard to build in 3D |
|---|---|---|---|---|
| KB-01 | S1 rim, forward dolly | **Adopt** | Colonnade parallax, a headframe silhouette against dusk, a warm lamp as the only warm light. Fix: the piers show block joints (reads as masonry); make them monolithic | Dusk sky and the far rim haze: shader + fog, fine. The headframe is a modular truss kit |
| KB-02 | S1 mobile | **Adopt with a fix** | The cables give a strong central axis and the subject sits in the middle 60%. But the shaft became **square**, while KB-01 shows a round one. Decide: a round Bore with rectilinear throats (recommended) | Nothing hard |
| KB-03 | S3 hall fly-through | **Adopt (strongest)** | A rectilinear hall, not a cylinder: piers, bridges, a light slot, a far throat. Fixes: the floor is too wet and glossy; remove the small floor uplights (not in the world); the slabs read a little like framed screens | Fully modular. The light shaft is a shader card. The best match for the asset test |
| KB-04 | S3 first-person Seeker | **Improve** | Real light vs engraved glow is clear, the niches are chipped, the afterglow reads. But the engravings look like charts or waveforms, and the background drifts back to round galleries. Next: denser, quieter grooves | The volumetric beam has to be a cheap cone or card. The chipped niche edges need sculpted geometry or decals |
| KB-05 | S3 Seeker, mobile | **Adopt** | One column of niches, the beam from the lower right, basalt veins against limestone, the subject centred | Nothing hard |
| KB-06 | S4 basalt cavern | **Adopt with a fix** | The column field and walkway give a silhouette no other scene has, and teal stays under 5%. But the columns came out square, not hexagonal. Also, a person with a lamp appears; that is fine as a world shot, but it is not first-person | Hex prisms with broken tops are easy to make procedurally |
| KB-07 | S2 iron, low angle | **Adopt** | Low angle through the grating, trusses as diagonals, a working hoist and counterweights. Watch: heavy riveting is close to "industrial Victorian"; keep it plain | Trusses and rivets are procedural. The light shafts are shader cards |

**Did it fix the monotony?** Yes for S1, S2, S3 and S4: each now has its own silhouette (colonnade + headframe, trusses, rectilinear hall, basalt columns). S5 and S6 were not part of B-1.

## 3. Free asset test: the S3 record module (0 cr)
**What was built** (all of it our own code; no downloaded models or textures):
- **Geometry.** The niche module is a kit piece with a real 0.8 m depth, a 7 cm chamfered mouth, a sill lip and a cornice. It has open outer edges, so neighbouring modules read as one carved face, not stacked blocks.
  - The record slab is a 13 cm chamfered block.
  - The bronze rim is a separate extruded frame with bevels.
  - The piers are chamfered monoliths.
- **Materials (procedural PBR, generated at load).** Rock uses world-space triplanar maps (normal, roughness, cavity AO, albedo variation, crack mask) at two scales against tiling, plus:
  - strata bands from world height, with faint amber seams
  - chamfer edge wear
  - dust on up-facing surfaces
  - a niche-depth occlusion

  The slab is honed basalt with a normal-mapped engraving atlas (4 variants, abstract grooves only). The bronze is real metal, with roughness variation.
- **Seeker response.** A real SpotLight from the lower right follows the pointer, with near-field calibration. Exposure is computed per record from the cone, distance and facing.
  - Only the engraved grooves glow, gold, so the face itself never glows.
  - The glow stays on for 1.7 s after the beam moves on.
  - A clicked record gets a slow gold pulse in its grooves (partial emissive on the selected record).
- **Placement and instancing.** Two walls meet at 49°. The scene has 90 modules, 80 records, 80 rims and 6 piers, drawn as one instanced mesh per part. Records vary in tilt, depth, empty niches and engraving variant.
- **Post and profiles.**
  - AgX tone mapping, limited bloom (threshold 1.0), a subtle grain and vignette.
  - `high` profile: shadows from 2 lights, 1024² textures, post on.
  - `low` profile (the default on touch devices): 1 shadow, 512² textures, post off, DPR ≤ 1.25.
  - Adaptive DPR steps down when frames are slow.

**Measured** (headless Chromium, SwiftShader, so functional only):

| | high (1440×900) | low (390×844) |
|---|---|---|
| Draw calls (including shadow passes) | 51–57 | 22 |
| Triangles drawn | 53.6k | 35.7k |
| Triangles per piece | module 82 · record 28 · rim 96 · pier 28 | same |
| Texture memory (estimate) | about 37 MB | about 9 MB |
| Texture generation at load | about 0.8 s on this container's CPU | about 0.3 s |
| Console / page errors | 0 | 0 |
| Real click selects the record under the cursor; a drag does not | PASS (`tests/click.cjs`) | — |

**Web render vs concept** (`concept_vs_web.jpg`, KB-04 and KB-03 next to the test):

| Matches the concept | Short of the concept (and the fix) |
|---|---|
| Niche depth and chamfers cast real shadows | Stone reads too clean and too regular. Fix: chipped edges as geometry variants, plus CC0 scans or hand-tuned procedural maps |
| The beam is a warm spot; the grooves glow gold only in and after the beam | No volumetric beam or dust yet. Fix: a cone card plus particles |
| Strata bands and amber seams continue across modules (world-space) | The crack pattern still reads a little like marble veining |
| Empty niches and engraving variants break the repetition | Bounce light is missing, so the unlit stone is flat and dark. Fix: baked AO/bounce for the hall shell, and one fill light per bay |

**Conclusion.** The kit approach works on the web for S3: about 50 draw calls and 54k triangles for 80 records, with real light and gold glow kept separate. Final quality depends on (1) more geometric irregularity, (2) better stone maps and (3) baked bounce light. That is STEP 3 work, not new paid assets.

## 4. OPEN SPINE: modelling strategy (no credits)
1. **One plate, several variants, built in Blender Python** (or three.js geometry, like the asset test):
   - a slightly curved plate, 0.35 m thick, chamfered
   - a pale alloy edge band
   - an engraved front, reusing the engraving-atlas system
   - LOD0 about 300 tris, LOD1 about 60
2. **Two strands with different phase and radius**, so they never overlap into a ring from above (the problem found in STEP 2-C).
3. **All plate motion on the GPU.** Breathing, opening toward the Seeker and bottom-up activation run as per-instance attributes in the vertex shader. There is no per-frame CPU loop (the graybox uses one for 92 plates).
4. **Core:**
   - Desktop: emissive segments plus one PointLight.
   - Mobile: emissive only, plus a baked core glow on the plates.
5. **Optional, after approval:** one Higgsfield 3D plate (12–18 cr) to compare against the procedural plate.

## 5. STEP 3 vertical slice: S3 The Carved Stratum (plan only)
| Step | Work | Method | Check |
|---|---|---|---|
| 1 | Hall shell 220 × 90 m: rectilinear, piers, floor, end throat | BPY / MOD | Matches KB-03 framing |
| 2 | Record walls from the tested module, with chipped-edge geometry variants | MOD + PROC | Thousands of modules: instancing + per-bay culling + 2 LODs |
| 3 | Bridges on 3 levels, rails | TJS | Collision-free camera path |
| 4 | Light: slot light and shaft, Seeker, baked AO/bounce on the shell | RT + SH + BAKE | Mid-tones readable without the Seeker (`LIGHTING_DESIGN.md §2`) |
| 5 | Camera: fly-through under the bridges, first-person Seeker dwell, separate mobile framing | Existing CameraRig | Turn rate, reverse, no clipping (existing tests) |
| 6 | Post and quality profiles, KTX2 texture compression | — | Profiles switch without reload problems |
| 7 | Measure on **your** devices (desktop GPU + phone) | — | Targets below |

Budgets to hold (to be measured on real devices, not here):
- Desktop: ≤ 120 draw calls, ≤ 1.5M tris, ≤ 150 MB textures, 60 fps.
- Mobile: ≤ 60 draw calls, ≤ 500k tris, ≤ 80 MB textures, ≥ 30 fps.

Cost: **0 cr** planned.

## 6. Verified / not verified
| Verified here | Not verified (no claim) |
|---|---|
| B-1: 7 images generated, 12.5 cr deducted (balance checked before and after) | Frame rate and GPU time on real desktop and phone GPUs (SwiftShader only) |
| Asset test builds, runs, 0 errors, captures in high and low profiles | The asset test's 3D inside the artifact viewer (the checking browser has WebGL off; the page and script load) |
| Real click selection and drag-to-orbit separation | Touch on iOS/Android hardware |
| Exposure, afterglow and selection states (captures) | Blender in this container: not installed. Blender Python and Cycles baking still need installing and testing (`pip install bpy` or a Blender build). Nothing was baked in 2-D |
| Graybox / asset toggle shows the material contribution | KTX2/meshopt compression (planned, not run) |
| Record click/return in the **graybox** on your phone | Still unverified, as in your conditional approval |

## 7. Needs your decision
1. B-1 verdicts. In particular, the shaft shape: a round Bore with rectilinear throats (recommended), or square throughout (KB-02).
2. Start STEP 3 with the S3 vertical slice (0 cr planned).
3. Any paid items, each separately: B-2 Codex keyframes (9.25 cr), the C1 3D generator comparison (37 cr), HF3D hero props (about 38–54 cr). The recommendation is none before the S3 slice.
4. Whether the B-1 originals may be published in the public repo. Default: no, kept local.
