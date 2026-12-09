import Image from "next/image";
import Link from "next/link";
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

export const ctaConfig: Record<
  PostCta,
  { kicker: string; title: string; text: string; href: string; label: string; external?: boolean; secondary: { href: string; label: string } }
> = {
  trafego: {
    kicker: "Tráfego pago",
    title: "Quer anúncios que tragam clientes, e não só curtidas?",
    text: "Responda 4 perguntas rápidas sobre a sua empresa. Eu analiso o seu caso e te chamo no WhatsApp com uma recomendação de investimento e de canal.",
    href: "/formulario",
    label: "Quero uma análise do meu negócio",
    secondary: { href: "/trafego-pago", label: "Como funciona a gestão de tráfego" },
  },
  loja: {
    kicker: "Loja virtual",
    title: "Quer uma loja virtual pronta para vender e anunciar?",
    text: "Conte em poucos passos o que você vende. Eu indico a plataforma certa para o seu volume e envio o orçamento pelo WhatsApp.",
    href: "/formulario-ecommerce",
    label: "Quero minha loja virtual",
    secondary: { href: "/loja-virtual", label: "Ver como criamos lojas" },
  },
  site: {
    kicker: "Sites, sistemas e IA",
    title: "Tem um projeto em mente? Vamos conversar.",
    text: "Me conte o que a sua empresa precisa. Eu respondo pelo WhatsApp com os próximos passos e uma estimativa de prazo e investimento.",
    href: `${WHATSAPP}?text=${encodeURIComponent("Olá, vim pelo blog da Espindola Studio e quero conversar sobre um projeto.")}`,
    label: "Conversar no WhatsApp",
    external: true,
    secondary: { href: "/", label: "Conhecer a Espindola Studio" },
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
        {cta.external ? (
          <a href={cta.href} className="button button--accent" target="_blank" rel="noopener noreferrer">
            {cta.label}
          </a>
        ) : (
          <Link href={cta.href} className="button button--accent">
            {cta.label}
          </Link>
        )}
        <Link href={cta.secondary.href} className="button button--ghost">
          {cta.secondary.label}
        </Link>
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
