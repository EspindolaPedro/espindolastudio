import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedTitle } from "../_components/AnimatedTitle";
import { WhatsAppButton } from "../_components/WhatsAppButton";
import { ThemeToggle } from "./ThemeToggle";
import "./bio.css";

export const metadata: Metadata = {
  title: "Pedro Espindola | Espindola Studio",
  description:
    "Sites, sistemas, automações e gestão de tráfego pago em Campo Grande, MS. Escolha por onde quer começar ou fale comigo no WhatsApp.",
  alternates: { canonical: "/bio" },
  robots: { index: false, follow: true },
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=bio";

const WHATSAPP_URL =
  "https://wa.me/5567991593756?text=" + encodeURIComponent("Olá, Pedro! Vim pelo link da bio e quero saber mais.");

// Aplica o tema salvo antes da primeira pintura, para não piscar
const themeScript = `(function(){try{var t=localStorage.getItem("espindola-bio-theme");if(t==="light"||t==="dark"){document.currentScript.parentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function BioPage() {
  return (
    <main id="bio" className="bio" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <div className="hero__glow bio__glow" aria-hidden="true" />

      <div className="bio__shell">
        {/* Topo no mesmo estilo do header do site */}
        <header className="bio-bar bio-in" style={step(0)}>
          <Link href={`/?${UTM}`} className="bio-bar__logo" aria-label="Espindola Studio, página inicial">
            <Image src="/svg/logo-dark.svg" alt="" width={118} height={29} className="bio-logo bio-logo--light" priority />
            <Image src="/svg/logo.svg" alt="" width={118} height={29} className="bio-logo bio-logo--dark" priority />
          </Link>
          <ThemeToggle />
        </header>

        {/* Apresentação */}
        <section className="bio-hero">
          <div className="bio-author bio-in" style={step(1)}>
            <span className="bio-author__photo">
              <Image src="/pedro-espindola.jpg" alt="Pedro Espindola" width={96} height={96} priority />
              <span className="bio-author__status" aria-hidden="true" />
            </span>
            <span className="bio-author__text">
              <strong>Pedro Espindola</strong>
              <span>Campo Grande, MS</span>
            </span>
          </div>

          <AnimatedTitle as="h1" title="Tecnologia e tráfego para empresas que querem" accent="vender mais." delay={0.2} />

          <p className="bio-hero__lead bio-in" style={step(3)}>
            Sites, sistemas, automações e anúncios que trazem clientes. Escolha por onde quer começar:
          </p>
        </section>

        {/* Links */}
        <nav className="bio-links" aria-label="Links da bio">
          {/* Desenvolvimento: card claro com mockup real, como os cards de serviço do site */}
          <Link href={`/?${UTM}`} className="bio-card bio-in" style={step(4)}>
            <span className="bio-card__media">
              <Image
                src="/servicos/sistemas-e-apps.png"
                alt="Sistema desenvolvido pela Espindola Studio no computador e no celular"
                fill
                sizes="(max-width: 520px) 92vw, 480px"
              />
            </span>
            <span className="bio-card__content">
              <span className="bio-card__kicker">Desenvolvimento</span>
              <span className="bio-card__title">
                Sites, sistemas e <em>automação.</em>
              </span>
              <span className="bio-card__text">Tecnologia sob medida para a sua empresa vender e operar melhor.</span>
              <span className="bio-card__cta">
                Ver projetos
                <ArrowIcon />
              </span>
            </span>
          </Link>

          {/* Loja virtual: mockup real de um e-commerce que desenvolvemos */}
          <Link href={`/loja-virtual?${UTM}`} className="bio-card bio-in" style={step(5)}>
            <span className="bio-card__media">
              <Image
                src="/projetos-realizados/uniformes-mundial-mockup.jpg"
                alt="Loja virtual da Uniformes Mundial, criada pela Espindola Studio, no notebook e no celular"
                fill
                sizes="(max-width: 520px) 92vw, 480px"
              />
            </span>
            <span className="bio-card__content">
              <span className="bio-card__kicker">Loja virtual</span>
              <span className="bio-card__title">
                Sua loja vendendo <em>24 horas por dia.</em>
              </span>
              <span className="bio-card__text">E-commerce em WooCommerce, Shopify ou Nuvemshop, pronto para vender.</span>
              <span className="bio-card__cta">
                Quero minha loja
                <ArrowIcon />
              </span>
            </span>
          </Link>

          {/* Tráfego: card branco com resultados reais */}
          <Link href={`/gestao-de-trafego?${UTM}`} className="bio-card bio-card--traffic bio-in" style={step(6)}>
            <span className="bio-card__content">
              <span className="bio-card__kicker">Tráfego pago · Meta &amp; Google</span>
              <span className="bio-card__title">
                Anúncios que <em>geram clientes.</em>
              </span>
              <span className="bio-card__text">Campanhas no Instagram, Facebook e Google com análise diária.</span>
              <span className="bio-card__cta">
                Quero vender mais
                <ArrowIcon />
              </span>
            </span>
          </Link>

          <div className="bio-actions bio-in" style={step(7)}>
            <WhatsAppButton href={WHATSAPP_URL} label="Chamar no WhatsApp" className="wa-btn--block bio-wa" />
            <a
              href="https://www.instagram.com/eupedroespindola/"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--ghost bio-insta"
            >
              <InstagramIcon />
              <span>
                Siga no Instagram <small>@eupedroespindola</small>
              </span>
            </a>
          </div>
        </nav>

        <footer className="bio-footer bio-in" style={step(8)}>
          <span>© {new Date().getFullYear()} Espindola Studio</span>
          <Link href={`/?${UTM}`}>espindolastudio.com.br</Link>
          <Link href="/politica-de-privacidade">Privacidade</Link>
        </footer>
      </div>
    </main>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19L19 5M19 5H9M19 5V15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
