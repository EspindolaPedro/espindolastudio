import Image from "next/image";
import Link from "next/link";
import { ctaConfig } from "./blocks";
import { BlogMobileMenu } from "./BlogMobileMenu";
import { categories, categoryPath } from "../_lib/categories";
import { getPosts } from "../_lib/posts";
import type { PostCta } from "../_lib/types";

const navLinks = [
  { label: "Tráfego pago", href: "/trafego-pago" },
  { label: "Loja virtual", href: "/loja-virtual" },
  { label: "Sites e sistemas", href: "/" },
  { label: "Blog", href: "/blog" },
];

/** Header no mesmo estilo das LPs: logo, links principais e um botão de contato. */
export function BlogHeader({ cta = "site" }: { cta?: PostCta }) {
  const action = ctaConfig[cta];
  const posts = getPosts();
  const menuCategories = categories
    .filter((c) => posts.some((p) => p.category === c.name))
    .map((c) => ({ label: c.name, href: categoryPath(c) }));
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
          <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
        </Link>
        <nav className="nav-links" aria-label="Navegação principal">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="blog-header__actions">
          <a href={action.href} className="button button--small tp-header-cta" target="_blank" rel="noopener noreferrer">
            Entrar em contato
          </a>
          <BlogMobileMenu links={navLinks} categories={menuCategories} contactHref={action.href} />
        </div>
      </div>
    </header>
  );
}

export function BlogFooter() {
  return (
    <footer className="tp-footer">
      <div className="shell">
        <div className="tp-footer__top">
          <div className="tp-footer__brand">
            <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
              <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
            </Link>
            <p>Sites, lojas virtuais, sistemas, automações com IA e tráfego pago para empresas que querem vender mais.</p>
          </div>

          <nav className="tp-footer__links" aria-label="Links do rodapé">
            <span className="tp-footer__links-title">Links</span>
            <Link href="/trafego-pago">Tráfego pago</Link>
            <Link href="/loja-virtual">Loja virtual</Link>
            <Link href="/">Sites e sistemas</Link>
            <Link href="/blog">Blog</Link>
            <a href="https://www.instagram.com/eupedroespindola/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </nav>
        </div>

        <div className="tp-footer__bottom">
          <span>© {new Date().getFullYear()} Espindola Studio · Campo Grande, MS</span>
          <Link href="/politica-de-privacidade">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
