"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Btn } from "./ui";

export type NavItem = { label: string; href: string };
export type Locale = "pt" | "en";

type Props = {
  links: readonly NavItem[];
  cta: { label: string; href: string };
  /** Páginas do site que entram no menu do celular além dos links da página */
  more?: readonly NavItem[];
  categories?: readonly NavItem[];
  language?: { locale: Locale; onChange: (locale: Locale) => void; label: string };
  menuLabel?: string;
};

export function SiteHeader({ links, cta, more = [], categories = [], language, menuLabel = "Abrir menu" }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ctaVariant = cta.href.includes("wa.me") ? "whats" : "violet";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const lang = language && (
    <div className="lang" aria-label={language.label}>
      {(["pt", "en"] as const).map((item) => (
        <button key={item} type="button" aria-pressed={item === language.locale} onClick={() => language.onChange(item)}>
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
            <Image src="/svg/logo.svg" alt="Espindola Studio" width={104} height={38} priority unoptimized />
          </Link>
          <nav className="nav-links" aria-label="Navegação principal">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.href === pathname ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {lang}
            <Btn href={cta.href} variant={ctaVariant} small className="header-cta">
              {cta.label}
            </Btn>
            <button
              type="button"
              className="burger"
              aria-label={open ? "Fechar menu" : menuLabel}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="menu"
          className="menu"
          data-lenis-prevent
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <nav aria-label="Menu">
            {[...links, ...more].map((l) => (
              <Link key={l.href + l.label} href={l.href}>
                {l.label}
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          {categories.length > 0 && (
            <>
              <p className="menu__label">Categorias do blog</p>
              <nav className="menu__chips" aria-label="Categorias do blog">
                {categories.map((c) => (
                  <Link key={c.href} href={c.href}>
                    {c.label}
                  </Link>
                ))}
              </nav>
            </>
          )}
          <div className="menu__bottom">
            <Btn href={cta.href} variant={ctaVariant} block>
              {cta.label}
            </Btn>
          </div>
        </div>
      )}
    </>
  );
}
