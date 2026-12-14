import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CDC = "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm";
const DECRETO = "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm";

function Content() {
  return (
    <>
      <p>
        Dezembro é o mês em que a loja virtual mais vende e, logo depois, o mês em que mais chega pedido de devolução.
        Muitos lojistas ainda confundem duas coisas diferentes: o direito de arrependimento (o cliente desiste da
        compra) e a troca por defeito. Neste guia eu explico o que diz a lei, com o texto do Código de Defesa do
        Consumidor e do decreto do comércio eletrônico, e o que a sua loja precisa ter pronto.
      </p>
      <Note title="Aviso importante">
        <p>
          Este texto é um guia prático para lojistas, não um parecer jurídico. Para casos específicos, converse com um
          advogado ou com o Procon da sua cidade.
        </p>
      </Note>

      <h2>O que é o direito de arrependimento?</h2>
      <p>
        Está no artigo 49 do <Ext href={CDC}>Código de Defesa do Consumidor</Ext>. Quando a compra acontece fora do
        estabelecimento comercial, como na internet, o consumidor pode desistir no prazo de 7 dias, contados da
        assinatura do contrato ou do recebimento do produto. O parágrafo único do mesmo artigo determina que os valores
        pagos nesse período sejam devolvidos de imediato e com correção monetária.
      </p>
      <p>
        Na prática: o cliente não precisa justificar. Recebeu, não gostou, está dentro dos 7 dias, pode devolver e
        receber o dinheiro de volta.
      </p>

      <h2>Arrependimento é a mesma coisa que troca por defeito?</h2>
      <p>Não. São regras diferentes, com prazos diferentes:</p>
      <Table
        head={["Situação", "Prazo", "Onde está na lei"]}
        rows={[
          ["Desistência da compra feita fora da loja física (sem precisar de motivo)", "7 dias da assinatura ou do recebimento", "CDC, art. 49"],
          ["Defeito aparente em produto ou serviço não durável (ex.: alimento, cosmético)", "30 dias", "CDC, art. 26, I"],
          ["Defeito aparente em produto ou serviço durável (ex.: roupa, eletrônico)", "90 dias", "CDC, art. 26, II"],
        ]}
      />
      <p>
        Segundo o artigo 26 do <Ext href={CDC}>CDC</Ext>, nos defeitos aparentes o prazo começa na entrega do produto
        ou no fim do serviço. No defeito oculto, começa quando o problema aparece. Já a troca por tamanho ou cor, sem
        defeito, depois dos 7 dias, não é obrigação da lei: é política da loja, e o ideal é prometer no site só o
        que você consegue cumprir.
      </p>

      <h2>O que o decreto do e-commerce exige da sua loja?</h2>
      <p>
        O <Ext href={DECRETO}>Decreto 7.962/2013</Ext> regulamenta o CDC para o comércio eletrônico. Os pontos que mais
        afetam o dia a dia:
      </p>
      <ul>
        <li>
          <strong>Informações no site (art. 2º):</strong> nome empresarial e CNPJ (ou CPF), endereço físico e
          eletrônico, características essenciais do produto, despesas adicionais como frete e condições da oferta, tudo
          em local de destaque e de fácil visualização.
        </li>
        <li>
          <strong>Atendimento (art. 4º):</strong> manter atendimento eletrônico para dúvidas, reclamações e
          cancelamentos, confirmar o recebimento da mensagem do cliente e responder em até cinco dias.
        </li>
        <li>
          <strong>Arrependimento (art. 5º):</strong> informar de forma clara e ostensiva como o cliente pode se
          arrepender, aceitar o pedido pelo mesmo canal usado na compra e enviar confirmação imediata de que recebeu o
          pedido de arrependimento.
        </li>
        <li>
          <strong>Cartão de crédito (art. 5º, § 3º):</strong> comunicar imediatamente a administradora do cartão para
          que a compra não seja lançada na fatura ou, se já foi lançada, para que seja feito o estorno.
        </li>
      </ul>
      <p>
        O artigo 7º do mesmo decreto diz que descumprir essas regras sujeita a loja às sanções do artigo 56 do CDC.
      </p>

      <h2>Checklist para deixar a loja pronta</h2>
      <ol>
        <li>Página de “Trocas e devoluções” no rodapé, explicando o prazo de 7 dias e o passo a passo.</li>
        <li>CNPJ, endereço e contatos visíveis no rodapé de todas as páginas.</li>
        <li>Um canal claro para pedir devolução: formulário, e-mail ou WhatsApp, com resposta automática de recebimento.</li>
        <li>Processo interno definido: quem confere o produto devolvido, quem faz o estorno e em quanto tempo.</li>
        <li>No Pix, combine com o cliente a chave para devolução e guarde o comprovante.</li>
        <li>Se você oferece troca por tamanho além dos 7 dias, escreva as condições com clareza.</li>
      </ol>
      <p>
        Uma política de devolução clara não só evita reclamação no Procon: ela também ajuda a vender, porque tira o
        medo de quem está comprando da sua loja pela primeira vez. Se você está montando ou revisando a sua, veja{" "}
        <Link href="/blog/quanto-custa-loja-virtual">quanto custa criar e manter uma loja virtual</Link> e conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "direito-de-arrependimento-loja-virtual",
  title: "Devolução na loja virtual: o que a lei exige sobre o prazo de 7 dias e as trocas",
  seoTitle: "Direito de arrependimento na loja virtual: o que a lei exige",
  description:
    "Entenda o direito de arrependimento de 7 dias, a diferença para troca por defeito e o que o Decreto 7.962/2013 exige da sua loja virtual. Com checklist para lojistas.",
  keyword: "direito de arrependimento loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 6,
  answer:
    "Pelo artigo 49 do Código de Defesa do Consumidor, quem compra pela internet pode desistir em até 7 dias após receber o produto, sem precisar dar motivo, e tem direito à devolução imediata do valor pago, corrigido. Isso é diferente da troca por defeito, que tem prazo de 30 ou 90 dias. O Decreto 7.962/2013 obriga a loja a informar com clareza como se arrepender e a confirmar o pedido na hora.",
  faq: [
    {
      question: "O cliente precisa explicar por que quer devolver?",
      answer:
        "Não. No direito de arrependimento do art. 49 do CDC, basta estar dentro dos 7 dias contados do recebimento, em compra feita fora da loja física, como na internet.",
    },
    {
      question: "Em quanto tempo preciso devolver o dinheiro?",
      answer:
        "O parágrafo único do art. 49 do CDC diz que os valores pagos devem ser devolvidos de imediato e com correção monetária. Para detalhes do seu caso, como o frete de retorno, consulte um advogado ou o Procon.",
    },
    {
      question: "Sou obrigado a trocar por outro tamanho depois de 7 dias?",
      answer:
        "Sem defeito e fora dos 7 dias do arrependimento, o CDC não traz essa obrigação. Mas, se a sua loja promete a troca na política publicada, o cliente vai esperar que você cumpra, então escreva só o que consegue honrar.",
    },
    {
      question: "Como fica a compra no cartão de crédito?",
      answer:
        "O Decreto 7.962/2013 manda a loja avisar imediatamente a administradora do cartão para não lançar a compra na fatura ou, se já lançou, fazer o estorno.",
    },
  ],
  sources: [
    { title: "Lei nº 8.078, de 11 de setembro de 1990 (Código de Defesa do Consumidor)", publisher: "Planalto", url: CDC },
    { title: "Decreto nº 7.962, de 15 de março de 2013", publisher: "Planalto", url: DECRETO },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "pix-na-loja-virtual"],
  Content,
};
