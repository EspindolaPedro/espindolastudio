import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { categories, categoryPath, getCategory, type Category } from "../_lib/categories";
import { formatDate } from "../_lib/posts";
import type { Post } from "../_lib/types";

/** Filtro de categorias: links de verdade, cada categoria tem a própria página. */
export function CategoryFilter({ active, posts }: { active?: Category; posts: Post[] }) {
  const used = categories.filter((c) => posts.some((p) => p.category === c.name));
  return (
    <nav className="blog-filter" aria-label="Categorias do blog">
      <Link href="/blog" className={!active ? "is-active" : undefined} aria-current={!active ? "page" : undefined}>
        Todos
      </Link>
      {used.map((c) => (
        <Link
          key={c.slug}
          href={categoryPath(c)}
          className={active?.slug === c.slug ? "is-active" : undefined}
          aria-current={active?.slug === c.slug ? "page" : undefined}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}

/** Capa gerada do card: cor da categoria + título curto. Não depende de imagem. */
export function PostCover({ post, large = false }: { post: Post; large?: boolean }) {
  const category = getCategory(post.category);
  return (
    <div className={`post-cover post-cover--${category.cover}${large ? " post-cover--large" : ""}`} aria-hidden="true">
      <span className="post-cover__brand">Espindola Studio</span>
      <span className="post-cover__tag">{post.category}</span>
      <span className="post-cover__title">{post.title}</span>
      <span className="post-cover__rings" />
    </div>
  );
}

// eager: só os primeiros cartões pré-carregam a página de destino (são quase cem na lista)
function PostCard({ post, featured = false, eager = true }: { post: Post; featured?: boolean; eager?: boolean }) {
  const prefetch = eager ? undefined : false;
  const category = getCategory(post.category);
  return (
    <article className={`blog-card${featured ? " blog-card--featured" : ""}`}>
      <div className="blog-card__top">
        <Link href={categoryPath(category)} prefetch={prefetch} className="blog-card__category">
          {post.category}
        </Link>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      </div>
      <h2>
        <Link href={`/blog/${post.slug}`} prefetch={prefetch}>{post.title}</Link>
      </h2>
      <PostCover post={post} large={featured} />
      {featured && <p>{post.description}</p>}
      <div className="blog-card__author">
        <Image src="/pedro-espindola.jpg" alt="" width={32} height={32} />
        <span>
          <strong>Pedro Espindola</strong>
          <small>{post.readingMinutes} min de leitura</small>
        </span>
      </div>
    </article>
  );
}

/** Topo + filtro + post em destaque + grade. Usado em /blog e nas páginas de categoria. */
export function BlogListing({
  title,
  intro,
  posts,
  allPosts,
  active,
}: {
  title: ReactNode;
  intro: string;
  posts: Post[];
  allPosts: Post[];
  active?: Category;
}) {
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="shell blog-hero">
        <div className="blog-hero__text">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <CategoryFilter active={active} posts={allPosts} />
      </section>

      <section className="shell blog-feed" aria-label="Posts">
        {featured && <PostCard post={featured} featured />}
        {rest.length > 0 && (
          <div className="blog-list">
            {rest.map((post, i) => (
              <PostCard key={post.slug} post={post} eager={i < 4} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
