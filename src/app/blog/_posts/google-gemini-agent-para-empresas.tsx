import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CEO_BLOG = "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/";
const CLOUD_BLOG = "https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent";
const CNBC = "https://www.cnbc.com/2026/12/09/google-gemini-minis-ai-agents.html";

function Content() {
  return (
    <>
      <p>
        O Google anunciou nesta semana que o Gemini agent, o agente de IA que executa tarefas de trabalho a partir de um
        pedido, passa a ser liberado para empresas de todos os tamanhos, e não só para grandes corporações. Junto veio
        uma novidade com nome curioso: os “minis”, agentes menores que funcionam como colegas virtuais da equipe. Abaixo
        eu explico o que foi anunciado, o que ainda não está claro e o que isso significa para uma pequena ou média
        empresa.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Em 9 de dezembro de 2026, Sundar Pichai, CEO do Google, publicou no{" "}
        <Ext href={CEO_BLOG}>blog oficial do Google</Ext> que o Gemini agent estava sendo expandido para empresas no
        mundo todo. No mesmo dia, Thomas Kurian, CEO do Google Cloud, detalhou o lançamento no{" "}
        <Ext href={CLOUD_BLOG}>blog do Google Cloud</Ext>, falando em acesso global “para organizações de todos os
        tamanhos, de pequenas empresas a grandes corporações”. A <Ext href={CNBC}>CNBC</Ext> também noticiou o
        anúncio.
      </p>
      <p>Os pontos principais, segundo as fontes oficiais:</p>
      <Table
        head={["Novidade", "O que o Google informou"]}
        rows={[
          ["Gemini agent", "Um agente único para o trabalho: você dá o objetivo, e ele executa as etapas, dentro do Gmail, Docs, Planilhas, Apresentações, Chat e Drive"],
          ["Minis pessoais", "Extensões do seu agente que acessam só o que você liberar e conversam só com você"],
          ["Minis de equipe", "Agentes com identidade própria na empresa, que começam sem acesso a nenhum dado e só enxergam o que a equipe compartilha"],
          ["Outros modelos", "O administrador pode incluir modelos Claude, da Anthropic, e os modelos da OpenAI entram em prévia na semana seguinte ao anúncio"],
          ["Integrações", "Conexão com ferramentas como Microsoft 365, Slack, Salesforce, HubSpot, Jira e Zendesk"],
          ["Disponibilidade", "Lançamento gradual a partir de 9 de dezembro; minis em prévia, liberados ao longo de cerca de 10 dias"],
        ]}
      />
      <p>
        Um exemplo dado pelo <Ext href={CLOUD_BLOG}>Google Cloud</Ext>: o agente pode redigir um e-mail de contato,
        parar para pedir a sua aprovação antes de enviar pelo seu Gmail e, depois, encontrar um horário e mandar o
        convite da reunião. Segundo o mesmo texto, os dados, pedidos e o contexto da empresa ficam privados e não são
        usados para treinar os modelos do Google.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        A mudança mais importante, na minha leitura, é de acesso. Até aqui, agentes de IA que fazem tarefas de ponta a
        ponta eram vendidos principalmente para grandes empresas. Segundo o{" "}
        <Ext href={CLOUD_BLOG}>Google Cloud</Ext>, novos clientes do Google Workspace Business passam a ter o agente
        dentro dos aplicativos sem precisar de instalação extra, e existe um plano de autoatendimento (Team Standard) com
        30 dias de teste grátis para até 5 pessoas. Ou seja, uma empresa pequena consegue testar sem contrato longo.
      </p>
      <p>Na prática, onde eu vejo uso real para pequenas e médias empresas:</p>
      <ul>
        <li>
          <strong>Rotina de e-mail:</strong> responder pedidos de orçamento com base em documentos que já estão no Drive,
          com você aprovando antes do envio.
        </li>
        <li>
          <strong>Agenda:</strong> marcar reuniões com clientes sem a troca de cinco e-mails.
        </li>
        <li>
          <strong>Relatórios:</strong> juntar números de planilhas em um resumo para a reunião da semana.
        </li>
        <li>
          <strong>Processos repetidos:</strong> o Google diz que dá para salvar uma tarefa recorrente como uma
          “habilidade” reutilizável ou como um mini pessoal.
        </li>
      </ul>
      <p>
        Agora, o que ainda não está claro: nenhuma das três fontes informa preços em reais ou dólares, quais edições do
        Workspace incluem o agente para quem já é cliente, nem se o recurso já funciona em português no Brasil. As
        páginas falam em lançamento global e gradual, sem lista de países. Por isso, eu não tomaria nenhuma decisão de
        compra antes de ver o recurso aparecer na sua conta e conferir o preço.
      </p>
      <Note title="Minha opinião">
        <p>
          Agente de IA não substitui processo organizado. Se hoje os pedidos chegam por WhatsApp, e-mail e telefone sem
          nenhum registro, o agente vai ter pouco contexto para trabalhar. O ganho aparece quando os documentos, as
          planilhas e o atendimento já estão minimamente centralizados.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Se você já usa Google Workspace:</strong> fique de olho no painel de administração nas próximas
          semanas. O Google informou que clientes atuais recebem o agente aos poucos e que existe um programa beta
          (Gemini Beta) para acesso antecipado.
        </li>
        <li>
          <strong>Escolha uma tarefa só para testar:</strong> por exemplo, respostas a pedidos de orçamento. Meça
          quanto tempo leva hoje e quanto leva com o agente.
        </li>
        <li>
          <strong>Defina quem aprova:</strong> o próprio Google destaca pontos de aprovação humana. Mantenha a regra de
          que nada sai para cliente sem alguém revisar.
        </li>
        <li>
          <strong>Cuide dos dados:</strong> libere para o agente só as pastas e caixas de e-mail necessárias. Os minis de
          equipe começam sem acesso, e é bom manter assim.
        </li>
        <li>
          <strong>Olhe também para o WhatsApp:</strong> se o seu atendimento acontece mais no WhatsApp do que no e-mail,
          leia o guia de <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>, que
          pode trazer resultado mais rápido para o seu caso.
        </li>
      </ol>
      <p>
        Se quiser ajuda para desenhar uma automação com IA que faça sentido para o seu volume de atendimento, veja os
        serviços na <Link href="/">página inicial da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-gemini-agent-para-empresas",
  title: "Google libera o Gemini agent para empresas de todos os tamanhos e lança os “minis”",
  seoTitle: "Gemini agent liberado para pequenas empresas: o que muda",
  description:
    "O Google anunciou em 9/12/2026 o Gemini agent para empresas de todos os portes e os minis, agentes que atuam como colegas de equipe. Veja o que muda e o que fazer.",
  keyword: "Gemini agent para empresas",
  category: "Notícias",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 5,
  answer:
    "Em 9 de dezembro de 2026, o Google anunciou que o Gemini agent, que executa tarefas no Gmail, Docs, Planilhas e outras ferramentas a partir de um pedido, passa a ser liberado gradualmente para empresas de todos os tamanhos. Também lançou em prévia os “minis”, agentes pessoais e de equipe com acesso restrito ao que a empresa liberar. Preço e disponibilidade em português ainda não foram detalhados.",
  faq: [
    {
      question: "O que é o Gemini agent?",
      answer:
        "É o agente de IA do Google para o trabalho: você descreve o objetivo e ele executa as etapas em ferramentas como Gmail, Docs, Planilhas e Drive, pedindo aprovação antes de ações como enviar um e-mail.",
    },
    {
      question: "O que são os minis do Gemini?",
      answer:
        "São agentes menores em prévia. Os pessoais acessam só o que você liberar e falam só com você; os de equipe têm identidade própria na empresa e começam sem acesso a nenhum dado.",
    },
    {
      question: "Quanto custa o Gemini agent?",
      answer:
        "O Google não divulgou preços nos anúncios. Informou apenas um plano Team Standard com teste grátis de 30 dias para até 5 pessoas e cobrança por assinatura ou por uso, segundo a CNBC.",
    },
    {
      question: "Já está disponível no Brasil?",
      answer:
        "O Google fala em lançamento global e gradual a partir de 9 de dezembro de 2026, mas não publicou lista de países nem confirmou o suporte em português. Confira no painel da sua conta.",
    },
  ],
  sources: [
    { title: "Bringing the Gemini agent to businesses everywhere", publisher: "Google (Sundar Pichai)", url: CEO_BLOG, date: "09/12/2026" },
    { title: "Scaling the Gemini agent for every business", publisher: "Google Cloud (Thomas Kurian)", url: CLOUD_BLOG, date: "09/12/2026" },
    { title: "Google rolls out Gemini ‘minis’ AI agent co-workers", publisher: "CNBC", url: CNBC, date: "09/12/2026" },
  ],
  cta: "site",
  related: ["atendimento-com-ia-no-whatsapp", "ia-nas-empresas-brasileiras"],
  Content,
};
