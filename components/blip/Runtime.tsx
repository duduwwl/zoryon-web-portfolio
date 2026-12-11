'use client';

import { useEffect } from 'react';
import { projetosTela } from '../../lib/blip';

/** Textos e fotos se formam ao chegar na tela: títulos palavra por palavra, blocos subindo do desfoque. */
function revelarNaRolagem() {
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-vista');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  for (const el of document.querySelectorAll<HTMLElement>('main .titulo')) {
    if (el.dataset.tinta) continue;
    const palavras = (el.textContent ?? '').split(/\s+/).filter(Boolean);
    el.setAttribute('aria-label', palavras.join(' '));
    el.innerHTML = palavras
      .map((p, i) => `<span class="palavra" aria-hidden="true" style="--i:${i}">${p.replace(/</g, '&lt;')}</span>`)
      .join(' ');
    el.classList.add('revela-palavras');
    io.observe(el);
  }
  const blocos = '.manifesto__texto, .servicos__apoio, .trabalhos__apoio, .orcamento__apoio, .orcamento__topo .etiqueta, .servicos__linha, .trabalhos__mini, .duvida, .campo, .orcamento__fim, .rodape__pe > *';
  for (const el of document.querySelectorAll<HTMLElement>(blocos)) {
    const irmaos = el.parentElement ? [...el.parentElement.children] : [];
    el.style.setProperty('--atraso', String(Math.min(irmaos.indexOf(el), 8)));
    el.classList.add('revela');
    io.observe(el);
  }
  for (const el of document.querySelectorAll('.revela-foto')) io.observe(el);
}

/** Liga a mesa (WebGL), a rolagem suave e as seções vivas. É o main.js da template, dentro do React. */
export default function Runtime() {
  useEffect(() => {
    // a mesa e a rolagem são globais da página: ligar uma vez só (o StrictMode do dev roda o efeito duas vezes)
    const w = window as unknown as { __blipLigado?: boolean };
    if (w.__blipLigado) return;
    w.__blipLigado = true;
    let parar: (() => void) | undefined;
    const cancelado = false;

    (async () => {
      const html = document.documentElement;
      const [
        { noRelogio, acordar },
        { criarRolagem },
        { criarPonteiro },
        { barra },
        { rolo },
        { ajustarNome },
        { criarAbertura },
        { servicos },
        { criarMesa },
        { manifesto },
        { entradas },
        { acordeao },
        { trabalhos },
        logo,
        { BLIP },
      ] = await Promise.all([
        import('../../blip/motion/relogio.js'),
        import('../../blip/motion/rolagem.js'),
        import('../../blip/motion/ponteiro.js'),
        import('../../blip/motion/barra.js'),
        import('../../blip/motion/rolo.js'),
        import('../../blip/motion/nome.js'),
        import('../../blip/motion/abertura.js'),
        import('../../blip/motion/servicos.js'),
        import('../../blip/gl/mesa.js'),
        import('../../blip/motion/manifesto.js'),
        import('../../blip/motion/entrada.js'),
        import('../../blip/motion/acordeao.js'),
        import('../../blip/motion/trabalhos.js'),
        import('../../blip/logo.json'),
        import('../../lib/blip'),
      ]);
      if (cancelado) return;

      (window as unknown as { __siteVivo: boolean }).__siteVivo = true;
      revelarNaRolagem();
      const estrela = (logo as unknown as { estrela: unknown }).estrela ?? (logo as { default: { estrela: unknown } }).default.estrela;

      const rolagem = criarRolagem();
      noRelogio((tempo: number) => rolagem.passo(tempo), 0);
      const nav = barra({ rolagem });
      rolo({ rolagem });
      manifesto();
      entradas();
      acordeao();
      const canais = servicos({ itens: BLIP.servicos.itens });
      const lista = trabalhos();

      const fontes = () =>
        Promise.all(
          [...document.querySelectorAll('[data-tinta]')].map((el) => {
            const e = getComputedStyle(el);
            return document.fonts.load(`${e.fontStyle} ${e.fontWeight} 48px ${e.fontFamily}`, el.textContent ?? '');
          }),
        ).catch(() => {});

      function semMesa(erro?: unknown) {
        if (erro) console.warn('Sem a mesa (WebGL): a página fica estática.', erro);
        html.classList.remove('com-mesa', 'abrindo', 'abre-barra');
        rolagem.soltar();
        nav.atualizar();
      }

      function aoMudarDeTamanho(fazer: () => void) {
        let espera: ReturnType<typeof setTimeout>;
        let larguraAntes = innerWidth;
        let alturaAntes = innerHeight;
        const ouvir = () => {
          clearTimeout(espera);
          espera = setTimeout(() => {
            if (innerWidth === larguraAntes && !rolagem.suave && Math.abs(innerHeight - alturaAntes) < 160) return;
            larguraAntes = innerWidth;
            alturaAntes = innerHeight;
            fazer();
          }, 140);
        };
        addEventListener('resize', ouvir);
        return () => removeEventListener('resize', ouvir);
      }

      try {
        if (!(window as unknown as { __comMesa?: boolean }).__comMesa) {
          nav.atualizar();
          await fontes();
          ajustarNome();
          parar = aoMudarDeTamanho(ajustarNome);
          return;
        }

        html.classList.add('com-mesa');
        const canvas = document.querySelector('.mesa') as HTMLCanvasElement;
        const ponteiro = criarPonteiro();
        noRelogio((tempo: number, dt: number) => ponteiro.passo(tempo, dt), 1);
        const mesa = criarMesa(canvas, {
          colada: !rolagem.suave,
          rolagem: rolagem.y,
          ponteiro,
          acordar,
          projetos: projetosTela,
          estrela,
          fino: rolagem.suave,
          base: '/',
        });
        canais.naTv(mesa.estante);
        canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          semMesa(new Error('o contexto WebGL caiu'));
        });

        await Promise.all([fontes(), mesa.carregarAparelhos()]);
        if (cancelado) return;
        const medir = () => {
          ajustarNome();
          mesa.medir();
          nav.medir();
          acordar();
        };
        medir();
        lista.naMesa(mesa, medir, rolagem.suave);
        noRelogio((tempo: number, dt: number) => mesa.quadro(tempo, dt), 3);

        const abertura = criarAbertura({ mesa, rolagem, noRelogio });
        if (html.classList.contains('abrindo') && scrollY < innerHeight * 0.5) abertura.tocar();
        else abertura.pronta();
        nav.atualizar();

        parar = aoMudarDeTamanho(medir);
        document.fonts.addEventListener?.('loadingdone', medir);
      } catch (erro) {
        semMesa(erro);
      }
    })();

    return () => parar?.();
  }, []);

  return null;
}
