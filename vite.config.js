import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Site com mais de uma página: cada HTML vira uma entrada do build.
// /politica-de-privacidade/ é servida a partir de politica-de-privacidade/index.html.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacidade: resolve(import.meta.dirname, 'politica-de-privacidade/index.html'),
      },
    },
  },
});
