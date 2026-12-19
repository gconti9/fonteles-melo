// Conteúdo das 7 páginas de área de atuação (/atuacao/<slug>/).
// Fontes: textos do site antigo (docs/conteudo/areas-de-atuacao/) e Apresentação Institucional 2026
// (docs/referencias/). RASCUNHO: os textos precisam da revisão e aprovação dos sócios antes de publicar.
// Depois de editar, gerar as páginas de novo: node scripts/gerar-areas.mjs
//
// Campos:
//   slug, nome            endereço e nome da área
//   titulo                título da página; o trecho entre *asteriscos* sai em itálico
//   chamada               frase de abertura, logo abaixo do título
//   descricao             resumo para buscadores e para o cartão de compartilhamento (até ~155 caracteres)
//   imagem, alt           foto de public/img/ e a descrição dela
//   intro                 parágrafos de apresentação da área
//   servicos              { titulo, texto } do que o escritório faz na área
//   extra (opcional)      { titulo, lead, itens: [{ titulo, texto? }] } bloco a mais (método, mapeamento...)
//   antigas               URLs do site antigo que devem redirecionar para esta página no lançamento

export const AREAS = [
  {
    slug: 'direito-civel',
    nome: 'Direito Cível',
    titulo: 'Direito *Cível*',
    chamada: 'Ações indenizatórias e defesa em conflitos civis, inclusive no ambiente digital.',
    descricao: 'Ações indenizatórias por danos morais e materiais, inclusive no ambiente digital, e defesa em processos cíveis. Fonteles & Melo, Fortaleza.',
    imagem: 'area-civel.webp',
    alt: 'Aperto de mãos ao fundo e contrato sobre a mesa',
    intro: [
      'Atuamos na defesa dos interesses de nossos clientes na esfera cível, tanto para quem busca reparação quanto para quem é demandado. O foco está em casos de danos materiais e morais, inclusive os ocorridos no ambiente digital.',
      'A atuação abrange as diversas áreas do Direito Civil, com estratégias alinhadas à realidade de cada caso para assegurar o máximo aproveitamento dos direitos e reduzir prejuízos e riscos.',
    ],
    servicos: [
      { titulo: 'Danos morais', texto: 'Reparação por ofensas à honra, à imagem e à reputação e por situações que causem abalo emocional, inclusive nas redes sociais e em outros meios digitais.' },
      { titulo: 'Danos materiais', texto: 'Compensação por prejuízos financeiros: o que se perdeu, como bens, consertos e despesas médicas, e o que se deixou de ganhar em razão do dano.' },
      { titulo: 'Defesa em ações indenizatórias', texto: 'Defesa técnica de pessoas e empresas que são alvo de pedidos de indenização.' },
      { titulo: 'Soluções amigáveis', texto: 'Sempre que possível, a busca por um acordo, com mais agilidade e menos prejuízo. Quando não é possível, a medida judicial mais adequada, inclusive as urgentes.' },
      { titulo: 'Audiências e julgamentos', texto: 'Representação em todas as etapas do processo, incluindo audiências e sessões de julgamento.' },
    ],
    antigas: ['/acoes-indenizatorias/'],
  },
  {
    slug: 'familia-e-sucessoes',
    nome: 'Família e Sucessões',
    titulo: 'Família e *Sucessões*',
    chamada: 'Sensibilidade e técnica em igual medida.',
    descricao: 'Divórcio, guarda, pensão alimentícia, inventários e planejamento sucessório, no consultivo e no contencioso. Fonteles & Melo, Fortaleza.',
    imagem: 'area-familia.webp',
    alt: 'Mãos protegendo recortes de papel em forma de família',
    intro: [
      'Orientação consultiva e defesa contenciosa em relações pessoais e patrimoniais, com foco em reduzir impactos emocionais e financeiros, proteger famílias e assegurar a adequada gestão de bens e sucessões.',
      'Nosso propósito é alcançar a solução consensual dos conflitos familiares e sucessórios. Quando o litígio é inevitável, definimos as estratégias e as medidas judiciais que melhor atendem aos interesses de quem representamos. A atuação é judicial e extrajudicial.',
    ],
    servicos: [
      { titulo: 'Divórcio e união estável', texto: 'Divórcio, dissolução de união estável, partilha de bens e alteração de regime de bens.' },
      { titulo: 'Pensão alimentícia', texto: 'Fixação, revisão, exoneração e execução de alimentos.' },
      { titulo: 'Guarda e convivência', texto: 'Guarda, regulamentação de convivência, alienação parental e outras questões ligadas à função parental.' },
      { titulo: 'Filiação e capacidade', texto: 'Investigação de paternidade biológica e socioafetiva, adoção, tutela e interdição.' },
      { titulo: 'Planejamento matrimonial', texto: 'Pactos e contratos de convivência que organizam a vida patrimonial do casal.' },
      { titulo: 'Inventários', texto: 'Inventários e partilhas, judiciais ou em cartório, quando a lei permite.' },
      { titulo: 'Planejamento sucessório', texto: 'Testamentos, doações, partilha em vida e outras formas de proteção patrimonial da família.' },
    ],
    antigas: ['/direitos-de-familia-e-sucessao/'],
  },
  {
    slug: 'direito-empresarial',
    nome: 'Direito Empresarial',
    titulo: 'Direito *Empresarial*',
    chamada: 'Da constituição da empresa e da relação entre sócios aos contratos do dia a dia.',
    descricao: 'Reorganização societária, contratos empresariais, conflitos entre sócios, títulos de crédito, marcas e consumidor. Fonteles & Melo, Fortaleza.',
    imagem: 'area-empresarial.webp',
    alt: 'Equipe reunida em torno de uma mesa com notebooks e gráficos',
    intro: [
      'Assessoria completa e integrada para empresas: da constituição e da relação entre sócios aos reflexos trabalhistas, consumeristas e de propriedade intelectual.',
      'O empresário concentra seus esforços no crescimento do negócio; o escritório cuida da gestão jurídica com segurança e estratégia, da elaboração de contratos e pareceres à análise de minutas.',
    ],
    servicos: [
      { titulo: 'Reorganização societária', texto: 'Contratos sociais, estatutos, alterações e transformações.' },
      { titulo: 'Contratos empresariais', texto: 'Parcerias, fornecimento, distribuição e prestação de serviços, da negociação à análise de minutas.' },
      { titulo: 'Conflitos societários', texto: 'Dissolução parcial, exclusão de sócios e apuração de haveres.' },
      { titulo: 'Títulos de crédito e ativos', texto: 'Duplicatas, cheques, notas promissórias, protestos e execuções.' },
      { titulo: 'Propriedade intelectual', texto: 'Proteção de marcas e de direitos ligados à atividade empresarial.' },
      { titulo: 'Direito do consumidor', texto: 'Consultoria para empresas que se relacionam diretamente com o consumidor final.' },
    ],
    antigas: ['/assessoria-empresarial/'],
  },
  {
    slug: 'direito-imobiliario',
    nome: 'Direito Imobiliário',
    titulo: 'Direito *Imobiliário*',
    chamada: 'Segurança jurídica em todas as etapas da transação.',
    descricao: 'Compra e venda, locação, regularização de registros e usucapião, inclusive extrajudicial, e assessoria a investidores. Fonteles & Melo, Fortaleza.',
    imagem: 'area-imobiliario.webp',
    alt: 'Mão estendida sob o desenho de prédios',
    intro: [
      'Acompanhamento preventivo, administrativo, judicial e extrajudicial das operações com imóveis, para que cada etapa da transação tenha segurança jurídica.',
      'Também assessoramos investidores, gestores de recursos e empresas do setor imobiliário na análise de oportunidades de investimento, com avaliação criteriosa da documentação e dos contratos de cada ativo.',
    ],
    servicos: [
      { titulo: 'Compra e venda', texto: 'Análise de documentação, elaboração e revisão de contratos e acompanhamento da operação.' },
      { titulo: 'Locação', texto: 'Contratos de locação residencial e comercial e as questões que surgem ao longo deles.' },
      { titulo: 'Regularização', texto: 'Regularização de registros e averbações junto aos cartórios.' },
      { titulo: 'Usucapião', texto: 'Ações de usucapião, inclusive pela via extrajudicial, em cartório.' },
      { titulo: 'Investimentos imobiliários', texto: 'Avaliação jurídica de oportunidades, com análise de documentos e contratos dos ativos.' },
      { titulo: 'Proteção patrimonial', texto: 'Cláusulas de proteção, usufruto e outras soluções para preservar o patrimônio imobiliário.' },
    ],
    antigas: [],
  },
  {
    slug: 'execucao-de-dividas',
    nome: 'Execução de Dívidas',
    titulo: 'Execução de *Dívidas*',
    chamada: 'Gestão completa de créditos e inadimplência.',
    descricao: 'Cobrança judicial e extrajudicial de dívidas condominiais, imobiliárias, bancárias, de contratos e de títulos de crédito. Fonteles & Melo, Fortaleza.',
    imagem: 'area-execucao.webp',
    alt: 'Pessoa usando calculadora entre relatórios financeiros',
    intro: [
      'Cobranças judiciais e extrajudiciais de dívidas imobiliárias, condominiais, de títulos de crédito e de contratos empresariais e bancários, combinando estratégia jurídica e efetividade prática para acelerar a recuperação de valores.',
      'A inadimplência faz parte da realidade dos negócios, mas não precisa ser aceita como perda. Além da penhora de valores e bens, a lei permite pedir ao juiz outras medidas para estimular o pagamento, que são avaliadas caso a caso.',
    ],
    servicos: [
      { titulo: 'Cobrança extrajudicial', texto: 'Notificações e negociação antes do processo, quando há espaço para acordo.' },
      { titulo: 'Cobrança judicial', texto: 'Ações de cobrança, monitórias e execuções de títulos e contratos.' },
      { titulo: 'Condomínios', texto: 'Gestão da inadimplência de condôminos, da cobrança à execução das cotas condominiais.' },
      { titulo: 'Penhora de valores e bens', texto: 'Pesquisa patrimonial e pedidos de bloqueio de contas e de penhora de bens do devedor.' },
      { titulo: 'Medidas atípicas', texto: 'Quando cabíveis e deferidas pelo juiz, medidas como a suspensão da CNH ou a apreensão do passaporte do devedor.' },
    ],
    antigas: ['/cobranca-judicial-de-dividas/', '/atuacao-juridica-para-condominios/'],
  },
  {
    slug: 'assessoria-juridica-continua',
    nome: 'Assessoria Jurídica Contínua',
    titulo: 'Assessoria *Contínua*',
    chamada: 'Um departamento jurídico externo para a sua empresa.',
    descricao: 'Departamento jurídico externo para empresas: atuação consultiva, preventiva e contenciosa nas áreas trabalhista, contratual e empresarial. Fonteles & Melo.',
    imagem: 'sala-reunioes.webp',
    alt: 'Sala de reuniões do escritório',
    intro: [
      'Um departamento jurídico que não precisa estar dentro da sede da empresa, mas permanece sempre disponível, com suporte ágil, estratégico e confiável.',
      'Atuação consultiva, preventiva e contenciosa no dia a dia do empreendedor, por um valor justo e compatível com o momento e o porte da empresa.',
    ],
    servicos: [
      { titulo: 'Trabalhista', texto: 'Da contratação ao desligamento: documentos, pareceres, análise de riscos, contencioso trabalhista e políticas internas de conduta e compliance.' },
      { titulo: 'Contratual', texto: 'Renegociações, novos negócios e gestão de contratos, inclusive locações pela Lei nº 8.245/91, políticas de contratação de prestadores e contencioso cível.' },
      { titulo: 'Empresarial', texto: 'Governança corporativa, conselhos deliberativos, planejamento sucessório familiar, validação jurídica da contabilidade e proteção de marcas e imagem.' },
    ],
    extra: {
      titulo: 'Nosso *método*',
      lead: 'Cinco etapas para conhecer a empresa, mapear os riscos e acompanhá-los ao longo do tempo.',
      itens: [
        { titulo: 'Conhecimento' },
        { titulo: 'Mapeamento' },
        { titulo: 'Eliminação e controle' },
        { titulo: 'Mitigação' },
        { titulo: 'Acompanhamento' },
      ],
    },
    antigas: [],
  },
  {
    slug: 'protecao-de-dados',
    nome: 'Privacidade e Proteção de Dados',
    titulo: 'Proteção de *Dados*',
    chamada: 'Adequação à LGPD que garante conformidade e agrega valor ao negócio.',
    descricao: 'Adequação à LGPD, governança em privacidade, gestão de incidentes e suporte ao Encarregado, inclusive DPO as a Service. Fonteles & Melo.',
    imagem: 'area-lgpd.webp',
    alt: 'Ilustração com ícones de segurança digital e o texto LGPD, Lei Geral de Proteção de Dados',
    intro: [
      'Adequação à Lei Geral de Proteção de Dados (Lei nº 13.709/2018) com programas estruturados de governança em privacidade, que garantem conformidade legal e agregam valor competitivo ao negócio.',
      'O sócio Lucas Melo, especialista em privacidade e proteção de dados, idealizou o LGPD Explica, projeto que aproxima a lei da rotina de pessoas e empresas.',
    ],
    servicos: [
      { titulo: 'Avaliação de conformidade', texto: 'Diagnóstico de como a empresa trata dados pessoais hoje e do que falta para cumprir a lei.' },
      { titulo: 'Documentação', texto: 'Políticas, avisos de privacidade, registros das operações de tratamento e contratos com fornecedores.' },
      { titulo: 'Treinamento', texto: 'Treinamento e conscientização das equipes que lidam com dados pessoais.' },
      { titulo: 'Medidas técnicas e administrativas', texto: 'Orientação sobre as medidas de segurança e de organização que protegem os dados.' },
      { titulo: 'Incidentes e direitos dos titulares', texto: 'Gestão de incidentes de segurança e atendimento aos pedidos dos titulares dos dados.' },
      { titulo: 'DPO as a Service', texto: 'Suporte ao Encarregado (DPO) da empresa ou exercício da função pelo escritório.' },
    ],
    antigas: [],
  },
];
