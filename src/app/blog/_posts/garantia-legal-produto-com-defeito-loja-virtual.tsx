import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CDC = "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm";

function Content() {
  return (
    <>
      <p>
        Depois do Natal chegam as mensagens: “o produto veio com defeito”, “parou de funcionar em duas semanas”. Para o
        dono da loja virtual, a dúvida é sempre a mesma: troco, conserto ou devolvo o dinheiro? E até quando o cliente
        pode reclamar? O Código de Defesa do Consumidor responde isso com prazos claros. Neste guia eu explico a garantia
        legal de forma prática, para você montar uma política que não te coloque em problema.
      </p>

      <h2>O que é a garantia legal?</h2>
      <p>
        É a garantia que existe por força da lei, sem precisar estar escrita em lugar nenhum. O artigo 24 do{" "}
        <Ext href={CDC}>Código de Defesa do Consumidor</Ext> diz que a garantia legal de adequação do produto independe
        de termo expresso e proíbe o fornecedor de se isentar dela por contrato. Ou seja, “produto sem garantia” não
        existe quando a venda é para o consumidor final.
      </p>
      <p>
        A garantia que o fabricante ou a loja oferece por escrito, a chamada garantia contratual, é complementar à legal,
        segundo o artigo 50. Ela soma, não substitui.
      </p>

      <h2>Qual é o prazo para o cliente reclamar de defeito?</h2>
      <Table
        caption="Prazos para reclamar de vícios, segundo o artigo 26 do CDC"
        head={["Tipo de produto", "Prazo para reclamar", "Quando começa a contar"]}
        rows={[
          ["Não durável", "30 dias", "Na entrega efetiva do produto"],
          ["Durável", "90 dias", "Na entrega efetiva do produto"],
          ["Defeito oculto (qualquer tipo)", "30 ou 90 dias, conforme o produto", "Quando o defeito fica evidente"],
        ]}
      />
      <p>Dois detalhes do mesmo artigo fazem toda a diferença na loja virtual:</p>
      <ul>
        <li>
          <strong>O prazo começa na entrega efetiva do produto</strong>, não na data da compra. Guarde o comprovante de
          entrega da transportadora.
        </li>
        <li>
          <strong>Defeito oculto conta a partir de quando aparece.</strong> Se o problema só se revela com o uso, o prazo
          começa quando ele fica evidente.
        </li>
      </ul>
      <p>
        Além disso, a reclamação comprovada que o cliente faz à loja suspende a contagem do prazo até você dar uma
        resposta negativa de forma clara. Por isso, responda por escrito e guarde o histórico.
      </p>

      <h2>A loja precisa trocar o produto na hora?</h2>
      <p>
        Não necessariamente. Pelo artigo 18, a loja e o fabricante respondem juntos pelo defeito e têm até 30 dias para
        resolver. Se o problema não for resolvido nesse prazo, o cliente escolhe uma destas opções:
      </p>
      <ol>
        <li>troca por outro produto da mesma espécie, em perfeitas condições;</li>
        <li>devolução imediata do valor pago, com correção monetária;</li>
        <li>abatimento proporcional do preço.</li>
      </ol>
      <p>
        O cliente pode pedir essas opções na hora, sem esperar os 30 dias, quando a troca de peças comprometer a
        qualidade do produto, diminuir o valor dele ou quando se tratar de produto essencial.
      </p>
      <Note title="Defeito não é arrependimento">
        <p>
          Garantia legal trata de produto com problema. Desistir da compra feita pela internet, sem defeito nenhum, é
          outra regra, com prazo de 7 dias. Veja o guia sobre{" "}
          <Link href="/blog/direito-de-arrependimento-loja-virtual">direito de arrependimento na loja virtual</Link>.
        </p>
      </Note>

      <h2>Como organizar isso na sua loja?</h2>
      <ul>
        <li>Escreva uma página de trocas e devoluções clara, separando defeito de arrependimento.</li>
        <li>Crie um canal único para reclamações, com registro de data, fotos e resposta.</li>
        <li>Combine com fornecedores como funciona o envio para assistência e quem paga o frete.</li>
        <li>
          Confira se a loja mostra todas as{" "}
          <Link href="/blog/informacoes-obrigatorias-loja-virtual">informações obrigatórias</Link> exigidas no
          e-commerce.
        </li>
      </ul>
      <p>
        Uma política bem escrita evita reclamação no Procon e passa confiança para quem compra pela primeira vez. Se você
        quer uma loja virtual com essas páginas prontas e bem pensadas, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "garantia-legal-produto-com-defeito-loja-virtual",
  title: "Produto com defeito na loja virtual: prazos da garantia legal e o que a loja precisa fazer",
  seoTitle: "Garantia legal na loja virtual: prazos do CDC",
  description:
    "Produto com defeito vendido pela internet: prazos de 30 e 90 dias do CDC, quando a loja deve trocar ou devolver o dinheiro e como montar sua política.",
  keyword: "garantia legal produto com defeito",
  category: "Loja virtual",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 5,
  answer:
    "Pelo Código de Defesa do Consumidor, o cliente tem 30 dias para reclamar de defeito em produto não durável e 90 dias em produto durável, contados da entrega. A loja e o fabricante têm até 30 dias para resolver; se não resolverem, o cliente escolhe entre troca, devolução do dinheiro ou abatimento no preço.",
  faq: [
    {
      question: "Posso vender produto “sem garantia”?",
      answer:
        "Não para o consumidor final. O artigo 24 do CDC diz que a garantia legal independe de termo escrito e proíbe o fornecedor de se isentar dela.",
    },
    {
      question: "O prazo de garantia conta da compra ou da entrega?",
      answer:
        "Da entrega efetiva do produto, segundo o artigo 26 do CDC. No caso de defeito oculto, o prazo começa quando o problema aparece.",
    },
    {
      question: "Sou obrigado a devolver o dinheiro na hora?",
      answer:
        "Em geral, a loja tem até 30 dias para resolver o defeito. Se não resolver, o cliente escolhe entre troca, devolução do valor ou abatimento. Em produto essencial, ou quando o conserto comprometer o produto, ele pode exigir isso de imediato.",
    },
  ],
  sources: [{ title: "Código de Defesa do Consumidor, Lei nº 8.078/1990 (arts. 18, 24, 26 e 50)", publisher: "Planalto", url: CDC }],
  cta: "loja",
  related: ["direito-de-arrependimento-loja-virtual", "informacoes-obrigatorias-loja-virtual", "frete-e-devolucao-no-google"],
  Content,
};
