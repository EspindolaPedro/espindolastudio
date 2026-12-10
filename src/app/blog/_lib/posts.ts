import { SITE_URL } from "../../_lib/site";
import type { Post } from "./types";
import { post as quantoInvestir } from "../_posts/quanto-investir-em-trafego-pago";
import { post as googleOuMeta } from "../_posts/google-ads-ou-meta-ads";
import { post as custoLoja } from "../_posts/quanto-custa-loja-virtual";
import { post as iaWhatsapp } from "../_posts/atendimento-com-ia-no-whatsapp";
import { post as siteCampoGrande } from "../_posts/criacao-de-site-campo-grande";
import { post as sistemaSobMedida } from "../_posts/sistema-sob-medida-ou-software-pronto";
import { post as pixelMeta } from "../_posts/pixel-do-meta-e-api-de-conversoes";
import { post as negativasGoogle } from "../_posts/palavras-chave-negativas-google-ads";
import { post as avaliacoesGoogle } from "../_posts/como-conseguir-avaliacoes-no-google";
import { post as dominioComBr } from "../_posts/como-registrar-dominio-com-br";
import { post as cookiesLgpd } from "../_posts/banner-de-cookies-lgpd";
import { post as pixLoja } from "../_posts/pix-na-loja-virtual";

/**
 * Lista de posts publicados. Para publicar um post novo:
 * 1. crie o arquivo em ../_posts/<slug>.tsx seguindo o modelo dos outros;
 * 2. importe e adicione aqui. O sitemap, o llms.txt e a listagem se atualizam sozinhos.
 */
const allPosts: Post[] = [quantoInvestir, googleOuMeta, custoLoja, iaWhatsapp, siteCampoGrande, sistemaSobMedida,
  pixelMeta, negativasGoogle, avaliacoesGoogle, dominioComBr, cookiesLgpd, pixLoja];

export const BLOG_URL = `${SITE_URL}/blog`;
export const BLOG_ID = `${BLOG_URL}#blog`;

/** Posts do mais novo para o mais antigo. */
export function getPosts(): Post[] {
  return [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug);
}

export function postUrl(slug: string) {
  return `${BLOG_URL}/${slug}`;
}

/** "2026-12-09" → "9 de dezembro de 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00-04:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Campo_Grande",
  });
}

/** Data ISO com o fuso de Campo Grande, para o JSON-LD. */
export function isoDateTime(iso: string) {
  return `${iso}T09:00:00-04:00`;
}
