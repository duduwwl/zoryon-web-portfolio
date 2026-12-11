/* O mesmo cálculo que o plugin do Vite da template fazia no HTML: do meta.json de cada aparelho saem a caixa
   (em unidades do modelo) e o quadro de repouso, usado enquanto a mesa não desenha. */

import metaTv from '../public/aparelhos/tv/meta.json';
import metaTvRetrato from '../public/aparelhos/tv-retrato/meta.json';

type Meta = {
  nome: string;
  quadros: number;
  colunas: number;
  linhas: number;
  folhas?: number;
  tile: number | number[];
  frente?: number;
  caixa: { min: number[]; max: number[] };
};

const METAS: Record<string, Meta> = {
  tv: metaTv as Meta,
  'tv-retrato': metaTvRetrato as Meta,
};

const r4 = (n: number) => Math.round(n * 1e4) / 1e4;
const pct = (i: number, n: number) => (n > 1 ? `${r4((i / (n - 1)) * 100)}%` : '0%');

export type Aparelho = { nome: string; largura: number; altura: number; quadro: string };

export function aparelho(nome: string): Aparelho {
  const meta = METAS[nome];
  const { min, max } = meta.caixa;
  const [tl, ta] = Array.isArray(meta.tile) ? meta.tile : [meta.tile, meta.tile];
  const folhas = meta.folhas ?? 1;
  const porFolha = meta.linhas / folhas;
  const q = Math.round(meta.frente ?? (meta.quadros - 1) / 2);
  const coluna = q % meta.colunas;
  const linha = Math.floor(q / meta.colunas);
  const folha = Math.floor(linha / porFolha);
  const arquivo = folhas === 1 ? 'cor' : `cor-${folha}`;
  return {
    nome,
    largura: r4(max[0] - min[0]),
    altura: r4(max[2] - min[2]),
    quadro:
      `aspect-ratio: ${tl} / ${ta}; background-image: url(/aparelhos/${nome}/${arquivo}.webp); ` +
      `background-size: ${meta.colunas * 100}% ${porFolha * 100}%; ` +
      `background-position: ${pct(coluna, meta.colunas)} ${pct(linha - folha * porFolha, porFolha)}`,
  };
}

/** Converte "a: b; c: d" no objeto de estilo que o React espera. */
export function estilo(css: string): React.CSSProperties {
  const saida: Record<string, string> = {};
  for (const parte of css.split(';')) {
    const corte = parte.indexOf(':');
    if (corte < 0) continue;
    const chave = parte.slice(0, corte).trim();
    const valor = parte.slice(corte + 1).trim();
    if (!chave) continue;
    saida[chave.replace(/-([a-z])/g, (_, letra: string) => letra.toUpperCase())] = valor;
  }
  return saida as React.CSSProperties;
}
