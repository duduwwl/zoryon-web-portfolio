import '../../../zoryon-2026.css';
import '../../../zoryon.css';
import type { Metadata } from 'next';
import { demoProjects, getDemoProject } from '@/lib/demo-projects';
import { getProjeto, projetos } from '@/lib/projetos';
import CaseProjeto from '@/components/CaseProjeto';
import OriginalSiteViewer from './OriginalSiteViewer';

type DemoPageProps = { params: Promise<{ slug: string; page?: string[] }> };
type Profile = { hero: string; original?: string };

const profiles: Record<string, Profile> = {
  'daniels-barber': { hero: '/demos/daniels-barber-real.webp', original: 'https://daniels-barber-lavras.duduwwl.chatgpt.site' },
  'casa-dos-fios': { hero: '/demos/casa-dos-fios.webp' },
};

export async function generateMetadata({ params }: DemoPageProps): Promise<Metadata> {
  const { slug, page } = await params;
  const projeto = getProjeto(slug);

  if (projeto && !page?.length) {
    const title = `${projeto.nome} — site feito pela Zoryon Web`;
    const description = `${projeto.entrega} Case da Zoryon Web, ${projeto.cidade}.`;
    const url = `https://zoryonweb.com.br/projetos/${slug}`;
    const imagem = projeto.capturas[0].src;
    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        siteName: 'Zoryon Web',
        locale: 'pt_BR',
        type: 'article',
        images: [{ url: imagem, alt: projeto.capturas[0].alt }],
      },
      twitter: { card: 'summary_large_image', title, description, images: [imagem] },
    };
  }

  const project = getDemoProject(slug);
  if (!project) return { title: 'Projeto não encontrado', robots: { index: false, follow: false }, alternates: {} };
  const current = project.navigation.find((item) => item.slug === (page?.[0] ?? 'inicio'));
  const title = `${current?.label ?? 'Início'} — ${project.title}`;
  const description = `${project.description} Projeto apresentado pela Zoryon Web.`;
  const isIndexable = !page?.length && slug !== 'daniels-barber';
  const projectUrl = `https://zoryonweb.com.br/projetos/${slug}`;
  const projectImage = profiles[slug]?.hero;
  return {
    title,
    description,
    alternates: isIndexable ? { canonical: projectUrl } : {},
    robots: { index: isIndexable, follow: true },
    openGraph: {
      title,
      description,
      url: projectUrl,
      siteName: 'Zoryon Web',
      locale: 'pt_BR',
      type: 'website',
      images: projectImage ? [{ url: projectImage, alt: `Prévia do projeto ${project.title}` }] : [],
    },
    twitter: { card: 'summary_large_image', title, description, images: projectImage ? [projectImage] : [] },
  };
}

export function generateStaticParams() {
  return [
    ...projetos.map((projeto) => ({ slug: projeto.slug, page: undefined })),
    ...demoProjects.flatMap((project) => [
      { slug: project.slug, page: undefined },
      ...project.navigation.slice(1).map((item) => ({ slug: project.slug, page: [item.slug] })),
    ]),
  ];
}

export default async function ProjetoPage({ params }: DemoPageProps) {
  const { slug, page } = await params;
  const projeto = getProjeto(slug);
  if (projeto && !page?.length) return <CaseProjeto projeto={projeto} />;

  const project = getDemoProject(slug);
  if (!project || !profiles[slug]) return <main className="demo-not-found"><h1>Projeto não encontrado.</h1><a href="/projetos">Voltar ao portfólio</a></main>;
  return <OriginalSiteViewer slug={slug} title={project.title} initialPage={page?.[0]} />;
}
