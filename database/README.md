# Banco Zoryon Web

O banco é **Neon Postgres**, provisionado pelo Marketplace da Vercel no projeto `zoryon-web`. O arquivo `001_initial.sql` reproduz a estrutura e os projetos reais sem apagar registros existentes.

- `portfolio_projects`: capas, textos, classificação real/conceitual e ordem de exibição.
- `leads`: contatos consentidos, com validação, estado de atendimento e data de criação.
- Índices cobrem a listagem de projetos publicados e a fila de contatos.

## Como aplicar

1. Provisione o Neon Postgres no projeto `zoryon-web` (Marketplace da Vercel). A integração grava `DATABASE_URL` nas variáveis de ambiente do projeto.
2. Rode `001_initial.sql` no SQL Editor do Neon, ou pelo terminal:

   `psql "$DATABASE_URL" -f database/001_initial.sql`

3. O script já remove os cases conceituais retirados da vitrine (`DELETE` ao final), caso o banco tenha sido semeado antes.

Nunca versione o valor de `DATABASE_URL`.

## Onde o banco é lido

`lib/database.ts` consulta `portfolio_projects` por requisição e cai na lista local de `lib/portfolio.ts` se `DATABASE_URL` faltar ou a consulta falhar — o site nunca quebra por causa do banco.

`/api/leads` exige um token Firebase App Check válido antes de inserir em `leads`. Essa rota só funciona em deploy com runtime: no export estático (`pages-dist`) ela não é publicada.

O histórico de contatos do Firestore não foi apagado nem importado. Antes de retirar o Firebase, exporte os contatos existentes, importe-os no Neon e confira as contagens.

## 002_orcamentos.sql

Pedidos do formulário de orçamento da home. A tabela é criada pela própria função `api/orcamento.js` no primeiro pedido (os segredos do Neon não saem da Vercel). Para ver os pedidos: painel do Neon (Vercel > Storage > Neon > Open in Neon > SQL Editor):

```sql
SELECT criado_em, nome, empresa, tipo, prazo, status FROM public.orcamentos ORDER BY criado_em DESC;
```

