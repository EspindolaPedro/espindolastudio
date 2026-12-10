import { MetadataRoute } from "next";
import { SITE_URL } from "./_lib/site";
import { categories, categoryPath } from "./blog/_lib/categories";
import { getPosts, postUrl } from "./blog/_lib/posts";

// Só páginas reais: URLs com # (âncoras) são ignoradas pelo Google e não entram no sitemap.
// /formulario e /formulario-ecommerce ficam de fora porque são noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const lastPostUpdate = posts.map((post) => post.updatedAt).sort().at(-1);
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
    {
      url: `${SITE_URL}/loja-virtual`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: lastPostUpdate ? new Date(`${lastPostUpdate}T12:00:00-04:00`) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // Páginas de categoria do blog (só as que têm posts)
    ...categories
      .map((category) => ({
        category,
        last: posts.filter((p) => p.category === category.name).map((p) => p.updatedAt).sort().at(-1),
      }))
      .filter(({ last }) => last)
      .map(({ category, last }) => ({
        url: `${SITE_URL}${categoryPath(category)}`,
        lastModified: new Date(`${last}T12:00:00-04:00`),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    // Posts: a data é a da última atualização real do texto, não a do deploy
    ...posts.map((post) => ({
      url: postUrl(post.slug),
      lastModified: new Date(`${post.updatedAt}T12:00:00-04:00`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
