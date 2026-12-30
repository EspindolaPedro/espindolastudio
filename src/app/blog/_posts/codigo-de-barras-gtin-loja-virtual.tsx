import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const VALORES = "https://www.gs1br.org/tabela-de-valores";
const FAQ_GS1 = "https://www.gs1br.org/perguntas-frequentes";
const GTIN = "https://support.google.com/merchants/answer/6324461?hl=pt-BR";
const EXISTE = "https://support.google.com/merchants/answer/6324478?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Ao cadastrar um produto, a plataforma pede o GTIN ou EAN. Quem revende encontra o número na embalagem. Quem fabrica,
        costura ou faz à mão trava ali: preciso pagar por um código de barras? A resposta depende de onde você vende.
      </p>

      <h2>O que é GTIN e qual a diferença para o EAN?</h2>
      <p>
        GTIN é o número que identifica um produto no mundo todo. O EAN de 13 dígitos, comum no Brasil, é um tipo de GTIN. O
        código de barras é só o desenho que representa esse número. Já o SKU é o código interno que a sua loja inventa para
        se organizar, sem validade fora dela.
      </p>

      <h2>Preciso de código de barras para vender na internet?</h2>
      <Table
        caption="Quando o GTIN é necessário"
        head={["Situação", "O que fazer"]}
        rows={[
          ["Revendo produto de outra marca", "Use o GTIN do fabricante, que está na embalagem. Não crie outro"],
          ["Marca própria, só na minha loja virtual", "Em geral dá para vender sem. Use um SKU interno"],
          ["Marca própria, com anúncio no Google", "Se o produto não tem GTIN, não informe. O Google aceita"],
          ["Marca própria, em marketplace", "Confira a categoria. A Amazon exige na maioria delas, segundo a GS1"],
          ["Peça única, artesanal ou personalizada", "Normalmente não tem GTIN. Informe isso ao Google"],
        ]}
      />

      <h2>O que o Google exige para anunciar o produto?</h2>
      <p>
        A <Ext href={GTIN}>ajuda do Merchant Center</Ext> recomenda enviar o GTIN de todo produto que já tem um atribuído pelo
        fabricante. Quem deixa de enviar, ou envia errado, pode ter a visibilidade limitada. Para quem é o único vendedor ou
        tem marca própria, o Google reconhece que geralmente não há GTIN e que não é preciso enviar.
      </p>
      <p>
        Para itens sem GTIN, sem código do fabricante e sem marca, como peças sob encomenda, existe o atributo{" "}
        <Ext href={EXISTE}>“identificador existe”</Ext>, que deve ser preenchido com “no”. Use apenas quando for verdade. Se
        houver indício de que o produto tem código, o Google emite um alerta.
      </p>
      <Note title="Nunca invente o número">
        <p>
          O Google pede para não adivinhar nem criar um valor. Na dúvida, deixe em branco. Um código inventado pode pertencer a
          outro produto e misturar o seu anúncio com o de outra marca.
        </p>
      </Note>

      <h2>Quanto custa ter código de barras próprio?</h2>
      <p>
        No Brasil, quem fornece é a GS1 Brasil, mediante filiação. Há uma taxa de inscrição e uma anuidade. Na adesão você paga
        a inscrição mais metade da anuidade, e a primeira anuidade integral vem depois de seis meses.
      </p>
      <Table
        caption="Valores da GS1 Brasil referentes a 2027, para as faixas menores"
        head={["Faturamento anual", "Códigos", "Total na adesão", "Anuidade"]}
        rows={[
          ["Até R$ 150 mil", "Até 10", "R$ 55,00", "R$ 60,00"],
          ["Até R$ 150 mil", "De 11 a 110", "R$ 224,50", "R$ 399,00"],
          ["Até R$ 300 mil", "De 9 a 99.999", "R$ 976,50", "R$ 515,00"],
          ["De R$ 300 mil a R$ 1 milhão", "De 9 a 99.999", "R$ 1.145,50", "R$ 853,00"],
        ]}
      />
      <p>
        A tabela é reajustada todo ano. Confira a <Ext href={VALORES}>página de valores da GS1 Brasil</Ext> antes de decidir.
        Segundo as <Ext href={FAQ_GS1}>perguntas frequentes</Ext> da entidade, a cobrança não depende do uso, e quem deixa de
        pagar a anuidade tem os códigos inativados.
      </p>

      <h2>Quantos códigos eu preciso?</h2>
      <p>
        Um para cada variação. A mesma camiseta em 3 cores e 4 tamanhos precisa de 12 códigos. Faça essa conta antes de
        escolher a faixa, porque 10 códigos acabam rápido em uma loja de roupa. Um código já usado em um produto não pode ser
        aproveitado em outro.
      </p>

      <h2>E se eu vendo kits?</h2>
      <p>
        Se os itens vão juntos na mesma embalagem montada por você, a GS1 trata o kit como um pacote físico, que precisa de
        código próprio. Se é só uma oferta que junta produtos separados, é um kit virtual e não precisa.
      </p>

      <h2>Por onde começar?</h2>
      <ol>
        <li>Separe os produtos de revenda e copie o GTIN da embalagem para o cadastro.</li>
        <li>Nos produtos próprios, decida onde vai vender no próximo ano.</li>
        <li>Se marketplace estiver no plano, conte as variações e simule o valor.</li>
        <li>Se for só loja própria e Google, organize os SKUs e deixe o GTIN em branco.</li>
      </ol>
      <p>
        Para aparecer sem pagar por clique, veja{" "}
        <Link href="/blog/produtos-gratis-no-google-shopping">como mostrar produtos de graça no Google Shopping</Link>. E se a
        sua loja ainda vai sair do papel, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "codigo-de-barras-gtin-loja-virtual",
  title: "Código de barras na loja virtual: preciso de GTIN (EAN) e quanto custa?",
  seoTitle: "GTIN e EAN na loja virtual: precisa? Quanto custa?",
  description:
    "Veja quando o produto precisa de código de barras, o que o Google exige, quanto a GS1 Brasil cobra em 2027 e o que fazer com item artesanal.",
  keyword: "código de barras GTIN loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "Para vender só na sua loja virtual, em geral o código de barras não é necessário. Quem revende deve usar o GTIN do fabricante, e quem tem marca própria pode anunciar no Google sem ele. Em marketplaces, costuma ser exigido. Na GS1 Brasil, empresas que faturam até R$ 150 mil por ano pagam R$ 55 na adesão e R$ 60 de anuidade para até 10 códigos, na tabela de 2027.",
  faq: [
    {
      question: "Artesão sem CNPJ pode ter código de barras?",
      answer:
        "Sim. A GS1 Brasil informa que é possível se associar com o CPF, desde que a pessoa apresente a Carteirinha de Artesão.",
    },
    {
      question: "Posso usar o mesmo código para tamanhos diferentes?",
      answer: "Não. Cada variação de cor ou tamanho precisa do próprio GTIN.",
    },
    {
      question: "Vendo produto de outra marca. Preciso comprar um código?",
      answer: "Não. O dono da marca ou fabricante é quem atribui o código. Use o que vem na embalagem ou peça ao fornecedor.",
    },
    {
      question: "O que acontece se eu parar de pagar a anuidade?",
      answer: "Segundo a GS1 Brasil, os códigos são inativados. O pagamento é anual e não depende de quantos você usou.",
    },
  ],
  sources: [
    { title: "Tabela de valores (referente a 2027)", publisher: "GS1 Brasil", url: VALORES },
    { title: "Perguntas frequentes", publisher: "GS1 Brasil", url: FAQ_GS1 },
    { title: "GTIN [gtin]", publisher: "Google Merchant Center", url: GTIN },
    { title: "Identificador existe [identifier_exists]", publisher: "Google Merchant Center", url: EXISTE },
  ],
  cta: "loja",
  related: ["produtos-gratis-no-google-shopping", "conta-suspensa-merchant-center", "imagens-de-produto-google-500-pixels"],
  Content,
};
