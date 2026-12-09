import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const META_PRICING = "https://developers.facebook.com/docs/whatsapp/pricing";
const TECHCRUNCH =
  "https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/";
const SEBRAE_IA =
  "https://agenciasebrae.com.br/dados/pequenos-negocios-abracam-a-inteligencia-artificial-para-otimizar-o-tempo-e-inovar/";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";
const BUSINESS_APP = "https://whatsappbusiness.com/pt-br/products/business-app/";

function Content() {
  return (
    <>
      <p>
        Atendimento com IA no WhatsApp é um assistente que responde os clientes da sua empresa sozinho, a qualquer hora,
        usando as informações do seu negócio: preços, horários, serviços, agenda e pedidos. Quando a conversa precisa
        de uma pessoa, ele passa para a equipe. Neste guia eu explico como funciona por dentro, quanto custa, o que a
        Meta mudou nas regras em 2026 e os cuidados com a LGPD.
      </p>

      <h2>Como funciona um atendimento com IA no WhatsApp?</h2>
      <p>Num projeto típico, a conversa passa por quatro partes:</p>
      <ol>
        <li>
          <strong>O número da empresa conectado à API oficial do WhatsApp</strong> (WhatsApp Business Platform), por
          meio da Meta ou de um parceiro.
        </li>
        <li>
          <strong>Uma automação</strong> que recebe cada mensagem e decide o que fazer: responder, consultar um sistema
          ou chamar um atendente.
        </li>
        <li>
          <strong>O modelo de IA</strong>, que entende o que o cliente escreveu e redige a resposta com base nas
          informações que a empresa forneceu (e só nelas).
        </li>
        <li>
          <strong>As integrações</strong>: agenda, CRM, planilha, sistema de pedidos. É aqui que o assistente deixa de
          só conversar e passa a agendar, registrar e consultar.
        </li>
      </ol>
      <Note title="O que eu sempre configuro">
        <p>
          Um caminho fácil para falar com uma pessoa, respostas limitadas ao que a empresa informou (o assistente diz
          &quot;vou chamar a equipe&quot; em vez de inventar) e o registro de cada conversa no CRM, para ninguém perder
          o histórico do cliente.
        </p>
      </Note>

      <h2>App WhatsApp Business ou API: qual é a diferença?</h2>
      <Table
        head={["", "App WhatsApp Business", "API (WhatsApp Business Platform)"]}
        rows={[
          ["Para quem", "Pequenas empresas que respondem manualmente", "Empresas que querem automação, IA e vários atendentes"],
          ["Automação", "Mensagens automáticas simples e respostas rápidas", "Fluxos completos, IA e integrações com sistemas"],
          ["Atendentes", "Uso no celular e aparelhos conectados", "Vários atendentes em uma plataforma"],
        ]}
      />
      <p>
        A própria página do <Ext href={BUSINESS_APP}>app WhatsApp Business</Ext> diz que ele foi criado especialmente
        para os proprietários de pequenas empresas. Para atendimento com IA de verdade, com integração a agenda e
        sistemas, o caminho é a API.
      </p>

      <h2>Quanto custa usar a API do WhatsApp?</h2>
      <p>
        Há dois custos: o da Meta, pelas mensagens, e o do projeto (desenvolvimento, IA e manutenção). Sobre a parte da
        Meta, a <Ext href={META_PRICING}>página oficial de preços da WhatsApp Business Platform</Ext> informa que:
      </p>
      <ul>
        <li>desde 1º de julho de 2025, a cobrança é feita por mensagem;</li>
        <li>
          as mensagens de modelo (templates) se dividem em <strong>marketing</strong>, <strong>utilidade</strong> e{" "}
          <strong>autenticação</strong>, cada categoria com seu preço;
        </li>
        <li>as mensagens que o cliente manda para a empresa não são cobradas;</li>
        <li>
          desde 1º de outubro de 2026, as respostas de atendimento (mensagens de serviço) também são cobradas, a partir
          da 1.001ª mensagem do mês por número.
        </li>
      </ul>
      <p>
        Os valores variam por país e mudam com o tempo, por isso não repito a tabela aqui: confira os preços para o
        Brasil direto na página da Meta. Na prática, como as primeiras 1.000 mensagens de serviço do mês não são cobradas,
        uma empresa que só responde quem a procura tende a pagar pouco à Meta; quem dispara campanhas de marketing
        paga cada mensagem enviada.
      </p>

      <h2>O que mudou nas regras do WhatsApp para IA em 2026?</h2>
      <p>
        A Meta mudou os termos da API para proibir assistentes de IA de uso geral, como os chatbots de empresas de IA
        que respondiam qualquer assunto pelo WhatsApp. Segundo a{" "}
        <Ext href={TECHCRUNCH}>TechCrunch</Ext>, a regra passou a valer em 15 de janeiro de 2026, e não afeta empresas
        que usam IA para atender os próprios clientes.
      </p>
      <p>
        Ou seja: um assistente que atende os clientes da sua clínica, loja ou escritório continua permitido. O que saiu
        foi o &quot;ChatGPT no WhatsApp&quot; de uso geral. Isso reforça um bom princípio de projeto: o assistente deve
        falar sobre o seu negócio, e não sobre qualquer coisa.
      </p>

      <h2>Vale a pena para uma pequena empresa?</h2>
      <p>
        A IA já faz parte da rotina de muitos pequenos negócios, mas ainda pouco no atendimento. Num levantamento do
        Sebrae com a FGV IBRE e o Google, com cerca de 5 mil empresas ouvidas em setembro de 2025 e divulgado pela{" "}
        <Ext href={SEBRAE_IA}>Agência Sebrae</Ext>, o uso frequente de IA generativa aparece em 15% das micro e pequenas
        empresas, 18% dos MEIs e 35% das médias e grandes. O uso principal é marketing e divulgação (59% das micro e
        pequenas e 74% dos MEIs).
      </p>
      <p>Na minha experiência, o atendimento com IA vale a pena quando:</p>
      <ul>
        <li>a equipe responde as mesmas perguntas o dia inteiro (preço, horário, endereço, disponibilidade);</li>
        <li>chegam mensagens fora do horário e o cliente desiste esperando;</li>
        <li>
          a empresa anuncia no Instagram com destino ao WhatsApp e o volume de conversas passou do que a equipe dá conta
          (veja <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads</Link>);
        </li>
        <li>há um processo claro por trás: agendar, orçar, registrar pedido.</li>
      </ul>
      <p>
        Se o volume é pequeno e o dono responde rápido, o app WhatsApp Business com respostas rápidas pode bastar por
        enquanto.
      </p>

      <h2>Quais cuidados tomar com a LGPD?</h2>
      <p>
        Conversa de WhatsApp tem dados pessoais (nome, telefone, às vezes dados de saúde ou financeiros), então a{" "}
        <Ext href={LGPD}>Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</Ext> se aplica. Alguns pontos práticos:
      </p>
      <ul>
        <li>
          <strong>Tenha uma base legal.</strong> O art. 7º lista as hipóteses em que o tratamento é permitido, como o
          consentimento do titular, a execução de contrato ou de procedimentos preliminares a ele (um orçamento, por
          exemplo) e o legítimo interesse.
        </li>
        <li>
          <strong>Atenda os direitos do cliente.</strong> O art. 18 garante, entre outros, acesso aos dados, correção,
          eliminação dos dados tratados com consentimento e revogação do consentimento.
        </li>
        <li>
          <strong>Colete só o necessário</strong> e informe na sua política de privacidade que o atendimento usa
          automação.
        </li>
        <li>
          <strong>Cuidado com dados sensíveis.</strong> Clínicas e escritórios precisam de atenção redobrada com o que o
          assistente pede e guarda.
        </li>
      </ul>
      <p>
        Este texto não é orientação jurídica; para casos sensíveis, envolva o seu advogado ou encarregado de dados.
      </p>

      <h2>Como é um projeto de atendimento com IA na Espindola Studio?</h2>
      <ol>
        <li>Mapeamos as perguntas mais frequentes e o que precisa de uma pessoa.</li>
        <li>Montamos a base de informações do negócio que o assistente pode usar.</li>
        <li>Conectamos o número à API e integramos agenda, CRM ou sistema de pedidos.</li>
        <li>Testamos com conversas reais antes de ligar para todos os clientes.</li>
        <li>Acompanhamos as primeiras semanas e ajustamos as respostas.</li>
      </ol>
      <p>
        Se a sua operação precisa de algo além do atendimento, como um painel ou um sistema próprio, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "atendimento-com-ia-no-whatsapp",
  title: "Atendimento com IA no WhatsApp: como funciona, quanto custa e o que mudou em 2026",
  seoTitle: "Atendimento com IA no WhatsApp: guia 2026",
  description:
    "Como funciona um assistente de IA no WhatsApp da sua empresa, a diferença entre o app Business e a API, como a Meta cobra as mensagens, a regra de 2026 e os cuidados com a LGPD.",
  keyword: "atendimento com IA no WhatsApp",
  category: "IA e automação",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  readingMinutes: 8,
  answer:
    "É um assistente conectado à API oficial do WhatsApp que responde os clientes com base nas informações da empresa e passa para um atendente quando precisa. A Meta cobra por mensagem enviada pela empresa (as mensagens do cliente não são cobradas), e desde 15 de janeiro de 2026 só proíbe IAs de uso geral: assistentes que atendem os clientes da própria empresa continuam permitidos.",
  faq: [
    {
      question: "A Meta proibiu chatbot de IA no WhatsApp?",
      answer:
        "Não para empresas. Desde 15 de janeiro de 2026, a Meta proíbe na API assistentes de IA de uso geral, como os de empresas de IA. Empresas que usam IA para atender os próprios clientes continuam permitidas.",
    },
    {
      question: "Preciso da API do WhatsApp para usar IA no atendimento?",
      answer:
        "Para um assistente que responde sozinho, integra agenda ou CRM e funciona com vários atendentes, sim. O app WhatsApp Business atende pequenas empresas que respondem manualmente, com automações simples.",
    },
    {
      question: "Quanto custa cada mensagem na API do WhatsApp?",
      answer:
        "Depende da categoria (marketing, utilidade, autenticação ou serviço) e do país. A tabela atualizada para o Brasil fica na página oficial de preços da WhatsApp Business Platform, da Meta. Mensagens enviadas pelo cliente não são cobradas.",
    },
    {
      question: "O atendimento com IA substitui a equipe?",
      answer:
        "Não deveria. O assistente resolve as perguntas repetitivas e os agendamentos, e passa para uma pessoa as conversas que exigem negociação, empatia ou decisão.",
    },
  ],
  sources: [
    {
      title: "Pricing on the WhatsApp Business Platform",
      publisher: "Meta for Developers",
      url: META_PRICING,
    },
    {
      title: "WhatsApp changes its terms to bar general-purpose chatbots from its platform",
      publisher: "TechCrunch",
      url: TECHCRUNCH,
      date: "18/10/2025",
    },
    {
      title: "Pequenos negócios abraçam a inteligência artificial para otimizar o tempo e inovar",
      publisher: "Agência Sebrae",
      url: SEBRAE_IA,
      date: "22/01/2026",
    },
    {
      title: "Lei nº 13.709, de 14 de agosto de 2018 (LGPD)",
      publisher: "Planalto",
      url: LGPD,
    },
    {
      title: "App WhatsApp Business",
      publisher: "WhatsApp",
      url: BUSINESS_APP,
    },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "google-ads-ou-meta-ads"],
  Content,
};
