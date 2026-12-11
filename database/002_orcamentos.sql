-- Pedidos de orçamento da home (components/blip/Orcamento.tsx → api/orcamento.js). Reexecutável.
CREATE TABLE IF NOT EXISTS public.orcamentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome varchar(80) NOT NULL CHECK (char_length(nome) >= 2),
  empresa varchar(80) NOT NULL DEFAULT '',
  ramo varchar(80) NOT NULL DEFAULT '',
  cidade varchar(80) NOT NULL DEFAULT '',
  tipo varchar(40) NOT NULL, -- a lista válida fica em api/orcamento.js (TIPOS)
  tem_site varchar(40) NOT NULL DEFAULT '',
  link varchar(200) NOT NULL DEFAULT '',
  prazo varchar(40) NOT NULL DEFAULT '',
  detalhes varchar(600) NOT NULL DEFAULT '',
  status varchar(20) NOT NULL DEFAULT 'novo' CHECK (status IN ('novo', 'respondido', 'fechado', 'perdido')),
  criado_em timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orcamentos_status_criado_em ON public.orcamentos (status, criado_em DESC);
