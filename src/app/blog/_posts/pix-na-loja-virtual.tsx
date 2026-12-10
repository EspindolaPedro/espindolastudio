import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PIX_REPORT = "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf";
const PIX_6_ANOS = "https://agenciagov.ebc.com.br/noticias/202611/pix-celebra-6-anos-como-motor-de-inclusao-e-eficiencia-financeira-em-todo-o-brasil";

function Content() {
  return (
    <>
      <p>
        Se você tem ou vai abrir uma loja virtual, a pergunta não é mais se vale aceitar Pix, e sim como oferecer o Pix
        do jeito que facilita a compra e a sua rotina. Neste guia eu reuni os números oficiais do Banco Central sobre o
        uso do Pix em compras, as modalidades que importam para quem vende online e os cuidados na hora de configurar o
        pagamento na loja.
      </p>

      <h2>O Pix já é usado para comprar de empresas?</h2>
      <p>
        Sim, e cada vez mais. Segundo o{" "}
        <Ext href={PIX_REPORT}>Relatório de Gestão do Pix publicado pelo Banco Central em 2026</Ext>, em 2020 o Pix era
        usado principalmente entre pessoas físicas (85% das transações). Em 2025, 43% das transações já foram de pessoas
        físicas para empresas, como no pagamento de produtos e serviços. O próprio relatório descreve o Pix como um meio
        de pagamento central para o varejo brasileiro.
      </p>
      <p>
        Os números mais recentes, divulgados pela{" "}
        <Ext href={PIX_6_ANOS}>Agência Gov, com dados do Banco Central, em novembro de 2026</Ext>, mostram:
      </p>
      <Table
        head={["Indicador", "Número", "Período"]}
        rows={[
          ["Transações de pessoas para empresas (P2B)", "45% do total de transações", "Outubro de 2026"],
          ["Pessoas físicas usuárias", "154 milhões (89% da população adulta)", "Outubro de 2026"],
          ["Empresas ativas no Pix", "14 milhões", "Outubro de 2026"],
          ["Recorde diário", "319,7 milhões de transações", "6 de novembro de 2026"],
        ]}
      />
      <p>
        Outro dado do <Ext href={PIX_REPORT}>relatório do Banco Central</Ext> ajuda a entender o tipo de compra: em
        2025, a mediana das transações de pessoas para empresas foi de R$ 25, e o valor médio ficou em torno de R$ 115.
        Ou seja, o Pix é muito usado em compras do dia a dia, exatamente o perfil de boa parte das lojas virtuais.
      </p>

      <h2>QR Code dinâmico ou chave Pix: qual usar na loja?</h2>
      <p>
        Na loja virtual, o ideal é o QR Code dinâmico gerado automaticamente para cada pedido, com o valor certo e
        ligado ao número da compra. Segundo o <Ext href={PIX_REPORT}>relatório do Banco Central</Ext>, chave Pix e QR
        Code dinâmico respondem por cerca de 40% das transações cada uma, e o QR Code dinâmico saiu de 5% em 2021 para
        40% em 2025, puxado justamente pelas compras de pessoas em empresas.
      </p>
      <Table
        head={["Forma", "Como funciona na loja", "Quando usar"]}
        rows={[
          ["QR Code dinâmico (ou Pix Copia e Cola)", "Gerado pelo checkout para cada pedido, com valor e identificação", "Padrão para loja virtual, porque a baixa do pedido pode ser automática"],
          ["Chave Pix informada ao cliente", "O cliente digita a chave e o valor e envia o comprovante", "Só em vendas pontuais pelo WhatsApp, porque exige conferência manual"],
          ["QR Code estático", "Um código fixo, em geral sem valor definido", "Balcão ou eventos, não checkout online"],
        ]}
      />
      <p>
        O relatório explica que essa automação é possível porque o Banco Central padronizou a API Pix, que conecta os
        sistemas dos comerciantes aos das instituições de pagamento. Na prática, plataformas de loja e intermediadores de
        pagamento usam essa integração para confirmar o pagamento sem você abrir o extrato.
      </p>

      <h2>Pix Automático serve para loja virtual?</h2>
      <p>
        Serve para quem vende de forma recorrente. Pelo <Ext href={PIX_REPORT}>Banco Central</Ext>, o Pix Automático
        entrou em funcionamento em 16 de junho de 2025 e permite cobranças recorrentes com uma única autorização prévia
        do cliente, como mensalidades e assinaturas, inclusive com valores variáveis quando quem recebe é empresa.
      </p>
      <p>
        Para uma loja com clube de assinatura, kit mensal ou plano de serviço, é uma alternativa ao cartão de crédito
        recorrente. O relatório registra que a adoção ainda é inicial (pouco mais de 1.000 recebedores em dezembro de
        2025) porque exige desenvolvimento no sistema de quem recebe, então confira se a sua plataforma ou
        intermediador já oferece.
      </p>

      <h2>E o MED, o mecanismo de devolução?</h2>
      <p>
        O Mecanismo Especial de Devolução (MED) permite bloquear recursos e pedir a devolução de valores transferidos via
        Pix em casos de golpe, fraude ou crime, segundo o{" "}
        <Ext href={PIX_REPORT}>relatório do Banco Central</Ext>. Desde outubro de 2025, os aplicativos dos bancos têm o
        autoatendimento do MED, conhecido como “botão de contestação”. Para o lojista honesto isso não muda a venda
        normal, mas reforça a importância de usar uma conta empresarial e um checkout que registre corretamente cada
        pedido.
      </p>

      <h2>O que conferir antes de ativar o Pix na loja?</h2>
      <ol>
        <li>
          <strong>Baixa automática:</strong> o pedido muda para “pago” sozinho quando o Pix cai?
        </li>
        <li>
          <strong>Prazo de expiração do QR Code:</strong> o código vence em quanto tempo? Prazo curto demais faz o
          cliente desistir, prazo longo demais segura estoque.
        </li>
        <li>
          <strong>Custos:</strong> confira a tarifa cobrada pelo seu banco ou intermediador para receber Pix como
          empresa, e compare com o cartão.
        </li>
        <li>
          <strong>Desconto no Pix:</strong> se o Pix custa menos que o cartão para você, oferecer um desconto pode
          melhorar a conversão. Deixe o valor claro na página do produto.
        </li>
        <li>
          <strong>Medição:</strong> a compra paga por Pix precisa ser registrada no Pixel da Meta e no Google Ads como
          qualquer outra. Veja como em{" "}
          <Link href="/blog/pixel-do-meta-e-api-de-conversoes">Pixel do Meta e API de Conversões</Link>.
        </li>
      </ol>
      <Note title="Na prática">
        <p>
          Em lojas como as que a Espindola Studio já entregou (Uniformes Mundial, Filadélfia, Rari Modas e Excellence),
          as formas de pagamento são definidas junto com a escolha da plataforma, porque é ela que determina quais
          intermediadores e modalidades de Pix ficam disponíveis. Se quiser entender os custos de uma loja completa, leia{" "}
          <Link href="/blog/quanto-custa-loja-virtual">quanto custa uma loja virtual</Link> ou veja a página de{" "}
          <Link href="/loja-virtual">loja virtual</Link>.
        </p>
      </Note>
    </>
  );
}

export const post: Post = {
  slug: "pix-na-loja-virtual",
  title: "Pix na loja virtual: números do Banco Central e como configurar do jeito certo",
  seoTitle: "Pix na loja virtual: dados do Banco Central e dicas",
  description:
    "Quanto o Pix já é usado em compras, segundo o Banco Central, a diferença entre QR Code dinâmico e chave Pix, Pix Automático, MED e o que conferir antes de ativar na loja.",
  keyword: "pix na loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 6,
  answer:
    "O Pix já é central no varejo: segundo o Banco Central, 43% das transações de 2025 foram de pessoas para empresas, e em outubro de 2026 essa fatia chegou a 45%. Na loja virtual, use QR Code dinâmico gerado pelo checkout, com baixa automática do pedido, e considere o Pix Automático se você vende assinaturas.",
  faq: [
    {
      question: "Vale a pena aceitar Pix na loja virtual?",
      answer:
        "Sim. Segundo o Banco Central, 43% das transações Pix de 2025 foram de pessoas para empresas, e a Agência Gov informou 45% em outubro de 2026. Não oferecer Pix é perder uma forma de pagamento que boa parte dos clientes já usa.",
    },
    {
      question: "Qual a melhor forma de receber Pix em uma loja online?",
      answer:
        "O QR Code dinâmico (com Pix Copia e Cola) gerado pelo checkout para cada pedido, com o valor certo e baixa automática. A chave Pix manual exige conferência de comprovante e atrasa o envio.",
    },
    {
      question: "O que é Pix Automático?",
      answer:
        "É a modalidade lançada pelo Banco Central em 16 de junho de 2025 para pagamentos recorrentes, como assinaturas e mensalidades, com uma única autorização prévia do cliente.",
    },
    {
      question: "Empresa paga tarifa para receber Pix?",
      answer:
        "Depende do banco ou do intermediador de pagamento. Consulte a tabela de tarifas da sua conta empresarial ou da plataforma de pagamento antes de ativar o Pix na loja.",
    },
  ],
  sources: [
    { title: "Relatório de Gestão do Pix", publisher: "Banco Central do Brasil", url: PIX_REPORT, date: "2026" },
    {
      title: "Pix celebra 6 anos como motor de inclusão e eficiência financeira em todo o Brasil",
      publisher: "Agência Gov (via Banco Central)",
      url: PIX_6_ANOS,
      date: "16/11/2026",
    },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "pixel-do-meta-e-api-de-conversoes"],
  Content,
};
