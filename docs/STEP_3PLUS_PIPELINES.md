# STEP 3+ §3: production pipelines compared

Written 2026-12-04 for the S3 visual upgrade.

**What was and was not done**
- No external asset was downloaded.
- No paid generation was run.
- Licences and file sizes come from the official licence pages and APIs, checked by a research pass on 2026-12-04. Only preview thumbnails were viewed.
- Credit prices are the quotes recorded in `HIGGSFIELD_PIPELINE.md` (2026-12-02). Re-quote right before any use.

## Summary

| | A. Procedural (code) | B. Scanned PBR textures (CC0) | C. Scanned 3D models | D. Blender sculpt + bake (CPU, local) | E. AI 3D (Higgsfield) |
|---|---|---|---|---|---|
| **Expected quality for STRATA** | Large forms, layout, strata, lighting: high. Close-up micro-surface: medium. STEP 3+ moved this up with offline-synthesised texture sets. | Micro-surface: highest (real rock). It does not fix layout or lighting. | Hero rocks and rubble: high. Architecture: none (scans are natural objects). | Hero props, carved details, baked AO/curvature: high. Labour-heavy. | Organic props: medium. Mesh and texture quality are unverified for this style. Baked-in lighting is a risk. |
| **Availability here** | In use | Yes, after approval (Poly Haven, ambientCG) | Yes, after approval (Poly Haven CC0; Sketchfab CC-BY with credit) | **Yes.** Blender 5.3 runs headless on CPU in this container (`--version` checked). A real bake was timed in STEP 2: 512² at 32 spp in 6.3 s, 1024² at 128 spp in 63.9 s | Tools connected; **paid; not approved** |
| **Commercial and public-web licence** | Our own code: no issue | **CC0**: commercial use, redistribution and public repo allowed, no attribution | Poly Haven CC0: yes. Sketchfab CC-BY: yes, with credit. Avoid NC/ND/SA. **Fab/Megascans: no** (public redistribution is barred and end users must be kept from extracting files, which a website cannot do) | Our own work: no issue | Higgsfield output terms were marked PENDING in STEP 2. **Must be confirmed before any public use** |
| **File size and render cost** | 0–3.2 MB of textures. Geometry is built at load. Cost: shader ALU plus triangles | Per material set (5 maps): 2.9–3.7 MB at 1K, 10–14 MB at 2K as JPG. Needs KTX2 for the GPU | glTF at 1k textures: 2.0–5.8 MB per rock, 20–124k tris. Needs decimation plus LOD | Bakes to textures (size as for B). Meshes are whatever is modelled | GLB: 30k–500k faces by default. Needs decimation |
| **Mobile optimisation** | Full control: LOD, chunking, culling by layer | 1K sets plus KTX2/Basis. Tri-planar sampling multiplies texture fetches | Decimate to ≤ 5k tris, instance, 512 maps | As C | As C |
| **Credits / cost** | 0 cr | 0 cr ($0) | 0 cr ($0) | 0 cr. GPU rental (L40S, 71 cr/h) not needed for bakes this size; not approved | Geometry only: Hunyuan3D 7 cr, Tripo H3.1 detailed 12 cr. With PBR: Tripo H3.1 9–18 cr, Hunyuan3D 19 cr, Tripo P2 34 cr. Meshy 7 25+ cr |
| **Best STRATA use** | The whole shaft: walls, niches, strata, Bore, piers, light, haze | Close rock surfaces (walls, floor dust and gravel) | Rubble, fallen blocks, boulders on ledges and in the abyss | Hero record faces, carved lintels, baked AO for modular pieces, LOD decimation of C | Hero props for S1/S2 (machinery, statues). Not rock walls |

## Candidates found (CC0 first; nothing downloaded)

| Use | Asset | Licence | Size (1K / 2K, all maps) |
|---|---|---|---|
| Bedded wall rock | Poly Haven **Cliff Side**: clear horizontal beds, eroded, canyon | CC0 | 2.9 / 10.6 MB |
| Bedded wall rock | ambientCG **Rock022** (dark, thin beds), **Rock019** (pale, layered), **Rock023** (bedded, fractured) | CC0 | 7–8 / 24–26 MB zip (the zip includes both normal formats) |
| Weathered sandstone | Poly Haven **Worn Rock Natural 01**, **Rock Boulder Cracked** | CC0 | 2.9–3.2 / 11–12 MB |
| Floor dust and gravel | Poly Haven **Rocks Ground 09**, **Rock Ground**; ambientCG **Ground079S**, **Ground108** | CC0 | 3.2–10 / 12–34 MB |
| Rubble and boulders (3D) | Poly Haven **Rock 07** (28k tris), **Rock 09** (23k), **Rock Face 01** (20k) | CC0 | glTF 2.0–3.0 MB at 1k |
| Columnar basalt (KB-05 dark rock) | No CC0 scan found. Sketchfab **Giant's Causeway Wall** (52k faces) | CC-BY 4.0 (credit required) | GLB 13 MB |

Excluded:
- Textures.com: redistribution and open-source release are barred.
- Share Textures: its custom CC0 bars redistribution "on other websites".
- Fab/Megascans: see the licence row above.

## Recommendation

1. **Keep A as the base.**
   - The faults the user listed were mostly layout, lighting, atmosphere and texture-scale problems. STEP 3+ fixes those in code at 0 cr.
   - The rock micro-surface now comes from offline texture sets synthesised by our own script, `tools/gen_rock.py`.
2. **If close rock still reads synthetic after review, B is next (free, needs approval).**
   - Candidates: Poly Haven Cliff Side for walls, Rocks Ground 09 for floors. Both are CC0.
   - Use the 1K sets with KTX2.
   - Expected gain: real mineral grain and real micro-fracture at arm's length.
   - Cost:
     - about +6 MB at 1K
     - a KTX2 encoder must be installed (none is in this container today)
     - 0 cr
3. **D (Blender, free) for hero record faces and rubble decimation**, when S1/S2 props start.
4. **E only for S1/S2 hero props**, geometry only (7–12 cr each), after the Higgsfield output terms are confirmed. Not for S3 rock.

**Approval needed before:**
- any download of B/C assets
- any paid E run
- any GPU rental
