import { ogSize, renderOgCard } from "../_components/OgCard";

export const alt = "Gestão de tráfego pago - Espindola Studio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    kicker: "Tráfego pago · Meta & Google",
    title: "Atraia clientes todos os dias com",
    accent: "anúncios online.",
  });
}
