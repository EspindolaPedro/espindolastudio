import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const WORKSPACE_PRICING = "https://workspace.google.com/intl/pt-BR/pricing";

function Content() {
  return (
    <>
      <p>
        Mandar orçamento de um endereço como “nomedaempresa2024@gmail.com” passa uma imagem amadora, e o cliente
        percebe. O e-mail profissional, no formato voce@suaempresa.com.br, usa o mesmo domínio do site e transmite mais
        confiança. Neste guia eu explico o que é preciso para ter um, quanto custa no Google Workspace (com os preços
        da página oficial) e os cuidados na configuração.
      </p>

      <h2>O que eu preciso para ter e-mail com o nome da empresa?</h2>
      <ol>
        <li>
          <strong>Um domínio registrado</strong>, como suaempresa.com.br. Se ainda não tem, veja o guia de{" "}
          <Link href="/blog/como-registrar-dominio-com-br">como registrar um domínio .com.br</Link>.
        </li>
        <li>
          <strong>Um serviço de e-mail</strong> que hospede as caixas de entrada. Os mais usados por empresas são o
          Google Workspace (Gmail com o seu domínio) e o Microsoft 365 (Outlook com o seu domínio). Algumas hospedagens
          de site também oferecem e-mail incluso.
        </li>
        <li>
          <strong>Acesso à zona de DNS do domínio</strong>, para apontar os registros de e-mail para o serviço
          escolhido.
        </li>
      </ol>

      <h2>Quanto custa o Google Workspace?</h2>
      <p>
        Na <Ext href={WORKSPACE_PRICING}>página de preços do Google Workspace</Ext>, consultada em 16/12/2026, todos os
        planos pagos incluem e-mail comercial personalizado, e os valores aparecem em reais por usuário por mês, na
        opção de contrato anual. A página informa que, no Starter, o preço não inclui impostos.
      </p>
      <Table
        caption="Planos do Google Workspace (valores da página oficial em 16/12/2026)"
        head={["Plano", "Preço por usuário/mês", "Armazenamento", "Limite de usuários"]}
        rows={[
          ["Base", "R$ 20", "20 GB em pool por pessoa", "Até 20"],
          ["Starter", "R$ 40,90", "30 GB em pool por pessoa", "Até 300"],
          ["Standard", "R$ 81,80", "2 TB por usuário", "Até 300"],
          ["Plus", "R$ 128,40", "5 TB por usuário", "Não informado na seção do plano"],
          ["Enterprise", "Sob consulta", "5 TB por usuário ou mais", "Sem mínimo ou máximo"],
        ]}
      />
      <p>
        Na mesma página, o Google oferece 14 dias de teste sem custo nos planos Base, Starter, Standard e Plus, e
        anuncia um desconto temporário no Starter para clientes novos. Preços mudam, então confira sempre a página
        antes de contratar.
      </p>
      <Note title="Faça a conta por pessoa">
        <p>
          O preço é por usuário. Uma empresa com 3 pessoas usando o plano Base paga 3 vezes o valor mensal. Se alguém só
          precisa receber mensagens de um endereço como contato@, confira no painel do serviço se dá para usar um
          apelido (alias) ou um grupo antes de criar mais um usuário pago.
        </p>
      </Note>

      <h2>Google Workspace, Microsoft 365 ou e-mail da hospedagem?</h2>
      <ul>
        <li>
          <strong>Google Workspace:</strong> bom para quem já usa Gmail, Google Agenda e Drive e quer a mesma
          experiência com o domínio da empresa.
        </li>
        <li>
          <strong>Microsoft 365:</strong> faz mais sentido para quem trabalha muito com Word, Excel e Outlook. Consulte
          os preços atuais direto no site da Microsoft.
        </li>
        <li>
          <strong>E-mail da hospedagem:</strong> costuma ser o mais barato, mas a qualidade de entrega e o espaço variam
          muito de empresa para empresa. Para quem depende de e-mail para vender, eu prefiro um dos dois grandes.
        </li>
      </ul>

      <h2>Quais cuidados na configuração?</h2>
      <ul>
        <li>
          <strong>Configure os registros de DNS completos</strong> que o serviço pedir, não só o de recebimento. Os
          registros de autenticação ajudam a evitar que os seus e-mails caiam no spam.
        </li>
        <li>
          <strong>Use o mesmo domínio do site.</strong> Isso reforça a marca e passa confiança quando o cliente compara.
        </li>
        <li>
          <strong>Crie endereços por função</strong> (contato@, financeiro@) além dos pessoais, para não perder
          histórico quando alguém sai da empresa.
        </li>
        <li>
          <strong>Coloque o e-mail no site e no Perfil da Empresa no Google</strong>, junto com o WhatsApp.
        </li>
      </ul>
      <p>
        Na <Link href="/">criação de sites da Espindola Studio</Link>, eu ajudo a deixar domínio, site e e-mail
        profissional funcionando juntos, com a configuração de DNS feita do jeito certo.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "email-profissional-com-dominio",
  title: "E-mail profissional com o domínio da empresa: como ter e quanto custa",
  seoTitle: "E-mail profissional com domínio próprio: quanto custa",
  description:
    "Como ter um e-mail profissional com o nome da empresa (voce@suaempresa.com.br), os preços do Google Workspace em reais e os cuidados de configuração.",
  keyword: "email profissional com domínio próprio",
  category: "Sites",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 5,
  answer:
    "Para ter e-mail profissional você precisa de um domínio registrado e de um serviço de e-mail, como Google Workspace ou Microsoft 365, configurado na zona de DNS do domínio. Na página oficial do Google Workspace, em 16/12/2026, os planos com e-mail no seu domínio começavam em R$ 20 por usuário por mês (plano Base, até 20 pessoas), com 14 dias de teste grátis.",
  faq: [
    {
      question: "Dá para ter e-mail com o nome da empresa de graça?",
      answer:
        "Os serviços mais usados por empresas, como Google Workspace e Microsoft 365, são pagos por usuário. Algumas hospedagens de site incluem e-mail no pacote, mas a qualidade varia.",
    },
    {
      question: "Quanto custa o Google Workspace por mês?",
      answer:
        "Na página oficial, em 16/12/2026: Base R$ 20, Starter R$ 40,90, Standard R$ 81,80 e Plus R$ 128,40 por usuário por mês, na opção de contrato anual. O Enterprise é sob consulta.",
    },
    {
      question: "Preciso ter site para ter e-mail profissional?",
      answer:
        "Não. Basta ter o domínio registrado. Mas usar o mesmo domínio no site e no e-mail reforça a marca e passa mais confiança.",
    },
  ],
  sources: [
    {
      title: "Comparar opções de planos de preços flexíveis",
      publisher: "Google Workspace",
      url: WORKSPACE_PRICING,
      date: "consultado em 16/12/2026",
    },
  ],
  cta: "site",
  related: ["como-registrar-dominio-com-br", "criacao-de-site-campo-grande"],
  Content,
};
