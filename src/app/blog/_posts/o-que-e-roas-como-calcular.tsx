import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ROAS = "https://support.google.com/google-ads/answer/6268637?hl=pt-BR";
const VALOR = "https://support.google.com/google-ads/answer/6095947?hl=pt-BR";

function Content() {
  return (
    <>
      <p>“Meu anúncio deu ROAS 4, isso é bom?” Só dá para responder sabendo a sua margem. O mesmo número pode ser lucro para uma loja e prejuízo para a vizinha. A conta é simples e cabe em uma linha.</p>

      <h2>O que é ROAS?</h2>
      <p>ROAS é o retorno do investimento em publicidade: quanto entrou em vendas para cada real gasto em anúncio. O <Ext href={ROAS}>Google Ads mostra o número em porcentagem</Ext>. No exemplo do próprio Google, R$ 5 em vendas para cada R$ 1 gasto equivalem a 500%.</p>
      <p><strong>ROAS = vendas geradas pelos anúncios ÷ valor gasto em anúncios.</strong></p>
      <p>Dois casos reais de lojas que atendemos:</p>
      <Table
        caption="Resultados de clientes da Espindola Studio. São casos específicos, não promessa de resultado"
        head={["Loja", "Investido", "Vendas", "ROAS"]}
        rows={[
          ["Camisas, no Google Ads", "€ 3,04 mil", "€ 15,1 mil", "Cerca de 5 (500%)"],
          ["Temperos, no Meta Ads", "R$ 2.674", "R$ 8.530", "Cerca de 3,2 (320%)"],
        ]}
      />

      <h2>Qual é o ROAS mínimo para não ter prejuízo?</h2>
      <p>Descubra a sua margem de contribuição: o que sobra da venda depois de tirar produto, imposto, frete que você paga e taxa de pagamento. Depois divida 1 por essa margem.</p>
      <p><strong>ROAS de empate = 1 ÷ margem de contribuição.</strong></p>
      <Table
        caption="ROAS de empate por margem (cálculo nosso)"
        head={["Margem de contribuição", "ROAS de empate", "O que significa"]}
        rows={[
          ["20%", "5 (500%)", "Precisa vender R$ 5 para cada R$ 1 de anúncio"],
          ["25%", "4 (400%)", "Precisa vender R$ 4"],
          ["40%", "2,5 (250%)", "Precisa vender R$ 2,50"],
          ["50%", "2 (200%)", "Precisa vender R$ 2"],
        ]}
      />
      <p>Abaixo do empate, cada venda do anúncio tira dinheiro do caixa. Acima, sobra algo para pagar os custos fixos e o lucro. Se você paga uma gestão de tráfego, inclua esse valor no gasto quando quiser ver o resultado completo.</p>

      <h2>ROAS e ROI são a mesma coisa?</h2>
      <p>Não. O ROAS compara a venda com o gasto em anúncio. O ROI compara o lucro com tudo o que foi investido. Imagine R$ 1.000 em anúncios e R$ 4.000 em vendas, com margem de 40%: o ROAS é 4, mas a margem rendeu R$ 1.600. Tirando o anúncio, sobraram R$ 600.</p>

      <h2>Devo colocar uma meta de ROAS no Google Ads?</h2>
      <p>O Google tem uma estratégia chamada ROAS desejado, que ajusta os lances para tentar chegar à meta. Antes de ligar, confira:</p>
      <ul>
        <li><strong>Volume:</strong> campanhas de pesquisa e do Shopping precisam de <Ext href={ROAS}>pelo menos 15 conversões nos últimos 30 dias</Ext>.</li>
        <li><strong>Valor:</strong> a conversão precisa enviar <Ext href={VALOR}>o valor real de cada compra</Ext>, e não um valor fixo igual para todas.</li>
        <li><strong>Meta possível:</strong> o Google avisa que uma meta alta demais pode limitar o tráfego dos anúncios. Comece perto do que a campanha já entrega.</li>
      </ul>
      <Note title="Quando o ROAS engana">
        <p>Um ROAS alto com pouca verba pode significar que você só está vendendo para quem já ia comprar. E um ROAS modesto na primeira compra pode valer a pena se o cliente volta todo mês. Olhe também o lucro em reais e a recompra.</p>
      </Note>

      <h2>E se a minha empresa vende serviço pelo WhatsApp?</h2>
      <p>Você também pode calcular, só que com uma planilha: anote quanto gastou no mês, quantos contatos vieram do anúncio, quantos fecharam e por quanto. Some as vendas e divida pelo gasto. Para saber de onde veio cada contato, use <Link href="/blog/parametros-utm-nos-anuncios">parâmetros UTM</Link>.</p>
      <p>Para definir a verba a partir dessa conta, veja <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>. Se preferir que alguém acompanhe os números com você, conheça a <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>.</p>
    </>
  );
}

export const post: Post = {
  slug: "o-que-e-roas-como-calcular",
  title: "O que é ROAS, como calcular e qual é o mínimo para a sua empresa não ter prejuízo",
  seoTitle: "O que é ROAS e como calcular o mínimo ideal",
  description:
    "ROAS é a venda dividida pelo gasto em anúncios. Veja a fórmula, o ROAS de empate para cada margem e quando usar a meta de ROAS no Google Ads.",
  keyword: "o que é ROAS",
  category: "Tráfego pago",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 4,
  answer:
    "ROAS é o retorno do investimento em anúncios: o valor das vendas dividido pelo gasto com publicidade. Para saber o mínimo que evita prejuízo, divida 1 pela sua margem de contribuição. Com margem de 25%, por exemplo, o empate acontece no ROAS 4, ou 400%.",
  faq: [
    { question: "Qual é um bom ROAS?", answer: "O que fica acima do seu ponto de empate e deixa lucro em reais. Com margem de 50%, um ROAS 3 é positivo. Com margem de 20%, o mesmo ROAS 3 dá prejuízo." },
    { question: "ROAS de 400% é igual a ROAS 4?", answer: "Sim. São duas formas de escrever o mesmo resultado: R$ 4 em vendas para cada R$ 1 gasto em anúncios." },
    { question: "Quantas conversões preciso para usar o ROAS desejado?", answer: "Nas campanhas de pesquisa e do Shopping, o Google pede pelo menos 15 conversões nos últimos 30 dias. Outros tipos de campanha têm exigências diferentes." },
  ],
  sources: [
    { title: "Sobre os lances de ROAS desejado", publisher: "Ajuda do Google Ads", url: ROAS },
    { title: "Acompanhe valores de conversão de transações específicas", publisher: "Ajuda do Google Ads", url: VALOR },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "estrategias-de-lances-google-ads", "parametros-utm-nos-anuncios"],
  Content,
};
