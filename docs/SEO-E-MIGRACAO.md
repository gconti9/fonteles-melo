# SEO técnico e plano de migração de domínio

Revisão de 19/12/2026, feita sobre o `main` (commit `292ec6f`) e a política de privacidade em rascunho (`ea6f2b0`).
Nada aqui foi publicado: as mudanças estão no ambiente de trabalho para revisão.

## 1. Situação atual (fatos verificados)

| Item | Estado |
|---|---|
| Domínio indexado no Google | `fontelesemeloadv.com.br` (site antigo, WordPress + Elementor + Yoast) |
| Site novo | Vercel, produção em `fonteles-melo.vercel.app`; `fontelesemelo.adv.br` e `www` adicionados no Vercel, ainda com "Invalid Configuration" (DNS pendente no Registro.br) |
| PageSpeed móvel da prévia (informado pelo usuário) | Desempenho 99 · Acessibilidade 92 · Práticas 100 · SEO 100 · sem dados reais de usuários (CrUX) |
| `canonical`, `robots.txt`, `sitemap.xml`, redirects | Não existem no site novo. **Mantidos assim de propósito** até a decisão de lançamento |
| Política de privacidade nova | `/politica-de-privacidade/`, com `noindex` enquanto for rascunho |

## 2. Mudanças desta revisão

| # | Mudança | Arquivo | Por quê |
|---|---|---|---|
| 1 | Manifesto ("Quem somos"): o texto animado sai da árvore de acessibilidade (`aria-hidden`) e uma cópia `sr-only` com o texto inteiro é criada no momento da animação | `src/main.js` | O SplitText colocava `aria-label` no `<p>`, atributo proibido nesse elemento (falha `aria-prohibited-attr`). Com a cópia, o leitor de tela lê a frase inteira, e não palavra por palavra. Sem JS ou com movimento reduzido nada é duplicado: o texto fica como está |
| 2 | Manifesto: as palavras partem de opacidade **0,6** (antes 0,14) | `src/main.js` | Em 0,14 o contraste era 1,3:1 (falha `color-contrast`). Em 0,6 é 3,8:1, acima dos 3:1 exigidos para texto grande (o manifesto tem 32 px ou mais). O efeito de "acender" continua |
| 3 | Logo do rodapé com `role="img"` | `index.html`, `politica-de-privacidade/index.html` | `aria-label` em `<div>` sem papel é proibido. Agora o logo é anunciado como imagem com o nome do escritório |
| 4 | Linha de baixo do rodapé (direitos e link da política) com 70% da cor, antes 45% | `src/style.css` | 3,9:1 em texto de 13 px, abaixo dos 4,5:1. Achado nesta revisão, aparece nas duas páginas |
| 5 | Moldura de foto das Atuações: só abre com o cursor sobre uma linha, sempre com a foto dela, e fecha ao rolar ou sair da lista | `src/main.js` | Causa do **retângulo vazio** (ver seção 4) |
| 6 | Dados estruturados (`LegalService`): `alternateName`, `description`, `areaServed` (8 estados), `knowsAbout` (7 áreas), `employee` (os 2 sócios, com LinkedIn) | `index.html` | Tudo já publicado no próprio site. O campo `url` **não** foi alterado |
| 7 | `og:site_name` e `twitter:card` | `index.html` | Prévia de link mais completa. `og:image` segue relativo, porque precisa do domínio (ver pendências) |

## 3. Testes

Feitos com o build de produção (`vite build` + `vite preview`), Chromium, Lighthouse 13.9 e axe-core 4.14.

| Teste | Resultado |
|---|---|
| Lighthouse móvel, home | Acessibilidade **92 → 100**; Práticas 100; Desempenho 96–97 neste servidor (o PageSpeed real mede em outra máquina) |
| Lighthouse móvel, política | Acessibilidade 100; Práticas 100; Desempenho 100 |
| Lighthouse SEO local | Home 92 e política 54, **só por causa do servidor local**: ele devolve a página no lugar de um `robots.txt` inexistente, e a política está com `noindex` de propósito. No Vercel o `robots.txt` dá 404, e por isso o PageSpeed deu 100 |
| axe (WCAG 2.1 AA), movimento normal | Sem violações de ARIA. Restam 9 avisos de contraste em itens da faixa de setores que estão **fora da tela** à espera de entrar na animação; o axe não consegue ler o fundo deles. Na tela ficam sobre o fundo claro (10,5:1) e o Lighthouse não os aponta |
| axe, `prefers-reduced-motion: reduce` | Igual: sem violações de ARIA; o manifesto fica com opacidade 1 e sem cópia duplicada |
| Início → Sócios pelo menu (1440×900) | Moldura com opacidade **0** ao chegar (antes: 1, vazia, no topo da tela) |
| Rolagem com a roda e o cursor parado | Moldura continua fechada |
| Passar o mouse numa linha de Atuações | A moldura abre com a foto da área; fecha ao sair das linhas |
| Privacidade | Só requisições ao próprio site, 0 cookies, só `fm-intro` no `sessionStorage`, em home e política |
| Erros de JavaScript | Nenhum |

Validação parcial no Opera desktop, feita pelo usuário com a prévia local em .zip (19/12/2026):
- Início → Sócios: as duas fotos dos sócios apareceram, e a moldura vazia não apareceu na posição de chegada.
- Passar o mouse nas **fotos dos sócios** funcionou.
- O link da política no rodapé e o índice da página abriram corretamente.

**Não verificado no Opera:** a foto que segue o cursor nas linhas de **Atuações** (testada só no Chromium) e a rolagem com o cursor parado sobre a lista.

Não testado: leitores de tela reais (NVDA/VoiceOver) e o site publicado, que o ambiente de trabalho não consegue acessar.

## 4. O retângulo vazio (Opera desktop)

**Causa.** A seção de Atuações tem uma foto emoldurada que segue o cursor. Ela abria no evento `pointerenter` da lista. Ao clicar em "Sócios", a página rola sozinha por vários metros; o menu se esconde durante a rolagem, e o cursor, parado, passa a ficar sobre o conteúdo. Quando a lista de Atuações passa sob o cursor, o navegador dispara o `pointerenter`: a moldura abre, mas nenhuma linha está sob o cursor, então não há foto. O `pointerleave` não chega de forma confiável durante a rolagem automática, e a moldura ficava presa, vazia (um retângulo claro com borda), perto do topo da tela.

**Reprodução.** No Chromium, que é o motor do Opera: depois do clique, a moldura terminava com opacidade 1, sem imagem ativa, na posição (822, −180), visível no topo.

**Correção.** A moldura só abre num `pointermove` sobre uma linha (sempre com a foto dela), fecha quando o cursor sai das linhas e também fecha ao rolar (`wheel`) ou quando a lista sai da tela.

## 5. O que não foi alterado (por decisão)

`canonical`, `robots.txt`, `sitemap.xml`, `og:url`, o `url` do JSON-LD, redirects, domínios no Vercel e DNS. Também o `noindex` da política, que sai só quando ela for aprovada.

## 6. Pendências de SEO

1. **`fonteles-melo.vercel.app` em produção e indexável.** O site novo está público nesse endereço, sem `canonical`. Isso pode gerar conteúdo duplicado em relação ao domínio oficial quando ele for lançado. Não consegui verificar os cabeçalhos (o ambiente não acessa o domínio). Resolver no lançamento com o `canonical` e, se possível, redirecionando o `vercel.app` para o domínio oficial.
2. **`og:image` relativo e em WebP.** Redes sociais pedem URL absoluta, e algumas não leem WebP. No lançamento: URL absoluta no domínio escolhido e uma versão JPG ou PNG de 1200×630.
3. **Links do blog apontam para o site antigo.** Os 3 cards de conteúdo (e o "Conhecer o projeto") levam a `fontelesemeloadv.com.br/...`. Se o domínio antigo deixar de servir o WordPress, esses links quebram (ver plano).
4. **Ícones.** Só há `favicon.svg`. Para o Google e o iOS, vale incluir um PNG de 48×48 (ou múltiplo) e um `apple-touch-icon` de 180×180. Precisa dos arquivos do logo em PNG.
5. **Sem dados reais de usuários.** O PageSpeed não tem CrUX porque o site novo ainda tem pouco tráfego. Acompanhar no Search Console (Core Web Vitals) depois do lançamento.
6. **H1 da home.** "Todo problema é uma oportunidade." é a missão e não descreve o serviço. O `title` e a `description` cumprem esse papel; mudar o H1 é decisão de conteúdo, não técnica.
7. **Dados do JSON-LD a confirmar** (já listados em `PENDENCIAS.md`): sala 1006 ou 1002 e CEP.

## 7. Plano de migração para `fontelesemelo.adv.br`

> Este é um plano. Nenhum domínio, DNS, redirect, `canonical` ou `sitemap` foi alterado. Uma mudança de domínio pode causar oscilação temporária de visibilidade nas buscas; não há como garantir posição no Google.

### 7.1 Decisões antes de começar

| Decisão | Opções | Recomendação |
|---|---|---|
| Domínio principal | `fontelesemelo.adv.br` (sem www) | Sem www, como já está configurado no Vercel (o www redireciona com 308) |
| Uma etapa ou duas | **A:** site novo e domínio novo juntos. **B:** primeiro o site novo no `.com.br`, depois a troca de domínio | **A**, se o conteúdo do site antigo estiver migrado (7.3); o site é pequeno (13 URLs conhecidas). **B** isola os problemas, mas faz duas migrações |
| Destino das páginas de área e das notícias | Criar páginas equivalentes no site novo, ou redirecionar para a home | Criar páginas. Redirecionar muitas URLs para a home tende a ser tratado pelo Google como página inexistente (soft 404), e o conteúdo se perde |
| E-mail | `contato@fontelesemeloadv.com.br` continua no `.com.br` | **Não mexer nos registros MX/TXT do `.com.br`** na troca de DNS |

### 7.2 Inventário de URLs antigas (conhecidas)

Levantadas em 18/12/2026 (`docs/conteudo/`). Antes de migrar, completar com o sitemap do Yoast do site antigo (`/sitemap_index.xml`) e com o relatório de páginas do Search Console. O WordPress costuma ter também categorias, autores, feeds e imagens em `/wp-content/uploads/`.

| URL antiga (`fontelesemeloadv.com.br`) | Destino proposto (`fontelesemelo.adv.br`) |
|---|---|
| `/` | `/` |
| `/politica-de-privacidade/` | `/politica-de-privacidade/` |
| `/politica-de-cookies/` (hoje 404) | `/politica-de-privacidade/` |
| `/acoes-indenizatorias/` | página nova de Direito Cível, ou `/` |
| `/direitos-de-familia-e-sucessao/` | página nova de Família e Sucessões, ou `/` |
| `/assessoria-empresarial/` | página nova de Direito Empresarial, ou `/` |
| `/cobranca-judicial-de-dividas/` | página nova de Execução de Dívidas, ou `/` |
| `/atuacao-juridica-para-condominios/` | página nova de Execução de Dívidas (condomínios), ou `/` |
| `/holding-e-offshore-no-planejamento-sucessorio-como-proteger-o-patrimonio-e-evitar-conflitos-familiares/` | mesmo caminho no site novo (post migrado) |
| `/lgpd-explica-educacao-privacidade-e-protecao-de-dados-pessoais-no-brasil/` | mesmo caminho (post migrado) |
| `/meios-e-procedimentos-de-cobrancas-a-condominos-inadimplentes/` | mesmo caminho (post migrado) |
| `/brasileiros-sofrem-com-excesso-de-juros-abusivos-e-endividamento/` | mesmo caminho (post migrado) |
| `/por-vazar-dados-camping-indenizara-homem-ameacado-por-suposto-atropelamento/` | a decidir: confirmar direitos autorais (pendência 13) |
| `/agencia-deve-devolver-taxa-de-servico-apos-viagem-cancelada-decide-tj-sp/` | a decidir: confirmar direitos autorais (pendência 13) |

Manter o mesmo caminho nos posts migrados simplifica os redirects: basta trocar o domínio.

### 7.3 Antes da virada (sem afetar o site atual)

1. Migrar para o site novo as páginas e os posts que serão mantidos (7.2), e trocar os links do blog na home para os caminhos novos.
2. Preparar no repositório, sem publicar:
   - `canonical` absoluto e autorreferente em cada página, por exemplo `<link rel="canonical" href="https://fontelesemelo.adv.br/">` e `…/politica-de-privacidade/`;
   - `og:url` e `og:image` absolutos no domínio novo; `url` do JSON-LD no domínio novo, mais `logo` e `image`;
   - `public/robots.txt` e `public/sitemap.xml` (modelos abaixo);
   - `vercel.json` com `trailingSlash: true`, para cada página ter uma única URL (`/politica-de-privacidade/`), e com os redirects do `.com.br`;
   - retirar o `noindex` da política, depois de aprovada.
3. Search Console: verificar a propriedade de domínio de `fontelesemelo.adv.br` (registro TXT no Registro.br) e confirmar que a de `fontelesemeloadv.com.br` está verificada.
4. Descobrir onde está o DNS do `fontelesemeloadv.com.br` e anotar todos os registros atuais (principalmente MX, SPF, DKIM e DMARC do e-mail).
5. Baixar uma cópia do site antigo (páginas e imagens) como arquivo.

### 7.4 Virada (dia do lançamento)

1. Configurar o DNS do `fontelesemelo.adv.br` no Registro.br (registros A e CNAME do Vercel, já passados) e esperar o Vercel validar e emitir o certificado.
2. Publicar o `main` com `canonical`, `robots.txt`, `sitemap.xml` e redirects.
3. Adicionar `fontelesemeloadv.com.br` e `www.fontelesemeloadv.com.br` ao projeto no Vercel, configurados como redirect permanente para `fontelesemelo.adv.br`, preservando o caminho, e com as regras específicas da 7.2 no `vercel.json`.
4. Trocar **só** os registros A/CNAME do site no DNS do `.com.br` para o Vercel. Não tocar em MX/TXT.
5. Testar: cada URL da 7.2 deve responder com um único redirect permanente (301 ou 308) até a página certa, sem cadeia de redirects; o domínio novo responde 200; certificado válido nos quatro nomes (com e sem www); e-mail chegando e saindo.
6. Search Console: enviar o `sitemap.xml` na propriedade nova e usar a **Ferramenta de mudança de endereço** na propriedade antiga, apontando para a nova.

### 7.5 Depois

- Manter os redirects e o registro do domínio `.com.br` por pelo menos 1 ano. O ideal é não deixar o domínio expirar, para ele não ser registrado por terceiros.
- Atualizar o endereço do site no Perfil da Empresa no Google, no Instagram, no LinkedIn, nas assinaturas de e-mail e em materiais impressos.
- Nas primeiras semanas, acompanhar no Search Console a indexação, os erros 404 e as Core Web Vitals, e corrigir redirects que faltarem.
- **Volta atrás:** se algo der errado, retirar o `.com.br` do Vercel e reapontar o DNS dele para a hospedagem antiga, que deve ficar ativa até a migração estar estável.

### 7.6 Modelos para o lançamento (não criados no site)

`public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://fontelesemelo.adv.br/sitemap.xml
```

`public/sitemap.xml`, só com páginas indexáveis; `lastmod` apenas com a data real da última mudança de cada página:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://fontelesemelo.adv.br/</loc></url>
  <url><loc>https://fontelesemelo.adv.br/politica-de-privacidade/</loc></url>
  <!-- + páginas de área e posts migrados -->
</urlset>
```

`vercel.json` (estrutura; regras finais dependem da 7.2):

```json
{
  "trailingSlash": true,
  "redirects": [
    {
      "source": "/politica-de-cookies/",
      "destination": "/politica-de-privacidade/",
      "permanent": true
    }
  ]
}
```

O redirect de domínio inteiro (`.com.br` para `.adv.br`) é feito nas configurações de domínio do Vercel. As regras do `vercel.json` cuidam dos caminhos que mudaram.
