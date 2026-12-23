import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./brands";

/**
 * Título com ênfase: *palavras* saem na cor plena, _palavras_ em serifa itálica
 * roxa e o resto em tom secundário.
 */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*|_[^_]+_)/g).map((part, i) => {
        if (part.startsWith("*")) return <b key={i}>{part.slice(1, -1)}</b>;
        if (part.startsWith("_")) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Title({
  text,
  as: Tag = "h2",
  className = "",
  id,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={`title ${className}`.trim()} {...(Tag === "h2" ? { "data-reveal": "" } : {})}>
      <Emphasis text={text} />
    </Tag>
  );
}

export const delay = (i: number) => ({ "--d": i }) as CSSProperties;

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "violet" | "whats" | "ghost";
  icon?: ReactNode;
  /** Anel de luz girando: só no CTA principal da página */
  ring?: boolean;
  small?: boolean;
  block?: boolean;
  className?: string;
};

/** Botão em pílula com ícone num selo redondo. Links externos abrem em nova aba. */
export function Btn({ href, children, variant = "violet", icon, ring, small, block, className = "" }: BtnProps) {
  const external = /^https?:/.test(href);
  const mark =
    icon ??
    (variant === "whats" ? (
      <WhatsAppIcon size={small ? 19 : 24} />
    ) : external ? (
      <ArrowUpRight size={20} />
    ) : (
      <ArrowRight size={20} />
    ));
  const cls = [
    "btn",
    variant !== "violet" ? `btn--${variant}` : "",
    small ? "btn--sm" : "",
    block ? "btn--block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      <span className="btn__label">{children}</span>
      <span className="orb" aria-hidden="true">
        <span>{mark}</span>
        <span>{mark}</span>
      </span>
    </>
  );
  const link = external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
  if (!ring) return link;
  return (
    <span className="ring" style={variant === "whats" ? ({ "--ring-color": "#25d366" } as CSSProperties) : undefined}>
      <i aria-hidden="true" />
      {link}
    </span>
  );
}
