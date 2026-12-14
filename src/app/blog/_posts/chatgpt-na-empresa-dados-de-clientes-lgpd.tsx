import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OPENAI_ENTERPRISE = "https://openai.com/enterprise-privacy/";
const OPENAI_BUSINESS = "https://openai.com/business-data/";
const OPENAI_HELP = "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";

function Content() {
  return (
    <>
      <p>
        A cena é comum: alguém da equipe cola no ChatGPT a planilha de clientes para “organizar os contatos”, ou a
        conversa inteira de um paciente para “escrever uma resposta educada”. Funciona, e economiza tempo. A pergunta
        que quase ninguém faz é: para onde vão esses dados? Neste guia eu explico o que a OpenAI diz sobre o uso dos
        dados em cada plano, o que a LGPD pede da sua empresa e uma regra simples para a equipe seguir.
      </p>
      <Note title="Aviso importante">
        <p>
          Este texto é orientação prática, não parecer jurídico. As políticas das ferramentas de IA mudam com
          frequência: confira sempre a página oficial antes de decidir.
        </p>
      </Note>

      <h2>O ChatGPT usa o que eu digito para treinar a IA?</h2>
      <p>Depende do plano. Segundo as páginas oficiais da OpenAI:</p>
      <Table
        head={["Plano", "Uso para treinar modelos", "Fonte"]}
        rows={[
          [
            "Pessoais (Free, Plus, Pro)",
            "Pode ser usado, mas dá para desligar em Configurações > Controles de dados, na opção “Melhorar o modelo para todos”",
            <Ext key="h" href={OPENAI_HELP}>Central de Ajuda da OpenAI</Ext>,
          ],
          [
            "ChatGPT Business, Enterprise e Edu",
            "Não usado por padrão, a menos que a organização assine um acordo separado permitindo",
            <Ext key="b" href={OPENAI_HELP}>Central de Ajuda da OpenAI</Ext>,
          ],
          [
            "API (usada por chatbots e sistemas)",
            "Não usado por padrão; entradas e saídas podem ser guardadas por até 30 dias",
            <Ext key="e" href={OPENAI_ENTERPRISE}>Enterprise privacy</Ext>,
          ],
        ]}
      />
      <p>
        A <Ext href={OPENAI_HELP}>Central de Ajuda</Ext> faz uma ressalva para quem usa plano pessoal: mesmo com a
        opção desligada, dar “joinha” ou “não curti” numa resposta pode permitir que aquela conversa seja usada. Na
        página de <Ext href={OPENAI_ENTERPRISE}>privacidade empresarial</Ext>, a OpenAI informa que, no plano Business,
        conversas apagadas ou não salvas são removidas dos sistemas em até 30 dias, salvo exigência legal. E a página de{" "}
        <Ext href={OPENAI_BUSINESS}>dados empresariais</Ext> diz que os administradores podem configurar a retenção.
      </p>

      <h2>O que a LGPD tem a ver com isso?</h2>
      <p>
        A <Ext href={LGPD}>Lei Geral de Proteção de Dados (Lei 13.709/2018)</Ext> vale para qualquer tratamento de dado
        pessoal, e colar dados de cliente numa ferramenta de IA é um tratamento. Três conceitos da lei ajudam a decidir:
      </p>
      <ul>
        <li>
          <strong>Dado pessoal (art. 5º, I):</strong> informação relacionada a pessoa identificada ou identificável.
          Nome, telefone, CPF e e-mail entram aqui.
        </li>
        <li>
          <strong>Dado pessoal sensível (art. 5º, II):</strong> inclui dados de saúde, origem racial ou étnica,
          convicção religiosa, opinião política, vida sexual, dados genéticos e biométricos. Clínicas, consultórios e
          academias lidam com isso todo dia.
        </li>
        <li>
          <strong>Princípios (art. 6º):</strong> entre eles, finalidade (usar o dado para um propósito legítimo e
          informado), necessidade (usar o mínimo necessário) e segurança (proteger contra acesso não autorizado).
        </li>
      </ul>
      <p>
        O princípio da necessidade é o mais prático: se a tarefa é “escrever uma resposta educada”, a IA não precisa do
        nome, do telefone nem do histórico de saúde do cliente.
      </p>

      <h2>Qual regra simples a equipe deve seguir?</h2>
      <Table
        head={["Pode colar na IA", "Não cole (ou só em ferramenta contratada para isso)"]}
        rows={[
          ["Texto de anúncio, post, e-mail genérico", "Planilha de clientes com nome, telefone e CPF"],
          ["Pergunta do cliente sem nome e sem dados", "Prontuário, exame, ficha de anamnese"],
          ["Números agregados (vendas do mês, ticket médio)", "Dados bancários, senhas, chaves de API"],
          ["Modelo de contrato sem os dados das partes", "Contrato preenchido com dados de cliente"],
        ]}
      />
      <ol>
        <li>Defina quais ferramentas de IA a empresa usa e em qual plano. Evite cada um usando a conta pessoal.</li>
        <li>Se usar plano pessoal, desligue a opção “Melhorar o modelo para todos” em todas as contas.</li>
        <li>Para trabalho com dados de clientes, prefira um plano empresarial ou uma integração pela API.</li>
        <li>Ensine a equipe a trocar nomes por “Cliente A” antes de colar qualquer texto.</li>
        <li>
          Atualize a política de privacidade do site se a IA fizer parte do atendimento. O guia de{" "}
          <Link href="/blog/banner-de-cookies-lgpd">banner de cookies e LGPD</Link> ajuda a revisar o site.
        </li>
      </ol>

      <h2>E quando a IA atende o cliente direto?</h2>
      <p>
        Aí a conversa muda: o cliente está escrevendo dados para um assistente da sua empresa, e você precisa saber
        onde isso fica guardado. Nesses projetos, eu prefiro integrações pela API, com regras claras de retenção e
        transferência para um humano. O guia de{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link> mostra como isso
        funciona. Se quiser ajuda para montar uma automação com IA que respeite os dados dos seus clientes, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "chatgpt-na-empresa-dados-de-clientes-lgpd",
  title: "ChatGPT na empresa: posso colar dados de clientes? O que diz a OpenAI e a LGPD",
  seoTitle: "ChatGPT na empresa e LGPD: dados de clientes com segurança",
  description:
    "Veja quando o ChatGPT usa seus dados para treinar a IA em cada plano, o que a LGPD diz sobre dados pessoais e sensíveis e uma regra simples para a sua equipe seguir.",
  keyword: "ChatGPT LGPD empresa",
  category: "IA e automação",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 6,
  answer:
    "Nos planos pessoais do ChatGPT, as conversas podem ser usadas para treinar modelos, a menos que você desligue “Melhorar o modelo para todos” nos Controles de dados. Nos planos Business, Enterprise e na API, a OpenAI informa que não usa os dados para treino por padrão. Pela LGPD, a empresa deve usar o mínimo de dados pessoais necessário, com cuidado redobrado com dados sensíveis, como os de saúde.",
  faq: [
    {
      question: "O ChatGPT grátis usa minhas conversas para treinar?",
      answer:
        "Pode usar. Segundo a OpenAI, nos planos pessoais é possível desligar em Configurações > Controles de dados, na opção “Melhorar o modelo para todos”.",
    },
    {
      question: "O ChatGPT Business usa os dados da empresa para treinar?",
      answer:
        "Segundo a OpenAI, não por padrão. Os dados de planos Business, Enterprise e Edu só são usados se a organização assinar um acordo separado permitindo.",
    },
    {
      question: "Posso colar dados de pacientes no ChatGPT?",
      answer:
        "Dados de saúde são dados sensíveis pela LGPD. O mais seguro é não colar, ou anonimizar antes, e usar só ferramentas contratadas com regras claras de privacidade.",
    },
  ],
  sources: [
    { title: "How your data is used to improve model performance", publisher: "OpenAI Help Center", url: OPENAI_HELP },
    { title: "Enterprise privacy at OpenAI", publisher: "OpenAI", url: OPENAI_ENTERPRISE },
    { title: "Business data privacy, security, and compliance", publisher: "OpenAI", url: OPENAI_BUSINESS },
    { title: "Lei nº 13.709, de 14 de agosto de 2018 (LGPD)", publisher: "Planalto", url: LGPD },
  ],
  cta: "site",
  related: ["ia-nas-empresas-brasileiras", "banner-de-cookies-lgpd"],
  Content,
};
