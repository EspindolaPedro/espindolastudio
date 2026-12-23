import { SiteFooter } from "../../_components/SiteFooter";
import { SiteHeader } from "../../_components/SiteHeader";
import { ctaConfig } from "./blocks";
import { categories, categoryPath } from "../_lib/categories";
import { getPosts } from "../_lib/posts";
import type { PostCta } from "../_lib/types";

const navLinks = [
  { label: "Tráfego pago", href: "/trafego-pago" },
  { label: "Loja virtual", href: "/loja-virtual" },
  { label: "Sites e sistemas", href: "/" },
  { label: "Blog", href: "/blog" },
];

/** Header do site, com as categorias do blog no menu do celular. */
export function BlogHeader({ cta = "site" }: { cta?: PostCta }) {
  const action = ctaConfig[cta];
  const posts = getPosts();
  const menuCategories = categories
    .filter((c) => posts.some((p) => p.category === c.name))
    .map((c) => ({ label: c.name, href: categoryPath(c) }));
  return (
    <SiteHeader
      links={navLinks}
      categories={menuCategories}
      cta={{ label: "Entrar em contato", href: action.href }}
    />
  );
}

export function BlogFooter() {
  return <SiteFooter />;
}
