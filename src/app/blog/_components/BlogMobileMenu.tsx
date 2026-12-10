"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type MenuLink = { label: string; href: string };

/**
 * Menu do celular no blog. O painel vai para o <body> (portal) porque o header
 * tem backdrop-filter, que prenderia um position: fixed dentro dele.
 */
export function BlogMobileMenu({
  links,
  categories,
  contactHref,
}: {
  links: MenuLink[];
  categories: MenuLink[];
  contactHref: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="blog-menu-toggle"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="blog-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div className="blog-menu" id="blog-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="blog-menu__top">
              <span className="blog-menu__title">Menu</span>
              <button type="button" className="blog-menu__close" aria-label="Fechar menu" onClick={close}>
                ×
              </button>
            </div>

            <nav className="blog-menu__nav" aria-label="Navegação principal">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={close}>
                  {l.label}
                </Link>
              ))}
            </nav>

            <span className="blog-menu__label">Categorias do blog</span>
            <nav className="blog-menu__cats" aria-label="Categorias do blog">
              {categories.map((c) => (
                <Link key={c.href} href={c.href} onClick={close}>
                  {c.label}
                </Link>
              ))}
            </nav>

            <a href={contactHref} className="button blog-menu__cta" target="_blank" rel="noopener noreferrer">
              Entrar em contato pelo WhatsApp
            </a>
          </div>,
          document.body,
        )}
    </>
  );
}
