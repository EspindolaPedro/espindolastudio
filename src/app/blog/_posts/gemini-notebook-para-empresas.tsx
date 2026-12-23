import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SOBRE = "https://support.google.com/gemininotebook/answer/16164461?hl=pt-BR";
const PLANOS = "https://support.google.com/gemininotebook/answer/16213268?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Toda empresa tem aquela pessoa que sabe tudo: a regra de troca, a tabela de preços, o passo a passo do sistema.
        Quando ela sai de férias, o atendimento trava. O Gemini Notebook, que muita gente ainda conhece como NotebookLM,
        ajuda nesse ponto: você envia os documentos da empresa e a equipe pergunta em português.
      </p>

      <h2>O que é o Gemini Notebook?</h2>
      <p>
        É um assistente de pesquisa do Google que responde com base nas fontes que você coloca nele: PDFs, sites, vídeos do
        YouTube, áudios, documentos e apresentações do Google. Segundo a <Ext href={SOBRE}>página oficial</Ext>, as respostas
        trazem citações das fontes, o que facilita conferir. Essa é a diferença prática para um chat comum: ele foi feito para
        responder sobre o seu material.
      </p>

      <h2>Para que serve em uma empresa pequena?</h2>
      <Table
        caption="Ideias de uso e o que enviar"
        head={["Uso", "O que colocar no notebook", "Pergunta de exemplo"]}
        rows={[
          ["Treinar funcionário novo", "Manual interno, passo a passo do caixa, regras da loja", "Como faço uma troca sem nota?"],
          ["Apoiar o atendimento", "Tabela de serviços, garantia, perguntas frequentes", "Qual é o prazo de garantia do serviço X?"],
          ["Consultar fornecedor", "Catálogos e manuais em PDF", "Qual modelo aceita 220 V?"],
          ["Preparar reunião", "Atas, propostas e relatórios", "O que ficou pendente na última reunião?"],
        ]}
      />

      <h2>O Gemini Notebook é gratuito?</h2>
      <p>
        Dá para usar sem plano pago, com uma Conta do Google. Os <Ext href={PLANOS}>limites oficiais</Ext>, que o Google avisa
        que podem mudar, são estes:
      </p>
      <Table
        caption="Limites do Gemini Notebook por plano"
        head={["Plano", "Notebooks por usuário", "Fontes por notebook (exceto notas)"]}
        rows={[
          ["Sem plano de IA", "100", "50"],
          ["Plus", "200", "100"],
          ["Pro", "500", "300"],
          ["Ultra (20 TB)", "500", "500"],
          ["Ultra (30 TB)", "500", "600"],
        ]}
      />
      <p>Para uma empresa pequena começar, 50 documentos em um notebook costumam sobrar.</p>

      <h2>É seguro colocar documentos da empresa?</h2>
      <p>
        O Google informa que os dados não são usados para treinar o Gemini Notebook, a menos que você envie feedback. Quem
        clica em avaliar a resposta pode ter a conversa e os envios analisados. Nas contas de trabalho do Google Workspace com edição qualificada, a regra é mais
        protetora: arquivos, perguntas e respostas não passam por revisores humanos nem treinam modelos, mesmo com feedback.
      </p>
      <Note title="O que deixar de fora">
        <p>
          Não envie senhas, documentos pessoais de clientes nem dados de saúde. Para as regras gerais, veja o guia sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">IA, dados de clientes e LGPD</Link>.
        </p>
      </Note>

      <h2>Como começar em uma tarde?</h2>
      <ol>
        <li>Escolha um assunto só, como “trocas e garantia”.</li>
        <li>Junte os documentos e jogue fora as versões antigas. Documento desatualizado gera resposta errada.</li>
        <li>Crie o notebook e envie as fontes.</li>
        <li>Faça dez perguntas reais da equipe e confira cada resposta na citação.</li>
        <li>Quando algo faltar, corrija o documento, e não só a resposta.</li>
        <li>Escolha uma pessoa para atualizar as fontes todo mês.</li>
      </ol>

      <h2>Quando ele não resolve?</h2>
      <p>
        O próprio Google avisa que a ferramenta pode cometer erros. E ela é um lugar de consulta para a equipe: não substitui
        um atendimento ligado ao seu WhatsApp, ao estoque ou à agenda. Para isso, o caminho é outro, explicado no guia de{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Se quiser avaliar uma
        automação para o seu caso, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "gemini-notebook-para-empresas",
  title: "Gemini Notebook (NotebookLM) na empresa: como criar uma base de respostas para a equipe",
  seoTitle: "Gemini Notebook (NotebookLM) para empresas: guia",
  description:
    "Como usar o Gemini Notebook, o antigo NotebookLM, para a equipe consultar manuais e regras da empresa: usos, limites grátis e cuidados com dados.",
  keyword: "NotebookLM para empresas",
  category: "IA e automação",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "O Gemini Notebook, conhecido como NotebookLM, é um assistente do Google que responde com base nos documentos que você envia e mostra a citação da fonte. Na empresa, serve para a equipe consultar manuais, regras de troca e tabelas. Sem plano pago, o limite é de 100 notebooks por usuário e 50 fontes em cada um.",
  faq: [
    {
      question: "O Gemini Notebook é o mesmo que o NotebookLM?",
      answer:
        "É o mesmo produto, com o nome atual. Os endereços de ajuda do NotebookLM levam às páginas do Gemini Notebook, e parte da central ainda mostra o nome antigo.",
    },
    {
      question: "O Google usa os meus documentos para treinar a IA?",
      answer:
        "O Google informa que não usa os dados para treinar o Gemini Notebook, a menos que você envie feedback. Em contas do Google Workspace, não usa nem com feedback.",
    },
    {
      question: "Ele responde clientes no WhatsApp?",
      answer: "Não é essa a função. Ele serve para consulta e pesquisa nos seus documentos. Atendimento no WhatsApp exige outra solução.",
    },
  ],
  sources: [
    { title: "Saiba mais sobre o Gemini Notebook", publisher: "Google", url: SOBRE },
    { title: "Sobre os planos do Gemini Notebook", publisher: "Google", url: PLANOS },
  ],
  cta: "site",
  related: ["google-workspace-com-gemini-para-empresas", "chatgpt-na-empresa-dados-de-clientes-lgpd", "como-escrever-prompt-para-empresa"],
  Content,
};
