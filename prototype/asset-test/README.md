# STRATA asset test: S3 carved record module

STEP 2-D free technical test (0 credits). It builds a carved record wall entirely from our own code: procedural geometry and procedural PBR textures generated at load. It runs in the browser.

```bash
npm install
npm run dev            # or: npx vite build, then serve dist/
```

URL options:
- `?q=high|low` picks the quality profile. Low is the default on touch devices.
- `?view=close|wide|grazing|corner` picks the start view.
- `?capture` gives a deterministic frame for tests.

Controls:
- Drag to orbit.
- Move the pointer to aim the Seeker light.
- Click a record to select it.
- Buttons: views, Graybox/Asset, Seeker light, Post FX, Quality.

| File | What it does |
|---|---|
| `src/module.ts` | Niche module kit piece, chamfered slab, bronze rim |
| `src/textures.ts` | Rock maps (normal, AO, roughness, cracks) and the engraving atlas |
| `src/materials.ts` | Triplanar rock shader, slab glow (grooves only, per-instance exposure and selection), bronze |
| `src/main.ts` | Layout and instancing, lights, Seeker exposure, post, quality profiles, adaptive DPR, test hooks (`window.__asset`) |
| `tests/shot.cjs`, `tests/click.cjs` | Headless captures and stats; real click selection |

Results and limits: `docs/STEP_2D_REPORT.md §3`. Headless numbers come from SwiftShader (software). They are functional checks, not performance.
