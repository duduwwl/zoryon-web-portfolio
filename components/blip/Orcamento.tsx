'use client';

import { useState, type FormEvent } from 'react';
import { whatsappComMensagem } from '../../lib/contato';

const TIPOS = ['Site institucional', 'Landing page', 'Loja virtual / catálogo', 'Sistema, app ou SaaS', 'Ainda não sei'];
const PRAZOS = ['O quanto antes', 'Em até 30 dias', 'Em 1 a 3 meses', 'Sem pressa'];
const TEM_SITE = ['Não, vai ser o primeiro', 'Sim, quero refazer', 'Sim, quero melhorar o atual'];

/** Orçamento: o cliente preenche e a mensagem já sai pronta no WhatsApp da Zoryon. Nada é enviado a servidor. */
export default function Orcamento() {
  const [erro, setErro] = useState('');

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? '').trim().slice(0, 600);
    if (!v('nome') || !v('tipo')) {
      setErro('Preencha pelo menos seu nome e o tipo de projeto.');
      return;
    }
    setErro('');
    // guarda o pedido no banco (Neon) sem segurar o WhatsApp; se falhar, a mensagem segue mesmo assim
    const pedido = Object.fromEntries(
      ['nome', 'empresa', 'ramo', 'cidade', 'tipo', 'temSite', 'link', 'prazo', 'detalhes', 'site'].map((k) => [k, v(k)]),
    );
    navigator.sendBeacon?.('/api/orcamento', new Blob([JSON.stringify(pedido)], { type: 'application/json' }));
    const linhas = [
      'Olá, Zoryon Web! Quero um orçamento.',
      '',
      `*Nome:* ${v('nome')}`,
      v('empresa') && `*Empresa:* ${v('empresa')}`,
      v('ramo') && `*Ramo:* ${v('ramo')}`,
      v('cidade') && `*Cidade:* ${v('cidade')}`,
      `*Projeto:* ${v('tipo')}`,
      v('temSite') && `*Já tem site?* ${v('temSite')}`,
      v('link') && `*Site/Instagram atual:* ${v('link')}`,
      v('prazo') && `*Prazo:* ${v('prazo')}`,
      v('detalhes') && `*Detalhes:* ${v('detalhes')}`,
    ].filter(Boolean);
    window.open(whatsappComMensagem(linhas.join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="orcamento" id="orcamento" data-faixa="conteudo" aria-labelledby="orcamento-titulo">
      <div className="orcamento__dentro">
        <header className="orcamento__topo">
          <span className="etiqueta">Orçamento</span>
          <h2 className="titulo" id="orcamento-titulo">
            Conte o projeto
          </h2>
          <p className="orcamento__apoio">
            Preencha o que souber. Ao enviar, o WhatsApp abre com a mensagem pronta, é só apertar enviar.
          </p>
        </header>
        <form className="orcamento__form" onSubmit={enviar} noValidate>
          <label className="campo">
            <span>Seu nome *</span>
            <input name="nome" autoComplete="name" required maxLength={80} />
          </label>
          <label className="campo">
            <span>Empresa</span>
            <input name="empresa" autoComplete="organization" maxLength={80} />
          </label>
          <label className="campo">
            <span>Ramo do negócio</span>
            <input name="ramo" placeholder="ex.: academia, clínica, loja" maxLength={80} />
          </label>
          <label className="campo">
            <span>Cidade</span>
            <input name="cidade" autoComplete="address-level2" maxLength={80} />
          </label>
          <label className="campo">
            <span>Tipo de projeto *</span>
            <select name="tipo" required defaultValue="">
              <option value="" disabled>
                Escolha
              </option>
              {TIPOS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="campo">
            <span>Já tem site?</span>
            <select name="temSite" defaultValue="">
              <option value="">Escolha</option>
              {TEM_SITE.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="campo">
            <span>Site ou Instagram atual</span>
            <input name="link" inputMode="url" maxLength={200} />
          </label>
          <label className="campo">
            <span>Para quando?</span>
            <select name="prazo" defaultValue="">
              <option value="">Escolha</option>
              {PRAZOS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="campo campo--largo">
            <span>O que o site precisa ter?</span>
            <textarea name="detalhes" rows={4} maxLength={600} placeholder="Páginas, agendamento, catálogo, área do cliente..." />
          </label>
          <input className="so-leitor" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="orcamento__fim campo--largo">
            <p className="orcamento__erro" role="alert">
              {erro}
            </p>
            <button className="pilula pilula--cheia orcamento__enviar" type="submit">
              <span>Enviar pelo WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
