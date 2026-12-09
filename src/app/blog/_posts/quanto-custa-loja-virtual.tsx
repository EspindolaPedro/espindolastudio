import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const NUVEMSHOP = "https://www.nuvemshop.com.br/planos-e-precos";
const SHOPIFY = "https://www.shopify.com/br/precos";
const WOOCOMMERCE = "https://wordpress.org/plugins/woocommerce/";
const TIC_EMPRESAS = "https://cetic.br/media/analises/TIC-Empresas-2025-lancamento.pdf";

function Content() {
  return (
    <>
      <p>
        Quem pesquisa o custo de uma loja virtual costuma encontrar só o preço da plataforma. Mas a loja tem três tipos
        de custo: <strong>criar</strong> (uma vez), <strong>manter</strong> (todo mês) e <strong>vender</strong> (uma
        porcentagem de cada pedido). Neste guia eu separo cada um, com os preços oficiais das plataformas que mais uso
        nos projetos da Espindola Studio: Nuvemshop, Shopify e WooCommerce.
      </p>
      <Note title="Preços consultados em dezembro de 2026">
        <p>
          As plataformas mudam preços com frequência. Os valores abaixo foram conferidos nas páginas oficiais em
          dezembro de 2026; antes de decidir, confirme nos links da seção de fontes.
        </p>
      </Note>

      <h2>Quanto custa manter uma loja por mês em cada plataforma?</h2>
      <Table
        caption="Mensalidade da plataforma (pagamento mensal)"
        head={["Plataforma", "Planos", "Observações"]}
        rows={[
          [
            "Nuvemshop",
            "Começo: grátis · Essencial: R$ 79 · Impulso: R$ 189 · Escala: R$ 499",
            "Hospedagem inclusa. Desconto no pagamento anual.",
          ],
          [
            "Shopify",
            "Basic: R$ 99 · Grow: R$ 269 · Advanced: R$ 1.999",
            "Hospedagem inclusa. No anual: R$ 89, R$ 239 e R$ 1.790 por mês.",
          ],
          [
            "WooCommerce",
            "Plugin gratuito",
            "Roda no WordPress. Você paga hospedagem, domínio e eventuais plugins pagos.",
          ],
        ]}
      />
      <p>
        Fontes: <Ext href={NUVEMSHOP}>planos da Nuvemshop</Ext>, <Ext href={SHOPIFY}>preços da Shopify Brasil</Ext> e{" "}
        <Ext href={WOOCOMMERCE}>página oficial do WooCommerce</Ext>, que descreve o núcleo da plataforma como gratuito e
        de código aberto, com extensões pagas opcionais.
      </p>

      <h2>Quanto a loja paga em cada venda?</h2>
      <p>
        Aqui está o custo que mais pega o lojista de surpresa. Toda venda paga a taxa do meio de pagamento (cartão,
        Pix, boleto) e, em alguns casos, uma comissão da plataforma.
      </p>
      <p>
        Na <Ext href={NUVEMSHOP}>Nuvemshop</Ext>, usando o meio de pagamento próprio dela (Nuvem Pago), a página oficial
        informa estas taxas por plano: 4,69% no Começo, 4,19% no Essencial, 3,69% no Impulso e 3,29% no Escala, sem
        comissão extra da plataforma. Se você usar outro meio de pagamento, paga a taxa dele mais uma comissão de 2%
        (Essencial), 1% (Impulso) ou 0,7% (Escala). A página também avisa que a taxa varia por meio de pagamento e
        número de parcelas.
      </p>
      <p>
        Na Shopify e no WooCommerce, confira com o meio de pagamento que você vai usar (Mercado Pago, PagBank, Stripe e
        outros) e, na Shopify, se o seu plano cobra taxa adicional por transação. Essa conta muda bastante o custo real
        para quem vende muito.
      </p>

      <h2>Quanto custa criar a loja?</h2>
      <p>Há três caminhos, com custos bem diferentes:</p>
      <Table
        head={["Caminho", "Custo de criação", "Para quem"]}
        rows={[
          ["Fazer sozinho", "Só o seu tempo", "Quem tem poucos produtos e tempo para aprender a plataforma"],
          ["Tema pronto + configuração", "Baixo a médio", "Quem quer começar rápido com visual simples"],
          ["Loja sob medida com profissional", "Orçado pelo escopo", "Quem quer marca forte, integrações e loja pronta para anúncios"],
        ]}
      />
      <p>
        Na Espindola Studio a loja é orçada sob medida, porque o preço depende da quantidade de produtos, da plataforma
        e das integrações (frete, ERP, marketplace). O orçamento sai antes de começar, com o valor total. A loja é
        entregue com Pixel do Meta, Google Analytics e catálogo de produtos configurados, e com um treinamento para você
        cadastrar produtos e acompanhar pedidos. Veja como funciona na página de{" "}
        <Link href="/loja-virtual">criação de loja virtual</Link>.
      </p>

      <h2>Nuvemshop, Shopify ou WooCommerce: qual escolher?</h2>
      <Table
        head={["Se você...", "Costuma fazer sentido"]}
        rows={[
          ["Está começando e quer gastar pouco", "Nuvemshop, que tem plano grátis e integrações brasileiras prontas"],
          ["Já vende bem e quer escalar com muitos apps", "Shopify"],
          ["Quer controle total do design e do código, sem mensalidade de plataforma", "WooCommerce"],
          ["Já tem um site em WordPress", "WooCommerce, aproveitando o site atual"],
        ]}
      />
      <p>
        Na prática, eu decido com o cliente olhando três números: quantos pedidos ele espera por mês, o ticket médio e
        quanto ele aceita pagar de mensalidade. Com poucos pedidos, a mensalidade pesa mais; com muitos, a taxa por
        venda pesa mais.
      </p>

      <h2>Vale a pena ter loja própria se eu já vendo no Instagram e no WhatsApp?</h2>
      <p>
        Vender pelo WhatsApp é o comum no Brasil. Na{" "}
        <Ext href={TIC_EMPRESAS}>TIC Empresas 2025, do Cetic.br</Ext>, 80% das empresas que venderam pela internet
        usaram WhatsApp ou chat, e só 32% venderam pelo próprio site. Isso mostra uma oportunidade: quem tem loja
        própria se diferencia, vende de madrugada sem ninguém responder e consegue medir exatamente quais anúncios
        trazem vendas.
      </p>
      <p>
        A loja não substitui o WhatsApp; ela tira do atendimento o trabalho repetitivo (preço, frete, estoque) e deixa a
        conversa para quem precisa de ajuda. E é a loja que permite anunciar com rastreamento de compras, algo que faz
        muita diferença no tráfego pago. Se esse é o próximo passo, leia também{" "}
        <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads: qual escolher</Link>.
      </p>

      <h2>Quais custos esquecidos entram na conta?</h2>
      <ul>
        <li>
          <strong>Domínio próprio</strong> (.com.br), renovado todo ano.
        </li>
        <li>
          <strong>Fotos dos produtos.</strong> Foto ruim derruba a conversão mais do que qualquer tema.
        </li>
        <li>
          <strong>Apps e plugins pagos</strong> (avaliações, recuperação de carrinho, integrações).
        </li>
        <li>
          <strong>Frete e embalagem</strong>, que muitas vezes o lojista absorve em promoções de frete grátis.
        </li>
        <li>
          <strong>Verba de anúncios</strong>: loja sem tráfego não vende. Veja{" "}
          <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>.
        </li>
      </ul>
    </>
  );
}

export const post: Post = {
  slug: "quanto-custa-loja-virtual",
  title: "Quanto custa criar e manter uma loja virtual em 2026?",
  seoTitle: "Quanto custa uma loja virtual em 2026? Custos reais",
  description:
    "Mensalidades da Nuvemshop, Shopify e WooCommerce, taxas por venda, custo de criação e os gastos que quase ninguém coloca na conta antes de abrir uma loja virtual.",
  keyword: "quanto custa uma loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  readingMinutes: 7,
  answer:
    "Uma loja virtual tem três custos: criação (uma vez, de zero se você fizer sozinho a um orçamento sob medida com profissional), mensalidade da plataforma (em dezembro de 2026: Nuvemshop de grátis a R$ 499, Shopify de R$ 99 a R$ 1.999, WooCommerce sem mensalidade, só hospedagem) e taxa por venda (meio de pagamento e, em alguns planos, comissão da plataforma).",
  faq: [
    {
      question: "Dá para ter uma loja virtual sem mensalidade?",
      answer:
        "Sim. A Nuvemshop tem o plano Começo, gratuito, com taxa maior por venda. O WooCommerce também não cobra mensalidade de plataforma, mas exige hospedagem paga e um site em WordPress.",
    },
    {
      question: "A Shopify cobra em dólar?",
      answer:
        "Em dezembro de 2026, a página de preços da Shopify Brasil mostra os planos Basic, Grow e Advanced em reais (R$ 99, R$ 269 e R$ 1.999 por mês no pagamento mensal). Só o Shopify Plus aparece em dólar.",
    },
    {
      question: "Qual plataforma é melhor para quem está começando?",
      answer:
        "Para a maioria de quem está começando no Brasil, a Nuvemshop é a mais simples: tem plano grátis, hospedagem inclusa e integrações de frete e pagamento prontas. O WooCommerce compensa para quem quer controle total ou já tem site em WordPress.",
    },
    {
      question: "Quanto tempo leva para criar uma loja virtual?",
      answer:
        "Depende do número de produtos e das integrações. Uma loja simples com tema pronto sai mais rápido; uma loja sob medida, com design próprio e integrações, leva mais tempo. O prazo é definido no orçamento.",
    },
  ],
  sources: [
    { title: "Planos e preços", publisher: "Nuvemshop", url: NUVEMSHOP },
    { title: "Planos e preços", publisher: "Shopify Brasil", url: SHOPIFY },
    { title: "WooCommerce (plugin)", publisher: "WordPress.org", url: WOOCOMMERCE },
    {
      title: "TIC Empresas 2025: principais resultados",
      publisher: "Cetic.br | NIC.br",
      url: TIC_EMPRESAS,
      date: "15/06/2026",
    },
  ],
  cta: "loja",
  related: ["google-ads-ou-meta-ads", "quanto-investir-em-trafego-pago"],
  Content,
};
