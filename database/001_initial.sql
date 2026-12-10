-- Zoryon Web: conteúdo público e contatos. Reexecutável, sem apagar registros.
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
  slug varchar(80) PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title varchar(120) NOT NULL,
  category varchar(120) NOT NULL,
  description text NOT NULL,
  kind varchar(12) NOT NULL CHECK (kind IN ('real', 'conceptual')),
  cover_path text NOT NULL,
  cover_alt varchar(200) NOT NULL,
  cover_position varchar(40),
  external_url text CHECK (external_url IS NULL OR external_url LIKE 'https://%'),
  display_order integer NOT NULL CHECK (display_order > 0),
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS portfolio_projects_published_order
  ON public.portfolio_projects (display_order, slug) WHERE published;

CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(80) NOT NULL CHECK (char_length(name) >= 2),
  business varchar(120) NOT NULL CHECK (char_length(business) >= 2),
  need varchar(40) NOT NULL CHECK (need IN (
    'Site institucional', 'Loja virtual', 'Cardápio ou catálogo', 'Quero orientação'
  )),
  message varchar(1200) NOT NULL DEFAULT '',
  project_title varchar(120) NOT NULL,
  source varchar(20) NOT NULL CHECK (source IN ('portfolio', 'github-pages')),
  status varchar(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  consent_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_status_created_at
  ON public.leads (status, created_at DESC);

INSERT INTO public.portfolio_projects (
  slug, title, category, description, kind, cover_path, cover_alt,
  cover_position, external_url, display_order
) VALUES
  ('casa-dos-fios', 'Mundix Aviamentos', 'Loja virtual · aviamentos', 'Fios, linhas e cores organizados em uma loja digital que dá espaço ao produto e facilita a escolha.', 'real', '/project-previews/casa-dos-fios.webp', 'Página inicial da loja Mundix Aviamentos', NULL, NULL, 1),
  ('love-pets', 'Love Pets', 'Site institucional · pet shop', 'Banho, tosa, produtos e agendamento reunidos em uma experiência acolhedora para a Love Pets, em Lavras.', 'real', '/project-previews/love-pets.png', 'Página inicial do site Love Pets', NULL, 'https://lovepets.app.br/', 2),
  ('marcio-felipe-arquitetura', 'Márcio Felipe Arquitetura', 'Site institucional · arquitetura', 'Projetos de arquitetura e interiores, serviços e contato apresentados em uma experiência editorial.', 'real', '/project-previews/marcio-felipe-arquitetura.jpg', 'Página inicial do site Márcio Felipe Arquitetura', NULL, 'https://marciofelipearquitetura.com.br/', 3)
ON CONFLICT (slug) DO NOTHING;

-- Bancos já semeados com os cases conceituais: remove o que saiu da vitrine.
DELETE FROM public.portfolio_projects
WHERE slug IN (
  'wl-streetwear', 'pizza-lavras', 'aurele',
  'hamburgueria-do-gordao', 'serra-alta-imoveis', 'orale-odontologia'
);
