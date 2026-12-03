# WORK PROGRESS

**STEP 2-D: complete (2026-12-03), waiting for user review.** Do not start STEP 3 without approval.

- Report: `docs/STEP_2D_REPORT.md` · Assets: `docs/ASSET_PLAN_2D.md` · Scene direction: `docs/SCENE_DIRECTION_2D.md`
- Asset test (S3 record module): private artifact https://claude.ai/artifact/NiyDc5K8qdFX371wmNxvyW · source `prototype/asset-test/`
- Graybox preview (STEP 2-C): https://claude.ai/artifact/WpjM6rC93iKjH35iSBVAxz · source `prototype/graybox/`
- Higgsfield credits: **24.5 / 400 used** (Phase A 12 + B-1 12.5). Account balance after B-1: 2165.51. No further paid generation is authorized.
- B-1 originals: local only, `art/concepts/phase-b1/originals/` (gitignored). They are also in the Higgsfield generation history (job IDs in `art/concepts/phase-b1/jobs.json`).

## If work resumes in a new container
```bash
cd prototype/asset-test && npm install && npx vite build && (cd dist && python3 -m http.server 4174 &)
node tests/shot.cjs http://localhost:4174 test-output   # captures + stats (SwiftShader, ~5 min)
node tests/click.cjs http://localhost:4174              # real click selection
```
The graybox works the same way from `prototype/graybox` (port 4173, `tests/review.cjs`).
