import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const IFOOD_PLANS = "https://parceiros.ifood.com.br/restaurante/planos";

function Content() {
  return (
    <>
      <p>
        Todo dono de restaurante, lanchonete ou pizzaria chega nessa dúvida: continuar só no iFood ou ter um canal
        próprio de pedidos, com cardápio digital e pedido pelo WhatsApp ou pelo site? A resposta não é “um ou outro”.
        Neste guia eu mostro as taxas que o próprio iFood publica, como fazer a conta para o seu caso e quando um
        sistema próprio de pedidos começa a valer a pena.
      </p>

      <h2>Quanto o iFood cobra do restaurante?</h2>
      <p>
        Na <Ext href={IFOOD_PLANS}>página de planos do iFood para restaurantes</Ext>, consultada em 16/12/2026, aparecem
        dois planos:
      </p>
      <Table
        caption="Planos do iFood para restaurantes (página oficial, consultada em 16/12/2026)"
        head={["Item", "Plano Básico", "Plano Entrega"]}
        rows={[
          ["Quem entrega", "A própria loja", "Parceiros de entrega do iFood"],
          ["Comissão sobre pedidos de delivery", "12%", "23%"],
          ["Taxa para pedidos pagos pelo iFood", "3,2%", "3,2%"],
          ["Mensalidade", "R$ 110/mês", "R$ 150/mês"],
          ["Quando a mensalidade é cobrada", "Faturamento acima de R$ 1.800/mês", "Faturamento acima de R$ 1.800/mês"],
        ]}
      />
      <p>
        A página também anuncia o primeiro mês de mensalidade grátis e informa que o plano Entrega depende de
        disponibilidade na região. Condições mudam, então confira sempre antes de decidir.
      </p>

      <h2>Como fazer a conta para o meu restaurante?</h2>
      <p>Um exemplo simples, só para mostrar a lógica (use os seus números):</p>
      <ol>
        <li>Some quanto você vende por mês pelo iFood.</li>
        <li>
          Aplique a comissão do seu plano (12% ou 23%) e, nos pedidos pagos pelo app, a taxa de 3,2%. Some a
          mensalidade.
        </li>
        <li>
          Compare com o que custaria vender a mesma quantidade por um canal próprio: sistema de pedidos, taxa da
          maquininha ou do Pix, entregador e, principalmente, o anúncio para trazer o cliente.
        </li>
      </ol>
      <Note title="O iFood não é só custo">
        <p>
          A comissão paga algo que o canal próprio não tem no começo: um aplicativo onde o cliente já está acostumado a
          procurar comida. Sair do iFood sem ter como atrair cliente é trocar uma taxa conhecida por uma queda de vendas.
        </p>
      </Note>

      <h2>Quando um sistema próprio de pedidos vale a pena?</h2>
      <ul>
        <li>
          <strong>Quando você já tem clientes que voltam.</strong> Quem pede toda semana pode ser levado para o seu canal,
          com o seu cardápio digital e o seu WhatsApp.
        </li>
        <li>
          <strong>Quando você quer os dados do cliente.</strong> No canal próprio, o contato e o histórico de pedidos
          ficam com você, o que permite promoções e campanhas de remarketing.
        </li>
        <li>
          <strong>Quando a margem não aguenta a comissão</strong> em certos produtos, como combos de preço baixo.
        </li>
        <li>
          <strong>Quando o atendimento pelo WhatsApp já está pesado.</strong> Um cardápio com pedido pronto evita o vai e
          vem de mensagens e erros de anotação.
        </li>
      </ul>

      <h2>O que um sistema próprio de pedidos precisa ter?</h2>
      <Table
        head={["Recurso", "Por que importa"]}
        rows={[
          ["Cardápio digital com fotos e preços", "O cliente escolhe sozinho, sem perguntar no WhatsApp"],
          ["Pedido enviado pronto para a cozinha ou o WhatsApp", "Menos erro de anotação e atendimento mais rápido"],
          ["Pagamento por Pix", "Recebimento rápido; veja o guia de Pix na loja virtual"],
          ["Taxa de entrega por bairro", "Evita prejuízo em entregas longe"],
          ["Cadastro de clientes", "Base para promoções e anúncios para quem já comprou"],
        ]}
      />
      <p>
        Esse é o tipo de projeto que desenvolvi no Menu Agora, um sistema de gestão de cardápios. Para quem quer
        entender quando faz sentido algo próprio, o guia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> ajuda, e o
        de <Link href="/blog/pix-na-loja-virtual">Pix na loja virtual</Link> mostra como configurar o pagamento.
      </p>

      <h2>Qual caminho eu recomendo?</h2>
      <p>
        Para a maioria dos restaurantes, o melhor é usar os dois: o iFood para ser encontrado por cliente novo e um
        canal próprio para quem já conhece a casa, com cupom ou vantagem para pedir direto. Com o canal próprio pronto,
        anúncios locais no Instagram e no Google, a partir de R$ 20 a R$ 30 por dia, levam o público da sua região para
        o seu cardápio. Se quiser montar esse canal e a divulgação, fale com a{" "}
        <Link href="/">Espindola Studio</Link> ou veja a <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "delivery-proprio-ou-ifood",
  title: "Delivery próprio ou iFood: taxas, conta e quando ter um sistema de pedidos",
  seoTitle: "Delivery próprio ou iFood: taxas e quando vale a pena",
  description:
    "Quanto o iFood cobra do restaurante (12% ou 23% de comissão, 3,2% de pagamento e mensalidade), como fazer a conta e quando um sistema próprio de pedidos vale a pena.",
  keyword: "delivery próprio ou ifood",
  category: "Sistemas",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 5,
  answer:
    "Pela página oficial do iFood, consultada em 16/12/2026, o plano Básico cobra 12% de comissão e o Entrega 23%, mais 3,2% nos pedidos pagos pelo app e mensalidade de R$ 110 ou R$ 150 para quem fatura acima de R$ 1.800 por mês. Para a maioria dos restaurantes, o melhor é usar o iFood para atrair cliente novo e um canal próprio de pedidos para quem já conhece a casa.",
  faq: [
    {
      question: "Qual a comissão do iFood para restaurantes?",
      answer:
        "Segundo a página de planos do iFood, consultada em 16/12/2026: 12% no plano Básico (entrega feita pela loja) e 23% no plano Entrega (entregadores parceiros do iFood), mais 3,2% nos pedidos pagos pelo app.",
    },
    {
      question: "O iFood cobra mensalidade?",
      answer:
        "Sim, para restaurantes com faturamento acima de R$ 1.800 por mês: R$ 110 no plano Básico e R$ 150 no plano Entrega, segundo a página oficial.",
    },
    {
      question: "Vale a pena sair do iFood?",
      answer:
        "Para a maioria, não de uma vez. O iFood traz cliente novo. O ideal é ter também um canal próprio e levar para ele os clientes que já voltam.",
    },
  ],
  sources: [
    {
      title: "Cadastre Seu Restaurante no iFood (planos para parceiros)",
      publisher: "iFood",
      url: IFOOD_PLANS,
      date: "consultado em 16/12/2026",
    },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "pix-na-loja-virtual"],
  Content,
};
