import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const BAYMARD = "https://baymard.com/blog/cart-abandonment-rate";

function Content() {
  return (
    <>
      <p>
        O cliente escolheu o produto, colocou no carrinho e sumiu. Toda loja virtual convive com isso, e a reação mais comum é
        disparar cupom para todo mundo. Antes de dar desconto, vale entender por que as pessoas desistem. Boa parte dos motivos
        está na própria loja e pode ser corrigida.
      </p>

      <h2>Qual é a taxa normal de abandono de carrinho?</h2>
      <p>
        O <Ext href={BAYMARD}>Baymard Institute</Ext>, que pesquisa usabilidade em e-commerce, reuniu 50 estudos e chegou a uma
        média de 70,22%. Ou seja, cerca de 7 em cada 10 carrinhos não viram pedido. Nos estudos, a taxa varia de 55% a 84%, e o
        próprio instituto diz que não existe um número ideal que sirva para todo mundo.
      </p>
      <p>A conta para a sua loja é simples:</p>
      <Note title="Como calcular">
        <p>
          Taxa de abandono = (1 − pedidos concluídos ÷ carrinhos criados) × 100. Com 1.000 carrinhos e 300 pedidos, a taxa é
          de 70%. O número que mais interessa é o seu, comparado mês a mês.
        </p>
      </Note>

      <h2>Por que os clientes abandonam o carrinho?</h2>
      <p>
        Na pesquisa do Baymard com consumidores dos Estados Unidos, 42% disseram já ter abandonado porque estavam só olhando.
        Esse grupo não estava pronto para comprar. Tirando ele, os motivos mais citados foram:
      </p>
      <Table
        caption="Motivos de abandono (Baymard, consumidores dos EUA) e o que verificar na sua loja"
        head={["Motivo", "Citado por", "O que verificar"]}
        rows={[
          ["Custos extras altos (frete, taxas)", "40%", "O frete aparece antes do checkout?"],
          ["Entrega lenta", "20%", "O prazo está claro na página do produto?"],
          ["Falta de confiança para informar o cartão", "19%", "Há CNPJ, contato, HTTPS e avaliações visíveis?"],
          ["Exigência de criar conta", "18%", "Dá para comprar como visitante?"],
          ["Checkout longo ou complicado", "17%", "Quais campos podem sair?"],
          ["Site com erro ou travando", "17%", "Você já fez uma compra de teste pelo celular?"],
          ["Política de devolução ruim", "13%", "A regra de troca está fácil de achar?"],
          ["Total não aparecia antes", "12%", "O valor final aparece logo no carrinho?"],
          ["Poucas formas de pagamento", "9%", "Tem Pix e cartão parcelado?"],
        ]}
      />
      <p>
        Os percentuais são do público americano, então use a lista como roteiro de conferência, e não como retrato exato do
        consumidor brasileiro.
      </p>

      <h2>Como reduzir o abandono de carrinho?</h2>
      <ol>
        <li>
          <strong>Mostre o frete cedo.</strong> Coloque o cálculo por CEP na página do produto e no carrinho. Surpresa no
          último passo é o motivo número um da lista.
        </li>
        <li>
          <strong>Corte campos.</strong> O Baymard diz que um checkout pode ter de 7 a 8 campos de formulário, enquanto a média
          americana é de 14,88. Pergunte de cada campo: eu preciso disso para entregar o pedido?
        </li>
        <li>
          <strong>Libere a compra sem cadastro.</strong> Ofereça criar a conta depois do pagamento.
        </li>
        <li>
          <strong>Dê motivos para confiar.</strong> Além de ajudar na venda, dados como CNPJ e endereço são obrigatórios. Veja
          as <Link href="/blog/informacoes-obrigatorias-loja-virtual">informações obrigatórias na loja virtual</Link>.
        </li>
        <li>
          <strong>Ofereça Pix com confirmação rápida.</strong> O guia de{" "}
          <Link href="/blog/pix-na-loja-virtual">Pix na loja virtual</Link> explica como configurar.
        </li>
        <li>
          <strong>Compre na sua própria loja uma vez por mês,</strong> pelo celular e usando os dados móveis. Você encontra
          problemas que nenhum relatório mostra.
        </li>
      </ol>

      <h2>E como recuperar quem já abandonou?</h2>
      <p>Depois de arrumar a casa, faz sentido chamar de volta quem saiu:</p>
      <ul>
        <li>
          <strong>E-mail ou WhatsApp</strong> para quem informou o contato e aceitou receber mensagens. Comece oferecendo ajuda,
          não desconto. Se todo carrinho parado vira cupom, o cliente aprende a esperar.
        </li>
        <li>
          <strong>Remarketing</strong> para quem não deixou contato. Funciona melhor quando o anúncio mostra o produto visto.
          Veja como montar os públicos no guia de{" "}
          <Link href="/blog/remarketing-publico-personalizado-meta-ads">remarketing no Meta Ads</Link>.
        </li>
      </ul>
      <p>
        A ordem importa. Trazer mais gente para um checkout que afasta clientes só aumenta o gasto. Se a sua loja precisa de uma
        revisão no caminho até o pagamento, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "carrinho-abandonado-loja-virtual",
  title: "Carrinho abandonado: por que os clientes desistem e como reduzir na sua loja virtual",
  seoTitle: "Carrinho abandonado: motivos e como reduzir",
  description:
    "Cerca de 7 em cada 10 carrinhos são abandonados. Veja os motivos mais citados, como calcular a sua taxa e o que corrigir na loja virtual.",
  keyword: "carrinho abandonado",
  category: "Loja virtual",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "A média de abandono de carrinho é de 70,22%, segundo o Baymard Institute, que reuniu 50 estudos. Fora quem só estava olhando, o motivo mais citado é o custo extra, como o frete. Para reduzir, mostre o frete cedo, permita comprar sem cadastro, corte campos do checkout e deixe claros o prazo e a política de troca.",
  faq: [
    {
      question: "Qual é uma boa taxa de abandono de carrinho?",
      answer:
        "Não há um número universal. Nos 50 estudos reunidos pelo Baymard Institute, a taxa vai de 55% a 84%, com média de 70,22%. Compare a sua loja com ela mesma, mês a mês.",
    },
    {
      question: "Como calcular a taxa de abandono?",
      answer:
        "Divida os pedidos concluídos pelos carrinhos criados, subtraia o resultado de 1 e multiplique por 100. Com 300 pedidos em 1.000 carrinhos, a taxa é de 70%.",
    },
    {
      question: "Devo mandar cupom para quem abandonou o carrinho?",
      answer:
        "Não como primeira medida. Corrija antes os motivos que estão na loja, como frete escondido e cadastro obrigatório. No contato, comece oferecendo ajuda.",
    },
  ],
  sources: [
    {
      title: "Cart Abandonment Rate: 50 Statistics & Why People Abandon (2026)",
      publisher: "Baymard Institute",
      url: BAYMARD,
      date: "28/10/2026",
    },
  ],
  cta: "loja",
  related: ["pix-na-loja-virtual", "informacoes-obrigatorias-loja-virtual", "remarketing-publico-personalizado-meta-ads"],
  Content,
};
