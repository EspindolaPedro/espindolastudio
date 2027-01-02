import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CDC = "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm";
const STJ = "https://www.tjrj.jus.br/web/portal-conhecimento/noticias/noticia/-/visualizar-conteudo/5736540/7313706";

function Content() {
  return (
    <>
      <p>Você digitou R$ 19,90 em vez de R$ 199,00 e acordou com trinta pedidos pagos. Dá para cancelar? A resposta honesta é “depende do erro e da sua reação”. A regra geral protege o cliente, e a exceção é mais estreita do que muita loja imagina.</p>

      <h2>A loja é obrigada a vender pelo preço errado?</h2>
      <p>Em regra, sim. O <Ext href={CDC}>Código de Defesa do Consumidor</Ext> diz, no artigo 30, que a informação suficientemente precisa sobre um produto obriga quem a divulgou e passa a integrar o contrato. Preço na página do produto entra nessa definição.</p>
      <p>Se a loja se recusar a cumprir, o artigo 35 deixa a escolha com o consumidor:</p>
      <ul>
        <li>exigir o cumprimento da oferta;</li>
        <li>aceitar outro produto equivalente;</li>
        <li>desistir da compra e receber o dinheiro de volta, com correção, além de perdas e danos.</li>
      </ul>

      <h2>Quando a loja pode cancelar por erro de preço?</h2>
      <p>Quando o erro é grosseiro, daqueles que qualquer pessoa percebe. O Superior Tribunal de Justiça analisou o caso de um casal que reservou passagens de Brasília para Amsterdã por cerca de R$ 1 mil para os dois. A <Ext href={STJ}>Terceira Turma entendeu que as empresas não eram obrigadas a emitir os bilhetes</Ext>.</p>
      <p>Três fatos pesaram na decisão: o preço estava muito abaixo do mercado, o cancelamento foi comunicado dois dias depois e não houve cobrança no cartão. Mesmo assim, foi mantida a indenização de R$ 2 mil por danos morais definida nas instâncias anteriores.</p>
      <Table
        caption="Como avaliar o seu caso (leitura nossa, a partir da lei e dessa decisão)"
        head={["Situação", "Tendência"]}
        rows={[
          ["Produto de R$ 200 por R$ 170", "Parece promoção. Cumpra a oferta"],
          ["Produto de R$ 200 por R$ 99, perto da Black Friday", "O cliente pode acreditar no desconto. Cancelar é arriscado"],
          ["Produto de R$ 3.000 por R$ 30", "Erro evidente. O cancelamento rápido tem mais chance de se sustentar"],
          ["Erro evidente, mas a loja cobrou e avisou semanas depois", "A demora enfraquece a defesa da loja"],
        ]}
      />

      <h2>O que fazer ao descobrir o preço errado?</h2>
      <ol>
        <li><strong>Corrija ou tire o produto do ar na hora</strong>, na loja, nos anúncios e nos marketplaces.</li>
        <li><strong>Guarde provas:</strong> tela com o erro, preço normal, horário da alteração e lista dos pedidos.</li>
        <li><strong>Compare o prejuízo com o desgaste.</strong> Com poucos pedidos e diferença pequena, entregar costuma sair mais barato.</li>
        <li><strong>Se for cancelar, avise logo</strong>, explique o erro sem culpar o cliente e devolva todo o valor pago.</li>
        <li><strong>Ofereça uma alternativa</strong>, como comprar com desconto real.</li>
        <li><strong>Fale com um advogado</strong> se houver muitos pedidos ou valores altos.</li>
      </ol>
      <Note title="Modelo de mensagem">
        <p>“Olá, [nome]. O produto [X] apareceu na loja por R$ [valor] por um erro de cadastro. O preço correto é R$ [valor]. O seu pedido foi cancelado e o valor pago será devolvido. Como pedido de desculpas, você pode comprar o produto com [condição] até [data].”</p>
      </Note>

      <h2>Como evitar que aconteça de novo?</h2>
      <ul>
        <li>Defina um preço mínimo por produto e peça que o sistema bloqueie ou avise quando alguém cadastrar abaixo dele.</li>
        <li>Antes de importar uma planilha, teste com cinco produtos. Vírgula e ponto trocados são um erro clássico.</li>
        <li>Confira cupons que acumulam com a promoção e com o desconto do Pix.</li>
        <li>Limite quem pode alterar preços e mantenha o registro das mudanças.</li>
      </ul>
      <p>Os preços no Pix e no cartão também geram confusão. Veja <Link href="/blog/preco-diferente-pix-e-cartao-loja-virtual">como mostrar os dois sem descumprir a lei</Link>. E se a sua plataforma não oferece essas travas, a Espindola Studio pode incluí-las na sua <Link href="/loja-virtual">loja virtual</Link>.</p>
      <p>Este texto é informativo e não substitui a orientação de um advogado.</p>
    </>
  );
}

export const post: Post = {
  slug: "preco-errado-na-loja-virtual",
  title: "Preço errado na loja virtual: a loja é obrigada a vender? O que dizem o CDC e o STJ",
  seoTitle: "Preço errado na loja virtual: sou obrigado a vender?",
  description:
    "A oferta obriga a loja, mas o STJ já aceitou o cancelamento por erro grosseiro de preço. Veja como avaliar o caso, o que fazer e como evitar.",
  keyword: "preço errado na loja virtual",
  category: "Loja virtual",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 5,
  answer:
    "Em regra, a loja precisa cumprir o preço anunciado, porque o Código de Defesa do Consumidor diz que a oferta obriga o fornecedor. A exceção é o erro grosseiro, com preço muito abaixo do mercado: o STJ já aceitou o cancelamento em um caso em que o aviso veio em dois dias e não houve cobrança.",
  faq: [
    { question: "Posso cancelar o pedido se o cliente já pagou?", answer: "O risco é maior. No caso analisado pelo STJ, a falta de cobrança no cartão foi um dos pontos considerados. Se o erro for evidente, avise rápido, devolva tudo e procure orientação jurídica." },
    { question: "Escrever “preços sujeitos a alteração” protege a loja?", answer: "O aviso não anula a oferta feita na página do produto, que obriga o fornecedor pelo artigo 30 do CDC. Ele não deve ser a sua única proteção." },
    { question: "O cliente pode pedir danos morais?", answer: "Pode pedir, e o resultado depende do caso. Na decisão citada, a indenização de R$ 2 mil foi mantida, mesmo sem obrigação de emitir as passagens." },
  ],
  sources: [
    { title: "Código de Defesa do Consumidor (Lei nº 8.078/1990), artigos 30 e 35", publisher: "Planalto", url: CDC },
    { title: "STJ: erro grosseiro de sistema não obriga empresas a emitir passagens compradas a preço muito baixo", publisher: "Portal do Conhecimento do TJRJ, com notícia do STJ", url: STJ, date: "16/06/2020" },
  ],
  cta: "loja",
  related: ["preco-diferente-pix-e-cartao-loja-virtual", "informacoes-obrigatorias-loja-virtual", "direito-de-arrependimento-loja-virtual"],
  Content,
};
