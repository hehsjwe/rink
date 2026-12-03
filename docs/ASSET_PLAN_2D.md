# ASSET PLAN (STEP 2-D)

> 2026-12-03. Every asset with its production method and credit estimate. **Paid 3D generation is not approved.** The prices below were quoted in STEP 2-A (`ASSET_BUDGET_PLAN.md`); quote again right before any use.
> Methods: **BPY** = Blender Python / procedural · **TJS** = three.js geometry at runtime · **MOD** = modular kit (instanced) · **CC0** = licensed PBR scan (CC0, free) · **PROC** = our own procedural textures · **HF3D** = Higgsfield 3D candidate · **SH** = shader effect · **BAKE** = baked light/AO · **RT** = real-time light.

## 1. Full list
| Scene | Asset | Method | Status | cr |
|---|---|---|---|---|
| All | Rock: limestone, sandstone, basalt bands | PROC triplanar now. CC0 scans as an upgrade if the procedural result is not enough | **PROC tested** (asset test) | 0 |
| All | Pale alloy (rails, frames, bridges) | TJS / standard PBR | Tested (rail) | 0 |
| All | Oxidised bronze | PROC roughness + PBR | Tested (rims) | 0 |
| All | Dormant amber seams | SH (world-height bands) | Tested | 0 |
| All | Fog, dust in beams | SH: height fog, GPU particles | Graybox fog only | 0 |
| S1 | Rim terraces, colonnade piers, cantilevered lintel | BPY / MOD | Planned (KB-01) | 0 |
| S1 | Headframe tower, sheave, cables | BPY modular (box members, a solid disc sheave, tube cables) | Planned | 0 |
| S1 | Lamp on a plinth | BPY, or HF3D if it becomes a close-up hero prop | Optional | 0 / 7–12 |
| S1 | Dusk sky | SH gradient + clouds texture (PROC) | Planned | 0 |
| S2 | Riveted box trusses (2 heights) | BPY/TJS procedural, rivets as instances or a normal map | Planned (KB-07) | 0 |
| S2 | Gantry trolley, pulley blocks | BPY (simple forms). HF3D only if close-ups need more detail | Optional | 0 / 12 each |
| S2 | Chain | TJS instanced links | Planned | 0 |
| S2 | Counterweights, grating | MOD chamfered boxes / alpha-tested grating | Planned | 0 |
| S2 | Skylight shafts | SH (cards with depth fade) | Planned | 0 |
| **S3** | **Record niche module** | **MOD + PROC** | **Built and running** (`prototype/asset-test`) | 0 |
| **S3** | **Record slab + bronze rim + engraving atlas** | **TJS + PROC** | **Built** | 0 |
| S3 | Hall shell (rectilinear, about 220 × 90 m), piers, floor | BPY / MOD | Planned (KB-03) | 0 |
| S3 | Bridges on 3 levels | TJS / BPY | Planned | 0 |
| S3 | Light slot + shaft | SH + RT directional | Planned | 0 |
| S3 | Baked AO / bounce for the hall shell | BAKE (Blender Cycles, CPU) | Needs Blender installed (see report §6) | 0 |
| S4 | Basalt column field (hex prisms, broken tops) | BPY / TJS instanced with per-instance height, break and tilt | Planned (KB-06) | 0 |
| S4 | Teal crystal veins | SH (emissive in cracks, ≤ 5% of frame) | Planned | 0 |
| S4 | Walkway, record III in its fissure | TJS + reuse of the S3 slab | Planned | 0 |
| S5 | OPEN SPINE plates, core, ribs | BPY (see report §4). HF3D comparison of one plate, optional | Strategy written | 0 / 12–18 |
| S5 | Spherical vault with radial seams | TJS + SH | Graybox exists | 0 |
| S6 | Ending light propagation | SH along the light-path graph | Designed (`STORYBOARD.md`) | 0 |
| All | Human scale figure (seen far away, not animated) | Silhouette card or a simple BPY figure. Not HF3D: rigging/animation would need another tool | Optional | 0 |

## 2. AI GLB candidates: what to check before paying
If a paid 3D generation is approved, each candidate is accepted only if it passes all of these. The C1 comparison in `ASSET_BUDGET_PLAN.md` (37 cr) is the test.

| Check | Pass condition |
|---|---|
| Shape accuracy | Silhouette matches the keyframe; no melted edges on chamfers |
| Polycount | ≤ 20k tris for a hero prop after decimation |
| Topology / UV | Clean enough to re-UV or decimate in Blender; no broken normals |
| PBR | Use geometry only; materials come from our shared PBR (avoids baked-in lighting) |
| Scale | Real-world metres after one uniform scale |
| Animation | None expected from the generator |
| Size | ≤ 1.5 MB GLB (meshopt/Draco) per prop |
| Desktop / mobile | Mobile LOD ≤ 5k tris |

## 3. Credit summary
| Item | cr | Approved |
|---|---|---|
| B-1 keyframes (done) | 12.5 | Yes, used |
| Everything marked 0 above | 0 | — |
| Optional HF3D: lamp, trolley, pulley, one SPINE plate | about 38–54 | **No** |
| Optional C1 generator comparison | 37 | **No** |
| B-2 Codex keyframes (KB-08–12) | 9.25 | **No** |
| B-3 material chip sheet | 2 | **No** |

**Recommendation:** STEP 3 (the S3 vertical slice) needs **0 cr**. Every S3 asset is procedural or modular. Keep paid 3D for S1/S2 hero props, and decide after the slice shows how far procedural modelling gets.
