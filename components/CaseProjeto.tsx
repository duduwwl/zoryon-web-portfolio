import { Barra, Rodape } from './Zoryon2026';
import Revela from './Revela';
import type { Projeto } from '../lib/projetos';

export default function CaseProjeto({ projeto }: { projeto: Projeto }) {
  const [hero, interna, mobile] = projeto.capturas;
  const dados = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${projeto.nome} — site`,
    about: projeto.segmento,
    url: projeto.url,
    creator: { '@type': 'ProfessionalService', name: 'Zoryon Web', url: 'https://zoryonweb.com.br' },
    locationCreated: { '@type': 'Place', name: projeto.cidade },
    description: projeto.desafio,
  };

  return (
    <div className="z26">
      <Barra ativo="projetos" />
      <main className="quadro">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />

        <div className="case-topo">
          <h1 className="entra">{projeto.nome}</h1>
          <p className="case-resumo entra">{projeto.entrega}</p>
          <div className="ficha entra">
            <div>
              <span>Segmento</span>
              {projeto.segmento}
            </div>
            <div>
              <span>Onde</span>
              {projeto.cidade}
            </div>
            <div>
              <span>Endereço</span>
              {projeto.urlEscrita ?? projeto.url?.replace('https://', '') ?? '[ENDEREÇO A CONFIRMAR]'}
            </div>
            {projeto.url ? (
              <a className="acao" href={projeto.url} target="_blank" rel="noopener noreferrer">
                Ver site no ar
              </a>
            ) : null}
            {projeto.instagram ? (
              <a className="acao-vazada" href={projeto.instagram} target="_blank" rel="noopener noreferrer">
                Instagram do cliente
              </a>
            ) : null}
          </div>
        </div>

        <div className="case-galeria">
          <img
            src={hero.src}
            alt={hero.alt}
            width={hero.largura}
            height={hero.altura}
            fetchPriority="high"
            decoding="async"
          />
          {interna || mobile ? (
            <div className="dupla">
              {[interna, mobile].filter(Boolean).map((captura) => (
                <img
                  key={captura.src}
                  src={captura.src}
                  alt={captura.alt}
                  width={captura.largura}
                  height={captura.altura}
                  loading="lazy"
                />
              ))}
            </div>
          ) : null}
        </div>

        <section className="case-texto">
          <h2 className="entra">O desafio</h2>
          <div className="entra">
            <p>{projeto.desafio}</p>
          </div>
        </section>

        <section className="case-texto">
          <h2 className="entra">O que foi construído</h2>
          <div className="entra">
            <ul>
              {projeto.construido.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-texto">
          <h2 className="entra">Decisões de design</h2>
          <div className="entra">
            <p>{projeto.decisoes}</p>
          </div>
        </section>

        <section className="case-texto">
          <h2 className="entra">Resultado</h2>
          <div className="entra">
            <p>{projeto.resultado}</p>
            {projeto.pendencia ? <p>{projeto.pendencia}</p> : null}
            <p>
              <a className="acao" href="/#contato">
                Quero um site assim
              </a>
            </p>
          </div>
        </section>
      </main>
      <Rodape />
      <Revela />
    </div>
  );
}
