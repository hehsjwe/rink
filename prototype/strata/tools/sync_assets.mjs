// Copies the shared runtime assets from ../s3-slice/public (single source) into this app's public dir.
// The CC0 scan KTX2 files are gitignored in both places; when they are missing the runtime falls back to the
// self-generated texture set, so a fresh clone still runs.
import { cpSync, existsSync, mkdirSync } from 'node:fs';
const src = new URL('../../s3-slice/public/', import.meta.url), dst = new URL('../public/', import.meta.url);
for (const d of ['tex', 'bake', 'debris', 'basis']) {
  const s = new URL(d + '/', src);
  if (!existsSync(s)) continue;
  mkdirSync(new URL(d + '/', dst), { recursive: true });
  cpSync(s, new URL(d + '/', dst), { recursive: true });
}
console.log('assets synced');
