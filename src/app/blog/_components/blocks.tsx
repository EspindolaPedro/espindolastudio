import Image from "next/image";
import type { ReactNode } from "react";
import type { PostCta, PostSource } from "../_lib/types";

/** Link para fonte externa (abre em nova aba). */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Caixa de destaque dentro do texto (dica, atenção, experiência própria). */
export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="post-note">
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}

/** Tabela com rolagem horizontal no celular. */
export function Table({ caption, head, rows }: { caption?: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="post-table">
      <table>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const WHATSAPP = "https://wa.me/5567991593756";

/** Link do WhatsApp com uma mensagem pronta sobre o assunto do post. */
export function whatsappLink(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

/** Contato do blog: sempre um botão só, direto para o WhatsApp. */
export const ctaConfig: Record<PostCta, { kicker: string; title: string; text: string; href: string }> = {
  trafego: {
    kicker: "Tráfego pago",
    title: "Quer anúncios que tragam clientes, e não só curtidas?",
    text: "Me chama no WhatsApp e conte sobre a sua empresa. Eu respondo com uma recomendação de investimento e de canal para o seu caso.",
    href: whatsappLink("Olá, vim pelo blog da Espindola Studio e quero falar sobre tráfego pago."),
  },
  loja: {
    kicker: "Loja virtual",
    title: "Quer uma loja virtual pronta para vender e anunciar?",
    text: "Me chama no WhatsApp e conte o que você vende. Eu indico a plataforma certa para o seu volume e passo o orçamento.",
    href: whatsappLink("Olá, vim pelo blog da Espindola Studio e quero falar sobre loja virtual."),
  },
  site: {
    kicker: "Sites, sistemas e IA",
    title: "Tem um projeto em mente? Vamos conversar.",
    text: "Me chama no WhatsApp e conte o que a sua empresa precisa. Eu respondo com os próximos passos e uma estimativa de prazo e investimento.",
    href: whatsappLink("Olá, vim pelo blog da Espindola Studio e quero conversar sobre um projeto."),
  },
};

export function PostCtaBox({ kind }: { kind: PostCta }) {
  const cta = ctaConfig[kind];
  return (
    <section className="post-cta" aria-labelledby="post-cta-title">
      <span className="section-kicker section-kicker--small">{cta.kicker}</span>
      <h2 id="post-cta-title">{cta.title}</h2>
      <p>{cta.text}</p>
      <div className="post-cta__actions">
        <a href={cta.href} className="button button--accent" target="_blank" rel="noopener noreferrer">
          Entrar em contato pelo WhatsApp
        </a>
      </div>
    </section>
  );
}

export function AuthorBox() {
  return (
    <section className="post-author" aria-label="Sobre o autor">
      <Image src="/pedro-espindola.jpg" alt="Pedro Espindola" width={144} height={144} className="post-author__photo" />
      <div>
        <span className="post-author__label">Escrito por</span>
        <strong>Pedro Espindola</strong>
        <p>
          Fundador da Espindola Studio, em Campo Grande (MS). Formado em Análise e Desenvolvimento de Sistemas, trabalha
          desde 2024 como desenvolvedor e gestor de tráfego, criando sites, lojas virtuais, sistemas e campanhas no Meta
          Ads e no Google Ads.
        </p>
        <a href="https://www.instagram.com/eupedroespindola/" target="_blank" rel="noopener noreferrer">
          @eupedroespindola no Instagram
        </a>
      </div>
    </section>
  );
}

export function SourcesList({ sources }: { sources: PostSource[] }) {
  return (
    <section className="post-sources" aria-labelledby="fontes">
      <h2 id="fontes">Fontes</h2>
      <ol>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>
            <span>
              {" "}
              · {source.publisher}
              {source.date ? `, ${source.date}` : ""}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
