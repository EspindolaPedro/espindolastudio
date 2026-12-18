import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PRICING = "https://chatgpt.com/pricing";
const BUSINESS = "https://chatgpt.com/business/";

function Content() {
  return (
    <>
      <p>
        Muita empresa começa com cada funcionário usando o ChatGPT na própria conta, grátis ou paga no cartão pessoal.
        Funciona por um tempo, até alguém colar um contrato ou a lista de clientes ali dentro. Neste guia eu comparo os
        planos que a OpenAI mostra no Brasil, explico o que muda no plano Business e quando vale a pena pagar por ele.
      </p>

      <h2>Quais são os planos do ChatGPT e quanto custam?</h2>
      <p>
        Os valores abaixo são os que aparecem na <Ext href={PRICING}>página de planos do ChatGPT</Ext> e na{" "}
        <Ext href={BUSINESS}>página do ChatGPT Business</Ext>, consultadas em 18 de dezembro de 2026, já em reais.
        Preços mudam, então confira antes de assinar.
      </p>
      <Table
        caption="Planos do ChatGPT no Brasil (consulta em 18/12/2026)"
        head={["Plano", "Preço mostrado", "Para quem faz sentido"]}
        rows={[
          ["Free", "R$ 0 por mês", "Testar e usar de vez em quando"],
          ["Go", "R$ 39,99 por mês", "Uso pessoal mais frequente"],
          ["Plus", "R$ 99,90 por mês", "Uso pessoal intenso, com recursos mais avançados"],
          ["Pro", "A partir de R$ 525 por mês", "Uso pessoal muito pesado"],
          ["Business, assento Standard", "R$ 100 por assento por mês, cobrança anual", "Equipes no dia a dia"],
          ["Business, assento Premium", "R$ 500 por assento por mês, cobrança anual", "Quem precisa de mais uso, sem o limite de cinco horas"],
          ["Enterprise", "Sob consulta com a OpenAI", "Empresas grandes"],
        ]}
      />
      <p>
        Segundo a OpenAI, Go, Plus e Business são cobrados por usuário por mês, e cada espaço de trabalho do Business
        aceita de 1 a 200 assentos. Na página do Business, os preços aparecem com cobrança anual. Dá para misturar
        assentos Standard e Premium na mesma conta.
      </p>

      <h2>Qual a diferença do ChatGPT Business para a conta pessoal?</h2>
      <p>A diferença que mais importa para uma empresa não é o modelo de IA, é o controle sobre os dados e as contas.</p>
      <ul>
        <li>
          <strong>Treinamento com os seus dados.</strong> Na página de planos, a OpenAI informa que nos planos Free, Go,
          Plus e Pro o conteúdo é usado para treinar os modelos, com opção de desligar. Na página do Business, a empresa
          diz que os dados da empresa não são usados para treinar os modelos por padrão.
        </li>
        <li>
          <strong>Administração.</strong> No Business, um administrador gerencia membros, acessos, segurança, cobrança e
          uso em um lugar só. Se um funcionário sai, você tira o acesso dele, e as conversas não vão embora com a conta
          pessoal.
        </li>
        <li>
          <strong>Login seguro.</strong> A página do Business cita login único (SSO) e autenticação em dois fatores
          (MFA).
        </li>
      </ul>
      <Note title="E a LGPD?">
        <p>
          Plano empresarial ajuda, mas não resolve sozinho. A empresa continua responsável pelo que coloca na ferramenta.
          Expliquei as regras no guia{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">
            ChatGPT na empresa: posso colar dados de clientes?
          </Link>
        </p>
      </Note>

      <h2>Vale a pena pagar o ChatGPT Business para uma pequena empresa?</h2>
      <p>Na minha visão, depende de três perguntas simples:</p>
      <ol>
        <li>
          <strong>A equipe lida com dados de clientes ou contratos?</strong> Se sim, ter contas da empresa com treinamento
          desligado por padrão é mais seguro do que contas pessoais.
        </li>
        <li>
          <strong>Mais de uma pessoa usa todo dia?</strong> Se só o dono usa, um plano individual pode bastar, com a
          opção de treinamento desligada.
        </li>
        <li>
          <strong>Você precisa controlar quem entra e sai?</strong> Empresas com rotatividade ganham com o painel de
          administração.
        </li>
      </ol>
      <p>
        Antes de pagar assentos, defina para que a IA vai ser usada: responder mensagens, criar textos de anúncios,
        resumir reuniões. Ferramenta sem processo vira gasto. Se a ideia é automatizar o atendimento, o caminho costuma
        ser outro, que eu explico no guia de{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>.
      </p>
      <p>
        Na Espindola Studio eu uso IA no dia a dia de sites, lojas e anúncios. Se quiser ajuda para colocar isso a favor
        das vendas, conheça a <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "chatgpt-business-para-empresas",
  title: "ChatGPT para empresas: planos, preços em reais e quando vale o Business",
  seoTitle: "ChatGPT Business: preço e quando vale para empresas",
  description:
    "Compare os planos do ChatGPT no Brasil (Free, Go, Plus, Pro e Business), os preços em reais e o que muda nos dados da empresa no plano Business.",
  keyword: "ChatGPT Business preço",
  category: "IA e automação",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "Na página da OpenAI consultada em 18/12/2026, o ChatGPT Business custa R$ 100 por assento por mês no Standard e R$ 500 no Premium, com cobrança anual, de 1 a 200 assentos. A diferença principal para os planos pessoais é que os dados da empresa não são usados para treinar os modelos por padrão e há um painel para administrar os usuários.",
  faq: [
    {
      question: "Quanto custa o ChatGPT Business no Brasil?",
      answer:
        "Na página da OpenAI consultada em 18/12/2026: R$ 100 por assento por mês no assento Standard e R$ 500 no Premium, com cobrança anual.",
    },
    {
      question: "Precisa de um número mínimo de usuários?",
      answer: "Segundo a OpenAI, cada espaço de trabalho do Business aceita de 1 a 200 assentos.",
    },
    {
      question: "A OpenAI treina a IA com os dados da minha empresa no Business?",
      answer:
        "A OpenAI informa que, no Business, os dados da empresa não são usados para treinar os modelos por padrão. Nos planos Free, Go, Plus e Pro, o conteúdo é usado para treinamento, com opção de desligar.",
    },
  ],
  sources: [
    { title: "Planos e preços do ChatGPT", publisher: "OpenAI", url: PRICING },
    { title: "ChatGPT Business", publisher: "OpenAI", url: BUSINESS },
  ],
  cta: "trafego",
  related: ["chatgpt-na-empresa-dados-de-clientes-lgpd", "ia-nas-empresas-brasileiras"],
  Content,
};
