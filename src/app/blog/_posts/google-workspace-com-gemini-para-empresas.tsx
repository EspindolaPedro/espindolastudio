import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PRECOS = "https://workspace.google.com/intl/pt-BR/pricing";

function Content() {
  return (
    <>
      <p>
        Muita pequena empresa já usa Gmail com domínio próprio pelo Google Workspace e nem sabe que o plano pode incluir
        o Gemini, a IA do Google, dentro do e-mail, das planilhas e das reuniões. Outras pagam ChatGPT à parte e
        continuam sem IA nas ferramentas do dia a dia. Neste guia eu comparo os planos do Workspace no Brasil, mostro o
        que cada um traz de IA e como escolher.
      </p>

      <h2>Quanto custa o Google Workspace com Gemini?</h2>
      <p>
        Pela <Ext href={PRECOS}>página oficial de planos do Google Workspace</Ext>, consultada em 20/12/2026, estes são
        os preços por usuário por mês, sem impostos, na opção de compromisso anual:
      </p>
      <Table
        caption="Planos do Google Workspace no Brasil (consulta em 20/12/2026)"
        head={["Plano", "Preço por usuário/mês", "Armazenamento", "Gemini nos apps"]}
        rows={[
          ["Starter", "R$ 40,90", "30 GB por pessoa (em pool)", "Limitado: Gmail e Vids, sem Docs, Planilhas, Drive e Meet"],
          ["Standard", "R$ 81,80", "2 TB por usuário", "Gmail, Docs, Planilhas, Slides, Vids, Drive, Meet e Chat"],
          ["Plus", "R$ 128,40", "5 TB por usuário", "Mesmos recursos de IA do Standard"],
          ["Enterprise", "Sob consulta", "5 TB por usuário", "Mesmos do Standard, mais classificação por IA no Drive"],
        ]}
      />
      <p>
        A página também mostra um plano Base, de R$ 20, para até 20 pessoas, e uma promoção no Starter para novos
        clientes. Todos os planos da tabela incluem conversar com o Gemini na web ou no celular e o Workspace Studio, que
        automatiza tarefas com agentes de IA. O Google oferece 14 dias de teste grátis. Preços mudam, então confira na
        página antes de contratar.
      </p>

      <h2>O que o Gemini faz no dia a dia de uma pequena empresa?</h2>
      <ul>
        <li>
          <strong>Gmail</strong>: encontrar, resumir e escrever e-mails mais rápido. Útil para quem responde orçamento o
          dia inteiro.
        </li>
        <li>
          <strong>Planilhas</strong>: visualizar dados e gerar análises, como vendas por mês ou por vendedor.
        </li>
        <li>
          <strong>Meet</strong>: resumos, tradução e anotações de reuniões, para não depender da memória de ninguém.
        </li>
        <li>
          <strong>Drive</strong>: encontrar, resumir e analisar arquivos, como contratos e propostas antigas.
        </li>
      </ul>
      <Note title="E os dados da empresa?">
        <p>
          O Google afirma na página de planos que, no Gemini do Workspace, os dados da empresa não são usados para
          treinar modelos. Mesmo assim, combine com a equipe o que pode ou não ser colocado na IA. O guia sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">IA, dados de clientes e LGPD</Link> ajuda nisso.
        </p>
      </Note>

      <h2>Qual plano escolher?</h2>
      <ol>
        <li>
          <strong>Só precisa de e-mail profissional</strong>: o Starter resolve e já traz Gemini no Gmail. Veja como
          configurar no guia de <Link href="/blog/email-profissional-com-dominio">e-mail com domínio próprio</Link>.
        </li>
        <li>
          <strong>Quer IA nas planilhas, documentos e reuniões</strong>: o Standard é o primeiro plano com Gemini em
          todos os apps.
        </li>
        <li>
          <strong>Já paga outra IA</strong>: compare com os{" "}
          <Link href="/blog/chatgpt-business-para-empresas">planos do ChatGPT para empresas</Link> e evite pagar duas
          ferramentas para a mesma tarefa.
        </li>
      </ol>

      <h2>E quando a IA de prateleira não basta?</h2>
      <p>
        O Gemini ajuda cada pessoa a trabalhar mais rápido, mas não atende seu cliente no WhatsApp nem integra com o seu
        sistema de pedidos. Para isso existem automações sob medida, como o{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Se quiser conversar
        sobre o que faz sentido no seu caso, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-workspace-com-gemini-para-empresas",
  title: "Google Workspace com Gemini: preços no Brasil e qual plano a pequena empresa precisa",
  seoTitle: "Google Workspace com Gemini: preços e planos",
  description:
    "Quanto custa o Google Workspace no Brasil e o que cada plano traz de Gemini no Gmail, Planilhas, Meet e Drive. Compare Starter, Standard e Plus e escolha.",
  keyword: "Google Workspace Gemini preço",
  category: "IA e automação",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 5,
  answer:
    "Em 20/12/2026, a página oficial do Google Workspace mostra o Starter a R$ 40,90, o Standard a R$ 81,80 e o Plus a R$ 128,40 por usuário por mês, sem impostos, no compromisso anual. O Starter tem Gemini limitado, com IA no Gmail, e o Standard é o primeiro plano com Gemini no Gmail, Docs, Planilhas, Drive, Meet e Chat.",
  faq: [
    {
      question: "O Google Workspace Starter tem Gemini?",
      answer:
        "Sim, de forma limitada. Segundo a página de planos, o Starter tem Gemini no Gmail e no Vids e conversa com o Gemini na web, mas não tem Gemini em Docs, Planilhas, Slides, Drive, Meet e Chat.",
    },
    {
      question: "Dá para testar antes de pagar?",
      answer: "Sim. O Google oferece 14 dias de teste grátis do Workspace.",
    },
    {
      question: "O Google usa os dados da empresa para treinar a IA?",
      answer:
        "Na página de planos, o Google afirma que os dados da empresa no Gemini do Workspace não são usados para treinar modelos.",
    },
  ],
  sources: [{ title: "Comparar opções de planos de preços flexíveis", publisher: "Google Workspace", url: PRECOS, date: "consulta em 20/12/2026" }],
  cta: "site",
  related: ["chatgpt-business-para-empresas", "email-profissional-com-dominio", "ia-nas-empresas-brasileiras"],
  Content,
};
