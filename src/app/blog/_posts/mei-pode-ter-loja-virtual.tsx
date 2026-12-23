import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LC238 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm";
const LC123 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm";
const PERGUNTAS = "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/perguntas-frequentes";
const NOTA = "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/nota-fiscal";

function Content() {
  return (
    <>
      <p>
        MEI pode vender pela internet, e “Internet” é até uma das formas de atuação previstas no cadastro. O que pega é o
        limite de faturamento, que uma loja virtual com anúncio rodando alcança rápido. E esse limite vai mudar: em outubro
        de 2026 saiu uma lei que aumenta o teto em duas etapas. Veja o que vale agora e o que preparar.
      </p>

      <h2>MEI pode ter loja virtual?</h2>
      <p>
        Pode, desde que a atividade esteja entre as permitidas. As{" "}
        <Ext href={PERGUNTAS}>perguntas frequentes do Portal do Empreendedor</Ext> listam a internet como forma de atuação e
        informam que, além da atividade principal, dá para registrar até 15 ocupações secundárias. O cadastro precisa
        refletir o que você vende de verdade.
      </p>

      <h2>Qual é o limite de faturamento do MEI em 2026, 2027 e 2028?</h2>
      <p>
        A <Ext href={LC238}>Lei Complementar 238</Ext>, de 21 de outubro de 2026, subiu o teto. O aumento não vale para 2026:
      </p>
      <Table
        caption="Teto geral de receita bruta do MEI (o caminhoneiro tem regra própria), segundo as Leis Complementares 123 e 238"
        head={["Ano", "Limite anual", "Para quem abre no meio do ano (por mês)"]}
        rows={[
          ["2026", "R$ 81.000", "R$ 6.750,00"],
          ["2027", "R$ 110.000", "R$ 9.166,67"],
          ["A partir de 2028", "R$ 140.000", "R$ 11.666,67"],
        ]}
      />
      <p>
        A lei condiciona a ampliação à previsão da renúncia de receita nos orçamentos de 2027 a 2029, então confirme o valor
        com o seu contador na virada do ano. A mesma lei permite que o MEI tenha até dois empregados, com efeito a partir de
        1º de janeiro de 2027.
      </p>
      <Note title="Receita bruta não é lucro">
        <p>
          Conta tudo o que entrou de venda, antes de descontar produto, frete, anúncio e taxa do cartão. Uma loja que vende
          R$ 7 mil por mês soma R$ 84 mil no ano e já passa do teto de 2026, mesmo com lucro pequeno.
        </p>
      </Note>

      <h2>MEI precisa emitir nota fiscal na loja virtual?</h2>
      <p>
        A <Ext href={LC123}>Lei Complementar 123</Ext>, no artigo 26, obriga o MEI a emitir nota quando o comprador tem CNPJ e
        dispensa a emissão para o consumidor final. Na loja virtual, porém, eu recomendo emitir sempre: o produto viaja pelos
        Correios ou por transportadora, e o cliente pode precisar da nota para acionar a garantia. As regras de circulação de
        mercadoria são de cada estado, então pergunte ao contador ou à Secretaria de Fazenda como funciona no seu.
      </p>
      <p>
        Para produto, o documento é a NF-e. Quem trabalha com comércio, em regra, também precisa de inscrição estadual. O{" "}
        <Ext href={NOTA}>portal do governo</Ext> indica um emissor gratuito de NF-e oferecido pelo Sebrae.
      </p>

      <h2>O que acontece se a loja passar do limite?</h2>
      <p>
        Pela orientação do Portal do Empreendedor, para quem não está no primeiro ano de atividade:
      </p>
      <ul>
        <li>
          <strong>Passou em até 20%:</strong> você deixa de ser MEI a partir de 1º de janeiro do ano seguinte.
        </li>
        <li>
          <strong>Passou em mais de 20%:</strong> a saída é retroativa a 1º de janeiro do próprio ano. É o cenário mais
          caro, porque os impostos do ano são refeitos.
        </li>
      </ul>
      <p>
        Crescer e virar microempresa não é castigo, é sinal de que a loja deu certo. O problema é descobrir tarde.
      </p>

      <h2>Como se organizar antes de abrir a loja?</h2>
      <ol>
        <li>Confira se a sua atividade é permitida e se “Internet” está marcada na forma de atuação.</li>
        <li>Resolva a inscrição estadual e teste a emissão de uma nota.</li>
        <li>Some todo mês a receita de todos os canais: loja, marketplace, WhatsApp e balcão.</li>
        <li>Defina um alerta em 70% do limite para conversar com o contador.</li>
        <li>
          Faça a conta do investimento com o guia de{" "}
          <Link href="/blog/quanto-custa-loja-virtual">quanto custa uma loja virtual</Link>.
        </li>
      </ol>
      <p>
        Quando a parte fiscal estiver em ordem, veja como funciona a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "mei-pode-ter-loja-virtual",
  title: "MEI pode ter loja virtual? Limite de faturamento, nota fiscal e o que muda em 2027",
  seoTitle: "MEI pode ter loja virtual? Regras e limite 2027",
  description:
    "MEI pode vender pela internet. Veja o limite de faturamento em 2026, 2027 e 2028, quando emitir nota fiscal e o que acontece ao passar do teto.",
  keyword: "MEI pode ter loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "Sim, MEI pode ter loja virtual, desde que a atividade seja permitida e o faturamento fique no limite. O teto é de R$ 81 mil em 2026 e, pela Lei Complementar 238/2026, sobe para R$ 110 mil em 2027 e R$ 140 mil a partir de 2028. A nota fiscal é obrigatória nas vendas para empresas com CNPJ.",
  faq: [
    {
      question: "Qual é o limite do MEI em 2027?",
      answer:
        "R$ 110 mil de receita bruta no ano, segundo o artigo 2º da Lei Complementar 238/2026. Para quem abrir em 2027, são R$ 9.166,67 por mês de atividade.",
    },
    {
      question: "O novo limite já vale para 2026?",
      answer: "Não. Em 2026, o teto continua em R$ 81 mil. O aumento começa em 2027 e chega a R$ 140 mil a partir de 2028.",
    },
    {
      question: "MEI é obrigado a emitir nota para pessoa física?",
      answer:
        "A Lei Complementar 123 dispensa a emissão para o consumidor final e obriga nas vendas para CNPJ. Como a loja virtual envia mercadoria, confirme as regras de transporte do seu estado com um contador.",
    },
    {
      question: "O valor do frete e da taxa do cartão entra no limite?",
      answer:
        "O limite é de receita bruta, e não de lucro. Custos como taxa do cartão e anúncios não são descontados. Para o frete cobrado do cliente, tire a dúvida com o contador.",
    },
  ],
  sources: [
    { title: "Lei Complementar nº 238, de 21 de outubro de 2026", publisher: "Planalto", url: LC238, date: "21/10/2026" },
    { title: "Lei Complementar nº 123, de 14 de dezembro de 2006", publisher: "Planalto", url: LC123 },
    { title: "Perguntas frequentes sobre o MEI", publisher: "Portal do Empreendedor (gov.br)", url: PERGUNTAS },
    { title: "Nota Fiscal Eletrônica (NF-e) e Nota Fiscal de Serviço (NFS-e)", publisher: "Portal do Empreendedor (gov.br)", url: NOTA },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "informacoes-obrigatorias-loja-virtual", "certificado-digital-a1-ou-a3-empresa"],
  Content,
};
