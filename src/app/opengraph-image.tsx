import { ogSize, renderOgCard } from "./_components/OgCard";

export const alt = "Espindola Studio - Agência Digital em Campo Grande MS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    kicker: "Sites, automações, IA e tráfego pago",
    title: "Soluções tecnológicas para vender, automatizar e crescer",
    accent: "com mais inteligência.",
  });
}
