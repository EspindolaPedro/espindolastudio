import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CDC = "https://www2.camara.leg.br/legin/fed/lei/1990/lei-8078-11-setembro-1990-365086-normaatualizada-pl.html";
const DECRETO =
  "https://www2.camara.leg.br/legin/fed/decret/2013/decreto-7962-15-marco-2013-775557-publicacaooriginal-139266-pe.html";

function Content() {
  return (
    <>
      <p>
        Pedido atrasado é a mensagem que nenhum lojista quer abrir, e no fim de ano ela aparece mais. A lei já define o que o
        cliente pode exigir. Quem conhece as regras responde rápido, evita briga e muitas vezes salva a venda.
      </p>

      <h2>A loja é obrigada a informar o prazo de entrega?</h2>
      <p>
        Sim. O <Ext href={DECRETO}>Decreto 7.962/2013</Ext>, que trata do comércio eletrônico, manda mostrar as condições da
        oferta, incluindo a forma e o prazo de entrega, em local de destaque. O{" "}
        <Ext href={CDC}>Código de Defesa do Consumidor (CDC)</Ext> considera abusivo deixar de estipular prazo para cumprir a
        obrigação (artigo 39, inciso XII). E o que você anuncia obriga a sua loja (artigo 30).
      </p>

      <h2>O que o cliente pode exigir quando o pedido atrasa?</h2>
      <p>
        O artigo 35 do CDC trata do fornecedor que não cumpre a oferta. A escolha é do consumidor, e não da loja:
      </p>
      <Table
        caption="Opções do cliente segundo o artigo 35 do CDC"
        head={["Opção", "Na prática"]}
        rows={[
          ["Exigir o cumprimento da oferta", "A loja precisa entregar o que vendeu"],
          ["Aceitar produto equivalente", "Só vale se o cliente concordar"],
          [
            "Cancelar o contrato",
            "Devolução do valor pago, com atualização monetária, e possível discussão de perdas e danos",
          ],
        ]}
      />
      <p>
        Oferecer só um vale-compra, sem dar as outras opções, contraria a ideia de livre escolha que está na lei.
      </p>

      <h2>A culpa foi da transportadora. Muda alguma coisa?</h2>
      <p>
        Para o cliente, a compra foi feita com a sua loja, e foi ela quem informou o prazo. O decreto pede que a entrega
        respeite prazo, quantidade e qualidade contratados. O caminho mais seguro é resolver com o cliente primeiro e cobrar a
        transportadora depois, com o rastreio e o contrato em mãos.
      </p>

      <h2>Como responder ao cliente?</h2>
      <p>
        O decreto também pede canal eletrônico de atendimento, confirmação imediata de que a mensagem chegou e resposta em até
        cinco dias. Não espere tudo isso. Um modelo que você pode adaptar:
      </p>
      <Note title="Modelo de mensagem">
        <p>
          “Oi, [nome]. Seu pedido [número] está atrasado e a responsabilidade de resolver é nossa. A nova previsão é [data].
          Se preferir, podemos enviar um produto equivalente ou cancelar e devolver o valor. Qual opção é melhor para você?”
        </p>
      </Note>

      <h2>Como evitar o atraso na próxima venda?</h2>
      <ul>
        <li>Some o tempo de separação ao prazo da transportadora antes de mostrar o total.</li>
        <li>Mostre o prazo por CEP na página do produto e repita no fechamento.</li>
        <li>Avise sobre feriados e recesso em um lugar visível.</li>
        <li>Envie o código de rastreio assim que o pedido sair.</li>
        <li>Confira os pedidos parados todos os dias e fale com o cliente antes que ele reclame.</li>
        <li>Tire do ar o que está sem estoque.</li>
      </ul>
      <p>
        Atraso é diferente de desistência. Para compras pela internet, existe ainda o{" "}
        <Link href="/blog/direito-de-arrependimento-loja-virtual">direito de arrependimento de 7 dias</Link>. Este texto é
        informativo: em caso de processo ou valor alto, fale com um advogado.
      </p>
      <p>
        Se a sua loja não mostra prazo por CEP nem avisa o cliente sozinha, veja como funciona a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "atraso-na-entrega-loja-virtual",
  title: "Atraso na entrega da loja virtual: o que o cliente pode exigir e como responder",
  seoTitle: "Atraso na entrega: o que a loja virtual deve fazer",
  description:
    "Pedido atrasou? Veja o que o CDC garante ao cliente, o que a loja virtual precisa informar, um modelo de mensagem e como evitar novos atrasos.",
  keyword: "atraso na entrega loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "Quando a loja virtual não entrega no prazo, o cliente pode escolher entre exigir a entrega, aceitar um produto equivalente ou cancelar e receber o dinheiro de volta com atualização monetária, conforme o artigo 35 do Código de Defesa do Consumidor. A escolha é dele, e não da loja. Avise o atraso antes da reclamação e ofereça as três opções.",
  faq: [
    {
      question: "Posso oferecer só crédito na loja?",
      answer:
        "Pode oferecer como alternativa, mas não impor. O artigo 35 do CDC dá ao consumidor a escolha, e uma das opções é cancelar com devolução do valor pago.",
    },
    {
      question: "Preciso colocar prazo de entrega no site?",
      answer:
        "Sim. O Decreto 7.962/2013 inclui o prazo de entrega entre as informações que devem ficar em destaque e com fácil visualização.",
    },
    {
      question: "Em quanto tempo devo responder ao cliente?",
      answer:
        "O decreto prevê resposta em até cinco dias e confirmação imediata do recebimento da mensagem. Na prática, responder no mesmo dia reduz cancelamentos e reclamações.",
    },
  ],
  sources: [
    { title: "Lei nº 8.078/1990, Código de Defesa do Consumidor (texto atualizado)", publisher: "Câmara dos Deputados", url: CDC },
    { title: "Decreto nº 7.962, de 15 de março de 2013", publisher: "Câmara dos Deputados", url: DECRETO, date: "15/03/2013" },
  ],
  cta: "loja",
  related: ["direito-de-arrependimento-loja-virtual", "informacoes-obrigatorias-loja-virtual", "frete-e-devolucao-no-google"],
  Content,
};
