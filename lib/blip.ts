/* Conteúdo da home. Nada aqui é inventado: os projetos vêm de lib/projetos.ts (sites reais, no ar)
   e os números são contados a partir deles. O que a Zoryon ainda não informou fica [preencher]. */

import { projetos, projetosNoAr, type Projeto } from './projetos';
import { INSTAGRAM, INSTAGRAM_ARROBA, WHATSAPP_NUMERO } from './contato';

/** Cor de fundo da janela da mancha, uma por projeto (lida do próprio print). */
const CORES: Record<string, string> = {
  'up-fitness-zona-sul': '#f07c12',
  'dekorar-tintas': '#e8541f',
  'dra-marilia-vaz': '#c9a227',
  'cr-solucoes-epis': '#1f4ea8',
  'divino-look': '#b03a63',
  'espaco-reluz': '#8d6cc4',
  'love-pets': '#2aa6a0',
  'marcio-felipe-arquitetura': '#6b6f76',
  'mundix-aviamentos': '#d2691e',
};

export type ProjetoTela = {
  nome: string;
  slug: string;
  cor: string;
  tipo: string;
  ramo: string;
  ano: string;
  resultado: string;
  url?: string;
};

const tipoDoProjeto = (projeto: Projeto) =>
  projeto.tags.includes('Lojas & Catálogos') ? 'Loja e catálogo' : 'Site';

export const projetosTela: ProjetoTela[] = projetos.map((projeto) => ({
  nome: projeto.nome,
  slug: projeto.slug,
  cor: CORES[projeto.slug] ?? '#007bfd',
  tipo: tipoDoProjeto(projeto),
  ramo: projeto.segmento,
  ano: projeto.cidade,
  resultado: projeto.resultado,
  url: projeto.url,
}));

const cidades = new Set(
  projetos
    .map((projeto) => projeto.cidade)
    .filter((cidade) => cidade.includes('·'))
    .flatMap((cidade) => cidade.split('·')[0].split(' e ').map((parte) => parte.trim())),
);

const segmentos = new Set(projetos.flatMap((projeto) => projeto.tags));

export const BLIP = {
  marca: {
    nome: 'Zoryon',
    complemento: 'web',
    completo: 'Zoryon Web',
  },
  hero: {
    frase: 'Sites, lojas virtuais, apps e SaaS feitos em Lavras-MG para o Brasil inteiro',
    aparelho: 'Televisão da Zoryon: trocar de canal',
  },
  servicos: {
    titulo: 'Escolha o canal',
    apoio: 'Quatro frentes, uma em cada canal.',
    itens: [
      {
        canal: 'Canal 1',
        nome: 'Sites',
        frase: 'O endereço oficial da empresa, com desenho próprio.',
        prazo: 'prazo sob consulta',
        mensagem: 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre um site.',
      },
      {
        canal: 'Canal 2',
        nome: 'Landing pages',
        frase: 'Uma página, um objetivo: o contato.',
        prazo: 'prazo sob consulta',
        mensagem: 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre uma landing page.',
      },
      {
        canal: 'Canal 3',
        nome: 'Lojas e catálogos',
        frase: 'Do produto na vitrine ao pedido no WhatsApp.',
        prazo: 'prazo sob consulta',
        mensagem: 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre uma loja virtual.',
      },
      {
        canal: 'Canal 4',
        nome: 'Apps, SaaS e sistemas',
        frase: 'Agendamento, painel e software sob medida.',
        prazo: 'prazo sob consulta',
        mensagem: 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre um sistema ou app.',
      },
    ],
  },
  trabalhos: {
    titulo: 'No ar',
    apoio: `${projetosNoAr.length} sites entregues, cada um com o endereço aberto ao lado.`,
  },
  manifesto: {
    rotulo: 'O estúdio',
    frase: 'Site de template todo mundo tem. O seu precisa parecer com a sua empresa.',
    texto:
      'Site, loja, landing page ou sistema: desenho próprio, carregamento rápido e texto que explica o negócio. Em Lavras, pessoalmente; no resto do Brasil, à distância.',
    numeros: [
      { valor: String(projetosNoAr.length), legenda: 'sites entregues e no ar' },
      { valor: String(segmentos.size), legenda: 'segmentos atendidos' },
      { valor: String(cidades.size), legenda: 'cidades de Minas atendidas de perto' },
    ],
  },
  processo: {
    titulo: 'Do primeiro oi ao site no ar',
    etapas: [
      { dia: 'Passo 1', titulo: 'Entender', texto: 'Quem procura pela empresa, o que a pessoa precisa decidir e o que hoje trava essa decisão.' },
      { dia: 'Passo 2', titulo: 'Planejar', texto: 'A lista de páginas, a estrutura e a direção visual: tipografia, cor e ritmo, antes de existir código.' },
      { dia: 'Passo 3', titulo: 'Construir', texto: 'O site escrito à mão, sem template: HTML semântico, imagem no tamanho certo, painel quando o negócio pede.' },
      { dia: 'Passo 4', titulo: 'Refinar', texto: 'Conferência em telas reais, de 390 a 1440 px, com o que só aparece no celular de verdade.' },
      { dia: 'Passo 5', titulo: 'Publicar', texto: 'Domínio, certificado, indexação e contato testado. Depois disso, você fala direto comigo.' },
    ],
  },
  duvidas: {
    titulo: 'Antes de chamar',
    lista: [
      {
        pergunta: 'Quanto custa?',
        resposta: 'Depende do tipo e do tamanho do projeto: uma landing page custa menos que uma loja com catálogo ou um sistema. Preencha o orçamento acima e eu respondo no WhatsApp com o valor fechado.',
      },
      {
        pergunta: 'Em quanto tempo fica pronto?',
        resposta: 'O prazo depende da quantidade de páginas e do material pronto (textos e fotos). Ele vem definido junto com o orçamento, antes de começar.',
      },
      {
        pergunta: 'Quem escreve os textos?',
        resposta: 'Eu escrevo a partir da conversa com você, e você revisa antes de publicar. Nenhum texto genérico de template.',
      },
      {
        pergunta: 'O site é feito sob medida ou em template?',
        resposta: 'Sob medida. Cada projeto desta página tem estrutura e visual próprios, escritos à mão para o negócio do cliente.',
      },
      {
        pergunta: 'Vocês cuidam de domínio e hospedagem?',
        resposta: 'Sim: registro do domínio, certificado e publicação ficam comigo, e tudo fica no nome da sua empresa.',
      },
      {
        pergunta: 'Atende fora de Lavras?',
        resposta: 'Atendo. Em Lavras dá para conversar pessoalmente; no resto do Brasil, tudo por WhatsApp e chamada de vídeo.',
      },
    ],
  },
  rodape: {
    chamada: ['Chama', 'aí'],
    aparelho: 'Televisão de bolso: trocar de canal',
    whatsapp: WHATSAPP_NUMERO,
    mensagem: 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre um projeto.',
    botao: 'Chamar no WhatsApp',
    redes: [
      { nome: `Instagram ${INSTAGRAM_ARROBA}`, url: INSTAGRAM },
      { nome: 'Ver todos os projetos', url: '/projetos' },
    ],
    assinatura: ['Zoryon Web · Lavras/MG.', 'Atendimento remoto em todo o Brasil.'],
  },
  aparelhos: { hero: 'tv', servicos: 'tv', rodape: 'tv-retrato' },
} as const;
