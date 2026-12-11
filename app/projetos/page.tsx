import '../zoryon-2026.css';
import '../zoryon.css';
import type { Metadata } from 'next';
import { Barra, Rodape } from '../../components/Zoryon2026';
import GradeProjetos from '../../components/GradeProjetos';
import Revela from '../../components/Revela';
import { projetosNoAr } from '../../lib/projetos';

export const metadata: Metadata = {
  title: 'Projetos — sites no ar feitos pela Zoryon Web',
  description: `${projetosNoAr.length} sites entregues e no ar para empresas de Lavras-MG e região: saúde, beleza, moda, fitness, lojas e arquitetura.`,
  alternates: { canonical: 'https://zoryonweb.com.br/projetos' },
  openGraph: {
    title: 'Projetos — Zoryon Web',
    description: 'Sites entregues e no ar, cada um com o endereço real e o case completo.',
    url: 'https://zoryonweb.com.br/projetos',
    siteName: 'Zoryon Web',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function Page() {
  return (
    <div className="z26">
      <Barra ativo="projetos" />
      <main className="quadro secao">
        <h1 className="titulo-secao entra" style={{ marginBottom: '56px' }}>
          Todos os projetos no ar
        </h1>
        <GradeProjetos />
      </main>
      <Rodape />
      <Revela />
    </div>
  );
}
