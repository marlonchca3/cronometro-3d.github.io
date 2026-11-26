import { defineConfig } from 'vite';

export default defineConfig(({}) => ({
  base: './', // GitHub Pages project path
  build: {
    outDir: 'dist',
  }
}));
