# Estrutura do novo site e design system

## Leitura do projeto

**Site institucional de escritório boutique**, para empresários, síndicos e famílias de Fortaleza. Linguagem editorial e de luxo discreto, construída só com o que a marca já tem: um verde, a serifa clássica, a Montserrat espaçada e as três barras.

| Parâmetro | Valor | Por quê |
|---|---|---|
| Variação de layout | 7 / 10 | assimetria editorial, sem virar "agência experimental" |
| Intensidade de movimento | 6 / 10 | movimento presente e lento, transmite cuidado; nada chamativo |
| Densidade | 3 / 10 | muito respiro, tipografia grande, pouco texto por tela |

## Ordem das seções (página única)

| # | Seção | Âncora | Layout | Conteúdo-base |
|---|---|---|---|---|
| 1 | **Hero** | `#inicio` | vídeo de fundo em tela cheia (Lucas no podcast) no verde da marca, sob véu escuro; título em 2 linhas | "Todo problema é uma oportunidade." (missão da apresentação 2026) |
| 2 | **Manifesto** | `#manifesto` | texto-manifesto centralizado em serifa grande que "acende" palavra por palavra no scroll + 3 valores | apresentação 2026: origem, propósito, valores |
| 3 | **Atuações** | `#atuacao` | índice editorial: 7 linhas grandes; no desktop, a foto da área segue o cursor; no mobile, acordeão | 7 áreas da apresentação 2026 |
| 3b | **Presença nacional** | `#presenca` | mapa do Brasil em SVG (escuro): 8 estados em verde, números, rotas pontilhadas saindo de Fortaleza; lista dos estados ao lado; passar o mouse ou tocar mostra as frentes daquele estado | Apresentação 2026 (8 estados); frentes por estado **provisórias** |
| 4 | **Projetos e clientes** | `#projetos` | destaque do projeto LGPD Explica + faixa contínua (marquee) com os setores atendidos | apresentação 2026 + notícia LGPD Explica |
| 5 | **Processo de atendimento** | `#processo` | rolagem horizontal fixada (desktop) com 5 etapas; vertical no mobile | escrito para o site, a validar com o Lucas |
| 6 | **Sócios** | `#socios` | dois retratos emoldurados (passe-partout) em alturas desencontradas, com parallax e revelação de cor | sócios do site atual |
| 7 | **Conteúdo (blog)** | `#conteudo` | 1 destaque grande + 2 menores | 3 artigos próprios do site atual |
| 8 | **Encerramento + rodapé** | `#contato` | frase de compromisso em tela cheia sobre a orla, CTA, rodapé com endereço e mapa | "Confiança, transparência e resultados." |
| 9 | **Diagnóstico** | `#diagnostico` | faixa em verde da marca de ponta a ponta (única troca de tom da página): chamada + formulário que abre o WhatsApp com a mensagem pronta | dados de contato |

Uma única chamada principal no site inteiro: **"Agendar diagnóstico"** (menu, hero, encerramento e o formulário, que fecha a página).

## Design system

### Cor
Verde + branco, como no manual. A página alterna seções escuras (impacto) e claras (leitura):

| Seção | Tema |
|---|---|
| Hero (vídeo) | escuro |
| Manifesto, Atuações | branco `#FAFBF9` |
| Projetos | verde-claro `#E4ECE7` |
| Processo | escuro / verde da marca |
| Sócios | branco |
| Conteúdo | verde-claro |
| Encerramento, Formulário, Rodapé | escuro / verde da marca |

Como funciona: os componentes só usam tokens. A classe `tema-branco` ou `tema-nevoa` na `<section>` troca os tokens (a "tinta" `--nevoa` vira o verde `#003B28`, o "papel" `--verde` vira o claro), então textos, linhas, botões, molduras e cortinas se ajustam sozinhos. O fundo vai de ponta a ponta com `border-image`, sem recortar a foto que segue o cursor. O menu continua escuro em toda a página.

| Token (tema escuro) | Valor | Uso |
|---|---|---|
| `--verde-noite` | `#061F16` | fundo base |
| `--verde` | `#003B28` | cor oficial: blocos, faixas, barras |
| `--verde-2` | `#0B2E22` | superfícies elevadas, campos |
| `--nevoa` | `#E4ECE7` | texto principal e botão primário |
| `--nevoa-70` | `rgb(228 236 231 / .7)` | texto secundário |
| `--linha` | `rgb(228 236 231 / .14)` | divisórias |

Contraste: `#E4ECE7` sobre `#061F16` ≈ 14:1; `#003B28` sobre `#FAFBF9` ≈ 12:1; texto secundário nos temas claros ≥ 4,5:1.

### Tipografia
- **Display:** Cormorant Garamond 500 (substitui a Albra até haver licença de webfont; troca em `--font-display`). Ênfase em *itálico da mesma família*.
- **Texto:** Montserrat (variável, 300 a 500).
- **Assinatura:** Montserrat 400, caixa-alta, `letter-spacing: .32em`, igual ao "Advogados Associados" do logo.
- Escala fluida: display `clamp(3.4rem, 9vw, 10rem)`, títulos de seção `clamp(2.6rem, 6vw, 6.5rem)`, corpo `1.0625rem`.

### Forma
- **Cantos retos em tudo** (raio 0), coerente com as barras e com a sobriedade jurídica.
- As **três barras** (proporção 1 : 2,2 : 3,1) são o grafismo-assinatura: abertura do site, divisores de seção e marcador do processo.

### Fotos e molduras
- **Tratamento** (`scripts/tratar-fotos.py`): cada foto real do escritório e dos sócios sai em duas versões com o mesmo enquadramento:
  `nome.webp` (cor tratada: 20% menos saturação, sombras puxadas para o verde da marca, pretos levantados, vinheta) e
  `nome-duo.webp` (duotom verde-noite para névoa). Rodar o script de novo ao receber fotos novas.
- **Revelação**: a foto aparece no duotom e ganha cor conforme entra na tela (no hero, logo após a abertura). É só uma troca de opacidade entre as duas versões, sem filtro em tempo real.
- **Moldura passe-partout** (`.frame`): margem em `--verde-2`, contorno externo e filete interno. Usada nos retratos, no destaque do blog e na foto que segue o cursor nas atuações.
- **Moldura deslocada**: um contorno fino atrás da foto, deslocado alguns pixels (hero e LGPD Explica). No hero ele se move em outro plano com o mouse.
- **Grão de filme**: camada fixa de ruído a 7% sobre a página inteira (não repinta na rolagem; some com movimento reduzido).
- Imagens de banco (áreas e blog) ficam só no duotom: elas não "revelam" porque não são fotos próprias.

### Vídeo do hero
- Fonte: gravação do podcast (1280×720, 15 s), sem áudio.
- Tratamento no próprio arquivo (ffmpeg): preto e branco mapeado para o verde da marca, com os claros limitados, para o vídeo ficar atrás do texto.
  `hue=s=0,curves=r='0/0.02 0.5/0.06 1/0.60':g='0/0.10 0.5/0.27 1/0.70':b='0/0.07 0.5/0.19 1/0.64'`
- Formatos: `public/video/hero.webm` (AV1, ~250 KB) para navegadores atuais e `hero.mp4` (H.264, ~600 KB) como alternativa; `hero-poster.webp` aparece antes de carregar e com movimento reduzido.
- Comandos: AV1 `-c:v libsvtav1 -crf 42 -preset 5 -g 96`; H.264 `-c:v libx264 -crf 27 -preset slow -tune film -movflags +faststart`; ambos `-an`.
- O vídeo só toca com a hero na tela e para com `prefers-reduced-motion`.

### Movimento (otimizado para 60 Hz)
- Só `transform` e `opacity` são animados. Nada de `top/left/width/height`, filtros ou sombras animadas.
- Rolagem suave com **Lenis**, sincronizada ao relógio do **GSAP** (um único `requestAnimationFrame` para tudo).
- Nenhum `addEventListener('scroll')`: tudo via ScrollTrigger.
- `will-change` só nos elementos que se movem continuamente.
- Imagens com `width/height` declarados (sem salto de layout), `loading="lazy"` fora da primeira dobra, hero com `fetchpriority="high"`.
- `prefers-reduced-motion`: sem abertura, sem rolagem suave, sem parallax; conteúdo aparece direto.

| Efeito | Onde | Motivo |
|---|---|---|
| Abertura com as três barras | entrada do site (só na 1ª visita da sessão) | apresenta a marca |
| Cortina em três tiras (proporção das barras) | todas as fotos | a marca abre cada imagem |
| Revelação duotom → cor | hero, processo, sócios | foco: a foto "ganha nitidez" quando é olhada (clareza, transparência) |
| Foto e moldura em planos diferentes | hero (só mouse) | profundidade |
| Faixa de setores que acelera com a rolagem | projetos | responde ao gesto do usuário |
| Linha de progresso | processo (desktop) | mostra em que etapa a pessoa está |
| Estados acendem em sequência, rotas saem de Fortaleza, números pousam | presença (mapa) | mostra o alcance a partir da sede |
| Paisagem que se abre como janela | encerramento | fecha a página com amplitude |
| Menu com View Transitions API | menu mobile (navegadores compatíveis) | troca de cena nativa |
| Linhas do título subindo por trás de máscara | hero, títulos de seção | hierarquia, ritmo editorial |
| Palavras acendendo no scroll | manifesto | leitura guiada, o texto é a peça |
| Foto emoldurada que segue e inclina com o cursor | atuações (desktop) | mostra a área sem poluir a lista |
| Rolagem horizontal fixada | processo | narrativa em etapas |
| Parallax leve | retratos, encerramento | profundidade, sensação de "boutique" |
| Botões magnéticos | CTAs (só mouse) | resposta tátil |
| Menu some ao descer e volta ao subir | navegação | foco no conteúdo |

## Stack

- **Vite** + HTML/CSS/JS puro (sem framework: menos JS, mais fluidez)
- **GSAP 3.15** (ScrollTrigger, SplitText, quickTo/quickSetter) + **Lenis**
- APIs nativas modernas: View Transitions, `scrollbar-color`, `color-scheme`; tratamento de imagem em Python (NumPy + Pillow)
- Fontes auto-hospedadas via **Fontsource**
- Ícones **Phosphor** (peso light)

```
index.html          página
src/main.js         animações e interações
src/style.css       design system + layout
src/assets/         logos SVG (currentColor)
public/img/         fotos otimizadas em WebP (nome.webp cor tratada, nome-duo.webp duotom)
scripts/            tratar-fotos.py
```

Comandos: `npm install` · `npm run dev` · `npm run build`

## Textos novos a validar

Escritos para o site a partir da apresentação 2026 (não existem no site atual):
- Subtítulo do hero e as 5 etapas do processo de atendimento (promessas de presença: conversa com sócio, atualização a cada movimentação).
- Texto do destaque "LGPD Explica" (confirmar se o projeto é do escritório).
- Imagens das áreas de atuação ainda são as de banco do site atual: trocar por fotos próprias.

## Mapa de presença

- `src/assets/mapa-brasil.svg`: gerado a partir do GeoJSON dos estados (click_that_hood, dados IBGE), simplificado com mapshaper (4%) e projetado em Mercator com d3-geo. Camadas: `mapa__ufs` (todos os estados), `mapa__ativos` (os 8 estados, com `data-uf`), `mapa__rotas` (curvas de Fortaleza a cada estado), `mapa__pins` (números) e `mapa__sede`.
- Gerar de novo: comandos no topo de `scripts/gerar-mapa.mjs`.
- Frentes por estado ficam em `FRENTES`, em `src/main.js`. Para mudar a lista de estados, mudar `order` no script, os botões em `index.html` e `FRENTES`.

## Cartão de compartilhamento

- `public/img/cartao-compartilhamento.jpg` (1200×630, JPG): imagem que aparece ao compartilhar o link no WhatsApp, LinkedIn, Facebook e X. Ligada pelas tags `og:image` e `twitter:image` da página inicial e da política de privacidade.
- As tags usam o endereço completo em `https://fontelesemelo.adv.br/`, porque essas redes não aceitam caminho relativo. Se o domínio principal mudar, trocar o endereço nas duas páginas.
- Gerar de novo (após mudar frase, foto ou logo): `node scripts/gerar-cartao.mjs`. Usa as fontes do site, `src/assets/logo-horizontal.svg` e `public/img/hero-predio.webp`.

## Páginas internas

- `politica-de-privacidade/index.html` → `/politica-de-privacidade/`. Usa `src/pagina.js` (fontes, estilo, logos, ícones e menu, sem rolagem suave nem animações) e as classes `.legal*` de `src/style.css`.
- **Partes compartilhadas:** cabeçalho, menu e rodapé das páginas internas ficam em `src/parciais/topo.html` e `src/parciais/rodape.html`. No HTML, `<!--#parcial topo-->` e `<!--#parcial rodape-->` são trocados pelo conteúdo no build (plugin em `vite.config.js`), e o link da página atual recebe `aria-current="page"`. A home ainda tem o rodapé próprio, igual ao parcial: ao mudar um, mudar o outro.
- `vite.config.js` lista cada HTML como entrada do build; as páginas em `atuacao/*/` entram sozinhas.
- `mark.confirmar` destaca em amarelo o que falta confirmar num rascunho; não deve ir ao ar.

## Páginas de área de atuação

- 7 páginas em `/atuacao/<área>/`: `direito-civel`, `familia-e-sucessoes`, `direito-empresarial`, `direito-imobiliario`, `execucao-de-dividas`, `assessoria-juridica-continua`, `protecao-de-dados`.
- **Não editar o HTML delas.** Os textos ficam em `scripts/areas-dados.mjs` e as páginas são geradas por `node scripts/gerar-areas.mjs`. O modelo (estrutura e seções) está no próprio gerador; os estilos são as classes `.area-*` de `src/style.css`.
- Seções: abertura com foto e botões (diagnóstico e WhatsApp com mensagem da área), "Como atuamos", "O que fazemos", bloco extra opcional (método da Assessoria Contínua), "Presentes em cada etapa" e "Quem cuida do seu caso" (mesmos textos da home), chamada final e links para as outras áreas.
- Na home, cada área do acordeão tem o link "Conhecer a área". Fechada, a descrição fica `inert`, para o link não receber foco escondido.
- Estão com `noindex` até o lançamento; os textos aguardam aprovação dos sócios (`docs/PENDENCIAS.md`).

## Artigos

- Lista em `/artigos/` e cada artigo em `/artigos/<slug>/`, com o mesmo slug do site antigo.
- **Não editar o HTML.** Cada artigo é um arquivo Markdown em `conteudo/artigos/<slug>.md`, com um cabeçalho (título, data, área, resumo, imagem, autoria a confirmar, outra publicação). As instruções dos campos estão no topo de `scripts/gerar-artigos.mjs`. Depois de editar ou criar um `.md`, rodar `node scripts/gerar-artigos.mjs`.
- O artigo mostra a área (com link para a página dela), a data, o resumo, a foto, o texto e uma caixa lateral com "Agendar diagnóstico"; no fim, até 3 outros artigos.
- Artigo sem foto usa o grafismo das três barras na lista.
- Na home, os 3 destaques do blog, o "Conhecer o projeto" do LGPD Explica e o link "Todos os artigos" apontam para as páginas novas.
- Estão com `noindex` até o lançamento; autoria e revisão jurídica em `docs/PENDENCIAS.md`.
- Os textos originais extraídos do site antigo continuam em `docs/conteudo/midia/`, para comparação.
