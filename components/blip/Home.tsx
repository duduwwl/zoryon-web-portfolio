import { BLIP, projetosTela } from '../../lib/blip';
import { aparelho, estilo } from '../../lib/aparelho';
import logo from '../../blip/logo.json';
import Runtime from './Runtime';
import Intro from './Intro';
import Orcamento from './Orcamento';

const ESTRELA = (logo as { estrela: { d: string; viewBox: string } }).estrela;

const apHero = aparelho(BLIP.aparelhos.hero);
const apServicos = aparelho(BLIP.aparelhos.servicos);
const apRodape = aparelho(BLIP.aparelhos.rodape);

const zap = (mensagem: string) =>
  `https://wa.me/${BLIP.rodape.whatsapp}?text=${encodeURIComponent(mensagem)}`;

function Seta() {
  return (
    <span className="seta" aria-hidden="true">
      <svg viewBox="0 0 11 11" fill="none">
        <path d="M1.5 9.5 9.5 1.5M3 1.5h6.5V8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <svg viewBox="0 0 11 11" fill="none">
        <path d="M1.5 9.5 9.5 1.5M3 1.5h6.5V8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export default function HomeBlip() {
  return (
    <>
      <a className="pular" href="#manifesto">
        Pular para o conteúdo
      </a>
      <Intro />
      <canvas className="mesa" aria-hidden="true" />

      <div className="abre" aria-hidden="true">
        <svg className="abre__simbolo" viewBox={ESTRELA.viewBox}>
          <path className="abre__estrela" d={ESTRELA.d} />
        </svg>
      </div>

      <header className="barra" data-sobre="hero">
        <a className="barra__marca" href="#topo" aria-label="Zoryon Web: voltar ao início">
          <svg className="barra__logo" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id="barra-grad" x1="20" y1="25" x2="100" y2="95" gradientUnits="userSpaceOnUse">
                <stop stopColor="#27f6fa" />
                <stop offset="0.45" stopColor="#007bfd" />
                <stop offset="0.75" stopColor="#543efd" />
                <stop offset="1" stopColor="#b117fc" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="58" fill="#030612" stroke="url(#barra-grad)" strokeWidth="3" />
            <path fill="url(#barra-grad)" d="M42 34 H96 L57 75 H98 L88 88 H24 L63 47 H31 Z" />
          </svg>
        </a>
        <nav className="barra__nav" aria-label="Seções">
          <a className="etiqueta" href="#trabalhos">
            <span>Trabalhos</span>
          </a>
          <a className="etiqueta" href="#servicos">
            <span>Serviços</span>
          </a>
          <a className="etiqueta" href="/projetos">
            <span>Projetos</span>
          </a>
          <a className="etiqueta" href="#orcamento">
            <span>Orçamento</span>
          </a>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="topo"
          data-faixa="hero"
          style={{ '--ap-l': apHero.largura, '--ap-a': apHero.altura } as React.CSSProperties}
        >
          <div className="hero__bloco">
            <h1 className="hero__nome">
              <span className="so-leitor">Zoryon Web</span>
              <span className="hero__um" data-tinta="nome" data-cores="tinta,claro" aria-hidden="true">
                {BLIP.marca.nome}
              </span>
            </h1>
          </div>
          <p className="hero__frase" data-tinta="frase">
            {BLIP.hero.frase}
          </p>
          <button
            className="hero__aparelho aparelho"
            type="button"
            data-aparelho="hero"
            data-modelo={apHero.nome}
            data-cedo
            aria-label={BLIP.hero.aparelho}
          >
            <span className="aparelho__quadro" style={estilo(apHero.quadro)} />
          </button>
          <span className="hero__adesivo etiqueta" aria-hidden="true">
            <svg className="etiqueta__estrela" viewBox="0 0 100 100">
              <path d={ESTRELA.d} />
            </svg>
            {BLIP.marca.complemento}
          </span>
        </section>

        <section className="manifesto" id="manifesto" data-faixa="destaque" aria-labelledby="manifesto-frase">
          <div className="manifesto__dentro">
            <span className="manifesto__rotulo etiqueta">{BLIP.manifesto.rotulo}</span>
            <h2 className="manifesto__frase" id="manifesto-frase">
              {BLIP.manifesto.frase}
            </h2>
            <p className="manifesto__texto">{BLIP.manifesto.texto}</p>
            <dl className="manifesto__numeros">
              {BLIP.manifesto.numeros.map((numero) => (
                <div className="manifesto__numero" key={numero.legenda}>
                  <dt>{numero.valor}</dt>
                  <dd>{numero.legenda}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="servicos" id="servicos" data-faixa="conteudo">
          <div className="servicos__dentro">
            <header className="servicos__topo">
              <h2 className="titulo">{BLIP.servicos.titulo}</h2>
              <p className="servicos__apoio">{BLIP.servicos.apoio}</p>
            </header>
            <ol className="servicos__lista">
              {BLIP.servicos.itens.map((item) => (
                <li key={item.canal}>
                  <a className="servicos__linha" href={zap(item.mensagem)} target="_blank" rel="noopener noreferrer">
                    <span className="servicos__canal etiqueta">{item.canal}</span>
                    <span className="servicos__texto">
                      <span className="servicos__nome">{item.nome}</span>
                      <span className="servicos__frase">{item.frase}</span>
                    </span>
                    <span className="servicos__prazo">{item.prazo}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div
              className="servicos__tv aparelho"
              data-aparelho="servicos"
              data-modelo={apServicos.nome}
              aria-hidden="true"
              style={{ '--ap-l': apServicos.largura, '--ap-a': apServicos.altura } as React.CSSProperties}
            >
              <span className="aparelho__quadro" style={estilo(apServicos.quadro)} />
            </div>
          </div>
        </section>

        <section className="trabalhos" id="trabalhos" data-faixa="conteudo" data-janela>
          <div className="trabalhos__dentro">
            <header className="trabalhos__topo">
              <h2 className="titulo">{BLIP.trabalhos.titulo}</h2>
              <p className="trabalhos__apoio">{BLIP.trabalhos.apoio}</p>
            </header>
            <ol className="trabalhos__lista">
              {projetosTela.map((projeto, i) => (
                <li className="trabalho" key={projeto.slug} style={{ '--cor': projeto.cor } as React.CSSProperties}>
                  <button
                    className="trabalhos__linha"
                    type="button"
                    aria-expanded="false"
                    aria-controls={`trabalho-${i}`}
                    data-i={i}
                  >
                    <span className="trabalhos__mini">
                      <img src={`/casos/${projeto.slug}-p.webp`} alt="" width={224} height={140} loading="lazy" decoding="async" />
                    </span>
                    <span className="trabalhos__nome">{projeto.nome}</span>
                    <span className="trabalhos__tipo etiqueta">{projeto.tipo}</span>
                    <span className="trabalhos__ramo">
                      {projeto.ramo} · {projeto.ano}
                    </span>
                    <span className="trabalhos__mais" aria-hidden="true" />
                  </button>
                  <div className="trabalhos__painel" id={`trabalho-${i}`}>
                    <div className="trabalhos__painel-dentro">
                      <span className="trabalhos__foto revela-foto">
                        <img src={`/casos/${projeto.slug}.webp`} alt="" width={1440} height={900} loading="lazy" decoding="async" />
                      </span>
                      <p className="trabalhos__resultado">
                        {projeto.resultado}{' '}
                        <a href={`/projetos/${projeto.slug}`}>Ver o case</a>
                        {projeto.url ? (
                          <>
                            {' · '}
                            <a href={projeto.url} target="_blank" rel="noopener noreferrer">
                              Abrir o site no ar
                            </a>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="processo" id="processo" data-faixa="conteudo" aria-labelledby="processo-titulo">
          <div className="processo__dentro">
            <h2 className="processo__titulo titulo" id="processo-titulo">
              {BLIP.processo.titulo}
            </h2>
            <ol className="processo__etapas" data-entra>
              {BLIP.processo.etapas.map((etapa) => (
                <li className="processo__etapa" key={etapa.dia}>
                  <span className="processo__dia etiqueta">{etapa.dia}</span>
                  <h3>{etapa.titulo}</h3>
                  <p>{etapa.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Orcamento />

        <section className="duvidas" id="duvidas" data-faixa="conteudo" aria-labelledby="duvidas-titulo">
          <div className="duvidas__dentro">
            <h2 className="titulo" id="duvidas-titulo">
              {BLIP.duvidas.titulo}
            </h2>
            <ul className="duvidas__lista">
              {BLIP.duvidas.lista.map((duvida, i) => (
                <li className="duvida" key={duvida.pergunta}>
                  <h3>
                    <button
                      className="duvida__botao"
                      type="button"
                      id={`duvida-${i}`}
                      aria-expanded="false"
                      aria-controls={`duvida-${i}-resposta`}
                    >
                      <span>{duvida.pergunta}</span>
                      <span className="duvida__sinal" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="duvida__resposta" id={`duvida-${i}-resposta`} role="region" aria-labelledby={`duvida-${i}`}>
                    <div>
                      <p>{duvida.resposta}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="rodape" id="contato" data-faixa="rodape">
        <div className="rodape__cena">
          <h2 className="rodape__chamada" aria-label={`${BLIP.rodape.chamada[0]} ${BLIP.rodape.chamada[1]}`}>
            <span className="rodape__palavra" data-tinta="chamada-1">
              {BLIP.rodape.chamada[0]}
            </span>
            <span className="rodape__vao">
              <button
                className="rodape__aparelho aparelho"
                type="button"
                data-aparelho="rodape"
                data-modelo={apRodape.nome}
                data-giro="-14"
                aria-label={BLIP.rodape.aparelho}
                style={{ '--ap-l': apRodape.largura, '--ap-a': apRodape.altura } as React.CSSProperties}
              >
                <span className="aparelho__quadro" style={estilo(apRodape.quadro)} />
              </button>
            </span>
            <span className="rodape__palavra" data-tinta="chamada-2">
              {BLIP.rodape.chamada[1]}
            </span>
          </h2>
          <div className="rodape__contato rodape__troca">
            <a className="rodape__email" href={zap(BLIP.rodape.mensagem)} target="_blank" rel="noopener noreferrer">
              <span>(35) 98425-9797</span>
            </a>
            <a className="pilula rodape__zap" href={zap(BLIP.rodape.mensagem)} target="_blank" rel="noopener noreferrer">
              <span>{BLIP.rodape.botao}</span>
              <Seta />
            </a>
          </div>
        </div>
        <div className="rodape__pe">
          <div className="rodape__firma">
            <img className="rodape__logo" src="/brand/zoryon.webp" width={66} height={66} alt="" loading="lazy" decoding="async" />
            <p className="rodape__assinatura rodape__troca">
              {BLIP.rodape.assinatura[0]}
              <br />
              {BLIP.rodape.assinatura[1]}
            </p>
          </div>
          <ul className="rodape__redes rodape__troca" aria-label="Redes">
            {BLIP.rodape.redes.map((rede) => (
              <li key={rede.url}>
                <a
                  className="pilula pilula--cheia"
                  href={rede.url}
                  target={rede.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  <span>{rede.nome}</span>
                  <Seta />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <Runtime />
    </>
  );
}
