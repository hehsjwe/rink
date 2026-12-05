import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
// The S3 world (walls, records, materials, atmosphere) is single-source in ../s3-slice/src and imported through @s3.
// three must resolve to ONE copy (this package's), or instanceof checks and shader chunks split between two builds.
const three = fileURLToPath(new URL('./node_modules/three', import.meta.url));
export default defineConfig({
  base: './',
  resolve: { alias: [{ find: '@s3', replacement: fileURLToPath(new URL('../s3-slice/src', import.meta.url)) }, { find: /^three$/, replacement: three + '/build/three.module.js' }, { find: /^three\/(.*)$/, replacement: three + '/$1' }], dedupe: ['three'] },
  server: { fs: { allow: ['..'] } },
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
});
