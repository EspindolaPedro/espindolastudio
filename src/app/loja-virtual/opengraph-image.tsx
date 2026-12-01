import { ogSize, renderOgCard } from "../_components/OgCard";

export const alt = "Criação de loja virtual - Espindola Studio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    kicker: "Loja virtual · WooCommerce, Shopify e Nuvemshop",
    title: "Sua loja vendendo 24 horas por dia para",
    accent: "o Brasil inteiro.",
  });
}
