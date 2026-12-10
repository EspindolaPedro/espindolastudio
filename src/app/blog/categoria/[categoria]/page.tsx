import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "../../../_lib/site";
import { PostCtaBox } from "../../_components/blocks";
import { BlogFooter, BlogHeader } from "../../_components/BlogChrome";
import { BlogListing } from "../../_components/BlogListing";
import { categories, categoryPath, getCategoryBySlug } from "../../_lib/categories";
import { BLOG_ID, BLOG_URL, getPosts, postUrl } from "../../_lib/posts";
import type { PostCta } from "../../_lib/types";
import "../../../trafego-pago/trafego.css";
import "../../blog.css";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

/** Só gera páginas de categorias que já têm posts. */
export function generateStaticParams() {
  const posts = getPosts();
  return categories
    .filter((c) => posts.some((p) => p.category === c.name))
    .map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategoryBySlug(categoria);
  if (!category) return {};
  const path = categoryPath(category);
  return {
    title: { absolute: category.seoTitle },
    description: category.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: `${category.name} | Blog da Espindola Studio`,
      description: category.seoDescription,
    },
  };
}

const ctaByCategory: Record<string, PostCta> = {
  "trafego-pago": "trafego",
  "loja-virtual": "loja",
};

export default async function CategoryPage({ params }: Props) {
  const { categoria } = await params;
  const category = getCategoryBySlug(categoria);
  if (!category) notFound();

  const allPosts = getPosts();
  const posts = allPosts.filter((p) => p.category === category.name);
  if (posts.length === 0) notFound();

  const url = `${SITE_URL}${categoryPath(category)}`;
  const cta = ctaByCategory[category.slug] ?? "site";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: `${category.name} | Blog da Espindola Studio`,
        description: category.seoDescription,
        inLanguage: "pt-BR",
        isPartOf: [{ "@id": WEBSITE_ID }, { "@id": BLOG_ID }],
        publisher: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: postUrl(post.slug),
            name: post.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
          { "@type": "ListItem", position: 3, name: category.name, item: url },
        ],
      },
    ],
  };

  return (
    <main className="page-shell tp blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <BlogHeader cta={cta} />

      <BlogListing title={category.name} intro={category.intro} posts={posts} allPosts={allPosts} active={category} />

      <div className="shell blog-bottom-cta">
        <PostCtaBox kind={cta} />
      </div>

      <BlogFooter />
    </main>
  );
}
