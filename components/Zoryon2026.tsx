import { projetos, projetosDestaque, projetosNoAr, type Projeto } from '../lib/projetos';
import { CIDADE, INSTAGRAM, INSTAGRAM_ARROBA, WHATSAPP } from '../lib/contato';
import FormularioContato from './FormularioContato';
import Revela from './Revela';

const ANO = new Date().getFullYear();

/* ---------------- barra e rodapé ---------------- */

export function Barra({ ativo }: { ativo?: 'projetos' | 'servico' }) {
  return (
    <header className="barra">
      <a className="marca" href="/">
        <img src="/brand/zoryon.webp" alt="" width={30} height={30} />
        Zoryon Web
      </a>
      <nav aria-label="Seções do site">
        <a href="/projetos" aria-current={ativo === 'projetos' ? 'page' : undefined}>
          Projetos
        </a>
        <a href="/#servicos">Serviços</a>
        <a href="/#processo">Processo</a>
        <a href="/#sobre">Sobre</a>
        <a href="/#contato">Contato</a>
      </nav>
      <a className="acao" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
        Solicitar orçamento
      </a>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="frase">
        <p>Sites com identidade própria.</p>
        <small>
          Zoryon Web · {CIDADE} · {ANO}
        </small>
      </div>
      <nav className="navegar" aria-label="Links do rodapé">
        <a href="/projetos">Projetos</a>
        <a href="/criacao-de-sites">Criação de sites</a>
        <a href="/lojas-virtuais">Lojas virtuais</a>
        <a href="/landing-pages">Landing pages</a>
        <a href="/criacao-de-sites-lavras">Sites em Lavras</a>
      </nav>
      <div className="lugar">
        Lavras
        <br />
        Minas Gerais
        <br />
        Atendimento remoto
      </div>
      <div className="email">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          {INSTAGRAM_ARROBA}
        </a>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          (35) 98425-9797
        </a>
      </div>
      <div className="nome-grande" aria-hidden="true">
        Zoryon
      </div>
      <a className="convite" href="#contato">
        <span>Vamos conversar sobre o seu site</span>
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
          <path d="M14 42 42 14M20 14h22v22" />
        </svg>
      </a>
    </footer>
  );
}

/* ---------------- hero: anel de telas reais ---------------- */

function quadrosDoAnel() {
  const fontes = projetosNoAr.flatMap((projeto) => [
    { projeto, captura: projeto.capturas[0] },
    { projeto, captura: projeto.capturas[2] },
    { projeto, captura: projeto.capturas[1] },
  ]);
  const total = 18;
  return Array.from({ length: total }, (_, indice) => {
    const angulo = (indice / total) * Math.PI * 2 - Math.PI / 2;
    const { projeto, captura } = fontes[indice % fontes.length];
    const retrato = captura.altura > captura.largura;
    return {
      chave: `${projeto.slug}-${indice}`,
      projeto,
      captura,
      cos: Math.cos(angulo).toFixed(4),
      sin: Math.sin(angulo).toFixed(4),
      largura: retrato ? 92 : 136,
      giro: (Math.cos(angulo) * -12).toFixed(1),
    };
  });
}

export function Hero() {
  const quadros = quadrosDoAnel();
  return (
    <section className="hero" aria-labelledby="titulo-home">
      <div className="anel" aria-hidden="false">
        {quadros.map((quadro) => (
          <a
            key={quadro.chave}
            className="anel-quadro"
            href={`/projetos/${quadro.projeto.slug}`}
            style={
              {
                '--cos': quadro.cos,
                '--sin': quadro.sin,
                '--w': quadro.largura,
                '--giro': `${quadro.giro}deg`,
              } as React.CSSProperties
            }
          >
            <img
              src={quadro.captura.src}
              alt={`${quadro.projeto.nome} — site no ar`}
              width={quadro.captura.largura}
              height={quadro.captura.altura}
              loading="lazy"
              decoding="async"
            />
          </a>
        ))}
      </div>

      <div className="hero-nucleo">
        <h1 id="titulo-home">
          <span className="linha">
            <span style={{ '--atraso': '0ms' } as React.CSSProperties}>Sites no ar</span>
          </span>
          <span className="linha">
            <span style={{ '--atraso': '110ms' } as React.CSSProperties}>para empresas reais</span>
          </span>
        </h1>
        <p>A Zoryon Web cria sites, lojas virtuais, apps e SaaS. De Lavras-MG para todo o Brasil.</p>
        <a className="acao" href="#trabalho">
          Ver os sites no ar
        </a>
      </div>
    </section>
  );
}

/* ---------------- trabalho ---------------- */

function Faixa({ projeto }: { projeto: Projeto }) {
  return (
    <article className="faixa">
      <div className="faixa-telas">
        {projeto.capturas.map((captura) => (
          <img
            key={captura.src}
            src={captura.src}
            alt={captura.alt}
            width={captura.largura}
            height={captura.altura}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <div className="faixa-fatos quadro">
        <h3 className="nome">
          <b>{projeto.nome}</b>
          <span>{projeto.segmento}</span>
        </h3>
        <p className="cidade">{projeto.cidade}</p>
        <p className="endereco">{projeto.urlEscrita ?? projeto.url?.replace('https://', '')}</p>
        <div className="links">
          <a className="acao-vazada" href={`/projetos/${projeto.slug}`}>
            Ver o case
          </a>
          {projeto.url ? (
            <a className="acao-vazada" href={projeto.url} target="_blank" rel="noopener noreferrer">
              Abrir o site no ar
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Trabalho() {
  return (
    <section className="secao trabalho" id="trabalho" aria-labelledby="titulo-trabalho">
      <h2 className="titulo-secao quadro entra" id="titulo-trabalho">
        Sites que estão no ar agora
      </h2>
      {projetosDestaque.map((projeto) => (
        <div className="entra" key={projeto.slug}>
          <Faixa projeto={projeto} />
        </div>
      ))}
      <div className="quadro entra">
        <a className="acao" href="/projetos">
          Ver todos os projetos
        </a>
      </div>
    </section>
  );
}

/* ---------------- clientes ---------------- */

export function Clientes() {
  return (
    <section className="secao quadro" aria-labelledby="titulo-clientes">
      <div className="clientes">
        <h2 className="entra" id="titulo-clientes">
          Quem já está no ar
        </h2>
        <div className="clientes-lista entra">
          {projetos.map((projeto) => (
            <p key={projeto.slug}>
              {projeto.nome} <span className="tipo">{projeto.segmento}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- números ---------------- */

export function Numeros() {
  const segmentos = new Set(projetos.flatMap((projeto) => projeto.tags));
  const cidades = new Set(
    projetos
      .map((projeto) => projeto.cidade)
      .filter((cidade) => cidade.includes('·'))
      .flatMap((cidade) => cidade.split('·')[0].split(' e ').map((parte) => parte.trim())),
  );
  const numeros = [
    { valor: String(projetosNoAr.length), nota: 'sites entregues e no ar' },
    { valor: String(segmentos.size), nota: 'segmentos atendidos, da saúde à construção' },
    { valor: String(cidades.size), nota: 'cidades de Minas com cliente atendido presencialmente' },
  ];
  return (
    <section className="secao quadro" aria-labelledby="titulo-numeros">
      <div className="numeros">
        <h2 className="entra" id="titulo-numeros">
          Lavras-MG e atendimento remoto em todo o Brasil
        </h2>
        <div className="numeros-lista">
          {numeros.map((numero) => (
            <div className="entra" key={numero.nota}>
              <strong>{numero.valor}</strong>
              <span>{numero.nota}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- serviços ---------------- */

const SERVICOS = [
  {
    grupo: 'Para apresentar a empresa',
    itens: [
      'Site institucional',
      'Portfólio editorial',
      'Landing page de campanha',
      'Página de SEO local',
    ],
    quando: 'Quando o cliente procura você no Google e precisa entender o que você faz antes de ligar.',
  },
  {
    grupo: 'Para vender e mostrar produto',
    itens: ['Loja virtual', 'Catálogo com orçamento no WhatsApp', 'Vitrine de coleções', 'Carrinho e checkout'],
    quando: 'Quando a escolha depende de ver o produto: cor, tamanho, variação, preço.',
  },
  {
    grupo: 'Para a operação do dia',
    itens: ['Agendamento on-line', 'Painel administrativo', 'App', 'SaaS', 'Software sob medida'],
    quando: 'Quando o negócio tem um processo próprio: agenda, pedido, cadastro, equipe.',
  },
];

export function Servicos() {
  return (
    <section className="secao quadro" id="servicos" aria-labelledby="titulo-servicos">
      <div className="servicos">
        <h2 className="entra" id="titulo-servicos">
          O que construo
        </h2>
        {SERVICOS.map((servico) => (
          <div className="servicos-coluna entra" key={servico.grupo}>
            <b>{servico.grupo}</b>
            {servico.itens.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        ))}
        <p className="servicos-nota entra">
          Site apresenta a empresa e recebe contatos. SaaS oferece um serviço digital a vários clientes. Software sob
          medida resolve um processo que só a sua operação tem.
        </p>
      </div>
    </section>
  );
}

/* ---------------- processo ---------------- */

const PROCESSO = [
  {
    inicio: 'Para começar,',
    texto:
      'conversamos sobre o negócio: quem procura por você, o que a pessoa precisa decidir e o que hoje trava essa decisão. Saio dessa conversa com a lista de páginas e o que cada uma precisa responder.',
  },
  {
    inicio: 'Planejado o conteúdo,',
    texto:
      'desenho a estrutura e a direção visual: tipografia, cor, ritmo das seções e as imagens necessárias. Você vê a direção antes de existir código.',
  },
  {
    inicio: 'Na construção,',
    texto:
      'o site é escrito à mão, sem template: HTML semântico, imagens no tamanho certo, agendamento e painel quando o negócio pede.',
  },
  {
    inicio: 'Antes de publicar,',
    texto:
      'refino em telas reais — 390px, 768px, 1024px e 1440px — e corrijo o que só aparece no celular de verdade: toque, contraste, peso das imagens.',
  },
  {
    inicio: 'Na publicação,',
    texto:
      'registro o domínio próprio, configuro o certificado, subo o site e confiro os links, o WhatsApp e a indexação. Depois disso, você continua com acesso direto a mim.',
  },
];

export function Processo() {
  return (
    <section className="secao quadro" id="processo" aria-labelledby="titulo-processo">
      <div className="processo">
        <h2 className="entra" id="titulo-processo">
          Como um site sai do zero
        </h2>
        {PROCESSO.map((etapa) => (
          <p className="entra" key={etapa.inicio}>
            <b>{etapa.inicio}</b> {etapa.texto}
          </p>
        ))}
      </div>
    </section>
  );
}

/* ---------------- sobre ---------------- */

export function Sobre() {
  return (
    <section className="secao quadro" id="sobre" aria-labelledby="titulo-sobre">
      <h2 className="sr-only" id="titulo-sobre">
        Sobre a Zoryon Web
      </h2>
      <div className="sobre">
        <div className="sobre-fatos entra">
          <div>
            <span>Base</span>
            <b>Lavras, Minas Gerais</b>
          </div>
          <div>
            <span>Atendimento</span>
            <b>Presencial em Lavras e remoto no Brasil</b>
          </div>
          <div>
            <span>Projetos no ar</span>
            <b>{projetosNoAr.length}</b>
          </div>
        </div>
        <div className="entra">
          <p>
            A Zoryon Web é um estúdio de uma pessoa só: eu converso, desenho, programo e publico. É por isso que nenhum
            site daqui sai igual ao anterior, e é por isso que você fala sempre com quem está construindo.
          </p>
          <p className="vaga">
            [TEXTO PESSOAL DO SOBRE] — duas ou três frases suas: quem é você, desde quando faz isso e por que faz.
            <br />
            [FOTO DO SOBRE] — uma foto sua, de preferência no ambiente de trabalho, em 4:5.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- depoimentos ----------------
   Nada inventado: a seção só aparece quando houver depoimento real aqui.
   Modelo: { pessoa: 'Nome', papel: 'Cliente, Empresa', texto: 'O que a pessoa disse.' } */

type Depoimento = { pessoa: string; papel: string; texto: string };

export const DEPOIMENTOS: Depoimento[] = [];

export function Depoimentos() {
  if (!DEPOIMENTOS.length) return null;
  return (
    <section className="secao quadro" aria-labelledby="titulo-depoimentos">
      <div className="clientes">
        <h2 className="entra" id="titulo-depoimentos">
          O que os clientes dizem
        </h2>
        <div className="clientes-lista entra">
          {DEPOIMENTOS.map((item) => (
            <p key={item.pessoa}>
              {item.texto} <span className="tipo">{item.pessoa}, {item.papel}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- contato ---------------- */

export function Contato() {
  const tira = projetosNoAr.flatMap((projeto) => projeto.capturas.slice(0, 2));
  return (
    <section className="contato quadro" id="contato" aria-labelledby="titulo-contato">
      <div className="contato-tira" aria-hidden="true">
        {tira.map((captura) => (
          <img key={captura.src} src={captura.src} alt="" width={captura.largura} height={captura.altura} loading="lazy" />
        ))}
      </div>
      <h2 className="entra" id="titulo-contato">
        Conte o que você precisa
      </h2>
      <FormularioContato />
      <div className="contato-diretos">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          WhatsApp (35) 98425-9797
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram {INSTAGRAM_ARROBA}
        </a>
        <span>{CIDADE}</span>
      </div>
    </section>
  );
}

/* ---------------- página ---------------- */

export function Home() {
  return (
    <>
      <a className="pular" href="#trabalho">
        Pular para os projetos
      </a>
      <Barra />
      <main>
        <Hero />
        <Trabalho />
        <Clientes />
        <Numeros />
        <Servicos />
        <Processo />
        <Sobre />
        <Depoimentos />
        <Contato />
      </main>
      <Rodape />
      <Revela />
    </>
  );
}
