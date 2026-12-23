import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const POLITICA = "https://support.google.com/merchants/answer/6150127?hl=pt-BR";
const PROBLEMAS = "https://support.google.com/merchants/answer/12153802?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Os produtos somem do Google Shopping, a campanha para e o painel mostra “Declarações falsas”. É um dos avisos mais
        frustrantes para quem tem loja virtual, porque não diz exatamente o que está errado. Neste guia eu explico o que a
        política cobre, o que revisar na loja e em que ordem agir antes de contestar.
      </p>

      <h2>O que significa “declarações falsas” no Merchant Center?</h2>
      <p>
        Significa que o Google entendeu que a loja ou os produtos passam informação enganosa ou incompleta ao comprador.
        A <Ext href={POLITICA}>política oficial</Ext> diz que a análise pode usar os dados do produto, o site, as contas e até
        fontes de terceiros. Por isso, a causa nem sempre está no cadastro do produto.
      </p>

      <h2>A conta é suspensa sem aviso?</h2>
      <p>Depende do tipo de violação. A política separa em dois grupos:</p>
      <Table
        caption="Como o Google trata cada tipo de violação"
        head={["Tipo", "Exemplos da política", "Suspensão"]}
        rows={[
          [
            "Práticas comerciais inaceitáveis",
            "Nome ou contato falsos, se passar por outra marca, negar devolução prevista, esconder o local real da empresa",
            "Imediata, sem aviso prévio",
          ],
          ["Condições de preço e transação desonestas", "Cobrança ou condição que o cliente não consegue ver com clareza", "Imediata, sem aviso prévio"],
          ["Ofertas indisponíveis", "Anunciar item sem estoque ou fingir envio local", "Aviso pelo menos 7 dias antes"],
          ["Declarações não confiáveis", "Promessa de cura ou de resultado improvável", "Aviso pelo menos 7 dias antes"],
        ]}
      />
      <p>
        Também existe a reprovação de um produto só. Segundo a{" "}
        <Ext href={PROBLEMAS}>página de solução de problemas</Ext>, ela afeta apenas os itens com erro, e não a conta
        inteira. Confira qual é o seu caso antes de mexer em tudo.
      </p>

      <h2>O que revisar na loja antes de contestar?</h2>
      <p>Esta é a lista que eu seguiria, partindo dos exemplos da política:</p>
      <ul>
        <li>
          <strong>Quem é a empresa:</strong> nome, CNPJ, endereço real e contato visíveis, iguais no site e no Merchant
          Center.
        </li>
        <li>
          <strong>Preço:</strong> o mesmo no cadastro, na página do produto e no carrinho, com frete e taxas claros antes do
          pagamento.
        </li>
        <li>
          <strong>Estoque e envio:</strong> nada marcado como disponível sem ter. Se o produto vem de fora, diga o prazo e a
          origem.
        </li>
        <li>
          <strong>Troca e devolução:</strong> política fácil de achar e cumprida na prática. Veja também como mostrar{" "}
          <Link href="/blog/frete-e-devolucao-no-google">frete e devolução no Google</Link>.
        </li>
        <li>
          <strong>Marcas e selos:</strong> sem logotipo, selo ou afirmação de parceria que você não possa provar.
        </li>
        <li>
          <strong>Promessas:</strong> sem “cura”, “resultado garantido” e parecidos.
        </li>
      </ul>

      <h2>Como pedir a análise da conta?</h2>
      <ol>
        <li>Leia o aviso no Merchant Center e o e-mail enviado, que traz detalhes da violação.</li>
        <li>Corrija o site primeiro e depois os dados dos produtos.</li>
        <li>Retire da fonte de dados o que não dá para corrigir.</li>
        <li>Anote o que mudou, com data e capturas de tela.</li>
        <li>Peça a avaliação ou conteste, explicando de forma honesta e direta o que foi feito.</li>
      </ol>
      <Note title="Não conteste antes de corrigir">
        <p>
          O Google informa que contas suspensas por violação grave só voltam em circunstâncias justificáveis e que a
          contestação precisa ser honesta, clara e fundamentada. Mandar o pedido com a loja ainda irregular tende a gastar a
          sua chance.
        </p>
      </Note>
      <p>
        Boa parte desses pontos também é exigência da lei brasileira. Vale conferir a lista de{" "}
        <Link href="/blog/informacoes-obrigatorias-loja-virtual">informações obrigatórias na loja virtual</Link>. Se a sua
        loja precisa ser refeita com essa base certa, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "conta-suspensa-merchant-center",
  title: "Conta suspensa no Merchant Center por declarações falsas: o que revisar e como contestar",
  seoTitle: "Conta suspensa no Merchant Center: como resolver",
  description:
    "Conta suspensa no Google Merchant Center por declarações falsas? Veja o que a política cobre, o que revisar na loja e como pedir a análise.",
  keyword: "conta suspensa Merchant Center",
  category: "Loja virtual",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "A suspensão por declarações falsas acontece quando o Google entende que a loja ou os produtos passam informação enganosa ou incompleta. Antes de contestar, corrija dados da empresa, preço, estoque, frete e política de troca no site e no Merchant Center. Só depois peça a avaliação, explicando o que mudou.",
  faq: [
    {
      question: "O Google avisa antes de suspender o Merchant Center?",
      answer:
        "Nem sempre. Em violações graves, como identidade falsa, a suspensão é imediata. Em outras, como oferta indisponível, a política prevê aviso pelo menos sete dias antes.",
    },
    {
      question: "Produto reprovado é o mesmo que conta suspensa?",
      answer:
        "Não. A reprovação de produto tira apenas aquele item do Google. A suspensão atinge a conta e impede a divulgação dos produtos no Google Shopping.",
    },
    {
      question: "Posso criar outra conta para fugir da suspensão?",
      answer:
        "Não é o caminho que eu recomendo. O problema que gerou a suspensão continua na loja. Corrija o site e use a avaliação ou a contestação da própria conta.",
    },
  ],
  sources: [
    { title: "Declarações falsas (política do Shopping)", publisher: "Google Merchant Center", url: POLITICA },
    { title: "Problemas no Merchant Center", publisher: "Google Merchant Center", url: PROBLEMAS },
  ],
  cta: "loja",
  related: ["produtos-gratis-no-google-shopping", "imagens-de-produto-google-500-pixels", "frete-e-devolucao-no-google"],
  Content,
};
