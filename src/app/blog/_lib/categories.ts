import type { Post } from "./types";

export type CategoryName = Post["category"];

export type Category = {
  name: CategoryName;
  slug: string;
  /** Texto curto do topo da página da categoria */
  intro: string;
  /** Título e descrição da página da categoria no Google */
  seoTitle: string;
  seoDescription: string;
  /** Estilo da capa dos cards dessa categoria (ver .post-cover--* em blog.css) */
  cover: "accent" | "dark" | "light" | "gradient" | "soft" | "news";
};

/** Ordem em que as categorias aparecem no filtro do blog. */
export const categories: Category[] = [
  {
    name: "Tráfego pago",
    slug: "trafego-pago",
    intro: "Meta Ads, Google Ads, verba, pixel e o que faz um anúncio trazer cliente de verdade.",
    seoTitle: "Tráfego pago: guias de Meta Ads e Google Ads | Blog Espindola Studio",
    seoDescription:
      "Guias práticos de tráfego pago para pequenas e médias empresas: quanto investir, Meta Ads, Google Ads, pixel e conversões.",
    cover: "accent",
  },
  {
    name: "Sites",
    slug: "sites",
    intro: "Criação de site, domínio, Google e o que um site precisa ter para gerar contatos.",
    seoTitle: "Criação de sites: guias para empresas | Blog Espindola Studio",
    seoDescription:
      "Guias sobre criação de sites para empresas: custo, domínio .com.br, LGPD, avaliações no Google e site que gera contatos.",
    cover: "dark",
  },
  {
    name: "Loja virtual",
    slug: "loja-virtual",
    intro: "Quanto custa, qual plataforma escolher e como vender mais no seu e-commerce.",
    seoTitle: "Loja virtual: guias de e-commerce | Blog Espindola Studio",
    seoDescription:
      "Guias sobre loja virtual: quanto custa, WooCommerce, Shopify ou Nuvemshop, Pix e como vender mais no e-commerce.",
    cover: "light",
  },
  {
    name: "IA e automação",
    slug: "ia-e-automacao",
    intro: "Atendimento com IA no WhatsApp e automações que economizam tempo da sua equipe.",
    seoTitle: "IA e automação para empresas | Blog Espindola Studio",
    seoDescription:
      "Guias sobre inteligência artificial e automação para pequenas e médias empresas, como atendimento com IA no WhatsApp.",
    cover: "gradient",
  },
  {
    name: "Sistemas",
    slug: "sistemas",
    intro: "Quando vale a pena um sistema sob medida e quando um software pronto resolve.",
    seoTitle: "Sistemas sob medida para empresas | Blog Espindola Studio",
    seoDescription:
      "Guias sobre sistemas para empresas: sistema sob medida ou software pronto, custos e como decidir.",
    cover: "soft",
  },
  {
    name: "Notícias",
    slug: "noticias",
    intro: "O que está acontecendo em IA, Google, Meta e marketing digital, e o que isso muda para a sua empresa.",
    seoTitle: "Notícias de IA e marketing digital para empresas | Blog Espindola Studio",
    seoDescription:
      "Notícias de inteligência artificial, Google, Meta e marketing digital explicadas para donos de empresa: o que aconteceu e o que muda no seu negócio.",
    cover: "news",
  },
];

export function getCategory(name: CategoryName): Category {
  const found = categories.find((c) => c.name === name);
  if (!found) throw new Error(`Categoria sem cadastro em categories.ts: ${name}`);
  return found;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryPath(category: Category) {
  return `/blog/categoria/${category.slug}`;
}
