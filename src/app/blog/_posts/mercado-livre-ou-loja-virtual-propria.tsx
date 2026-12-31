import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TAXAS = "https://vendedores.mercadolivre.com.br/nota/como-funcionam-as-taxas-do-mercado-livre";
const DEV = "https://developers.mercadolivre.com.br/pt_br/comissao-por-vender";

function Content() {
  return (
    <>
      <p>
        No Mercado Livre, o comprador já está lá. Na loja própria, você precisa trazer cada visitante, mas fica com o cliente e
        com uma fatia maior da venda. A escolha depende da sua margem e do momento do negócio.
      </p>

      <h2>Quanto o Mercado Livre cobra por venda?</h2>
      <p>
        A <Ext href={TAXAS}>Central de aprendizagem do Mercado Livre</Ext> informa duas faixas, que mudam conforme a categoria do
        produto. Em uma venda de R$ 100, ficaria assim:
      </p>
      <Table
        caption="Tarifa de venda, sem custo fixo e sem frete"
        head={["Tipo de anúncio", "Tarifa", "Em uma venda de R$ 100", "Parcelamento sem juros"]}
        rows={[
          ["Clássico", "10% a 14%", "R$ 10 a R$ 14", "Não inclui"],
          ["Premium", "15% a 19%", "R$ 15 a R$ 19", "Até 12 vezes"],
        ]}
      />
      <p>
        Ainda pode haver custo fixo por unidade e gasto com frete. A mesma página traz faixas de custo fixo pelo preço do
        produto, mas a <Ext href={DEV}>documentação para desenvolvedores</Ext>, atualizada em setembro de 2026, avisa que o valor
        passou a depender também do tipo de logística. Por isso, use o simulador de custos dentro da sua conta antes de definir o
        preço.
      </p>

      <h2>E a loja própria, não tem custo?</h2>
      <p>
        Tem, só que de outro tipo. Não existe comissão de marketplace, mas você paga a criação da loja, a taxa do meio de
        pagamento, em muitos casos a plataforma e o que gastar para atrair visitas. Veja a conta em{" "}
        <Link href="/blog/quanto-custa-loja-virtual">quanto custa uma loja virtual</Link>.
      </p>

      <h2>Qual é a diferença no dia a dia?</h2>
      <Table
        head={["Ponto", "Mercado Livre", "Loja própria"]}
        rows={[
          ["Primeiras vendas", "Costumam vir mais rápido, há público no site", "Dependem de anúncio, Google e redes"],
          ["Concorrência", "Seu produto aparece ao lado de outros parecidos", "O visitante vê só a sua marca"],
          ["Custo por venda", "Tarifa em cada venda", "Taxa de pagamento e investimento em divulgação"],
          ["Regras", "As da plataforma, que podem mudar", "As suas, dentro da lei"],
          ["Cliente que volta", "Tende a voltar ao Mercado Livre", "Pode voltar direto para você"],
        ]}
      />
      <p>A tabela reflete a nossa experiência com lojas virtuais. O peso de cada ponto muda conforme o produto.</p>

      <h2>Como saber qual combina com a minha empresa?</h2>
      <ul>
        <li>
          <strong>Comece pelo marketplace</strong> se quer testar a procura por um produto conhecido, com pouco dinheiro para
          divulgar.
        </li>
        <li>
          <strong>Comece pela loja própria</strong> se tem marca, público no Instagram ou produto que ninguém mais vende.
        </li>
        <li>
          <strong>Use os dois</strong> se a margem aguenta a tarifa. O marketplace traz volume, e a loja cuida de quem já
          conhece você.
        </li>
      </ul>
      <Note title="O teste da margem">
        <p>
          Pegue um produto de R$ 100 que custa R$ 60 para você, já com embalagem e imposto. Sobram R$ 40. Com tarifa de 14%,
          ficam R$ 26, antes de custo fixo e frete. Com 19%, ficam R$ 21. Se o número assusta, o preço precisa mudar antes do
          canal.
        </p>
      </Note>

      <h2>Posso ter preços diferentes nos dois?</h2>
      <p>
        É comum calcular o preço de cada canal conforme o custo dele. Só confira as condições da sua conta no marketplace antes.
        E tome cuidado com o estoque: vender a mesma peça nos dois lugares sem integração termina em pedido cancelado.
      </p>

      <h2>Por onde começar a loja própria?</h2>
      <ol>
        <li>Escolha os 10 a 20 produtos que mais vendem e têm melhor margem.</li>
        <li>
          Configure Pix e cartão. Veja <Link href="/blog/pix-na-loja-virtual">como usar o Pix na loja virtual</Link>.
        </li>
        <li>
          Cadastre os itens no Google para{" "}
          <Link href="/blog/produtos-gratis-no-google-shopping">aparecer sem pagar por clique</Link>.
        </li>
        <li>Invista em anúncio só depois que a compra estiver testada no celular.</li>
      </ol>
      <p>
        A Espindola Studio já criou lojas como Uniformes Mundial, Filadélfia, Rari Modas e Excellence. Conheça a nossa{" "}
        <Link href="/loja-virtual">criação de loja virtual</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "mercado-livre-ou-loja-virtual-propria",
  title: "Vender no Mercado Livre ou ter loja virtual própria: qual compensa mais?",
  seoTitle: "Mercado Livre ou loja virtual própria?",
  description:
    "Compare as tarifas do Mercado Livre com os custos da loja própria, faça o teste da margem e veja quando usar um, outro ou os dois.",
  keyword: "Mercado Livre ou loja virtual própria",
  category: "Loja virtual",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 5,
  answer:
    "O Mercado Livre ajuda a vender mais cedo, porque já tem público, mas cobra tarifa de 10% a 14% no anúncio Clássico e de 15% a 19% no Premium, além de possíveis custos fixos e de frete. A loja própria não tem essa comissão e mantém o cliente com você, mas exige investir em divulgação. Quem tem margem costuma ganhar usando os dois.",
  faq: [
    {
      question: "Qual a diferença entre anúncio Clássico e Premium?",
      answer:
        "O Premium tem tarifa maior, de 15% a 19%, com mais visibilidade e parcelamento em até 12 vezes sem juros. O Clássico cobra de 10% a 14% e não inclui esse parcelamento, segundo o Mercado Livre.",
    },
    {
      question: "Posso vender nos dois ao mesmo tempo?",
      answer: "Pode. O principal cuidado é manter o estoque sincronizado para não vender a mesma peça duas vezes.",
    },
    {
      question: "Loja própria vende sem anúncio?",
      answer:
        "Pode vender, com busca no Google, redes sociais e clientes antigos, mas costuma demorar mais. O anúncio acelera a chegada de visitantes.",
    },
  ],
  sources: [
    { title: "Como funcionam as taxas do Mercado Livre?", publisher: "Mercado Livre", url: TAXAS },
    { title: "Custos por vender", publisher: "Mercado Livre Developers", url: DEV, date: "03/09/2026" },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "mei-pode-ter-loja-virtual", "carrinho-abandonado-loja-virtual"],
  Content,
};
