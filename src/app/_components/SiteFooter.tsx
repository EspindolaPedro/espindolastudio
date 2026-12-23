import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL, WHATSAPP_BUDGET } from "../_lib/links";
import { InstagramIcon, WhatsAppIcon } from "./ui/brands";

const PT = {
  text: "Sites, lojas virtuais, sistemas, automações com IA e tráfego pago para empresas que querem vender mais.",
  pages: "Páginas",
  contact: "Contato",
  privacy: "Política de privacidade",
  home: "Sites e sistemas",
  traffic: "Tráfego pago",
  store: "Loja virtual",
};

export function SiteFooter({
  copy = PT,
  whatsappUrl = WHATSAPP_BUDGET,
}: {
  copy?: typeof PT;
  whatsappUrl?: string;
}) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="signature" data-progress="rise" aria-hidden="true">
          <svg viewBox="0 0 1000 132">
            {["signature__line", "signature__fill"].map((layer) => (
              <text key={layer} className={layer} x="0" y="100" textLength="962" lengthAdjust="spacingAndGlyphs">
                Espindola Studio
              </text>
            ))}
            <circle cx="984" cy="90" r="11" />
          </svg>
        </div>
        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" aria-label="Espindola Studio, página inicial">
              <Image src="/svg/logo.svg" alt="Espindola Studio" width={130} height={48} unoptimized />
            </Link>
            <p>{copy.text}</p>
          </div>
          <nav aria-label="Links do rodapé">
            <h2>{copy.pages}</h2>
            <Link href="/">{copy.home}</Link>
            <Link href="/trafego-pago">{copy.traffic}</Link>
            <Link href="/loja-virtual">{copy.store}</Link>
            <Link href="/blog">Blog</Link>
          </nav>
          <address>
            <h2>{copy.contact}</h2>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17} /> WhatsApp
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={17} /> Instagram
            </a>
            <p>Campo Grande, MS</p>
          </address>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Espindola Studio · Campo Grande, MS</span>
          <Link href="/politica-de-privacidade">{copy.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
