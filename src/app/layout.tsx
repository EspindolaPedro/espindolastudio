import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./_components/tchan.css";
import { Effects } from "./_components/Effects";
import { WhatsAppIcon } from "./_components/ui/brands";
import { WHATSAPP_BUDGET as whatsappBudgetUrl } from "./_lib/links";
import { CLARITY_ID } from "./_lib/clarity";
import { ORG_ID, SITE_NAME, SITE_PHONE, SITE_URL, WEBSITE_ID } from "./_lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = { themeColor: "#08080a" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Agência de Tráfego Pago e Criação de Sites em Campo Grande MS | Espindola Studio",
  icons: {
    icon: "/favicon.svg?v=2",
    shortcut: "/favicon.svg?v=2",
    apple: "/apple-icon.png",
  },
  description:
    "Agência de tráfego pago e criação de sites em Campo Grande, MS. Anúncios no Meta Ads e no Google Ads, sites, landing pages e lojas virtuais feitos para trazer clientes.",
  keywords: [
    "gestor de tráfego Campo Grande MS",
    "gestor de tráfego pago Campo Grande",
    "empresa de tecnologia Campo Grande MS",
    "tecnologia Campo Grande MS",
    "tráfego pago Campo Grande MS",
    "tráfego pago Campo Grande",
    "programador de sites Campo Grande MS",
    "programador de sites Campo Grande",
    "desenvolvedor de sites Campo Grande MS",
    "desenvolvedor de sites Campo Grande",
    "desenvolvimento de sites Campo Grande",
    "agência digital Campo Grande MS",
    "agência de marketing digital Campo Grande",
    "desenvolvimento web Campo Grande",
    "marketing digital Campo Grande",
    "agência de publicidade Campo Grande",
    "IA e automação Campo Grande MS",
    "inteligência artificial Campo Grande",
    "e-commerce Campo Grande MS",
    "loja virtual Campo Grande MS",
    "tráfego estratégico Campo Grande",
    "campanhas digitais Campo Grande MS",
    "ads Campo Grande MS",
    "google ads Campo Grande",
    "facebook ads Campo Grande",
    "integrações e APIs Campo Grande",
    "sites profissionais Campo Grande",
    "agência de tecnologia Campo Grande MS",
    "consultoria em tecnologia Campo Grande",
    "solução tech Campo Grande",
  ].join(", "),
  authors: [{ name: "Espindola Studio" }],
  creator: "Espindola Studio",
  publisher: "Espindola Studio",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Agência de tráfego pago e criação de sites em Campo Grande MS",
    description:
      "Agência de tráfego pago e criação de sites em Campo Grande, MS. Anúncios no Meta Ads e no Google Ads, sites, landing pages e lojas virtuais feitos para trazer clientes.",
    // imagem gerada por src/app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Agência de tráfego pago e criação de sites em Campo Grande MS",
    description:
      "Agência de tráfego pago e criação de sites em Campo Grande, MS. Anúncios no Meta Ads e no Google Ads, sites, landing pages e lojas virtuais feitos para trazer clientes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "D2xqzCGLdPFI6dSUYokldo58DyYLAtvxw_2NGAPw_d4", // Adicionar depois de gerar
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const services = [
    { name: "Desenvolvimento de sites", description: "Sites profissionais, landing pages e sistemas sob medida", url: SITE_URL },
    {
      name: "Criação de loja virtual",
      description: "E-commerce em WooCommerce, Shopify e Nuvemshop",
      url: `${SITE_URL}/loja-virtual`,
    },
    { name: "Agentes de IA e automação", description: "Automação de atendimento e processos com inteligência artificial" },
    { name: "Gestão de tráfego pago", description: "Campanhas no Meta Ads e Google Ads", url: `${SITE_URL}/trafego-pago` },
    { name: "Integrações e APIs", description: "Conexão entre ferramentas e sistemas" },
  ];

  // Um único grafo: o site (WebSite) e a empresa (ProfessionalService, tipo de LocalBusiness)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "pt-BR",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/svg/logo.svg` },
        image: `${SITE_URL}/opengraph-image`,
        description:
          "Agência de tráfego pago e criação de sites em Campo Grande, MS: anúncios no Meta Ads e no Google Ads, sites, landing pages e lojas virtuais.",
        telephone: SITE_PHONE,
        email: "studioespindola@gmail.com",
        priceRange: "$$",
        foundingDate: "2024",
        founder: {
          "@type": "Person",
          "@id": `${SITE_URL}/#pedro-espindola`,
          name: "Pedro Espindola",
          jobTitle: "Desenvolvedor e gestor de tráfego",
          image: `${SITE_URL}/pedro-espindola.jpg`,
          worksFor: { "@id": ORG_ID },
          sameAs: ["https://www.instagram.com/eupedroespindola"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Campo Grande",
          addressRegion: "MS",
          addressCountry: "BR",
        },
        geo: { "@type": "GeoCoordinates", latitude: -20.4697, longitude: -54.6201 },
        areaServed: [
          { "@type": "City", name: "Campo Grande" },
          { "@type": "Country", name: "Brasil" },
        ],
        sameAs: [
          "https://www.instagram.com/eupedroespindola",
          "https://www.linkedin.com/company/espindolastudio",
          "https://www.facebook.com/espindolastudio",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: SITE_PHONE,
          areaServed: "BR",
          availableLanguage: ["Portuguese", "English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", ...service },
          })),
        },
      },
    ],
  };

  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${interTight.variable} ${instrumentSerif.variable}`}>
      <head>
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5K722LJ4');`}
        </Script>
        {/* Microsoft Clarity: gravações de sessão e mapas de calor */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5K722LJ4"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <a
          href={whatsappBudgetUrl}
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp"
        >
          <WhatsAppIcon size={28} />
          <span aria-hidden="true">WhatsApp</span>
        </a>
        <Effects />
      </body>
    </html>
  );
}
