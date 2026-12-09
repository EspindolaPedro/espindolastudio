import { ogSize, renderOgCard } from "../_components/OgCard";

export const alt = "Blog da Espindola Studio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    kicker: "Blog · Tráfego pago, sites, lojas e IA",
    title: "Guias práticos para empresas que querem",
    accent: "vender mais.",
  });
}
