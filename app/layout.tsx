import type { Metadata } from 'next';



const siteUrl = 'https://zoryonweb.com.br/';
const siteTitle = 'Zoryon Web | Sites, lojas virtuais, apps e SaaS em Lavras-MG';
const siteDescription = 'Estúdio de web em Lavras-MG: sites institucionais, lojas virtuais, landing pages, sistemas com agendamento e painel, apps e SaaS sob medida. Atendimento remoto em todo o Brasil.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'Zoryon Web',
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: '/',
    siteName: 'Zoryon Web',
    locale: 'pt_BR',
    type: 'website',
    images: [{
      url: '/og.png',
      width: 1672,
      height: 941,
      alt: 'Zoryon Web — criação de sites profissionais.',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og.png'],
  },
  alternates: { canonical: siteUrl },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
  '@id': `${siteUrl}#organization`,
  name: 'Zoryon Web',
  url: siteUrl,
  logo: `${siteUrl}brand/zoryon.webp`,
  image: `${siteUrl}og.png`,
  description: siteDescription,
  telephone: '+55-35-98425-9797',
  sameAs: ['https://instagram.com/zoryonweb'],
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lavras',
    addressRegion: 'MG',
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'Country', name: 'Brasil' },
  knowsLanguage: 'pt-BR',
  makesOffer: [
    'Criação de sites institucionais',
    'Lojas virtuais e catálogos',
    'Landing pages',
    'Sistemas com agendamento e painel',
    'Apps, SaaS e software sob medida',
  ].map((nome) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: nome } })),
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}#website`,
  name: 'Zoryon Web',
  url: siteUrl,
  description: siteDescription,
  inLanguage: 'pt-BR',
  publisher: { '@id': `${siteUrl}#organization` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#030612" />
        {/* Primeira pintura: tema, se há mesa (WebGL2) e abertura, e a cor de fundo da primeira tela.
            Se o JS não subir em 4 s, as classes caem e a página aparece inteira, estática. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement,q=new URLSearchParams(location.search);
var marca='#007bfd';
var home=location.pathname==='/'||location.pathname==='/index.html';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('entra');
var mesa=!matchMedia('(prefers-reduced-motion: reduce)').matches&&'WebGL2RenderingContext' in window&&home;
var abre=false; // a abertura agora é a logo da Zoryon (components/blip/Intro.tsx)
window.__comMesa=mesa;
if(mesa)d.classList.add('com-mesa');
if(abre)d.classList.add('abrindo');
if(home)d.style.backgroundColor=abre?'#030612':marca;
setTimeout(function(){if(window.__siteVivo)return;d.classList.remove('com-mesa','abrindo','entra');if(home)d.style.backgroundColor=marca;},4000);})();`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]).replace(/</g, '\\u003c') }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
