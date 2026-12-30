import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LEI = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";
const RES2 =
  "https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022";

function Content() {
  return (
    <>
      <p>
        Chega uma mensagem: “quero que apaguem todos os meus dados”. Quem recebe não sabe se pode, se deve ou em que sistema
        mexer. A LGPD dá esse direito ao cliente, mas ele não é absoluto. Parte das informações a empresa pode, e às vezes
        precisa, guardar.
      </p>

      <h2>Sou obrigado a apagar os dados do cliente?</h2>
      <p>
        O artigo 18 da <Ext href={LEI}>LGPD</Ext> garante a eliminação dos dados tratados com o consentimento da pessoa e
        também dos que forem desnecessários, excessivos ou usados em desacordo com a lei. O artigo 16 permite conservar dados
        em alguns casos, e o mais comum na empresa é o cumprimento de obrigação legal.
      </p>
      <Table
        caption="Exemplos de como separar. A classificação é nossa e pode mudar conforme o seu caso"
        head={["Dado", "Caminho provável"]}
        rows={[
          ["Contato em lista de promoções", "Apagar e parar os envios"],
          ["Cadastro de quem só pediu orçamento", "Apagar, se não houver outro motivo para guardar"],
          ["Data de nascimento coletada sem necessidade", "Apagar"],
          ["Dados da nota fiscal emitida", "Guardar pelo prazo da obrigação fiscal e explicar ao cliente"],
          ["Dados de um contrato em andamento", "Guardar o necessário para cumprir o contrato"],
        ]}
      />

      <h2>Qual é o prazo para responder?</h2>
      <p>
        Para pedidos de acesso ou de confirmação de que existem dados, a lei fala em resposta simplificada imediata ou
        declaração completa em até 15 dias. A <Ext href={RES2}>Resolução nº 2 da ANPD</Ext> dá mais folga aos agentes de
        pequeno porte, grupo que inclui MEI, microempresa e empresa de pequeno porte:
      </p>
      <Table
        caption="Prazos para pedidos de acesso e confirmação"
        head={["Tipo de resposta", "Regra geral", "Pequeno porte"]}
        rows={[
          ["Simplificada", "Imediata", "Até 15 dias"],
          ["Declaração clara e completa", "Até 15 dias", "Prazo em dobro"],
        ]}
      />
      <p>
        Para a exclusão, a lei não traz um número de dias: ela remete o prazo ao regulamento. Nossa recomendação é responder
        logo, mesmo que seja para dizer que o pedido está em andamento. Se não der para atender na hora, o artigo 18 manda
        explicar as razões.
      </p>
      <Note title="Nem toda empresa pequena entra na regra mais leve">
        <p>
          Quem faz tratamento de alto risco, como o uso em larga escala de dados de saúde, fica fora de boa parte dos
          benefícios da resolução. Clínicas e escolas devem conferir com um advogado.
        </p>
      </Note>

      <h2>Posso cobrar pelo pedido?</h2>
      <p>Não. A lei determina que o requerimento seja atendido sem custo para o titular.</p>

      <h2>O que fazer quando o pedido chegar?</h2>
      <ol>
        <li>
          <strong>Registre</strong> a data, o canal e o que a pessoa pediu.
        </li>
        <li>
          <strong>Confirme a identidade</strong> com o que você já tem, como o e-mail ou telefone do cadastro. Evite pedir mais
          documentos do que o necessário.
        </li>
        <li>
          <strong>Procure em todos os lugares:</strong> sistema, planilhas, e-mail marketing, WhatsApp, formulários do site e
          contas de anúncio.
        </li>
        <li>
          <strong>Separe</strong> o que será apagado do que precisa ficar, com o motivo.
        </li>
        <li>
          <strong>Avise quem recebeu os dados.</strong> Se você compartilhou com parceiros, a lei manda informar a eliminação
          para que façam o mesmo.
        </li>
        <li>
          <strong>Responda por escrito</strong> e guarde o comprovante do atendimento.
        </li>
      </ol>

      <h2>Que resposta posso mandar?</h2>
      <p>Um modelo simples para adaptar:</p>
      <blockquote>
        <p>
          Olá, [nome]. Recebemos o seu pedido em [data]. Apagamos o seu cadastro da nossa lista de contatos e do sistema de
          atendimento. Mantivemos apenas os dados da nota fiscal nº [número], por obrigação legal. Se tiver dúvida, responda
          esta mensagem.
        </p>
      </blockquote>

      <h2>O que o sistema da empresa precisa permitir?</h2>
      <ul>
        <li>buscar uma pessoa por CPF, e-mail ou telefone em um lugar só;</li>
        <li>apagar ou anonimizar o cadastro sem quebrar os relatórios de venda;</li>
        <li>exportar os dados daquela pessoa;</li>
        <li>registrar quem atendeu o pedido e quando.</li>
      </ul>
      <p>
        Lembre também das cópias de segurança. Se um backup antigo for restaurado, o cadastro apagado pode voltar. Anote os
        pedidos atendidos para repetir a exclusão. Veja mais no guia de{" "}
        <Link href="/blog/backup-para-empresas">backup para empresas</Link>.
      </p>

      <h2>Preciso ter um encarregado de dados?</h2>
      <p>
        Agentes de pequeno porte não são obrigados a indicar um encarregado. Em troca, precisam oferecer um canal de
        comunicação para o cliente. Um e-mail na{" "}
        <Link href="/blog/politica-de-privacidade-site-lgpd">política de privacidade do site</Link> já cumpre esse papel, desde
        que alguém leia.
      </p>
      <p>
        Este texto é informativo e não substitui orientação jurídica. Se o problema é encontrar os dados espalhados em cinco
        planilhas, a <Link href="/">Espindola Studio</Link> pode juntar tudo em um sistema.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "cliente-pediu-para-excluir-dados-lgpd",
  title: "Cliente pediu para apagar os dados: o que a LGPD exige e como responder",
  seoTitle: "Cliente pediu exclusão de dados: o que fazer (LGPD)",
  description:
    "Recebeu um pedido de exclusão de dados? Veja o que a LGPD manda apagar, o que a empresa pode guardar, os prazos e um modelo de resposta ao cliente.",
  keyword: "exclusão de dados LGPD cliente",
  category: "Sistemas",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "O cliente pode pedir a eliminação dos dados tratados com o consentimento dele e dos que forem desnecessários ou excessivos, sem pagar nada por isso. A empresa pode guardar o que for preciso para cumprir obrigação legal, como dados fiscais, e deve explicar o motivo. Registre o pedido, procure em todos os sistemas, apague o que couber e responda por escrito.",
  faq: [
    {
      question: "Posso me recusar a apagar?",
      answer:
        "Em parte, sim. A LGPD permite conservar dados para cumprir obrigação legal ou regulatória, por exemplo. Nesse caso, explique ao cliente o que foi mantido e por quê.",
    },
    {
      question: "MEI também precisa atender esse pedido?",
      answer:
        "Sim. O MEI entra no grupo de pequeno porte, que tem regras mais flexíveis, mas a resolução da ANPD deixa claro que os direitos dos titulares continuam valendo.",
    },
    {
      question: "O cliente pode reclamar se eu não responder?",
      answer: "Pode. A lei prevê que ele leve o caso à ANPD e também aos órgãos de defesa do consumidor.",
    },
  ],
  sources: [
    { title: "Lei nº 13.709/2018 (LGPD), artigos 15 a 19", publisher: "Planalto", url: LEI, date: "14/08/2018" },
    { title: "Resolução CD/ANPD nº 2, de 27 de janeiro de 2022", publisher: "ANPD", url: RES2, date: "27/01/2022" },
  ],
  cta: "site",
  related: ["politica-de-privacidade-site-lgpd", "vazamento-de-dados-comunicar-anpd", "backup-para-empresas"],
  Content,
};
