import { MetadataRoute } from "next";
import { SITE_URL } from "./_lib/site";

// Só páginas reais: URLs com # (âncoras) são ignoradas pelo Google e não entram no sitemap.
// /formulario fica de fora porque é noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/trafego-pago`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
