// Gera as páginas de área de atuação em atuacao/<slug>/index.html a partir de scripts/areas-dados.mjs.
// Uso: node scripts/gerar-areas.mjs
// As páginas geradas são arquivos comuns do site (entram no build pelo vite.config.js).
// Para mudar um texto, edite areas-dados.mjs e rode o script de novo: não edite o HTML gerado.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AREAS } from './areas-dados.mjs';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WHATSAPP = '558530222191'; // o mesmo de src/main.js
const CARTAO = 'https://fontelesemelo.adv.br/img/cartao-compartilhamento.jpg';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// *trecho* → <em>trecho</em> (depois de escapar o resto)
const enfase = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const num = (i) => String(i + 1).padStart(2, '0');

// mesmas etapas da seção "Presentes em cada etapa" da página inicial
const ETAPAS = [
  ['Escuta', 'Primeira conversa com um dos sócios, sem pressa, para entender o contexto e o que está em jogo.'],
  ['Diagnóstico', 'Análise do caso e dos documentos, com riscos e caminhos explicados em linguagem clara.'],
  ['Estratégia', 'Um plano de ação com prazos, custos e expectativas realistas, definido junto com você.'],
  ['Execução', 'Atuação judicial ou extrajudicial com a mesma equipe que conhece o seu caso desde o início.'],
  ['Acompanhamento', 'Você é informado a cada movimentação relevante e tem canal direto com o escritório.'],
];

// mesmos textos da seção "Quem cuida do seu caso" da página inicial
const SOCIOS = [
  { nome: 'Lucas Melo', foto: 'socio-lucas.webp', papel: 'Sócio · Cível, Empresarial e Proteção de Dados', linkedin: 'https://www.linkedin.com/in/o-lucasmelo' },
  { nome: 'Diego Fonteles', foto: 'socio-diego.webp', papel: 'Sócio · Trabalhista e Direito Público', linkedin: 'https://www.linkedin.com/in/diegofonteles' },
];

const TAMANHOS = {
  'area-civel.webp': [800, 534], 'area-familia.webp': [800, 533], 'area-empresarial.webp': [750, 430],
  'area-imobiliario.webp': [800, 537], 'area-execucao.webp': [800, 533], 'area-lgpd.webp': [800, 419],
  'sala-reunioes.webp': [680, 453],
};

function pagina(a) {
  const [w, h] = TAMANHOS[a.imagem];
  const titulo = `${a.nome} | Fonteles &amp; Melo Advogados Associados`;
  const zap = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá! Gostaria de falar sobre ${a.nome}.`)}`;
  const outras = AREAS.filter((o) => o.slug !== a.slug);

  const extra = a.extra
    ? `
    <section class="area-extra" aria-labelledby="extra-titulo">
      <header class="area-extra__head">
        <h2 class="title title--sm" id="extra-titulo">${enfase(a.extra.titulo)}</h2>
        ${a.extra.lead ? `<p class="lead">${esc(a.extra.lead)}</p>` : ''}
      </header>
      <ol class="area-metodo">
${a.extra.itens.map((it, i) => `        <li><span class="area-metodo__num" aria-hidden="true">${num(i)}</span><h3>${esc(it.titulo)}</h3>${it.texto ? `<p>${esc(it.texto)}</p>` : ''}</li>`).join('\n')}
      </ol>
    </section>
`
    : '';

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- GERADO por scripts/gerar-areas.mjs a partir de scripts/areas-dados.mjs: edite os dados, não este arquivo -->
  <title>${titulo}</title>
  <meta name="description" content="${esc(a.descricao)}" />
  <!-- RASCUNHO EM REVISÃO: textos a aprovar pelos sócios; retirar o noindex no lançamento (docs/PENDENCIAS.md) -->
  <meta name="robots" content="noindex" />
  <meta name="theme-color" content="#061F16" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Fonteles &amp; Melo Advogados Associados" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:title" content="${esc(a.nome)} | Fonteles &amp; Melo" />
  <meta property="og:description" content="${esc(a.descricao)}" />
  <meta property="og:image" content="${CARTAO}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Fonteles &amp; Melo Advogados Associados: Todo problema é uma oportunidade. Advocacia cível e empresarial em Fortaleza." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${CARTAO}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</head>
<body class="pagina">
  <!--#parcial topo-->

  <main id="conteudo-principal">
    <header class="area-head">
      <div class="area-head__texto">
        <nav class="trilha" aria-label="Você está em">
          <ol>
            <li><a href="/">Início</a></li>
            <li><a href="/#atuacao">Atuação</a></li>
            <li><span aria-current="page">${esc(a.nome)}</span></li>
          </ol>
        </nav>
        <h1 class="title">${enfase(a.titulo)}</h1>
        <p class="lead">${esc(a.chamada)}</p>
        <div class="area-head__ctas">
          <a class="btn btn--primary" href="/#diagnostico"><span>Agendar diagnóstico</span></a>
          <a class="btn btn--ghost" href="${esc(zap)}" target="_blank" rel="noopener"><span>Conversar pelo WhatsApp</span></a>
        </div>
      </div>
      <figure class="frame area-head__foto">
        <img src="/img/${a.imagem}" width="${w}" height="${h}" alt="${esc(a.alt)}" fetchpriority="high" decoding="async" />
      </figure>
    </header>

    <section class="area-sobre tema-branco" aria-labelledby="sobre-titulo">
      <div class="area-sobre__intro">
        <h2 class="title title--sm" id="sobre-titulo">Como <em>atuamos</em></h2>
        <div class="area-sobre__texto">
${a.intro.map((p) => `          <p>${esc(p)}</p>`).join('\n')}
        </div>
      </div>
      <h2 class="area-rotulo" id="servicos-titulo">O que fazemos</h2>
      <ul class="area-servicos" aria-labelledby="servicos-titulo">
${a.servicos.map((s, i) => `        <li><span class="area-servicos__num" aria-hidden="true">${num(i)}</span><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></li>`).join('\n')}
      </ul>
    </section>
${extra}
    <section class="area-etapas tema-nevoa" aria-labelledby="etapas-titulo">
      <header class="area-etapas__head">
        <h2 class="title title--sm" id="etapas-titulo">Presentes em <em>cada etapa</em></h2>
        <p class="lead">Você conversa com quem cuida do seu caso. Do primeiro contato ao último ato.</p>
      </header>
      <ol class="area-etapas__lista">
${ETAPAS.map(([t, d], i) => `        <li><span class="area-etapas__num" aria-hidden="true">${num(i)}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n')}
      </ol>
    </section>

    <section class="area-socios tema-branco" aria-labelledby="socios-titulo">
      <h2 class="title title--sm" id="socios-titulo">Quem cuida <em>do seu caso</em></h2>
      <div class="area-socios__grid">
${SOCIOS.map((s) => `        <article class="area-socio">
          <figure class="frame area-socio__foto"><img src="/img/${s.foto}" width="864" height="1152" alt="Retrato de ${s.nome}, sócio" loading="lazy" decoding="async" /></figure>
          <div>
            <h3>${s.nome}</h3>
            <p>${esc(s.papel)}</p>
            <a class="link" href="${s.linkedin}" target="_blank" rel="noopener">LinkedIn <span data-icon="arrow-up-right"></span></a>
          </div>
        </article>`).join('\n')}
      </div>
    </section>

    <section class="area-cta" aria-labelledby="cta-titulo">
      <h2 class="title" id="cta-titulo">Vamos conversar <em>sobre o seu caso?</em></h2>
      <p class="lead">A primeira conversa é com um dos sócios, para entender o que está em jogo e indicar os caminhos possíveis.</p>
      <div class="area-head__ctas">
        <a class="btn btn--primary" href="/#diagnostico"><span>Agendar diagnóstico</span></a>
        <a class="btn btn--ghost" href="${esc(zap)}" target="_blank" rel="noopener"><span>Conversar pelo WhatsApp</span></a>
      </div>
    </section>

    <nav class="area-outras tema-branco" aria-labelledby="outras-titulo">
      <h2 class="area-rotulo" id="outras-titulo">Outras áreas de atuação</h2>
      <ul>
${outras.map((o) => `        <li><a href="/atuacao/${o.slug}/"><span>${esc(o.nome)}</span><span data-icon="arrow-up-right"></span></a></li>`).join('\n')}
      </ul>
    </nav>
  </main>

  <!--#parcial rodape-->

  <script type="module" src="/src/pagina.js"></script>
</body>
</html>
`;
}

for (const a of AREAS) {
  const destino = resolve(raiz, 'atuacao', a.slug, 'index.html');
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, pagina(a));
  console.log('gerada:', `/atuacao/${a.slug}/`);
}
