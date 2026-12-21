import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LEI13455 = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13455.htm";
const LEI10962 = "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.962.htm";
const DECRETO = "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5903.htm";

function Content() {
  return (
    <>
      <p>
        “Posso cobrar mais barato no Pix do que no cartão?” Essa é uma das perguntas que mais ouço de quem está montando
        loja virtual. A resposta é sim, e a lei diz isso de forma direta desde 2017. Mas existe um jeito certo de mostrar
        o preço, o desconto e o parcelamento na página do produto. Neste guia eu explico o que a lei permite e o que ela
        exige.
      </p>

      <h2>A lei permite preço diferente para Pix e cartão?</h2>
      <p>
        Sim. O artigo 1º da <Ext href={LEI13455}>Lei nº 13.455/2017</Ext> autoriza a diferenciação de preços de bens e
        serviços em função do prazo ou do instrumento de pagamento utilizado. Na prática, você pode cobrar menos no Pix
        ou no boleto do que no cartão, ou cobrar mais no parcelado do que à vista.
      </p>
      <p>
        A mesma lei diz que é nula qualquer cláusula de contrato que proíba ou restrinja essa diferenciação. Ou seja, nem
        a maquininha nem o intermediador de pagamento podem te impedir de dar desconto no Pix.
      </p>

      <h2>Como o preço precisa aparecer na loja virtual?</h2>
      <p>As regras vêm de três normas que se completam:</p>
      <Table
        caption="O que a lei exige na página do produto"
        head={["Regra", "O que diz", "Onde está"]}
        rows={[
          [
            "Preço à vista em destaque",
            "No comércio eletrônico, o preço à vista deve aparecer de forma ostensiva, junto à imagem do produto, com fonte não inferior a 12",
            "Lei 10.962/2004, art. 2º, III",
          ],
          [
            "Desconto visível",
            "Descontos por forma ou prazo de pagamento devem ser informados em local e formato visíveis ao consumidor",
            "Lei 10.962/2004, art. 5º-A",
          ],
          [
            "Parcelamento detalhado",
            "No parcelado, informar valor total, número, periodicidade e valor das prestações, juros e encargos",
            "Decreto 5.903/2006, art. 3º",
          ],
          [
            "Nada de preço só em parcelas",
            "Informar o preço apenas em parcelas, obrigando o cliente a calcular o total, é infração",
            "Decreto 5.903/2006, art. 9º, IV",
          ],
        ]}
      />
      <p>
        As normas estão na <Ext href={LEI10962}>Lei nº 10.962/2004</Ext> e no{" "}
        <Ext href={DECRETO}>Decreto nº 5.903/2006</Ext>, que se aplica também ao comércio eletrônico.
      </p>
      <Note title="Exemplo de página bem resolvida">
        <p>
          “R$ 190,00 no Pix (5% de desconto) ou R$ 200,00 em até 4x de R$ 50,00 sem juros no cartão.” O cliente vê o
          preço à vista, o desconto e o total do parcelado sem fazer conta.
        </p>
      </Note>

      <h2>Vale a pena dar desconto no Pix?</h2>
      <p>
        Depende da sua margem e do quanto o cartão custa para você. Faça a conta com a taxa que o seu intermediador cobra
        no cartão, no Pix e no parcelamento, e defina um desconto que não coma o lucro. Se decidir dar o desconto, mostre ele na
        página do produto e no checkout: desconto que o cliente só descobre no fim da compra não ajuda a vender.
      </p>
      <p>
        Se você ainda está decidindo como receber, leia o guia sobre{" "}
        <Link href="/blog/pix-na-loja-virtual">Pix na loja virtual</Link>. E fique de olho na{" "}
        <Link href="/blog/limite-pix-noite-fim-de-semana-resolucao-bcb-639">
          nova regra do Banco Central para valores recebidos à noite e no fim de semana
        </Link>
        .
      </p>
      <p>
        Se quiser uma loja com preço, desconto e parcelamento exibidos do jeito certo desde o início, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "preco-diferente-pix-e-cartao-loja-virtual",
  title: "Preço diferente no Pix e no cartão: o que a lei permite e como mostrar na loja virtual",
  seoTitle: "Desconto no Pix e preço no cartão: o que diz a lei",
  description:
    "A Lei 13.455/2017 permite cobrar preços diferentes no Pix e no cartão. Veja como exibir preço à vista, desconto e parcelamento na loja virtual sem infração.",
  keyword: "preço diferente Pix e cartão",
  category: "Loja virtual",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 4,
  answer:
    "Sim, a Lei nº 13.455/2017 autoriza cobrar preços diferentes conforme a forma ou o prazo de pagamento, como dar desconto no Pix. Na loja virtual, o preço à vista precisa aparecer em destaque junto à imagem do produto, o desconto deve ser informado de forma visível e o parcelado precisa mostrar valor total, número e valor das parcelas, juros e encargos.",
  faq: [
    {
      question: "A maquininha ou o intermediador pode proibir desconto no Pix?",
      answer:
        "Não. A Lei 13.455/2017 diz que é nula a cláusula contratual que proíba ou restrinja a diferenciação de preços por forma ou prazo de pagamento.",
    },
    {
      question: "Posso mostrar só o valor da parcela?",
      answer:
        "Não. O Decreto 5.903/2006 considera infração informar o preço apenas em parcelas, obrigando o consumidor a calcular o total.",
    },
    {
      question: "Qual o tamanho mínimo da fonte do preço na loja virtual?",
      answer:
        "A Lei 10.962/2004 exige que o preço à vista apareça junto à imagem do produto, em caracteres legíveis, com fonte não inferior a 12.",
    },
  ],
  sources: [
    { title: "Lei nº 13.455/2017", publisher: "Planalto", url: LEI13455 },
    { title: "Lei nº 10.962/2004 (texto compilado)", publisher: "Planalto", url: LEI10962 },
    { title: "Decreto nº 5.903/2006", publisher: "Planalto", url: DECRETO },
  ],
  cta: "loja",
  related: ["pix-na-loja-virtual", "informacoes-obrigatorias-loja-virtual", "quanto-custa-loja-virtual"],
  Content,
};
