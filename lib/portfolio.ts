export type PortfolioProject = {
  slug: string;
  title: string;
  type: string;
  context: string;
  status: 'Projeto real' | 'Projeto conceitual';
  image: string;
  alt: string;
  imagePosition?: string;
  externalUrl?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: 'casa-dos-fios',
    title: 'Mundix Aviamentos',
    type: 'Loja virtual · aviamentos',
    context:
      'Fios, linhas e cores organizados em uma loja digital que dá espaço ao produto e facilita a escolha.',
    status: 'Projeto real',
    image: '/project-previews/casa-dos-fios.webp',
    alt: 'Página inicial da loja Mundix Aviamentos',
  },
  {
    slug: 'love-pets',
    title: 'Love Pets',
    type: 'Site institucional · pet shop',
    context:
      'Banho, tosa, produtos e agendamento reunidos em uma experiência acolhedora para a Love Pets, em Lavras.',
    status: 'Projeto real',
    image: '/project-previews/love-pets.png',
    alt: 'Página inicial do site Love Pets',
    externalUrl: 'https://lovepets.app.br/',
  },
  {
    slug: 'marcio-felipe-arquitetura',
    title: 'Márcio Felipe Arquitetura',
    type: 'Site institucional · arquitetura',
    context:
      'Projetos de arquitetura e interiores, serviços e contato apresentados em uma experiência editorial.',
    status: 'Projeto real',
    image: '/project-previews/marcio-felipe-arquitetura.jpg',
    alt: 'Página inicial do site Márcio Felipe Arquitetura',
    externalUrl: 'https://marciofelipearquitetura.com.br/',
  },
];
