import type { Metadata } from "next";
import { faqSchema } from "../_lib/faq";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "../_lib/site";
import { trafegoFaq } from "./content";

const PAGE_URL = `${SITE_URL}/trafego-pago`;
const TITLE = "Gestão de Tráfego Pago em Campo Grande MS | Espindola Studio";
const DESCRIPTION =
  "Gestão de tráfego pago no Meta Ads e Google Ads para empresas que querem vender mais. Análise diária, clientes lucrativos e estratégia focada em faturamento.";
const SHARE_TITLE = "Gestão de tráfego pago para atrair clientes todos os dias";
const SHARE_DESCRIPTION =
  "Gestão de tráfego pago com análise diária e foco em clientes lucrativos. Preencha o formulário e receba uma análise do seu negócio.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/trafego-pago",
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
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${PAGE_URL}#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#faq` },
    },
    faqSchema(trafegoFaq, `${PAGE_URL}#faq`),
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Gestão de tráfego pago",
      serviceType: "Gestão de anúncios no Meta Ads e Google Ads",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Campo Grande" },
        { "@type": "Country", name: "Brasil" },
      ],
      offers: {
        "@type": "Offer",
        priceCurrency: "BRL",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: 597,
          priceCurrency: "BRL",
          unitText: "mês",
          description: "Planos de gestão a partir de R$ 597 por mês (verba de anúncios à parte)",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Tráfego pago", item: PAGE_URL },
      ],
    },
  ],
};

export default function TrafegoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      {children}
    </>
  );
}
