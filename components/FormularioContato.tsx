'use client';

import { useState } from 'react';
import { whatsappComMensagem } from '../lib/contato';

const TIPOS = [
  'Site institucional',
  'Loja virtual ou catálogo',
  'Landing page',
  'Sistema com agendamento ou painel',
  'App, SaaS ou software sob medida',
  'Ainda não sei',
];

/** Monta a mensagem e abre o WhatsApp já preenchido. Não guarda nada. */
export default function FormularioContato() {
  const [tipo, setTipo] = useState(TIPOS[0]);

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const nome = String(dados.get('nome') ?? '').trim();
    const empresa = String(dados.get('empresa') ?? '').trim();
    const mensagem = String(dados.get('mensagem') ?? '').trim();
    const texto = [
      `Olá! Vim pelo site da Zoryon Web.`,
      `Nome: ${nome}`,
      empresa ? `Empresa: ${empresa}` : null,
      `Tipo de projeto: ${tipo}`,
      mensagem ? `Mensagem: ${mensagem}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsappComMensagem(texto), '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="contato-forma" onSubmit={enviar}>
      <label>
        Nome
        <input name="nome" required autoComplete="name" placeholder="Como devo te chamar" />
      </label>
      <label>
        Empresa
        <input name="empresa" autoComplete="organization" placeholder="Nome do negócio" />
      </label>
      <label>
        Tipo de projeto
        <select name="tipo" value={tipo} onChange={(evento) => setTipo(evento.target.value)}>
          {TIPOS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="largo">
        Mensagem
        <textarea name="mensagem" placeholder="Conte em poucas linhas o que você precisa" />
      </label>
      <button className="acao" type="submit">
        Abrir no WhatsApp
      </button>
      <small>O formulário não envia nada sozinho: ele monta a mensagem e abre a conversa no WhatsApp para você revisar.</small>
    </form>
  );
}
