import Image from "next/image";
import { GoogleIcon, MetaIcon, WhatsAppIcon } from "./ui/brands";
import { delay } from "./ui";
import "./blocks.css";

/* Resultados reais de clientes, com o print de origem. Não editar números sem o print. */
export const RESULTS = [
  {
    platform: "Google Ads",
    segment: "E-commerce de camisas personalizadas",
    count: { value: 5, suffix: "x", decimals: 0 },
    highlightLabel: "o valor investido voltou em vendas",
    metrics: [
      ["Investido", "€ 3,04 mil"],
      ["Em vendas", "€ 15,1 mil"],
      ["Conversões", "88"],
      ["Custo por conversão", "€ 34,52"],
    ],
    proofLabel: "Print do Google Ads",
    image: {
      src: "/resultados/google-ads-resumo.jpg",
      width: 1080,
      height: 160,
      alt: "Resumo do Google Ads: custo por conversão de 34,52 euros, custo de 3,04 mil euros, 88 conversões e 15,1 mil em valor de conversão",
    },
  },
  {
    platform: "Meta Ads",
    segment: "E-commerce de temperos",
    count: { value: 3.19, suffix: "x", decimals: 2 },
    highlightLabel: "cada R$ 1 investido virou R$ 3,19 em vendas",
    metrics: [
      ["Investido", "R$ 2.674"],
      ["Em vendas", "R$ 8.530"],
      ["Compras", "42"],
      ["Custo por compra", "R$ 63,67"],
    ],
    proofLabel: "Print do Gerenciador de Anúncios",
    image: {
      src: "/resultados/meta-ads-compras.png",
      width: 1120,
      height: 188,
      alt: "Gerenciador do Meta: R$ 2.674,25 investidos, 42 compras, R$ 63,67 por compra, retorno de 3,19 e R$ 8.530,49 em vendas",
    },
  },
  {
    platform: "Meta Ads",
    segment: "Infoproduto",
    count: { value: 38, suffix: " vendas", decimals: 0 },
    highlightLabel: "de um infoproduto de ticket baixo, a R$ 12,71 cada",
    metrics: [
      ["Em vendas", "R$ 865"],
      ["Ticket médio", "R$ 22,77"],
      ["Custo por compra", "R$ 12,71"],
      ["Retorno", "1,79x"],
    ],
    proofLabel: "Print do Gerenciador de Anúncios",
    image: {
      src: "/resultados/meta-ads-ticket-baixo.png",
      width: 707,
      height: 167,
      alt: "Gerenciador do Meta: 38 compras, retorno de 1,79, R$ 12,71 por compra e R$ 865,13 em vendas",
    },
  },
  {
    platform: "WhatsApp",
    segment: "Academia",
    count: { value: 187, suffix: " alunos", decimals: 0 },
    highlightLabel: "matriculados na academia de um cliente, que já mira os 200",
    metrics: [] as string[][],
    quote: "“Estamos com 187 alunos. Temos que bater a meta dos 200 esse mês.”",
    proofLabel: "Mensagem do cliente no WhatsApp",
    image: {
      src: "/resultados/academia-whatsapp.png",
      width: 439,
      height: 98,
      alt: "Mensagem do cliente no WhatsApp: estamos com 187 alunos, temos que bater a meta dos 200 esse mês",
    },
  },
] as const;

const ICONS = { "Google Ads": GoogleIcon, "Meta Ads": MetaIcon, WhatsApp: WhatsAppIcon };

/** Lista editorial: número grande que conta, dados do anúncio e o print em um cartão com profundidade. */
export function Results({
  items = RESULTS,
  disclaimer = "Resultados de clientes reais. Os números variam de acordo com o negócio, a oferta e o investimento.",
}: {
  items?: readonly (typeof RESULTS)[number][];
  disclaimer?: string;
}) {
  return (
    <>
      <ul className="results">
        {items.map((item) => {
          const Icon = ICONS[item.platform];
          const { value, decimals, suffix } = item.count;
          return (
            <li key={item.image.src} className="result">
              <div data-reveal="">
                <p className="result__source">
                  <Icon size={16} />
                  {item.platform === "WhatsApp" ? item.segment : `${item.platform} · ${item.segment}`}
                </p>
                <p className="result__number" data-count={value} data-decimals={decimals} data-suffix={suffix}>
                  {value.toLocaleString("pt-BR", { minimumFractionDigits: decimals })}
                  {suffix}
                </p>
                <p className="result__label">{item.highlightLabel}</p>
                {item.metrics.length > 0 && (
                  <dl className="result__metrics">
                    {item.metrics.map(([label, v]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
              <figure className="result__shot" data-reveal="zoom" style={delay(1)}>
                <div>
                  <Image
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    sizes="(max-width: 860px) 90vw, 600px"
                  />
                </div>
                <figcaption>{item.proofLabel}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <p className="results__note">{disclaimer}</p>
    </>
  );
}
