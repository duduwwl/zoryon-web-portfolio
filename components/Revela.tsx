'use client';

import { useEffect } from 'react';

/** Entrada em cascata das partes de cada seção, uma vez, quando a seção chega à tela. */
export default function Revela() {
  useEffect(() => {
    const alvos = Array.from(document.querySelectorAll<HTMLElement>('.entra'));
    if (!alvos.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      alvos.forEach((alvo) => alvo.classList.add('visivel'));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const alvo = entrada.target as HTMLElement;
          const irmaos = Array.from(alvo.parentElement?.querySelectorAll(':scope > .entra') ?? []);
          alvo.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(alvo), 6) * 75}ms`);
          alvo.classList.add('visivel');
          observador.unobserve(alvo);
        });
      },
      { rootMargin: '0px 0px -12% 0px' },
    );

    alvos.forEach((alvo) => observador.observe(alvo));
    return () => observador.disconnect();
  }, []);

  return null;
}
