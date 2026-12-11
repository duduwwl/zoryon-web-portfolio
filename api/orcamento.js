// Vercel Function: grava o pedido de orçamento no Neon (tabela public.orcamentos, database/002_orcamentos.sql).
// O site é exportado estático; esta função roda à parte, em /api/orcamento. O WhatsApp abre no navegador de qualquer jeito.
import { neon } from '@neondatabase/serverless';

const TIPOS = ['Site institucional', 'Landing page', 'Loja virtual / catálogo', 'Sistema, app ou SaaS', 'Ainda não sei'];
const LIMITES = { nome: 80, empresa: 80, ramo: 80, cidade: 80, tipo: 40, temSite: 40, link: 200, prazo: 40, detalhes: 600 };

let pronto;
async function criarTabela(sql) {
  await sql`CREATE TABLE IF NOT EXISTS public.orcamentos (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome varchar(80) NOT NULL CHECK (char_length(nome) >= 2),
    empresa varchar(80) NOT NULL DEFAULT '',
    ramo varchar(80) NOT NULL DEFAULT '',
    cidade varchar(80) NOT NULL DEFAULT '',
    tipo varchar(40) NOT NULL,
    tem_site varchar(40) NOT NULL DEFAULT '',
    link varchar(200) NOT NULL DEFAULT '',
    prazo varchar(40) NOT NULL DEFAULT '',
    detalhes varchar(600) NOT NULL DEFAULT '',
    status varchar(20) NOT NULL DEFAULT 'novo' CHECK (status IN ('novo', 'respondido', 'fechado', 'perdido')),
    criado_em timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS orcamentos_status_criado_em ON public.orcamentos (status, criado_em DESC)`;
}

function validar(corpo) {
  if (!corpo || typeof corpo !== 'object') return null;
  const v = {};
  for (const [k, max] of Object.entries(LIMITES)) {
    const valor = corpo[k] ?? '';
    if (typeof valor !== 'string' || valor.length > max) return null;
    v[k] = valor.trim();
  }
  if (v.nome.length < 2 || !TIPOS.includes(v.tipo)) return null;
  return v;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').end();
  if (!process.env.DATABASE_URL) return res.status(503).end();
  const origem = req.headers.origin || '';
  if (origem && !/^https:\/\/(www\.)?zoryonweb\.com\.br$|^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origem)) return res.status(403).end();

  let corpo = req.body;
  if (typeof corpo === 'string') {
    if (corpo.length > 4096) return res.status(413).end();
    try { corpo = JSON.parse(corpo); } catch { return res.status(400).end(); }
  }
  // campo isca: robô preenche, gente não vê
  if (corpo && corpo.site) return res.status(204).end();
  const o = validar(corpo);
  if (!o) return res.status(400).end();

  try {
    const sql = neon(process.env.DATABASE_URL);
    // os segredos do banco não saem da Vercel: a tabela nasce aqui, uma vez por instância (o SQL é o de 002_orcamentos.sql)
    pronto ??= criarTabela(sql).catch((e) => { pronto = undefined; throw e; });
    await pronto;
    await sql`
      INSERT INTO public.orcamentos (nome, empresa, ramo, cidade, tipo, tem_site, link, prazo, detalhes)
      VALUES (${o.nome}, ${o.empresa}, ${o.ramo}, ${o.cidade}, ${o.tipo}, ${o.temSite}, ${o.link}, ${o.prazo}, ${o.detalhes})
    `;
    return res.status(204).end();
  } catch (erro) {
    console.error('Falha ao gravar orçamento.', erro);
    return res.status(500).end();
  }
}
