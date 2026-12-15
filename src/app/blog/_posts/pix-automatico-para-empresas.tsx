import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const BCB = "https://www.bcb.gov.br/estabilidadefinanceira/pix-automatico";
const AB_LANCAMENTO = "https://agenciabrasil.ebc.com.br/economia/noticia/2025-06/banco-central-anuncia-o-pix-automatico";
const AB_REGRAS =
  "https://agenciabrasil.ebc.com.br/economia/noticia/2025-06/bc-publica-regras-para-evitar-fraudes-por-empresas-no-pix-automatico";

function Content() {
  return (
    <>
      <p>
        Academia, escola, curso, clube de assinatura, condomínio, mensalidade de serviço: toda empresa que cobra todo
        mês conhece a dor de correr atrás de boleto atrasado. O Pix Automático foi criado pelo Banco Central justamente
        para cobranças recorrentes. Neste guia eu explico como ele funciona, o que a empresa precisa para usar e como
        ele entra no sistema de cobrança, com base nas informações do Banco Central.
      </p>

      <h2>O que é o Pix Automático?</h2>
      <p>
        Segundo a <Ext href={BCB}>página oficial do Banco Central</Ext>, o Pix Automático permite pagar contas
        recorrentes, como energia, telefone, escolas, academias, condomínios, assinaturas e seguros, de forma
        automática pelo Pix. O pagador autoriza uma única vez e não precisa fazer um novo pagamento a cada cobrança.
      </p>
      <p>
        O serviço foi anunciado pelo Banco Central em junho de 2025, com disponibilidade nos bancos a partir de 16 de
        junho daquele ano, segundo a <Ext href={AB_LANCAMENTO}>Agência Brasil</Ext>. O modelo é de pessoas físicas como
        pagadoras e empresas como recebedoras.
      </p>

      <h2>Como funciona na prática?</h2>
      <p>O Banco Central descreve o fluxo em cinco passos:</p>
      <ol>
        <li>A empresa oferece o Pix Automático como forma de pagamento.</li>
        <li>
          O cliente autoriza as cobranças e define regras, como o valor máximo de cada pagamento e se pode usar linha de
          crédito caso falte saldo no dia.
        </li>
        <li>Periodicamente, nos dias anteriores ao pagamento, a empresa envia a cobrança ao banco do cliente.</li>
        <li>O banco do cliente agenda o pagamento e avisa o cliente, que pode conferir tudo no app.</li>
        <li>No dia, o banco do cliente faz o pagamento de acordo com as regras autorizadas.</li>
      </ol>

      <h2>Quanto custa para a empresa?</h2>
      <p>
        Para quem paga é gratuito, pessoa física ou jurídica. Para quem recebe, pode haver tarifa, e o Banco Central
        orienta consultar o banco ou a instituição de pagamento. Esse quadro está na{" "}
        <Ext href={BCB}>página do Pix Automático</Ext>:
      </p>
      <Table
        caption="Tarifas do Pix Automático (Banco Central)"
        head={["Perfil", "Tem tarifa?"]}
        rows={[
          ["Pagadores (pessoa física e jurídica)", "Não"],
          ["Recebedores", "Sim, consulte o seu banco ou prestador de pagamento"],
        ]}
      />
      <p>
        Por isso, antes de aderir, compare a tarifa do Pix Automático no seu banco com o que você paga hoje em boleto ou
        na maquininha para cobranças recorrentes.
      </p>

      <h2>Quais as vantagens em relação a boleto e cartão?</h2>
      <p>A lista de benefícios para recebedores, na <Ext href={BCB}>página do BC</Ext>, inclui:</p>
      <ul>
        <li>alcance de mais de 160 milhões de usuários do Pix;</li>
        <li>menor custo operacional, porque basta contratar um único participante do Pix;</li>
        <li>clientes que não usam cartão ou boleto também podem pagar;</li>
        <li>redução da inadimplência, já que a cobrança é automática;</li>
        <li>não é preciso que o cliente tenha cartão de crédito.</li>
      </ul>
      <p>
        Do lado do cliente, o controle fica no app do banco: ele define o valor máximo, confirma autorizações e pode
        cancelar cobranças agendadas. Para a empresa, isso significa que um cliente insatisfeito cancela com facilidade.
        O Pix Automático reduz o esquecimento, mas não substitui um bom serviço.
      </p>
      <Note title="Os bancos analisam a empresa antes de liberar">
        <p>
          Para evitar fraudes, o Banco Central publicou regras que obrigam as instituições a verificar a idoneidade das
          empresas que querem cobrar por Pix Automático, segundo a <Ext href={AB_REGRAS}>Agência Brasil</Ext>. Entre os
          pontos avaliados estão a data de inscrição no CNPJ, a situação dos sócios, a atividade (CNAE), o faturamento e
          o tempo de conta. Se a sua empresa é recém-aberta, converse com o banco antes de planejar a mudança.
        </p>
      </Note>

      <h2>Como ligar o Pix Automático ao sistema da empresa?</h2>
      <p>
        O Pix Automático é contratado no banco, mas quem envia a cobrança todo mês é o seu sistema. Se a empresa controla
        alunos ou assinantes em planilha, a cobrança automática vira mais um trabalho manual. O ideal é que o sistema
        de gestão:
      </p>
      <ul>
        <li>guarde o status da autorização de cada cliente (ativa, pendente ou cancelada);</li>
        <li>gere a cobrança nos dias anteriores ao vencimento, como pede o fluxo do Banco Central;</li>
        <li>dê baixa automática quando o pagamento cair e avise quando falhar;</li>
        <li>mostre num painel quem está em dia, quem cancelou e quanto entra no mês.</li>
      </ul>
      <p>
        Essa integração é feita pela API do banco ou da instituição de pagamento escolhida, e cada uma tem sua
        documentação. É o tipo de coisa que faz sentido num sistema sob medida, como o Gym Turbo, plataforma de academia
        digital que desenvolvi. Se você está decidindo o caminho, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> ou fale
        com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "pix-automatico-para-empresas",
  title: "Pix Automático para empresas: como cobrar mensalidades sem boleto",
  seoTitle: "Pix Automático para empresas: como funciona e quanto custa",
  description:
    "Como funciona o Pix Automático para cobrar mensalidades e assinaturas, quanto custa para a empresa, o que os bancos exigem e como integrar ao sistema de gestão.",
  keyword: "pix automático para empresas",
  category: "Sistemas",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "O Pix Automático, do Banco Central, permite que a empresa cobre mensalidades e assinaturas com uma única autorização do cliente, que define o valor máximo e pode cancelar pelo app do banco. É gratuito para quem paga; para a empresa recebedora pode haver tarifa, que deve ser consultada no banco. O sistema da empresa envia a cobrança nos dias anteriores ao vencimento.",
  faq: [
    {
      question: "O Pix Automático é gratuito para a empresa?",
      answer:
        "Não necessariamente. Segundo o Banco Central, para recebedores pode haver tarifa, e é preciso consultar o banco ou prestador de pagamento. Para quem paga, não há tarifa.",
    },
    {
      question: "O cliente pode cancelar o Pix Automático?",
      answer:
        "Sim. O Banco Central informa que o pagador faz a gestão da autorização, do pagamento e do cancelamento direto no app da conta.",
    },
    {
      question: "Qualquer empresa pode usar o Pix Automático?",
      answer:
        "A empresa precisa contratar o serviço com seu banco ou instituição de pagamento, que deve verificar a idoneidade dela, analisando itens como data do CNPJ, sócios, atividade e faturamento.",
    },
  ],
  sources: [
    { title: "Pix Automático", publisher: "Banco Central do Brasil", url: BCB },
    { title: "Banco Central anuncia o Pix automático", publisher: "Agência Brasil", url: AB_LANCAMENTO, date: "04/06/2025" },
    {
      title: "BC publica regras para evitar fraudes por empresas no Pix automático",
      publisher: "Agência Brasil",
      url: AB_REGRAS,
      date: "06/06/2025",
    },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "pix-na-loja-virtual"],
  Content,
};
