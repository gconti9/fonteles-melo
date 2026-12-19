// Gera os artigos em artigos/<slug>/index.html e a lista em artigos/index.html,
// a partir dos textos em Markdown de conteudo/artigos/<slug>.md.
// Uso: node scripts/gerar-artigos.mjs
// Para mudar um artigo, edite o .md e rode o script de novo: não edite o HTML gerado.
//
// Cabeçalho de cada .md (entre as linhas ---):
//   titulo               título completo (h1)
//   titulo_curto         título usado na trilha e nas listas
//   data                 data de publicação, AAAA-MM-DD
//   area                 slug da área em scripts/areas-dados.mjs
//   resumo               uma ou duas frases: aparece na lista, no topo do artigo e nos buscadores
//   imagem, alt          foto de public/img/ e a descrição dela (podem ficar vazios)
//   confirmar_autoria    sim | nao: marca o artigo para o escritório confirmar a autoria
//   publicado_tambem_em  endereço de outra publicação do mesmo texto (pode ficar vazio)
// No corpo, vale Markdown e HTML (ex.: <mark class="confirmar">…</mark> para o que falta confirmar).
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { AREAS } from './areas-dados.mjs';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CARTAO = 'https://fontelesemelo.adv.br/img/cartao-compartilhamento.jpg';
const fonte = resolve(raiz, 'conteudo/artigos');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dataLonga = (iso) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

function ler(arquivo) {
  const bruto = readFileSync(resolve(fonte, arquivo), 'utf8');
  const m = bruto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${arquivo}: cabeçalho --- ausente`);
  const meta = Object.fromEntries(
    m[1].split('\n').filter(Boolean).map((l) => {
      const i = l.indexOf(':');
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
  const area = AREAS.find((a) => a.slug === meta.area);
  if (!area) throw new Error(`${arquivo}: área "${meta.area}" não existe em areas-dados.mjs`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.data)) throw new Error(`${arquivo}: data deve ser AAAA-MM-DD`);
  return { ...meta, slug: arquivo.replace(/\.md$/, ''), area, corpo: marked.parse(m[2]), confirmar: meta.confirmar_autoria === 'sim' };
}

const artigos = readdirSync(fonte).filter((f) => f.endsWith('.md')).map(ler).sort((a, b) => b.data.localeCompare(a.data));

const cabeca = ({ titulo, descricao, ogTitulo, tipo = 'website', extra = '' }) => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- GERADO por scripts/gerar-artigos.mjs a partir de conteudo/artigos/: edite o .md, não este arquivo -->
  <title>${titulo}</title>
  <meta name="description" content="${esc(descricao)}" />
  <!-- RASCUNHO EM REVISÃO: autoria e textos a confirmar; retirar o noindex no lançamento (docs/PENDENCIAS.md) -->
  <meta name="robots" content="noindex" />
  <meta name="theme-color" content="#061F16" />
  <meta property="og:type" content="${tipo}" />
  <meta property="og:site_name" content="Fonteles &amp; Melo Advogados Associados" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:title" content="${esc(ogTitulo)}" />
  <meta property="og:description" content="${esc(descricao)}" />
${extra}  <meta property="og:image" content="${CARTAO}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Fonteles &amp; Melo Advogados Associados: Todo problema é uma oportunidade. Advocacia cível e empresarial em Fortaleza." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${CARTAO}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</head>`;

const cartao = (a, nivel = 'h3') => `        <li class="artigo-card">
          <a href="/artigos/${a.slug}/">
            <figure class="artigo-card__foto${a.imagem ? '' : ' artigo-card__foto--vazia'}">${a.imagem ? `<img src="/img/${a.imagem}" alt="" loading="lazy" decoding="async" />` : '<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>'}</figure>
            <p class="artigo-card__meta">${esc(a.area.nome)} · <time datetime="${a.data}">${dataLonga(a.data)}</time></p>
            <${nivel} class="artigo-card__titulo">${esc(a.titulo_curto || a.titulo)}</${nivel}>
            <p class="artigo-card__resumo">${esc(a.resumo)}</p>
          </a>
        </li>`;

function paginaArtigo(a) {
  const outros = artigos.filter((o) => o.slug !== a.slug).slice(0, 3);
  const aviso = a.confirmar
    ? `<p><mark class="confirmar">A confirmar: autoria do texto${a.publicado_tambem_em ? ', que também está publicado no Migalhas' : ''}. Só publicar se for do escritório ou com autorização do autor.</mark></p>`
    : '';
  const tambem = a.publicado_tambem_em
    ? `<p class="artigo__nota">Também publicado no <a href="${esc(a.publicado_tambem_em)}" target="_blank" rel="noopener">Migalhas</a>.</p>`
    : '';
  return `${cabeca({
    titulo: `${esc(a.titulo_curto || a.titulo)} | Fonteles &amp; Melo`,
    descricao: a.resumo,
    ogTitulo: a.titulo,
    tipo: 'article',
    extra: `  <meta property="article:published_time" content="${a.data}" />\n`,
  })}
<body class="pagina">
  <!--#parcial topo-->

  <main id="conteudo-principal">
    <article class="artigo">
      <header class="artigo-head">
        <nav class="trilha" aria-label="Você está em">
          <ol>
            <li><a href="/">Início</a></li>
            <li><a href="/artigos/">Artigos</a></li>
            <li><span aria-current="page">${esc(a.titulo_curto || a.titulo)}</span></li>
          </ol>
        </nav>
        <p class="artigo-head__meta"><a href="/atuacao/${a.area.slug}/">${esc(a.area.nome)}</a> · <time datetime="${a.data}">${dataLonga(a.data)}</time></p>
        <h1 class="artigo-head__titulo">${esc(a.titulo)}</h1>
        <p class="lead">${esc(a.resumo)}</p>
      </header>
${a.imagem ? `      <figure class="frame artigo__foto"><img src="/img/${a.imagem}" alt="${esc(a.alt)}" fetchpriority="high" decoding="async" /></figure>\n` : ''}      <div class="artigo__corpo tema-branco">
        <div class="prosa">
          ${aviso}
${a.corpo.trim().replace(/^/gm, '          ')}
          ${tambem}
        </div>
        <aside class="artigo__cta" aria-labelledby="cta-titulo">
          <p class="artigo__cta-rotulo" id="cta-titulo">${esc(a.area.nome)}</p>
          <p>Cada caso tem a sua realidade. A primeira conversa é com um dos sócios.</p>
          <a class="btn btn--primary" href="/#diagnostico"><span>Agendar diagnóstico</span></a>
          <a class="link" href="/atuacao/${a.area.slug}/">Conhecer a área <span data-icon="arrow-up-right"></span></a>
        </aside>
      </div>
    </article>
${outros.length ? `
    <section class="artigos-mais tema-nevoa" aria-labelledby="mais-titulo">
      <h2 class="area-rotulo" id="mais-titulo">Outros artigos</h2>
      <ul class="artigos-lista">
${outros.map((o) => cartao(o)).join('\n')}
      </ul>
    </section>
` : ''}  </main>

  <!--#parcial rodape-->

  <script type="module" src="/src/pagina.js"></script>
</body>
</html>
`;
}

const paginaLista = () => `${cabeca({
  titulo: 'Artigos | Fonteles &amp; Melo Advogados Associados',
  descricao: 'Artigos da Fonteles & Melo sobre direito cível, família e sucessões, cobrança de dívidas e proteção de dados, em linguagem direta.',
  ogTitulo: 'Artigos | Fonteles & Melo',
})}
<body class="pagina">
  <!--#parcial topo-->

  <main id="conteudo-principal">
    <header class="legal-head">
      <nav class="trilha" aria-label="Você está em">
        <ol>
          <li><a href="/">Início</a></li>
          <li><span aria-current="page">Artigos</span></li>
        </ol>
      </nav>
      <h1 class="title">Direito, <em>sem rodeios.</em></h1>
      <p class="lead">Artigos sobre as áreas em que atuamos, em linguagem direta, para pessoas e empresas.</p>
    </header>

    <section class="artigos-indice tema-branco" aria-label="Todos os artigos">
      <ul class="artigos-lista">
${artigos.map((a) => cartao(a, 'h2')).join('\n')}
      </ul>
    </section>
  </main>

  <!--#parcial rodape-->

  <script type="module" src="/src/pagina.js"></script>
</body>
</html>
`;

for (const a of artigos) {
  const destino = resolve(raiz, 'artigos', a.slug, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, paginaArtigo(a));
  console.log('gerado:', `/artigos/${a.slug}/`);
}
writeFileSync(resolve(raiz, 'artigos/index.html'), paginaLista());
console.log('gerado: /artigos/');
