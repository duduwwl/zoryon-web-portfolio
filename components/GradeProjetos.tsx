'use client';

import { useState } from 'react';
import { projetos, segmentosEmUso, type Segmento } from '../lib/projetos';

export default function GradeProjetos() {
  const [filtro, setFiltro] = useState<Segmento | 'Todos'>('Todos');
  const lista = filtro === 'Todos' ? projetos : projetos.filter((projeto) => projeto.tags.includes(filtro));

  return (
    <>
      <div className="filtro" role="group" aria-label="Filtrar projetos por segmento">
        {(['Todos', ...segmentosEmUso] as const).map((item) => (
          <button key={item} type="button" aria-pressed={filtro === item} onClick={() => setFiltro(item as Segmento | 'Todos')}>
            {item}
          </button>
        ))}
      </div>

      <div className="grade-projetos">
        {lista.map((projeto) => (
          <article key={projeto.slug}>
            <a href={`/projetos/${projeto.slug}`}>
              <img
                src={projeto.capturas[0].src}
                alt={projeto.capturas[0].alt}
                width={projeto.capturas[0].largura}
                height={projeto.capturas[0].altura}
                loading="lazy"
              />
              <div>
                <h3>{projeto.nome}</h3>
                <p>
                  {projeto.segmento} · {projeto.cidade}
                </p>
                <p>{projeto.entrega}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
