import type { Metadata } from "next";
import Link from "next/link";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "../_lib/site";
import { PostCtaBox } from "./_components/blocks";
import { BlogFooter, BlogHeader } from "./_components/BlogChrome";
import { BLOG_ID, BLOG_URL, formatDate, getPosts, isoDateTime, postUrl } from "./_lib/posts";
import "../trafego-pago/trafego.css";
import "./blog.css";

const TITLE = "Blog sobre tráfego pago, sites, lojas virtuais e IA | Espindola Studio";
const DESCRIPTION =
  "Guias práticos sobre Meta Ads, Google Ads, criação de sites, lojas virtuais, sistemas e automação com IA para pequenas e médias empresas, com fontes e experiência real.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: BLOG_URL,
    siteName: SITE_NAME,
    title: "Blog da Espindola Studio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog da Espindola Studio",
    description: DESCRIPTION,
  },
};

export default function BlogPage() {
  const posts = getPosts();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": BLOG_ID,
        url: BLOG_URL,
        name: "Blog da Espindola Studio",
        description: DESCRIPTION,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${postUrl(post.slug)}#article`,
          headline: post.title,
          url: postUrl(post.slug),
          datePublished: isoDateTime(post.publishedAt),
          dateModified: isoDateTime(post.updatedAt),
          author: { "@id": `${SITE_URL}/#pedro-espindola` },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BLOG_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
        ],
      },
    ],
  };

  return (
    <main className="page-shell tp blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <BlogHeader />

      <section className="shell blog-hero">
        <span className="section-kicker section-kicker--small">Blog</span>
        <h1>
          Tráfego pago, sites e IA <em>sem enrolação.</em>
        </h1>
        <p>
          Guias para donos de pequenas e médias empresas decidirem melhor onde investir. Escritos por Pedro Espindola, com
          base nos projetos da Espindola Studio e em fontes oficiais citadas em cada texto.
        </p>
      </section>

      <section className="shell blog-list" aria-label="Posts">
        {posts.map((post) => (
          <article key={post.slug} className="blog-card">
            <span className="blog-card__category">{post.category}</span>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.description}</p>
            <div className="blog-card__meta">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{post.readingMinutes} min de leitura</span>
            </div>
          </article>
        ))}
      </section>

      <div className="shell blog-bottom-cta">
        <PostCtaBox kind="site" />
      </div>

      <BlogFooter />
    </main>
  );
}
