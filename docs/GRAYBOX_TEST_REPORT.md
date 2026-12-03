# GRAYBOX TEST REPORT

> STEP 2-C · 2026-12-03 · build after the finalization fixes (saturation, opening, S3 reveal, throat seams)
> Script: `prototype/graybox/tests/review.cjs` · Viewports 1440×900 (desktop), 390×844 (mobile, touch)
> **Environment:** headless Chromium, WebGL 2 = `ANGLE (SwiftShader, Vulkan 1.3)`. That is **software rendering**, so these are **functional results, not performance**.

## 1. Automated checks: 18/18 PASS
| # | Check | Result | Measured |
|---|---|---|---|
| 1 | Camera path never enters walls, bridges, platforms, rings, deck or the Codex (4,000 samples) | PASS | 0 violations, min clearance 1.91 m to the safety radius at p 0.600 |
| 2 | No abrupt view turn (≤ 30° per 1% of scroll) | PASS | max 28.4°/1% |
| 3 | Reverse scroll reproduces the forward camera (41 checkpoints) | PASS | difference 0 m |
| 4 | Real mouse wheel down then up: no drift | PASS | camera vs timeline 0.018 m |
| 5 | Pointer only nudges the view, never changes progress | PASS | 2.67°, progress change 0 |
| 6 | Click on a framed record enters focus | PASS | FOCUS_ENTERING → FOCUS, scroll locked |
| 7 | Scroll in focus returns to the same scroll position and camera | PASS | scrollY 5944 → 5944, camera 0.027 m |
| 8 | 8 rapid clicks | PASS | one focus, 7 ignored |
| 9 | Scroll during the focus tween | PASS | reverses smoothly, 0.025 m |
| 10 | Codex click → focus → *Wake the Codex* | PASS | p goes to 0.985 |
| 11 | Records wake only in the beam; afterglow | PASS | 97 awake; exposure 1 → 0 in about 1.65 s |
| 12 | **Ending rewinds** 0.9 → 1.0 → 0.9 (new) | PASS | camera difference 0 m, activation all back to 0 |
| 13 | Mobile long-press + drag aims the light | PASS | scroll change 0 px |
| 14 | Mobile quick swipe scrolls | PASS | 345 px, no aiming |
| 15 | Mobile Explore mode | PASS | drag aims, scroll 0 |
| 16 | Mobile tap on a record enters focus | PASS | FOCUS |
| 17 | Resize desktop → mobile during focus | PASS | stays in FOCUS, Esc exits |
| 18 | No console or page errors | PASS | 0 |

## 2. Other measurements
- **Real light vs emissive:** with the same wall crop, Seeker on gives mean luminance 145.0 and Seeker off gives 9.7. The SpotLight really lights the surface. Record glow is a separate gold emissive state that only awake records get.
- **Changed-feature spot checks (visual, screenshots):**
  - The opening floor no longer covers the frame (desktop and mobile).
  - The S3 reveal reads as a field of records.
  - The S3-end drop is no longer a black frame.
  - Awake records and SPINE B plates read gold, not white.
  - Before/after: `graybox/before_after.jpg`.
- **SPINE A vs B (p 0.90):**

  | Spine | Draw calls | Triangles | Moving parts |
  |---|---|---|---|
  | A | 4 | 5.5k | 0 |
  | B | 11 | 7.8k | 92 |

  The whole frame is about 170k triangles for either.
- **Artifact preview:**
  - The page and its script load inside the claude.ai artifact viewer.
  - The 3D was **not shown** in my check, because WebGL is off in the checking browser. On a browser with WebGL off, the page now shows a "needs WebGL 2" message instead of going blank.

## 3. Not tested (no claim made)
| Item | Reason |
|---|---|
| Frame rate / GPU time on real desktop and phone GPUs | No GPU here. SwiftShader runs at about 20 fps and says nothing about real hardware. S1–S3 frames are about 750k triangles (mostly about 22k niche instances), so this is the first thing to measure on a device |
| 3D rendering inside the artifact viewer | WebGL is off in the checking browser |
| iOS Safari / Android Chrome touch (long-press vs page scroll, address-bar resize, haptics) | No devices. Headless touch emulation only |
| Trackpad inertia, high-refresh displays, reduced-motion setting | Not simulated |
| Sound | Not implemented in the graybox |

## 4. Known visual issues (graybox)
- S4 end (p ≈ 0.75) is mostly dark: the light lands on the deep floor.
- S4 start and S5 start are both "rings seen down a throat". That is too similar.
- The camera is still dominated by vertical descent between dwells. The fix belongs to the final pass (more lateral moves in S2/S4).
- The Codex reveal from above is readable but not yet a "hero" frame.
- The videos sent earlier (`journey_mobile`, `interaction`, `ending_A`) **predate these fixes**. The remaining renders (`ending_B`, `journey_desktop`) were not finished, by decision, because the live preview replaces them.
