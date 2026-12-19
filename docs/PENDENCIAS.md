# Pendências e perguntas para o Lucas

Itens encontrados no levantamento que precisam de decisão antes de construir o novo site.

## Dados que divergem

| # | Item | O que encontramos |
|---|---|---|
| 1 | **Sala** | 1006 (home, apresentação 2026) × **1002** (rodapé das 5 páginas de área) |
| 2 | **CEP** | 60170-002 (site e apresentação) × 60191-156 (OpenStreetMap) |
| 3 | **Telefone / WhatsApp** | Fixo +55 (85) 3022-2191 na home e apresentação; WhatsApp +55 (85) 98926-1545 nas páginas de área. A página de Família e Sucessão manda o botão de WhatsApp para o **fixo** (558530222191). Resolvido: o WhatsApp oficial é o **(85) 3022-2191** (confirmado em 19/12/2026). |
| 4 | **E-mail** | Resolvido: e-mail oficial é `contato@fontelesemeloadv.com.br` (confirmado em 18/12/2026). O site atual ainda mostra o Gmail. |
| 5 | **Experiência** | Site diz "mais de 10 anos". Continua valendo? |

6b. **Mapa de presença (8 estados)**: o escritório não tem o tipo de ação por estado, então as frentes mostradas em cada estado são uma **distribuição provisória** (Ceará: todas; SP: empresarial, dados, assessoria; PE: execução, imobiliário; ES: cível, execução; AM: empresarial, cível; MA: família, imobiliário; GO: imobiliário, execução; MG: empresarial, família, dados). Confirmar ou corrigir em `FRENTES` (`src/main.js`) antes de publicar.

## Marca

6. **Albra**: há licença de webfont? Se não, seguimos com **Cormorant Garamond** (como na apresentação 2026).
7. Cor oficial para tela: confirmar **`#003B28`**.
8. Faltam no manual: **logo negativo (branco)**, favicon e área de proteção/tamanho mínimo. Pedir ao designer os arquivos ou gerar a partir dos vetores.
9. O site atual ainda usa o **logo antigo** ("Advogados"); o novo usará "Advogados Associados".

## Conteúdo

10. Usar as **7 áreas da apresentação 2026** ou manter as 5 do site?
11. Diego Fonteles continua como sócio, com Trabalhista / Direito Público?
12. Há outros advogados/equipe para apresentar?
13. Notícias: manter as 6? As de jurisprudência (camping, agência) parecem reproduzidas de portal jurídico — confirmar autoria/direitos.
14. Projeto **LGPD Explica**: é do escritório? Merece página própria?
15. **Política de cookies** não existe (404) no site antigo. No novo, a política de privacidade cobre o tema: o site não usa cookies.
16. Textos atuais têm erros a revisar (ex.: "Ações Indenizatória", "nossas clientes", "á função parental").

## Fotos

17. Retratos dos sócios: resolvido, novos retratos de 2026 em `assets/socios/` (864×1152). Ainda faltam originais em alta das fotos do escritório.
18. Confirmar direitos da foto do prédio BS Design e das aéreas de Fortaleza.
19. Substituir as imagens de banco de imagens das áreas de atuação (ideal: fotos próprias ou grafismo das barras).

## Técnico

20. Site atual: WordPress + Elementor em servidor com ModSecurity. Onde vai ficar o novo (Lovable, conforme o repositório)? Quem controla o domínio/DNS?
21. Links quebrados no atual: ícone de e-mail dos sócios (`http://fontelesemelo@gmail.com/`), política de cookies.

## Bios dos sócios (escritas para o site, a validar)

22. Os perfis do LinkedIn exigem login e não puderam ser lidos. As bios usam só o que é público e confirmado: áreas do site atual e o Lucas como idealizador do LGPD Explica. Pedir aos dois o texto do "Sobre" e a formação (graduação, pós, certificações) para completar.
23. Em buscas aparecem "Lucas Melo, DPO do Grupo Jangadeiro" (OAB-CE, 2023) e "Lucas Melo da Cunha, OAB-CE 41.994" na comissão de proteção de dados da OAB-CE (2022). Confirmar se é o mesmo Lucas antes de citar no site; são ótimas credenciais.
24. Diego: confirmar áreas e uma credencial ou trajetória para dar peso à bio.

## Política de privacidade (rascunho em `politica-de-privacidade/index.html`)

Rascunho escrito a partir do funcionamento verificado do site novo (19/12/2026): sem cookies, sem ferramentas de análise, sem requisições a terceiros; só o item `fm-intro` no `sessionStorage`; formulário que não grava nada e abre o WhatsApp (85) 3022-2191. Os trechos marcados em amarelo ("A confirmar") precisam de resposta do escritório:

25. **CNPJ** do escritório (e nome exato do registro, se diferente de "Fonteles & Melo Advogados Associados").
26. **Encarregado (DPO)**: nome, e se terá e-mail próprio. O aviso antigo usava o Gmail.
27. **Base legal** do formulário: proposta é o art. 7º, V, da LGPD (procedimentos preliminares a contrato, a pedido do titular).
28. **Hospedagem (Vercel)**: quais registros de acesso ficam guardados e por quanto tempo; e se o escritório guarda registros de acesso nos termos do art. 15 do Marco Civil.
29. **Prazo de guarda** das conversas de contato que não viram atendimento.
30. **Medidas de segurança** do escritório no WhatsApp, no e-mail e no armazenamento de documentos.
31. **Sala e CEP** (itens 1 e 2 acima) também aparecem na política.
32. **Data de publicação**, que entra como "Última atualização".

Mantidos do aviso anterior (já publicado pelo escritório), revisar se continuam valendo: não comercialização e hipóteses de compartilhamento, ausência de decisões automatizadas, critérios gerais de retenção, público infantil.

Antes de publicar: responder os itens acima, retirar todos os `<mark class="confirmar">` e o `<meta name="robots" content="noindex">` da página.

## SEO e domínio (ver `docs/SEO-E-MIGRACAO.md`)

33. Escolher entre migrar **em uma etapa** (site novo e domínio `fontelesemelo.adv.br` juntos) ou **em duas** (site novo no `.com.br` primeiro).
34. Destino das páginas antigas: as 5 de área já têm página equivalente em `/atuacao/` (seção 7.2 do relatório). Falta decidir as 6 notícias e completar o inventário pelo sitemap do Yoast e pelo Search Console.
35. O e-mail `contato@fontelesemeloadv.com.br` é Google Workspace (informado em 19/12/2026): na virada, manter os registros MX e TXT do `.com.br` intactos. Falta um print da zona DNS atual do `.com.br` para confirmar onde está e quais são os registros.
36. `fonteles-melo.vercel.app` está público e sem `canonical`: resolver no lançamento.
37. Logo em PNG para gerar o favicon 48×48 e o `apple-touch-icon` 180×180. A imagem de compartilhamento 1200×630 já foi feita e publicada em 19/12/2026 (`scripts/gerar-cartao.mjs`).
38. **Botão de pausa** para o vídeo do topo e a faixa de setores (WCAG 2.2.2). Decidir o visual; ver `docs/SEO-E-MIGRACAO.md`, seção 3.3.
39. Validar no **Opera** e com **leitor de tela** as correções da segunda rodada (seção 3.2 do relatório). Em 19/12/2026 o usuário testou Atuações no Opera sobre o build `eefa476`, anterior a essas correções: 2 das 7 linhas, com mouse e teclado, OK.

## Páginas de área de atuação (rascunho em `/atuacao/`)

Textos em `scripts/areas-dados.mjs`, reescritos a partir do site antigo e da Apresentação 2026, sem dados novos.

40. **Aprovação dos sócios** dos textos das 7 páginas (tom, escopo e o que o escritório de fato faz em cada área). Imobiliário, Assessoria Contínua e Proteção de Dados são novas: só há a base da apresentação.
41. **Direito Imobiliário**: o texto de investidores e proteção patrimonial veio da antiga página de Assessoria Empresarial. Confirmar se fica nesta área.
42. **Proteção de Dados**: as descrições dos 6 serviços detalham os nomes da apresentação. Conferir.
43. **Assessoria Contínua**: o método tem só os nomes das 5 etapas. Se quiserem, uma frase para cada.
44. **Responsável por área**: hoje as páginas mostram os dois sócios. Se cada área tiver um responsável, indicar.
45. Retirar o `noindex` das 7 páginas no lançamento (item 19 vale também aqui: fotos ainda de banco de imagens).

## Artigos migrados (rascunho em `/artigos/`)

Textos em `conteudo/artigos/`. Migrados do site antigo com correção de digitação e formatação; os trechos a conferir estão marcados em amarelo no próprio artigo.

46. **Autoria de 3 artigos.** Holding e offshore, Cobrança de condôminos e Juros abusivos terminam, no site antigo, com um link para o Migalhas (seção "Depeso", de artigos assinados). Confirmar se os autores são os sócios. Se forem de terceiros, não publicar sem autorização. Se forem dos sócios, indicar o nome do autor para aparecer no artigo.
47. **Juros abusivos (2023): revisão jurídica.** O texto diz que juros acima da taxa média de mercado são ilegais por lei; para instituições financeiras não há teto legal, e a abusividade é avaliada caso a caso. Também cita a iniciativa "Cidadão 2.0" e "acima de 300% ao ano" sem fonte. Na migração, trechos repetidos foram condensados, um subtítulo sem texto e uma frase sem sentido foram retirados (original em `docs/conteudo/midia/`). Sugestão: reescrever ou não migrar e redirecionar para `/atuacao/direito-civel/`.
48. **Cobrança de condôminos (2023):** conferir o artigo do CPC (o texto cita o 784, VIII; as cotas de condomínio estão no inciso X), o número e o teor do REsp 1.247.020 e quais decisões do STJ o primeiro parágrafo menciona.
49. **Holding e offshore:** atualizar o trecho sobre tributação de heranças no exterior à luz da reforma tributária (EC 132/2023) e da lei do ITCMD do estado.
50. **LGPD Explica:** "posiciona-se como ponto de referência" virou "busca ser um ponto de referência". Conferir.
51. As 2 notícias de jurisprudência (camping e agência de viagem) não foram migradas: depende do item 13 (direitos autorais).
52. Retirar o `noindex` da lista e dos artigos aprovados no lançamento.
