# Manual da marca — Fonteles & Melo Advogados Associados

Fonte: `originais/manual-fm.pdf` (1 página, 694 × 353 pt) e `originais/manual-fm.ai`, com o arquivo de elementos `originais/elementos-e-logo-fm.ai`.

![Manual da marca](manual-da-marca.png)

O manual oficial é curto: uma página com a tipografia, as três assinaturas e o elemento de barras. Todo o resto (paleta de apoio, espaçamentos, uso fotográfico) não está definido e será decidido no projeto do site (ver [pendências](../PENDENCIAS.md)).

---

## 1. Cor

A marca tem **uma cor só**: um verde-escuro profundo, usado com branco.

| Uso | Valor | Origem |
|---|---|---|
| **CMYK (oficial, impressão)** | C 94,6 · M 64,1 · Y 86,3 · K 42,3 | valor nativo do manual (`.pdf` e `.ai`) |
| **RGB/HEX (oficial, tela)** | **`#003B28`** — rgb(0, 59, 40) | valor nativo, em RGB, do arquivo de elementos (`elementos-e-logo-fm.ai`) |
| HEX derivado do CMYK | `#0F3D2F` / `#183E2E` | conversão do CMYK pelo perfil ICC de cada arquivo |
| HEX usado na apresentação 2026 | `#123B2B` | `apresentacao_institucional.html` |
| Branco | `#FFFFFF` | textos sobre o verde no manual |

**Decisão proposta para o site:** usar `#003B28` como verde principal, pois é o único valor definido em RGB pelo próprio designer. As variações `#0F3D2F`, `#183E2E` e `#123B2B` são todas o mesmo verde convertido de formas diferentes; ficam visualmente indistinguíveis.

### Cores de apoio (não oficiais — vindas da apresentação 2026)

A apresentação institucional de 2026 já ampliou a paleta. Servem de ponto de partida, a validar:

| Função | HEX |
|---|---|
| Verde mais escuro (fundos profundos) | `#0C2A1F` |
| Verde-claro (fundos suaves) | `#E4ECE7` |
| Texto quase preto | `#1E2320` |
| Cinza de texto secundário | `#757070` |
| Cinza de linhas e divisórias | `#D0CECE` |

---

## 2. Tipografia

| Papel | Fonte do manual | Uso no manual | Licença / disponibilidade |
|---|---|---|---|
| **Títulos / logotipo** | **Albra Regular** (serifa de alto contraste) | nome "Fonteles & Melo", "Tipografia:" | **Fonte comercial.** Não está nos arquivos recebidos; precisa de licença de webfont para usar no site. |
| **Texto / apoio** | **Montserrat Regular** (e Bold no título "Tipografia:") | "Advogados Associados", textos | Gratuita (Google Fonts, licença OFL). |

**Substituta já em uso:** a apresentação 2026 trocou a Albra pela **Cormorant Garamond** (gratuita, OFL), que tem o mesmo espírito de serifa clássica e alto contraste. Os arquivos estão em [`assets/fontes/`](../../assets/fontes/):

- `CormorantGaramond-500.ttf`, `-500Italic.ttf`, `-400Italic.ttf`
- `Montserrat-300.ttf`, `-400.ttf`, `-600.ttf`

Características visíveis do logotipo:
- "FONTELES & MELO" em **versalete** (iniciais F e M maiores, demais letras em caixa-alta menor).
- "Advogados Associados" em Montserrat leve, com **espaçamento entre letras muito aberto** (≈ 0,4–0,5 em).

---

## 3. Assinaturas (logos)

Os recortes vetoriais foram exportados do manual e estão em [`assets/logo/`](../../assets/logo/) em SVG, PDF e PNG (600 dpi, fundo transparente).

| Versão | Arquivo | Descrição |
|---|---|---|
| **Horizontal** (principal) | `logo-horizontal.*` | três barras verticais à esquerda + "FONTELES & MELO" + "Advogados Associados" |
| **Monograma** | `logo-monograma.*` | "F \| M" com barra vertical entre as letras + "Advogados Associados" |
| **Símbolo / elemento** | `elemento-barras.*` | três barras verticais de larguras crescentes (fina, média, grossa) |

![Logo horizontal](../../assets/logo/logo-horizontal.png)

<img src="../../assets/logo/logo-monograma.png" width="220"> <img src="../../assets/logo/elemento-barras.png" width="60">

> Os SVGs foram limpos (só o logo, 17 a 26 KB). Versões com `currentColor` para o site ficam em `src/assets/`, permitindo logo claro sobre o verde. O manual não traz versão **negativa (branca)** oficial nem área de proteção.

---

## 4. Elemento gráfico: as barras

O arquivo `elementos-e-logo-fm.ai` (prancheta 1920 × 1080, verde `#003B28`) mostra como as barras são usadas como **grafismo de layout**:

![Elementos](elementos-e-logo.png)

- Um **bloco retangular** verde encostado na borda direita, no alto (126 × 185 px na prancheta 1920 × 1080).
- **Três barras verticais** encostadas na borda direita, embaixo, de larguras crescentes em direção à borda: **≈ 11,6 px · 25,7 px · 36,4 px**, com vãos de ≈ 23 px e 22 px, altura ≈ 483 px.

Proporção das barras (fina : média : grossa) ≈ **1 : 2,2 : 3,1**. Bom recurso para divisores de seção, cabeçalhos e o favicon.

---

## 5. Tokens prontos para o site (proposta)

```css
:root {
  /* Cor */
  --fm-verde: #003B28;         /* oficial */
  --fm-verde-profundo: #0C2A1F;
  --fm-verde-claro: #E4ECE7;
  --fm-branco: #FFFFFF;
  --fm-texto: #1E2320;
  --fm-texto-2: #757070;
  --fm-linha: #D0CECE;

  /* Tipografia */
  --fm-fonte-titulo: "Albra", "Cormorant Garamond", Georgia, serif;
  --fm-fonte-texto: "Montserrat", system-ui, sans-serif;
  --fm-tracking-assinatura: 0.45em; /* "Advogados Associados" */
}
```

## 6. Tom visual (leitura do material)

Sóbrio, clássico e institucional: muito espaço em branco, um único verde, serifa elegante nos títulos e sans-serif fina e espaçada no apoio. Nada de gradientes, sombras ou cores extras no manual.
