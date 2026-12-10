export const basePath = process.env.SITE_BASE_PATH ?? '/zoryon-web-portfolio';

export const projects = [
  { slug: 'daniels-barber', pages: ['agendamento', 'barbearia', 'contato'] },
  { slug: 'casa-dos-fios', pages: ['produtos', 'categorias', 'carrinho'] },
];

export const cases = [
  'up-fitness-zona-sul',
  'dekorar-tintas',
  'dra-marilia-vaz',
  'cr-solucoes-epis',
  'divino-look',
  'espaco-reluz',
  'love-pets',
  'marcio-felipe-arquitetura',
  'mundix-aviamentos',
];

export const routes = [
  '/',
  ...cases.map((slug) => `/projetos/${slug}`),
  '/criacao-de-sites',
  '/criacao-de-sites-lavras',
  '/lojas-virtuais',
  '/landing-pages',
  '/projetos',
  ...projects.flatMap((project) => {
    const publicRoutes = [`/projetos/${project.slug}`, ...project.pages.map((page) => `/projetos/${project.slug}/${page}`)];
    const embeddedRoutes = project.embedded
      ? ['inicio', ...project.pages].map((page) => `/projetos/${project.slug}/_embed/${page}`)
      : [];
    return [...publicRoutes, ...embeddedRoutes];
  }),
];

export const fileRoutes = ['/sitemap.xml'];
