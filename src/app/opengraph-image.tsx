import { ogSize, renderOgCard } from "./_components/OgCard";

export const alt = "Espindola Studio, agência de tráfego pago e criação de sites em Campo Grande MS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    kicker: "Tráfego pago e criação de sites · Campo Grande, MS",
    title: "Anúncios e sites feitos para trazer clientes",
    accent: "todos os dias.",
  });
}
