import { ogSize, renderOgCard } from "../../_components/OgCard";
import { getPost, getPosts } from "../_lib/posts";

export const alt = "Post do blog da Espindola Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOgCard({
    kicker: `Blog · ${post?.category ?? "Espindola Studio"}`,
    title: post?.title ?? "Blog da Espindola Studio",
    accent: "",
  });
}
