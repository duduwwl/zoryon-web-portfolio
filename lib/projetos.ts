// Fonte única do portfólio. Para adicionar um projeto: copie um bloco, troque os dados
// e coloque as imagens em public/projetos/<slug>/ (hero.webp, interna.webp, mobile.webp).

export const SEGMENTOS = [
  'Saúde & Beleza',
  'Moda',
  'Lojas & Catálogos',
  'Fitness',
  'Institucional',
  'Pet',
] as const;

export type Segmento = (typeof SEGMENTOS)[number];

export type Captura = { src: string; alt: string; largura: number; altura: number };

export type Projeto = {
  slug: string;
  nome: string;
  segmento: string;
  cidade: string;
  /** Endereço do site no ar. Ausente quando o projeto ainda não tem link público. */
  url?: string;
  /** Como o endereço aparece escrito na página, quando difere da URL (domínio com acento). */
  urlEscrita?: string;
  instagram?: string;
  /** Uma linha: o que foi entregue. */
  entrega: string;
  desafio: string;
  construido: string[];
  decisoes: string;
  resultado: string;
  tags: Segmento[];
  destaque: boolean;
  capturas: Captura[];
  /** Pendência a resolver antes de tratar o case como completo. */
  pendencia?: string;
};

const capturas = (slug: string, nome: string, interna: string, alturaInterna = 1800): Captura[] => [
  { src: `/projetos/${slug}/hero.webp`, alt: `Primeira tela do site da ${nome} em um computador`, largura: 1440, altura: 900 },
  { src: `/projetos/${slug}/interna.webp`, alt: `${interna} do site da ${nome}`, largura: 1440, altura: alturaInterna },
  { src: `/projetos/${slug}/mobile.webp`, alt: `Site da ${nome} em um celular`, largura: 390, altura: 844 },
];

export const projetos: Projeto[] = [
  {
    slug: 'up-fitness-zona-sul',
    nome: 'UP Fitness Zona Sul',
    segmento: 'Academia',
    cidade: 'Lavras · MG',
    url: 'https://upfitnessacademias.com.br',
    entrega: 'Site institucional com estrutura, equipamentos e planos, e backend em Supabase.',
    desafio:
      'A academia abre às 4h30 e fecha à meia-noite, tem dois andares e três planos. Quem procurava por ela no celular não encontrava nada disso: só perfil de rede social e horário repetido em comentários.',
    construido: [
      'Primeira tela com o horário de funcionamento e a chamada para conhecer a estrutura',
      'Seção de estrutura: dois andares, ambiente climatizado, área kids, armários e bebedouro',
      'Equipamentos importados apresentados por área de treino',
      'Planos bimestral, trimestral e semestral, cada um com o que inclui',
      'Convênios Gympass e TotalPass em destaque',
      'Dúvidas frequentes e contato direto pelo WhatsApp',
      'Conteúdo e cadastros em Supabase, para a academia alterar sem mexer no código',
    ],
    decisoes:
      'Fundo escuro com um laranja único de ação, para a foto do equipamento ser a cor da página. Tipografia pesada e curta nos títulos, do tamanho de placa, e os números do horário tratados como informação principal, não como nota de rodapé.',
    resultado:
      'O horário de abertura, a estrutura e o preço dos planos passaram a estar na primeira tela, e o contato vai para o WhatsApp com a mensagem já escrita.',
    tags: ['Fitness', 'Institucional'],
    destaque: true,
    capturas: capturas('up-fitness-zona-sul', 'UP Fitness Zona Sul', 'Página completa, com estrutura e planos'),
  },
  {
    slug: 'dekorar-tintas',
    nome: 'Dekorar Tintas & Acabamentos',
    segmento: 'Loja de tintas e acabamentos',
    cidade: 'Lavras e Três Corações · MG',
    url: 'https://lojadekorar.com.br',
    instagram: '@dekorar.acabamentos',
    entrega: 'Site institucional com vitrine de produtos, as duas unidades e loja online.',
    desafio:
      'Duas lojas, quatro marcas de tinta, uma linha própria e três tipos de obra muito diferentes — predial, residencial e industrial. Tudo isso chegava ao cliente como uma lista de marcas, sem dizer qual tinta serve para qual obra.',
    construido: [
      'Vitrine por marca: Coral, Suvinil, WEG, Mactra e a linha própria Dkorar',
      'Seções por tipo de obra: predial, residencial e pintura industrial',
      'Tintométrico, leque de cores e leitor de cor como serviços da loja',
      'Páginas de texturas, tratamento de umidade e proteção de metal e galpão',
      'Pedras naturais e acabamentos em catálogo próprio',
      'Loja online e orçamento pelo WhatsApp, com entrega na obra',
      'As duas unidades com endereço, telefone e área de atendimento',
    ],
    decisoes:
      'A cor vem da tinta: a página é neutra e os campos de cor são as próprias amostras. A seção de tintométrico mostra o serviço que só essa loja tem na cidade — a cor exata preparada no balcão — em vez de repetir logotipos de fabricante.',
    resultado:
      'Cada tipo de obra tem uma entrada própria, e o orçamento pelo WhatsApp sai da página do produto com o item já citado.',
    tags: ['Lojas & Catálogos', 'Institucional'],
    destaque: true,
    capturas: capturas('dekorar-tintas', 'Dekorar Tintas & Acabamentos', 'Página completa, com marcas, serviços e unidades'),
  },
  {
    slug: 'dra-marilia-vaz',
    nome: 'Dra. Marília Vaz',
    segmento: 'Saúde · ginecologia',
    cidade: 'Lavras · MG · Clínica Vivaz',
    url: 'https://dramariliavaz.com.br',
    instagram: '@dramariliavaz',
    entrega: 'Site institucional, apresentação dos atendimentos, agendamento e área administrativa.',
    desafio:
      'Menopausa, terapia hormonal, laser íntimo e cirurgia íntima são assuntos que a paciente pesquisa em silêncio, muitas vezes sem saber o nome do que sente. O site precisava explicar cada um sem jargão e sem prometer resultado.',
    construido: [
      'Trajetória da médica e o que ela atende, em linguagem de paciente',
      'Seções por necessidade: menopausa e saúde hormonal, saúde metabólica, saúde íntima',
      'Procedimentos íntimos e tratamentos complementares explicados um a um',
      'Sala de injetáveis apresentada como etapa do atendimento',
      'O que acontece no primeiro contato com a clínica',
      'Vídeos informativos em página própria',
      'Localização na Clínica Vivaz e agendamento direto',
      'Área administrativa para a equipe atualizar conteúdo e horários',
    ],
    decisoes:
      'Tipografia com serifa nos títulos e muito espaço entre as seções: o ritmo de leitura é o oposto do de uma loja. Paleta clara e quente, nada de antes e depois, e cada procedimento abre com o que a paciente sente, não com o nome técnico.',
    resultado:
      'A paciente entende o atendimento antes de ligar, e o agendamento parte da página do procedimento que ela estava lendo.',
    tags: ['Saúde & Beleza', 'Institucional'],
    destaque: true,
    capturas: capturas('dra-marilia-vaz', 'Dra. Marília Vaz', 'Página de vídeos informativos', 900),
  },
  {
    slug: 'cr-solucoes-epis',
    nome: 'CR Soluções em EPIs',
    segmento: 'Loja de equipamentos de proteção',
    cidade: 'Lavras · MG',
    url: 'https://xn--crsoluesemepi-ngb4s.com.br',
    urlEscrita: 'crsoluçõesemepi.com.br',
    entrega: 'Site com catálogo de produtos e orçamento pelo WhatsApp.',
    desafio:
      'Quem compra EPI chega pela necessidade — bota com bico de aço, capacete para altura, protetor auricular — e não pelo nome do fabricante. O catálogo precisava ser navegável por risco e por função.',
    construido: [
      'Catálogo em doze categorias: calçados, capacetes, luvas, vestimentas, uniformes, proteção auditiva, ocular, respiratória, trabalho em altura, limpeza, incêndio e ferramentas',
      'Busca pela necessidade na primeira tela',
      'Página para empresas, com compra recorrente e retirada na loja',
      'Orçamento pelo WhatsApp a partir de qualquer produto',
      'Envio para todo o Brasil informado em cada categoria',
      'Domínio com acento (crsoluçõesemepi.com.br) resolvido em IDN',
    ],
    decisoes:
      'Contraste alto e tipografia de sinalização industrial, do mesmo mundo da placa de obra. As categorias são blocos grandes de cor com a foto do equipamento, para funcionar na mão suja e na tela pequena do canteiro.',
    resultado:
      'A loja passou a receber pedidos de orçamento já com o produto identificado, e o catálogo serve de referência no atendimento presencial.',
    tags: ['Lojas & Catálogos'],
    destaque: false,
    capturas: capturas('cr-solucoes-epis', 'CR Soluções em EPIs', 'Página de produtos', 900),
  },
  {
    slug: 'divino-look',
    nome: 'Divino Look',
    segmento: 'Boutique de moda feminina',
    cidade: 'Lavras · MG',
    url: 'https://divinolooklavras.com.br',
    instagram: '@divinolook_lavras',
    entrega: 'Página institucional, catálogo de produtos e coleções, looks completos e sacola.',
    desafio:
      'A boutique vende look, não peça solta: a cliente entra, prova um conjunto e sai com ele montado. Um catálogo de fotos soltas desfazia justamente o trabalho da loja.',
    construido: [
      'Coleções e nova coleção com entrada própria',
      'Looks completos: o conjunto apresentado junto, com as peças que o formam',
      'Catálogo de produtos com sacola de compras',
      'Curadoria e atendimento próximo apresentados como diferencial da loja',
      'Endereço novo na Rua Santana, 208, no centro',
      'Atendimento pelo WhatsApp e envio para todo o Brasil',
      'Cadastro de novidades por e-mail',
    ],
    decisoes:
      'Editorial: foto grande, pouca interferência e tipografia fina em caixa alta nos títulos. A sacola é discreta porque a conversa termina no WhatsApp; o site existe para a cliente chegar decidida.',
    resultado:
      'A loja passou a mostrar coleção e look montado no mesmo lugar, com o endereço novo visível na primeira tela.',
    tags: ['Moda', 'Lojas & Catálogos'],
    destaque: true,
    capturas: capturas('divino-look', 'Divino Look', 'Página de produtos', 900),
  },
  {
    slug: 'espaco-reluz',
    nome: 'Espaço de Beleza Reluz',
    segmento: 'Salão de beleza',
    cidade: 'Lavras · MG',
    url: 'https://espacodebelezareluz.com.br',
    instagram: '@espacodebelezareluz',
    entrega: 'Serviços e especialidades, agendamento on-line, catálogo de produtos, localização e contato.',
    desafio:
      'São 34 anos de visagismo e uma especialidade clara — loiros com identidade. Isso não aparecia em nenhum lugar: o salão era mais um endereço com lista de preços.',
    construido: [
      'Especialidade na primeira tela: loiro e visagismo, com os títulos Star Pro L’Oréal e Care Coach Kérastase',
      'Serviços organizados por intenção, não por tabela de preço',
      'Agendamento on-line',
      'Catálogo de produtos de revenda',
      'Galeria de antes, depois e intenção do corte',
      'Localização, contato e Instagram integrados',
    ],
    decisoes:
      'Paleta de tons de cabelo — pérola, mel, areia — em campos de cor inteiros, e títulos que falam de luz e forma. O antes e depois aparece como estudo de intenção, com legenda, em vez de grade de fotos.',
    resultado:
      'A especialidade passou a ser a primeira coisa que se lê, e o agendamento acontece no site, sem fila de mensagens.',
    tags: ['Saúde & Beleza'],
    destaque: true,
    capturas: capturas('espaco-reluz', 'Espaço de Beleza Reluz', 'Página de agendamento', 900),
  },
  {
    slug: 'love-pets',
    nome: 'Love Pets',
    segmento: 'Pet shop, banho e tosa',
    cidade: 'Lavras · MG',
    url: 'https://lovepets.app.br',
    entrega: 'Site institucional, agendamento on-line, catálogo de produtos, localização e contato.',
    desafio:
      'Banho, tosa, produtos e Taxidog chegavam ao cliente pelo mesmo canal: mensagem no celular, uma a uma, com a agenda do dia sendo remontada a cada resposta.',
    construido: [
      'Banho e tosa com agendamento on-line',
      'Taxidog: busca e entrega do pet, apresentado como serviço próprio',
      'Catálogo de produtos para cães e gatos',
      'Equipe em página própria',
      'Localização, horários e contato',
    ],
    decisoes:
      'Cores claras e cantos arredondados, um registro afetivo sem infantilizar. A foto do animal sendo cuidado ocupa a primeira tela — é o que o cliente quer ver antes de deixar o pet.',
    resultado:
      'O agendamento saiu da conversa no celular e virou horário escolhido pelo próprio cliente no site.',
    tags: ['Pet', 'Institucional'],
    destaque: false,
    capturas: capturas('love-pets', 'Love Pets', 'Página de produtos', 900),
  },
  {
    slug: 'marcio-felipe-arquitetura',
    nome: 'Márcio Felipe Arquitetura',
    segmento: 'Arquitetura e interiores',
    cidade: 'Atendimento remoto',
    url: 'https://marciofelipearquitetura.com.br',
    entrega: 'Site institucional editorial com portfólio de projetos arquitetônicos.',
    desafio:
      'Projeto de arquitetura se vende pela imagem, e as imagens estavam espalhadas em publicações de rede social, sem nome de projeto, sem etapa e sem contexto.',
    construido: [
      'Portfólio em destaque com projeto nomeado: Residência Contemporânea, Casa L&R, Casa M&P, Reforma de Fachada L&F',
      'Projetos comerciais em seção separada',
      'Serviços: fachadas, design de interiores e projetos luminotécnicos',
      'As etapas do trabalho, do conceito ao último detalhe',
      'Escritório e início de projeto com contato direto',
    ],
    decisoes:
      'Editorial de verdade: imagem sangrada, texto em coluna estreita e um só peso de tipografia. Nenhuma borda, nenhum card — o corte da foto é que organiza a página, como numa revista de arquitetura.',
    resultado:
      'Cada projeto virou uma peça com nome e contexto, e o contato parte da página do projeto que o cliente estava vendo.',
    tags: ['Institucional'],
    destaque: true,
    capturas: capturas('marcio-felipe-arquitetura', 'Márcio Felipe Arquitetura', 'Página completa, com portfólio e serviços'),
  },
  {
    slug: 'mundix-aviamentos',
    nome: 'Mundix Aviamentos',
    segmento: 'Loja de aviamentos',
    cidade: 'Envio nacional',
    entrega: 'Loja virtual de linhas, fios e cores, com o produto em destaque.',
    desafio:
      'Fio se escolhe pela cor e pela textura, e a cliente compara dezenas de variantes antes de fechar. Uma lista de nomes e códigos não resolve essa escolha.',
    construido: [
      'Catálogo por tipo de fio, com variação de cor em cada produto',
      'Página de produto com a cor em destaque e o lote identificado',
      'Carrinho e checkout',
      'Categorias para navegar por uso: crochê, amigurumi, decoração',
    ],
    decisoes:
      'Fundo claro e quente para a cor do fio ser a única cor forte da tela, e a amostra de cor em tamanho grande, do tamanho do novelo real, em vez de bolinha de cor.',
    resultado:
      'A loja apresenta a paleta inteira com o lote visível, que é a informação que decide a compra de quem trabalha com fio.',
    tags: ['Lojas & Catálogos'],
    destaque: false,
    capturas: [
      { src: '/project-previews/casa-dos-fios.webp', alt: 'Página inicial da loja Mundix Aviamentos', largura: 1440, altura: 900 },
    ],
    pendencia:
      'Sem link confirmado do site no ar: o repositório atual só traz a versão demonstrativa em /originais/casa-dos-fios. Confirmar o endereço para o case apontar para a loja real e para capturar as telas no ar.',
  },
];

export const projetosDestaque = projetos.filter((projeto) => projeto.destaque);

export const projetosNoAr = projetos.filter((projeto) => Boolean(projeto.url));

export function getProjeto(slug: string) {
  return projetos.find((projeto) => projeto.slug === slug);
}

export const segmentosEmUso = SEGMENTOS.filter((segmento) =>
  projetos.some((projeto) => projeto.tags.includes(segmento)),
);
