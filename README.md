# Fonteles & Melo Advogados Associados — novo site

Repositório do novo site do escritório **Fonteles & Melo Advogados Associados** (Fortaleza – CE).

> **Fase atual: primeira versão do site** (página única), construída sobre o levantamento da marca e do site atual (https://fontelesemeloadv.com.br).

## Rodar o site

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

> No Windows, se a pasta tiver `&` no nome e o `npm run` falhar, use `node node_modules/vite/bin/vite.js` (dev) ou `node node_modules/vite/bin/vite.js build`.

## Documentação

| Documento | Conteúdo |
|---|---|
| [docs/SITE-ESTRUTURA.md](docs/SITE-ESTRUTURA.md) | **Estrutura do site, design system, efeitos e stack** |
| [docs/marca/MANUAL-DA-MARCA.md](docs/marca/MANUAL-DA-MARCA.md) | Cor, tipografia, logos, elemento das barras e tokens CSS propostos |
| [docs/conteudo/README.md](docs/conteudo/README.md) | Mapa do site atual, comparação com a Apresentação 2026 e índice dos textos |
| [docs/conteudo/home.md](docs/conteudo/home.md) | Todos os textos da home |
| [docs/conteudo/areas-de-atuacao/](docs/conteudo/areas-de-atuacao/) | As 5 páginas de área de atuação |
| [docs/conteudo/midia/](docs/conteudo/midia/) | As 6 notícias |
| [docs/conteudo/legal/](docs/conteudo/legal/) | Política de privacidade |
| [docs/FOTOS.md](docs/FOTOS.md) | Inventário de imagens, com o que pode ou não ser reusado |
| [docs/LOCALIZACAO.md](docs/LOCALIZACAO.md) | Endereço, coordenadas, mapa e schema.org |
| [docs/dados/escritorio.json](docs/dados/escritorio.json) | Dados de contato e sócios em JSON |
| [docs/PENDENCIAS.md](docs/PENDENCIAS.md) | Divergências e perguntas para o Lucas |
| [docs/SEO-E-MIGRACAO.md](docs/SEO-E-MIGRACAO.md) | Revisão de SEO técnico, testes e plano de migração para fontelesemelo.adv.br |
| [docs/referencias/](docs/referencias/) | Apresentação Institucional 2026 (PDF + texto) |

## Estrutura

```
index.html       página do site
src/             main.js (animações), style.css (design system), assets/ (logos SVG)
public/img/      fotos otimizadas (WebP, com duotom verde nas de banco de imagens)
assets/
  logo/          logos oficiais recortados do manual (SVG, PDF, PNG 600 dpi)
  fontes/        Cormorant Garamond e Montserrat (OFL)
  site-atual/    imagens baixadas do site atual (sócios, escritório, áreas, mídia, banners, logo antigo)
docs/
  marca/         manual da marca (+ originais .pdf/.ai)
  conteudo/      textos do site atual em Markdown
  dados/         dados estruturados do escritório
  referencias/   apresentação institucional 2026
```

## Resumo rápido da marca

- **Cor:** verde `#003B28` (CMYK 95/64/86/42) + branco
- **Fontes:** Albra (títulos, comercial; substituta: Cormorant Garamond) + Montserrat (texto)
- **Símbolo:** três barras verticais de larguras crescentes; monograma F | M
- **Endereço:** BS Design Corporate Towers, Av. Des. Moreira 1300, sala 1006, Aldeota, Fortaleza – CE · `-3.7375352, -38.4993738`
