import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: '0.0.0.0' },
  build: {
    // main.js usa top-level await para carregar os modelos GLB.
    // ES2022 suporta top-level await sem o erro de transformação do esbuild.
    target: 'es2022'
  }
});
