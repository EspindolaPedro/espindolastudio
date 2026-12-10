import type { ReactElement } from "react";
import type { FaqItem } from "../../_lib/faq";

/** Para onde o CTA do post leva o leitor. */
export type PostCta = "trafego" | "loja" | "site";

/** Fonte citada no post. Todo número ou fato do texto precisa ter uma fonte aqui. */
export type PostSource = {
  /** Título da página ou do estudo (ou uma descrição fiel dela) */
  title: string;
  /** Quem publicou (Google, Meta, Cetic.br, Sebrae...) */
  publisher: string;
  url: string;
  /** Data da publicação, quando a fonte informa (ex.: "15/06/2026") */
  date?: string;
};

export type Post = {
  slug: string;
  /** Título do post (H1) */
  title: string;
  /** Título para o Google, se for diferente do H1 (até ~60 caracteres) */
  seoTitle?: string;
  /** Meta description (até ~155 caracteres) */
  description: string;
  /** Palavra-chave principal (para controle interno e JSON-LD) */
  keyword: string;
  category: "Tráfego pago" | "Loja virtual" | "Sites" | "IA e automação" | "Sistemas" | "Notícias";
  /** Datas no formato AAAA-MM-DD */
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  /** Resposta direta, mostrada logo no início do post (e usada no llms.txt) */
  answer: string;
  faq: FaqItem[];
  sources: PostSource[];
  cta: PostCta;
  /** Slugs de posts relacionados */
  related?: string[];
  Content: () => ReactElement;
};
