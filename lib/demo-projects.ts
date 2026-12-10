export type DemoProject = {
  slug: string;
  title: string;
  mark: string;
  location: string;
  category: string;
  tagline: string;
  description: string;
  heroKicker: string;
  primaryAction: string;
  visualWord: string;
  theme: {
    canvas: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accent2: string;
  };
  navigation: { slug: string; label: string }[];
  offers: { title: string; description: string; price: string; image?: string; gallery?: {src:string;alt:string}[] }[];
  storyTitle: string;
  story: string;
  highlights: string[];
  stats: { value: string; label: string }[];
  contactPrompt: string;
};

export const demoProjects: DemoProject[] = [
  {
    slug: 'daniels-barber',
    title: 'Daniel’s Barber',
    mark: 'DB',
    location: 'Lavras · MG',
    category: 'Barbearia contemporânea',
    tagline: 'Seu estilo. Nossa assinatura.',
    description: 'Cortes precisos, atendimento sem pressa e uma experiência pensada para quem entende que presença também se constrói nos detalhes.',
    heroKicker: 'Desde 2019 · tradição em movimento',
    primaryAction: 'Agendar horário',
    visualWord: 'PRECISÃO',
    theme: {
      canvas: '#08090b',
      surface: '#121418',
      text: '#f5f1e8',
      muted: '#98958d',
      accent: '#e39a3b',
      accent2: '#7a3f16',
    },
    navigation: [
      { slug: 'inicio', label: 'Início' },
      { slug: 'agendamento', label: 'Agendamento' },
      { slug: 'barbearia', label: 'A barbearia' },
      { slug: 'contato', label: 'Contato' },
    ],
    offers: [
      { title: 'Corte assinatura', description: 'Consultoria de estilo, corte e finalização.', price: 'R$ 55' },
      { title: 'Barba clássica', description: 'Toalha quente, desenho e hidratação.', price: 'R$ 45' },
      { title: 'Experiência completa', description: 'Cabelo, barba e acabamento premium.', price: 'R$ 90' },
      { title: 'Pezinho & acabamento', description: 'Manutenção rápida entre os cortes.', price: 'R$ 25' },
    ],
    storyTitle: 'Técnica de ontem. Atitude de agora.',
    story: 'A Daniel’s nasceu para resgatar o cuidado das barbearias clássicas sem abrir mão de uma leitura atual de estilo. Cada atendimento começa com uma conversa e termina com um corte que faz sentido para a rotina de cada cliente.',
    highlights: ['Diagnóstico de estilo', 'Produtos profissionais', 'Horário reservado', 'Ambiente autoral'],
    stats: [
      { value: '7+', label: 'anos de história' },
      { value: '4,9', label: 'avaliação média' },
      { value: '2,4k', label: 'clientes atendidos' },
    ],
    contactPrompt: 'Reserve seu horário e descubra uma barbearia feita no seu ritmo.',
  },
  {
    slug: 'casa-dos-fios',
    title: 'Mundix Aviamentos',
    mark: 'M',
    location: 'Brasil · envio nacional',
    category: 'Fios, linhas & criatividade',
    tagline: 'Cores que inspiram novas histórias.',
    description: 'Um universo de texturas e tonalidades selecionadas para transformar ideias em peças únicas — do primeiro ponto ao acabamento.',
    heroKicker: 'Mais de 180 cores para criar sem limites',
    primaryAction: 'Ver catálogo',
    visualWord: 'TEXTURA',
    theme: {
      canvas: '#fbf4ea',
      surface: '#efe4d6',
      text: '#30231e',
      muted: '#7b6960',
      accent: '#c95072',
      accent2: '#e5a9b8',
    },
    navigation: [
      { slug: 'inicio', label: 'Início' },
      { slug: 'produtos', label: 'Produtos' },
      { slug: 'categorias', label: 'Categorias' },
      { slug: 'carrinho', label: 'Carrinho' },
    ],
    offers: [
      { title: 'Anne 500m', description: '100% algodão mercerizado, brilho e excelente rendimento.', price: 'A partir de R$ 18,90', image: '/demos/products/anne.webp' },
      { title: 'Barroco Maxcolor', description: 'Cores intensas e toque macio para decoração.', price: 'A partir de R$ 24,90', image: '/demos/products/barroco.webp' },
      { title: 'Amigurumi Chenille', description: 'Volume aveludado para peças macias e expressivas.', price: 'A partir de R$ 21,50', image: '/demos/products/amigurumi.webp' },
      { title: 'Fio Náutico 3mm', description: 'Estrutura firme para bolsas, cestos e acessórios.', price: 'A partir de R$ 29,90', image: '/demos/products/nautico.webp' },
    ],
    storyTitle: 'Cada cor abre uma possibilidade.',
    story: 'A Casa dos Fios nasceu do encontro entre técnica e afeto. Nossa curadoria aproxima artesãs, criadores e marcas de matérias-primas bonitas, consistentes e agradáveis de trabalhar.',
    highlights: ['Paleta com 180+ cores', 'Lotes identificados', 'Envio para todo o Brasil', 'Atendimento especializado'],
    stats: [
      { value: '180+', label: 'cores disponíveis' },
      { value: '24h', label: 'para postagem' },
      { value: '12k', label: 'novelos enviados' },
    ],
    contactPrompt: 'Conte o que você quer criar. A gente ajuda a encontrar o fio certo.',
  },
];

export function getDemoProject(slug: string) {
  return demoProjects.find((project) => project.slug === slug);
}
