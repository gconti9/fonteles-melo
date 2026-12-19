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
15. **Política de cookies** não existe (404). Redigir uma.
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
