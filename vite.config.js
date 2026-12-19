import { resolve } from 'node:path';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { defineConfig } from 'vite';

const raiz = import.meta.dirname;

// Site com mais de uma página: cada HTML vira uma entrada do build.
// /politica-de-privacidade/ é servida a partir de politica-de-privacidade/index.html,
// e cada área de atuação a partir de atuacao/<área>/index.html (geradas por scripts/gerar-areas.mjs).
const areas = existsSync(resolve(raiz, 'atuacao'))
  ? readdirSync(resolve(raiz, 'atuacao'), { withFileTypes: true })
      .filter((d) => d.isDirectory() && existsSync(resolve(raiz, 'atuacao', d.name, 'index.html')))
      .map((d) => d.name)
  : [];

// Partes repetidas das páginas internas (cabeçalho, menu e rodapé) ficam em src/parciais/.
// No HTML, <!--#parcial topo--> é trocado pelo conteúdo de src/parciais/topo.html.
// O link da página atual recebe aria-current="page".
const parciais = () => ({
  name: 'fm-parciais',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const url = ctx.path.replace(/index\.html$/, '');
      return html.replace(/<!--#parcial ([a-z-]+)-->/g, (_, nome) =>
        readFileSync(resolve(raiz, 'src/parciais', `${nome}.html`), 'utf8')
          .trimEnd()
          .replaceAll(`href="${url}"`, `href="${url}" aria-current="page"`),
      );
    },
  },
});

export default defineConfig({
  plugins: [parciais()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(raiz, 'index.html'),
        privacidade: resolve(raiz, 'politica-de-privacidade/index.html'),
        ...Object.fromEntries(areas.map((a) => [`area-${a}`, resolve(raiz, 'atuacao', a, 'index.html')])),
      },
    },
  },
});
