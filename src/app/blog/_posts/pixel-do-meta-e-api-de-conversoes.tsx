import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const META_PIXEL = "https://www.facebook.com/business/tools/meta-pixel";
const META_NEWS = "https://about.fb.com/br/news/2026/04/removendo-barreiras-tecnicas-para-ajudar-empresas-de-todos-os-tamanhos-a-obterem-melhores-resultados-com-seus-anuncios/";
const CAPI_DOCS = "https://developers.facebook.com/docs/marketing-api/conversions-api";

function Content() {
  return (
    <>
      <p>
        Quase toda conversa sobre anúncios no Instagram e no Facebook chega no mesmo ponto: “o Pixel está instalado?”.
        Sem ele, a Meta não sabe quem comprou, quem pediu orçamento ou quem só olhou a página, e a campanha passa a
        otimizar no escuro. Neste guia eu explico, sem tecniquês, o que é o Pixel da Meta, o que é a API de Conversões,
        por que a própria Meta recomenda usar os dois juntos e o que mudou em 2026 para pequenas empresas.
      </p>

      <h2>O que é o Pixel da Meta?</h2>
      <p>
        Segundo a <Ext href={META_PIXEL}>página oficial do Pixel da Meta</Ext>, ele é um trecho de código JavaScript que
        você adiciona ao site para acompanhar a atividade dos visitantes e melhorar o desempenho da publicidade. Ele
        registra ações como visualização de página, adição ao carrinho e compra, e envia esses eventos para a Meta usar
        na entrega e na medição dos anúncios.
      </p>
      <p>
        A página informa que o Pixel já vem preparado para 17 eventos padrão. Os mais usados por pequenas empresas são
        estes:
      </p>
      <Table
        head={["Evento", "Quando acontece", "Para que serve no anúncio"]}
        rows={[
          ["Visualização de conteúdo", "Alguém abre a página de um produto ou serviço", "Criar públicos de quem demonstrou interesse"],
          ["Adição ao carrinho", "O visitante coloca um item no carrinho", "Lembrar quem não terminou a compra"],
          ["Compra", "O pedido é finalizado", "Otimizar a campanha para vendas e medir o retorno"],
          ["Lead", "Alguém envia um formulário ou pede orçamento", "Otimizar para contatos em vez de cliques"],
        ]}
      />

      <h2>E o que é a API de Conversões?</h2>
      <p>
        A API de Conversões faz um trabalho parecido, mas por outro caminho. Pela{" "}
        <Ext href={CAPI_DOCS}>documentação da Meta para desenvolvedores</Ext>, ela cria uma conexão entre os dados de
        marketing do anunciante (eventos do site, do aplicativo, de mensagens e até vendas offline) e os sistemas da
        Meta, saindo do servidor, da plataforma da loja ou do CRM da empresa.
      </p>
      <p>
        Na prática, a diferença é esta: o Pixel depende do navegador do cliente, e a API de Conversões envia os dados a
        partir do seu sistema. Se o navegador bloqueia o código ou a página fecha antes da hora, o evento enviado pelo
        servidor ainda pode chegar.
      </p>
      <Table
        head={["", "Pixel da Meta", "API de Conversões"]}
        rows={[
          ["Onde roda", "No navegador do visitante", "No servidor, na plataforma da loja ou no CRM"],
          ["Instalação", "Código no site ou integração da plataforma", "Integração de parceiro, configuração da Meta ou desenvolvimento"],
          ["Pode registrar vendas offline", "Não, só o que acontece no site", "Sim, quando o sistema envia esses dados"],
        ]}
      />

      <h2>Preciso dos dois ou só do Pixel?</h2>
      <p>
        A recomendação da Meta é usar os dois. Na <Ext href={META_PIXEL}>página do Pixel</Ext>, a empresa afirma que o
        uso do Pixel em conjunto com a API de Conversões melhora a cobertura de eventos e a qualidade da correspondência.
        E no <Ext href={META_NEWS}>anúncio de 15 de abril de 2026</Ext>, a Meta diz que há muito tempo recomenda essa
        combinação.
      </p>
      <p>
        No mesmo anúncio, a Meta informa que anunciantes com a API de Conversões configurada para eventos do site tiveram
        um custo por resultado, em média, 17,8% menor do que os que não usavam a API. É um dado da própria Meta, sem
        detalhes de período ou amostra na página, então trate como uma indicação, não como promessa para o seu caso.
      </p>

      <h2>O que mudou em 2026 para pequenas empresas?</h2>
      <p>
        Até pouco tempo, configurar a API de Conversões exigia programador ou uma plataforma com integração pronta. No{" "}
        <Ext href={META_NEWS}>comunicado de abril de 2026</Ext>, a Meta anunciou uma configuração habilitada por ela
        mesma, de um clique, que segundo a empresa não exige conhecimento técnico, não tem custo e não precisa de
        manutenção contínua. A <Ext href={CAPI_DOCS}>documentação</Ext> confirma que quem já tem o Pixel no site pode
        ativar a API para eventos do site direto no Gerenciador de Eventos, sem código.
      </p>
      <ul>
        <li>
          <strong>Quem já usa integração de parceiro ou configuração própria:</strong> segundo a Meta, nada muda.
        </li>
        <li>
          <strong>Pixel com IA:</strong> a Meta também lançou um recurso que inclui automaticamente informações de
          páginas e produtos (nome, disponibilidade e detalhes comerciais) nos eventos. Quem já usa o Pixel recebe um
          aviso com 30 dias para revisar antes da ativação, e pode ajustar ou desligar no Gerenciador de Eventos.
        </li>
      </ul>

      <h2>Como saber se o Pixel está funcionando?</h2>
      <ol>
        <li>Abra o Gerenciador de Eventos da Meta e veja se o Pixel recebeu atividade recente.</li>
        <li>Faça uma ação de teste no site (abrir um produto, adicionar ao carrinho) e confira se o evento aparece.</li>
        <li>
          Se usa Pixel e API juntos, confira se os eventos estão sendo desduplicados, ou seja, se a mesma compra não está
          sendo contada duas vezes. A <Ext href={CAPI_DOCS}>documentação da Meta</Ext> coloca essa verificação como
          etapa da configuração.
        </li>
        <li>
          Compare as compras registradas no Gerenciador com os pedidos reais da loja em uma semana. Diferença muito grande
          é sinal de problema na instalação.
        </li>
      </ol>
      <Note title="Na prática da Espindola Studio">
        <p>
          Nas lojas que entregamos, o Pixel e o catálogo já saem configurados, porque é isso que permite campanhas de
          venda como a do e-commerce de temperos que gerenciei: R$ 2.674 investidos e R$ 8.530 em vendas em 42 compras,
          números tirados do painel da Meta. Sem a compra sendo registrada, a campanha não teria como aprender quem
          compra.
        </p>
      </Note>

      <h2>Quando o Pixel não resolve sozinho?</h2>
      <p>
        Se a sua venda acontece no WhatsApp e não no site, o Pixel só enxerga até o clique no botão. Nesses casos, vale
        otimizar a campanha para conversas e registrar de onde veio cada cliente, como explico em{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Para lojas virtuais, o
        caminho mais seguro é uma plataforma com integração oficial da Meta, assunto da página de{" "}
        <Link href="/loja-virtual">loja virtual</Link>. E se você quer ajuda para configurar e usar esses dados nas
        campanhas, veja a <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "pixel-do-meta-e-api-de-conversoes",
  title: "Pixel do Meta e API de Conversões: o que são e por que sua empresa precisa dos dois",
  seoTitle: "Pixel do Meta e API de Conversões: guia para empresas",
  description:
    "O que é o Pixel da Meta, o que é a API de Conversões, por que a Meta recomenda usar os dois juntos e o que mudou em 2026 com a configuração de um clique.",
  keyword: "pixel do meta",
  category: "Tráfego pago",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 6,
  answer:
    "O Pixel da Meta é um código instalado no site que registra ações como visualização de produto, carrinho e compra para melhorar a entrega e a medição dos anúncios. A API de Conversões envia esses mesmos eventos a partir do servidor ou do sistema da empresa. A Meta recomenda usar os dois juntos e, desde abril de 2026, oferece uma configuração de um clique, sem custo, para quem já tem o Pixel.",
  faq: [
    {
      question: "O Pixel da Meta é gratuito?",
      answer:
        "Sim. O Pixel é uma ferramenta da Meta sem custo. Você paga apenas pelos anúncios, e eventualmente pelo trabalho de quem instala e configura.",
    },
    {
      question: "A API de Conversões substitui o Pixel?",
      answer:
        "Não. A Meta recomenda usar os dois juntos: segundo a página oficial do Pixel, a combinação melhora a cobertura de eventos e a qualidade da correspondência.",
    },
    {
      question: "Preciso de programador para ativar a API de Conversões?",
      answer:
        "Nem sempre. Desde abril de 2026, quem já tem o Pixel no site pode ativar a API para eventos do site em um clique no Gerenciador de Eventos, sem código e sem custo, segundo a Meta.",
    },
    {
      question: "O Pixel funciona se eu vendo pelo WhatsApp?",
      answer:
        "Ele registra o que acontece no site, como o clique no botão do WhatsApp, mas não a venda fechada na conversa. Nesses casos é preciso otimizar para conversas e registrar a origem de cada cliente.",
    },
  ],
  sources: [
    { title: "Pixel da Meta", publisher: "Meta para Empresas", url: META_PIXEL },
    {
      title: "Removendo barreiras técnicas para ajudar empresas de todos os tamanhos a obterem melhores resultados com seus anúncios",
      publisher: "Meta (Sala de Imprensa)",
      url: META_NEWS,
      date: "15/04/2026",
    },
    { title: "Conversions API", publisher: "Meta for Developers", url: CAPI_DOCS },
  ],
  cta: "trafego",
  related: ["google-ads-ou-meta-ads", "quanto-investir-em-trafego-pago"],
  Content,
};
