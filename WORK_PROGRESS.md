# WORK PROGRESS

**STEP 2-C: complete (2026-12-03), waiting for user review.** Do not start STEP 2-D without approval.

- Report: `docs/STEP_2C_REPORT.md` · Tests: `docs/GRAYBOX_TEST_REPORT.md` (18/18 automated checks, SwiftShader only)
- Live preview: private artifact https://claude.ai/artifact/WpjM6rC93iKjH35iSBVAxz · Source: `prototype/graybox/` (see its README)
- Not finished by decision: the `ending_B` and `journey_desktop` videos (the live preview replaces them). The videos that exist predate the finalization fixes.
- Higgsfield credits: **12 / 400 used, 388 left**, 0 in STEP 2-C. No paid generation is authorized.

## If work resumes in a new container
```bash
cd prototype/graybox && npm install && npx vite build && (cd dist && python3 -m http.server 4173 &)
node tests/review.cjs http://localhost:4173 test-output   # regression
```
To republish the preview, copy `dist/assets/*` into the artifact folder and update the script name in the artifact page.
