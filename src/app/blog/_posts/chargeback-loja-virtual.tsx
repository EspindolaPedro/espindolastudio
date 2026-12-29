import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const DOCS = "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/payment-management/chargebacks";
const DEFESA = "https://www.mercadopago.com.br/blog/contestar-chargeback-compra-legitima";

function Content() {
  return (
    <>
      <p>
        O pedido foi pago, embalado e entregue. Semanas depois, o dinheiro some do saldo porque o dono do cartão contestou a
        compra. Isso é o chargeback, e para uma loja pequena pode significar perder o produto e o valor. Dá para se defender,
        mas o prazo é curto.
      </p>

      <h2>O que é chargeback?</h2>
      <p>
        É a contestação de uma cobrança no cartão, feita pelo cliente direto no banco. A{" "}
        <Ext href={DOCS}>documentação do Mercado Pago</Ext> explica que, se o pedido for considerado válido, a cobrança é
        anulada, o valor sai da conta do vendedor e volta para o cliente. Enquanto a disputa corre, o valor fica retido.
      </p>
      <p>
        É diferente da troca ou da devolução, em que o cliente fala com a loja. No chargeback, quem decide é o sistema do
        cartão.
      </p>

      <h2>Por que o cliente contesta a compra?</h2>
      <Table
        caption="Motivos comuns e como prevenir, segundo o Mercado Pago"
        head={["Motivo", "Como prevenir"]}
        rows={[
          ["Fraude: usaram o cartão sem autorização", "Envie os dados completos do pedido ao meio de pagamento e ative os alertas de fraude"],
          ["O cliente não reconhece a cobrança", "Use na fatura um nome que lembre a loja e mande e-mail de confirmação"],
          ["Produto não chegou ou atrasou", "Mande o rastreio e avise antes de o cliente perguntar"],
          ["Cobrança em dobro ou assinatura não cancelada", "Revise a cobrança e facilite o atendimento"],
        ]}
      />
      <p>
        Repare que só o primeiro motivo é golpe. Os outros nascem de comunicação ruim, e isso a loja consegue corrigir.
      </p>

      <h2>Qual é o prazo para se defender?</h2>
      <p>
        O <Ext href={DEFESA}>Mercado Pago</Ext> fala em 7 a 10 dias corridos a partir da notificação, na maioria dos casos, e
        alerta que perder o prazo equivale a perder a disputa. O número exato depende da empresa que processa o seu cartão,
        então vale o que estiver na notificação.
      </p>

      <h2>Quais provas enviar?</h2>
      <p>Veja o motivo informado e monte a defesa em cima dele. Prova genérica ajuda pouco.</p>
      <ul>
        <li>
          <strong>“Não fiz essa compra”:</strong> comprovante de entrega com assinatura ou foto, dados de acesso do pedido,
          compras anteriores do mesmo cliente e mensagens trocadas depois da venda.
        </li>
        <li>
          <strong>“Não chegou” ou “veio diferente”:</strong> nota fiscal com descrição detalhada, histórico do rastreio,
          política de troca aceita na compra e registro do atendimento.
        </li>
      </ul>
      <p>
        Junte tudo em um arquivo único, em ordem, com uma explicação curta no começo. Se a decisão for contra a loja, ainda
        pode existir a arbitragem na bandeira do cartão, que tem taxas próprias e só compensa em valores altos.
      </p>

      <h2>O que fazer quando o pedido parece golpe?</h2>
      <p>
        Se o meio de pagamento mandar um alerta de fraude, a orientação do Mercado Pago é cancelar a compra e devolver o
        dinheiro antes da contestação. Sem alerta, vale segurar o envio e confirmar os dados quando houver sinais como:
      </p>
      <ul>
        <li>valor muito acima do normal da loja, em primeira compra;</li>
        <li>várias tentativas seguidas com cartões diferentes;</li>
        <li>pressa fora do comum e pedido para trocar o endereço depois do pagamento.</li>
      </ul>
      <Note title="Sinal não é prova">
        <p>
          Essa lista é uma recomendação nossa, baseada em bom senso. Muito cliente honesto faz uma compra alta com pressa.
          Confirme por telefone ou WhatsApp antes de cancelar.
        </p>
      </Note>

      <h2>Como deixar a loja preparada?</h2>
      <ol>
        <li>Confira o nome que aparece na fatura do cliente.</li>
        <li>Ative o e-mail ou aviso automático de contestação para não perder o prazo.</li>
        <li>Guarde nota, rastreio e conversa de cada pedido no mesmo lugar.</li>
        <li>Deixe WhatsApp e política de troca fáceis de achar. Quem consegue falar com a loja recorre menos ao banco.</li>
        <li>Ofereça <Link href="/blog/pix-na-loja-virtual">Pix na loja</Link>, que não passa pela contestação do cartão, mas tem regras próprias de devolução.</li>
      </ol>
      <p>
        Para os problemas de prazo, veja também o guia de{" "}
        <Link href="/blog/atraso-na-entrega-loja-virtual">atraso na entrega</Link>. E se o seu checkout não ajuda, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "chargeback-loja-virtual",
  title: "Chargeback na loja virtual: o que é, qual o prazo para se defender e como evitar",
  seoTitle: "Chargeback na loja virtual: prazo, provas e como evitar",
  description:
    "Cliente contestou a compra no cartão? Entenda o chargeback, o prazo de defesa, as provas para cada motivo e como reduzir contestações na loja.",
  keyword: "chargeback loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "Chargeback é a contestação de uma compra no cartão feita pelo cliente direto no banco. Se for aceita, o valor sai da conta da loja. O prazo de defesa costuma ficar entre 7 e 10 dias corridos, segundo o Mercado Pago, e as provas mudam conforme o motivo: comprovante de entrega, nota fiscal, rastreio e conversas com o cliente.",
  faq: [
    {
      question: "Chargeback e estorno são a mesma coisa?",
      answer:
        "Não. No estorno, a própria loja devolve o valor. No chargeback, o cliente contesta no banco e a loja precisa se defender para manter o dinheiro.",
    },
    {
      question: "O valor fica bloqueado durante a disputa?",
      answer:
        "No Mercado Pago, sim: o valor em disputa fica retido até o fim do processo. Em outro meio de pagamento, confira as regras do contrato.",
    },
    {
      question: "O que acontece se eu não responder?",
      answer: "Perder o prazo equivale a perder a disputa. Mesmo uma resposta parcial é melhor do que nenhuma, segundo o Mercado Pago.",
    },
  ],
  sources: [
    { title: "Contestações (documentação para desenvolvedores)", publisher: "Mercado Pago", url: DOCS },
    { title: "Como contestar um chargeback de compra legítima", publisher: "Mercado Pago", url: DEFESA, date: "19/11/2026" },
  ],
  cta: "loja",
  related: ["atraso-na-entrega-loja-virtual", "pix-na-loja-virtual", "direito-de-arrependimento-loja-virtual"],
  Content,
};
