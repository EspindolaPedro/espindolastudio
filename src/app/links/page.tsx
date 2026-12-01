import type { Metadata } from "next";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import "./links.css";

export const metadata: Metadata = {
  title: "Pedro Espindola | Links · Espindola Studio",
  description:
    "Sites, sistemas, automações e gestão de tráfego pago em Campo Grande, MS. Escolha por onde quer começar ou fale comigo no WhatsApp.",
  alternates: { canonical: "/links" },
  robots: { index: false, follow: true },
};

const UTM = "utm_source=instagram&utm_medium=bio&utm_campaign=links";

const WHATSAPP_URL =
  "https://wa.me/5567991593756?text=" + encodeURIComponent("Olá, Pedro! Vim pelo link da bio e quero saber mais.");

// Aplica o tema salvo antes da primeira pintura, para não piscar
const themeScript = `(function(){try{var t=localStorage.getItem("espindola-links-theme");if(t==="light"||t==="dark"){document.currentScript.parentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

const links = [
  {
    href: `/?${UTM}`,
    title: "Sites, sistemas e automação",
    text: "Tecnologia sob medida para a sua empresa",
    icon: <CodeIcon />,
    variant: "default",
    external: false,
  },
  {
    href: `/gestao-de-trafego?${UTM}`,
    title: "Gestão de tráfego pago",
    text: "Anúncios no Meta e Google que geram clientes",
    icon: <ChartIcon />,
    variant: "accent",
    external: false,
  },
  {
    href: WHATSAPP_URL,
    title: "Falar comigo no WhatsApp",
    text: "Atendimento direto, sem robô",
    icon: <WhatsAppIcon />,
    variant: "whatsapp",
    external: true,
  },
] as const;

export default function LinksPage() {
  return (
    <main id="lb" className="lb" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />

      <div className="lb-bg" aria-hidden="true">
        <span className="lb-orb lb-orb--1" />
        <span className="lb-orb lb-orb--2" />
        <span className="lb-orb lb-orb--3" />
        <span className="lb-grid" />
      </div>

      <ThemeToggle />

      <div className="lb-card">
        <header className="lb-profile">
          <div className="lb-avatar lb-in" style={{ "--i": 0 } as React.CSSProperties}>
            <span className="lb-avatar__ring" aria-hidden="true" />
            <Image
              src="/pedro-espindola.jpg"
              alt="Pedro Espindola"
              width={160}
              height={160}
              priority
              className="lb-avatar__img"
            />
            <span className="lb-avatar__status" aria-hidden="true" />
          </div>

          <h1 className="lb-name lb-in" style={{ "--i": 1 } as React.CSSProperties}>
            Pedro Espindola
            <svg className="lb-verified" viewBox="0 0 24 24" aria-label="Perfil oficial" role="img">
              <path d="M12 2.2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 21.8l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2Z" />
              <path className="lb-verified__check" d="m8.4 12.2 2.4 2.4 4.8-4.9" />
            </svg>
          </h1>
          <p className="lb-role lb-in" style={{ "--i": 2 } as React.CSSProperties}>
            Fundador da <strong>Espindola Studio</strong>
          </p>
          <p className="lb-bio lb-in" style={{ "--i": 3 } as React.CSSProperties}>
            Sites, sistemas e tráfego pago para empresas que querem <em>vender mais</em>.
          </p>
          <span className="lb-location lb-in" style={{ "--i": 4 } as React.CSSProperties}>
            <PinIcon /> Campo Grande, MS
          </span>
        </header>

        <nav className="lb-links" aria-label="Links">
          {links.map((link, index) => (
            <a
              key={link.title}
              href={link.href}
              className={`lb-link lb-link--${link.variant} lb-in`}
              style={{ "--i": 5 + index } as React.CSSProperties}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="lb-link__icon">{link.icon}</span>
              <span className="lb-link__body">
                <strong>{link.title}</strong>
                <span>{link.text}</span>
              </span>
              <span className="lb-link__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          ))}
        </nav>

        <footer className="lb-footer lb-in" style={{ "--i": 9 } as React.CSSProperties}>
          <a
            href="https://www.instagram.com/eupedroespindola/"
            target="_blank"
            rel="noopener noreferrer"
            className="lb-social"
            aria-label="Instagram @eupedroespindola"
          >
            <InstagramIcon />
          </a>
          <span>© {new Date().getFullYear()} Espindola Studio</span>
        </footer>
      </div>
    </main>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function CodeIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 8.5h18M9.5 12.5 7.5 14.5l2 2M14.5 12.5l2 2-2 2" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg {...iconProps}>
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.6A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M9 8.5c.3 2.8 2.7 5.3 5.6 5.8l1.1-1.2-1.9-1-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-1-1.9L9 8.5Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg {...iconProps} width="14" height="14">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
