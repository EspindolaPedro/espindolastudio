import type { Metadata } from "next";
import { faqSchema } from "../_lib/faq";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "../_lib/site";
import { lojaFaq, lojaProjects } from "./content";

const PAGE_URL = `${SITE_URL}/loja-virtual`;
const TITLE = "Criação de Loja Virtual em Campo Grande MS | Espindola Studio";
const DESCRIPTION =
  "Criação de loja virtual em WooCommerce, Shopify e Nuvemshop. E-commerce profissional, rápido no celular e pronto para vender com tráfego pago. Atendemos todo o Brasil.";
const SHARE_TITLE = "Sua loja vendendo 24 horas por dia para o Brasil inteiro";
const SHARE_DESCRIPTION =
  "Lojas virtuais em WooCommerce, Shopify e Nuvemshop, prontas para vender e receber anúncios. Responda o formulário e receba um orçamento sob medida.";
const HERO_IMAGE = `${SITE_URL}/projetos-realizados/uniformes-mundial-mockup.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "criação de loja virtual",
    "criação de loja virtual Campo Grande MS",
    "loja virtual Campo Grande",
    "e-commerce Campo Grande MS",
    "criar loja virtual",
    "loja WooCommerce",
    "loja Shopify",
    "loja Nuvemshop",
    "desenvolvimento de e-commerce",
  ],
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

const platformServices = ["WooCommerce", "Nuvemshop", "Shopify"].map((platform) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "Service",
    name: `Criação de loja virtual em ${platform}`,
    provider: { "@id": ORG_ID },
  },
}));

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
      primaryImageOfPage: { "@type": "ImageObject", url: HERO_IMAGE, width: 1672, height: 941 },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#faq` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Criação de loja virtual",
      serviceType: "Desenvolvimento de e-commerce em WooCommerce, Shopify e Nuvemshop",
      description: DESCRIPTION,
      url: PAGE_URL,
      image: HERO_IMAGE,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Campo Grande" },
        { "@type": "Country", name: "Brasil" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Plataformas de e-commerce",
        itemListElement: platformServices,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#projetos`,
      name: "Lojas virtuais desenvolvidas pela Espindola Studio",
      itemListElement: lojaProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: `Loja virtual ${project.title}`,
          genre: project.segment,
          image: `${SITE_URL}${project.image}`,
          creator: { "@id": ORG_ID },
        },
      })),
    },
    faqSchema(lojaFaq, `${PAGE_URL}#faq`),
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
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
