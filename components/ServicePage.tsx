import type { Metadata } from 'next';
import { Barra, Rodape } from './Zoryon2026';
import FormularioContato from './FormularioContato';
import Revela from './Revela';

const origin = 'https://zoryonweb.com.br';

export type ServicePageData = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  introHeading: string;
  intro: string[];
  highlights: { title: string; text: string }[];
  processHeading: string;
  process: { title: string; text: string }[];
  audienceHeading: string;
  audience: string;
  related: { href: string; label: string; text: string }[];
  projectLinks: { href: string; label: string; status: 'Projeto real' | 'Projeto conceitual' }[];
  faq?: { question: string; answer: string }[];
  breadcrumbParent?: { href: string; label: string };
  areaServed?: 'Brasil' | 'Lavras, MG';
  ctaMessage: string;
};

export function serviceMetadata(data: ServicePageData): Metadata {
  const url = `${origin}${data.path}`;
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: data.title,
      description: data.description,
      url,
      siteName: 'Zoryon Web',
      locale: 'pt_BR',
      type: 'website',
      images: [{ url: `${origin}/og.png`, width: 1672, height: 941, alt: 'Zoryon Web — criação de sites profissionais.' }],
    },
    twitter: { card: 'summary_large_image', title: data.title, description: data.description, images: [`${origin}/og.png`] },
  };
}

function structuredData(data: ServicePageData) {
  const url = `${origin}${data.path}`;
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Início', item: `${origin}/` },
    ...(data.breadcrumbParent ? [{ '@type': 'ListItem', position: 2, name: data.breadcrumbParent.label, item: `${origin}${data.breadcrumbParent.href}` }] : []),
    { '@type': 'ListItem', position: data.breadcrumbParent ? 3 : 2, name: data.heading, item: url },
  ];
  const graph: object[] = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: data.title, description: data.description, inLanguage: 'pt-BR', isPartOf: { '@id': `${origin}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#service` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: breadcrumbItems },
    { '@type': 'Service', '@id': `${url}#service`, name: data.heading, serviceType: data.heading, description: data.description, url, provider: { '@id': `${origin}/#organization` }, areaServed: data.areaServed === 'Lavras, MG' ? { '@type': 'City', name: 'Lavras', containedInPlace: { '@type': 'State', name: 'Minas Gerais' } } : { '@type': 'Country', name: 'Brasil' } },
  ];
  if (data.faq) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: data.faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export default function ServicePage({ data }: { data: ServicePageData }) {
  const whatsapp = `https://wa.me/5535984259797?text=${encodeURIComponent(data.ctaMessage)}`;
  return (
    <div className="z26">
      <Barra ativo="servico" />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(data) }} />

        <div className="quadro servico-topo">
          <nav className="trilha" aria-label="Você está aqui">
            <a href="/">Início</a>
            <span aria-hidden="true">/</span>
            {data.breadcrumbParent && (
              <>
                <a href={data.breadcrumbParent.href}>{data.breadcrumbParent.label}</a>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span aria-current="page">{data.heading}</span>
          </nav>
          <h1 className="entra">{data.heading}</h1>
          <p className="servico-lead entra">{data.lead}</p>
          <a className="acao entra" href={whatsapp} target="_blank" rel="noopener noreferrer">
            Conversar sobre o projeto
          </a>
        </div>

        <section className="secao quadro case-texto" aria-labelledby="servico-visao">
          <h2 className="entra" id="servico-visao">
            {data.introHeading}
          </h2>
          <div className="entra">
            {data.intro.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </section>

        <section className="secao quadro" aria-labelledby="servico-partes">
          <div className="servicos">
            <h2 className="entra" id="servico-partes">
              O que faz parte
            </h2>
            {data.highlights.map((item) => (
              <div className="servicos-coluna entra" key={item.title}>
                <b>{item.title}</b>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="secao quadro" aria-labelledby="servico-processo">
          <div className="processo">
            <h2 className="entra" id="servico-processo">
              {data.processHeading}
            </h2>
            {data.process.map((etapa) => (
              <p className="entra" key={etapa.title}>
                <b>{etapa.title}.</b> {etapa.text}
              </p>
            ))}
          </div>
        </section>

        <section className="secao quadro case-texto" aria-labelledby="servico-aplicacoes">
          <h2 className="entra" id="servico-aplicacoes">
            {data.audienceHeading}
          </h2>
          <div className="entra">
            <p>{data.audience}</p>
          </div>
        </section>

        {data.faq && (
          <section className="secao quadro case-texto" aria-labelledby="servico-faq">
            <h2 className="entra" id="servico-faq">
              Dúvidas antes de começar
            </h2>
            <div className="entra">
              {data.faq.map(({ question, answer }) => (
                <div key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="secao quadro" aria-labelledby="servico-explore">
          <div className="clientes">
            <h2 className="entra" id="servico-explore">
              Outros formatos
            </h2>
            <div className="clientes-lista entra">
              {data.related.map((item) => (
                <p key={item.href}>
                  <a href={item.href}>{item.label}</a> <span className="tipo">{item.text}</span>
                </p>
              ))}
              {data.projectLinks.map((project) => (
                <p key={project.href}>
                  <a href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {project.label}
                  </a>{' '}
                  <span className="tipo">{project.status}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="contato quadro" id="contato" aria-labelledby="servico-contato">
          <h2 className="entra" id="servico-contato">
            Conte o que você precisa
          </h2>
          <FormularioContato />
          <div className="contato-diretos">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp (35) 98425-9797
            </a>
            <span>Lavras/MG · atendimento remoto em todo o Brasil</span>
          </div>
        </section>
      </main>
      <Rodape />
      <Revela />
    </div>
  );
}
