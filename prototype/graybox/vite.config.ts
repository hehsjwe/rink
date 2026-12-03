import { defineConfig } from 'vite';
// Relative base so the built bundle runs from any static host or a private review page.
export default defineConfig({ base: './', build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 } });
