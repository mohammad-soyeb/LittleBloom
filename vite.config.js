import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages project site: https://USERNAME.github.io/LittleBloom/
  // Keep local development at the root URL.
  base: process.env.GITHUB_ACTIONS ? '/LittleBloom/' : '/',
  server: {
    allowedHosts: true,
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
  build: { outDir: 'dist' },
});
