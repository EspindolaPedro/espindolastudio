import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { faqSchema } from "../../_lib/faq";
import { ORG_ID, SITE_NAME, SITE_URL } from "../../_lib/site";
import { AuthorBox, PostCtaBox, SourcesList } from "../_components/blocks";
import { BlogFooter, BlogHeader } from "../_components/BlogChrome";
import { categoryPath, getCategory } from "../_lib/categories";
import { BLOG_ID, BLOG_URL, formatDate, getPost, getPosts, isoDateTime, postUrl } from "../_lib/posts";
import "../../trafego-pago/trafego.css";
import "../blog.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = post.seoTitle ?? post.title;
  return {
    title: `${title} | ${SITE_NAME}`,
    description: post.description,
    keywords: post.keyword,
    authors: [{ name: "Pedro Espindola", url: SITE_URL }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: postUrl(post.slug),
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      publishedTime: isoDateTime(post.publishedAt),
      modifiedTime: isoDateTime(post.updatedAt),
      authors: ["Pedro Espindola"],
      section: post.category,
      // imagem gerada por ./opengraph-image.tsx
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = postUrl(post.slug);
  const related = (post.related ?? []).map(getPost).filter((p) => p !== undefined);
  const Content = post.Content;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Notícias usam NewsArticle; os guias, BlogPosting
        "@type": post.category === "Notícias" ? "NewsArticle" : "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        image: `${url}/opengraph-image`,
        datePublished: isoDateTime(post.publishedAt),
        dateModified: isoDateTime(post.updatedAt),
        inLanguage: "pt-BR",
        url,
        mainEntityOfPage: url,
        articleSection: post.category,
        keywords: post.keyword,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#pedro-espindola`,
          name: "Pedro Espindola",
          url: SITE_URL,
          jobTitle: "Desenvolvedor e gestor de tráfego",
          worksFor: { "@id": ORG_ID },
          sameAs: ["https://www.instagram.com/eupedroespindola"],
        },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": BLOG_ID },
        citation: post.sources.map((source) => ({
          "@type": "CreativeWork",
          name: source.title,
          url: source.url,
          publisher: { "@type": "Organization", name: source.publisher },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
          {
            "@type": "ListItem",
            position: 3,
            name: post.category,
            item: `${SITE_URL}${categoryPath(getCategory(post.category))}`,
          },
          { "@type": "ListItem", position: 4, name: post.title, item: url },
        ],
      },
      ...(post.faq.length > 0 ? [faqSchema(post.faq, `${url}#faq`)] : []),
    ],
  };

  return (
    <main className="page-shell tp blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <BlogHeader cta={post.cta} />

      <article className="shell post">
        <nav className="post-breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <Link href={categoryPath(getCategory(post.category))}>{post.category}</Link>
        </nav>

        <header className="post-header">
          <span className="section-kicker section-kicker--small">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-header__lead">{post.description}</p>
          <div className="post-meta">
            <span>
              Por <strong>Pedro Espindola</strong>
            </span>
            <span>
              Publicado em <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            {post.updatedAt !== post.publishedAt && (
              <span>
                Atualizado em <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </span>
            )}
            <span>{post.readingMinutes} min de leitura</span>
          </div>
        </header>

        <section className="post-answer" aria-label="Resposta rápida">
          <strong>Resposta rápida</strong>
          <p>{post.answer}</p>
        </section>

        <div className="post-body">
          <Content />
        </div>

        {post.faq.length > 0 && (
          <section className="post-faq" aria-labelledby="perguntas-frequentes">
            <h2 id="perguntas-frequentes">Perguntas frequentes</h2>
            {post.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>
        )}

        <PostCtaBox kind={post.cta} />
        <SourcesList sources={post.sources} />
        <AuthorBox />

        {related.length > 0 && (
          <section className="post-related" aria-labelledby="leia-tambem">
            <h2 id="leia-tambem">Leia também</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      <BlogFooter />
    </main>
  );
}
