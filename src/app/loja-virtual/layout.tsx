import type { Metadata } from "next";
import { ORG_ID, SITE_NAME, SITE_URL } from "../_lib/site";

const PAGE_URL = `${SITE_URL}/loja-virtual`;
const TITLE = "Criação de Loja Virtual em Campo Grande MS | Espindola Studio";
const DESCRIPTION =
  "Criação de loja virtual em WooCommerce, Shopify e Nuvemshop. E-commerce profissional, rápido no celular e pronto para vender com tráfego pago.";
const SHARE_TITLE = "Sua loja vendendo 24 horas por dia para o Brasil inteiro";
const SHARE_DESCRIPTION =
  "Lojas virtuais em WooCommerce, Shopify e Nuvemshop, prontas para vender e receber anúncios. Responda o formulário e descubra o melhor caminho.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/loja-virtual",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    // imagem gerada por ./opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Criação de loja virtual",
      serviceType: "Desenvolvimento de e-commerce em WooCommerce, Shopify e Nuvemshop",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Campo Grande" },
        { "@type": "Country", name: "Brasil" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Loja virtual", item: PAGE_URL },
      ],
    },
  ],
};

export default function LojaVirtualLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      {children}
    </>
  );
}
