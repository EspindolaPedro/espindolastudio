import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Botão com texto à esquerda e ícone à direita.
 * No hover o texto some e o ícone cresce e vai para o meio.
 * Estilos: .wa-btn em globals.css (variantes --accent, --block).
 */
export function RevealButton({
  href,
  label,
  icon,
  className = "",
  external = false,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`wa-btn ${className}`.trim()}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="wa-btn__label">{label}</span>
      <span className="wa-btn__icon" aria-hidden="true">
        {icon}
      </span>
    </Link>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg className="wa-btn__arrow" viewBox="0 0 24 24" fill="none">
      <path d="M5 19L19 5M19 5H9M19 5V15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
