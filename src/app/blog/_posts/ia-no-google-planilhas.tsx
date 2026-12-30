import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FUNCAO = "https://support.google.com/docs/answer/15877199?hl=pt-BR";
const PAINEL = "https://support.google.com/docs/answer/14356410?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Boa parte das empresas pequenas ainda roda em planilha: lista de clientes, pedidos, comentários, contas. O Google
        Planilhas já tem uma função de IA que lê uma célula e escreve a resposta na outra. Serve para classificar mensagens e
        resumir textos sem copiar linha por linha no ChatGPT.
      </p>

      <h2>O que é a função de IA do Google Planilhas?</h2>
      <p>
        É uma fórmula, como a de soma. Você escreve <code>=AI()</code> ou <code>=Gemini()</code>, diz o que quer e aponta a
        célula. Segundo a <Ext href={FUNCAO}>ajuda do Google</Ext>, ela gera textos, resume, classifica informações e busca
        dados atuais na Pesquisa Google.
      </p>
      <p>
        Existe também o <Ext href={PAINEL}>painel “Peça ao Gemini”</Ext>, no canto superior direito. Nele você conversa sobre a
        planilha e pede, por exemplo, uma tabela dinâmica, um filtro ou uma formatação condicional.
      </p>

      <h2>Para que uma empresa pequena pode usar?</h2>
      <Table
        caption="Ideias de comando para adaptar à sua planilha"
        head={["Tarefa", "Comando"]}
        rows={[
          ["Separar mensagens por assunto", '=AI("Classifique como orçamento, dúvida, reclamação ou elogio", B2)'],
          ["Medir o tom das avaliações", '=AI("Classifique como positivo, negativo ou neutro", C2)'],
          ["Resumir um atendimento longo", '=AI("Resuma o pedido do cliente em uma frase", D2)'],
          ["Rascunhar descrição de produto", '=AI("Escreva uma descrição de até 30 palavras com estes dados", A2:D2)'],
        ]}
      />
      <p>
        Repare que os comandos de classificação já trazem as opções de resposta. Sem isso, a IA inventa categorias diferentes
        a cada linha e o filtro não funciona.
      </p>

      <h2>Como usar passo a passo?</h2>
      <ol>
        <li>No computador, abra a planilha e faça uma cópia para testar.</li>
        <li>Clique em uma célula vazia ao lado do texto que quer analisar.</li>
        <li>Digite a função ou use o menu “Inserir”, “Função”, “IA”.</li>
        <li>Clique em “Gerar e inserir”.</li>
        <li>Confira o resultado em 10 linhas que você conhece bem.</li>
        <li>Se estiver bom, aplique no restante da coluna.</li>
      </ol>

      <h2>Precisa pagar para usar?</h2>
      <p>
        Sim, na maior parte dos casos. O Google exige um plano qualificado com IA do Google ou do Google Workspace. Comparamos
        os planos no guia de{" "}
        <Link href="/blog/google-workspace-com-gemini-para-empresas">Google Workspace com Gemini</Link>.
      </p>

      <h2>Quais são os limites?</h2>
      <ul>
        <li>A resposta vem só em texto.</li>
        <li>A função enxerga apenas as células que você indicou, e não a planilha inteira.</li>
        <li>Cada geração atende as primeiras 350 células selecionadas. Depois, selecione o próximo bloco.</li>
        <li>Há limites de uso. Se a opção de gerar sumir, o Google orienta esperar 24 horas.</li>
        <li>Não dá para colocar a função de IA dentro de outra fórmula, como um SE.</li>
      </ul>
      <Note title="Não use para fazer conta">
        <p>
          Soma, imposto, margem e comissão continuam sendo trabalho das fórmulas comuns, que dão sempre o mesmo resultado. O
          próprio Google avisa que o Gemini pode sugerir informações imprecisas e que não deve ser usado como aconselhamento
          financeiro ou jurídico.
        </p>
      </Note>

      <h2>E os dados dos clientes?</h2>
      <p>
        Mande para a IA só o necessário. Para classificar uma reclamação, o texto da mensagem basta. Nome, CPF e telefone podem
        ficar em outra coluna, fora do comando. Falamos mais sobre isso no guia de{" "}
        <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">IA e dados de clientes na LGPD</Link>.
      </p>

      <h2>Quando a planilha deixa de dar conta?</h2>
      <p>Alguns sinais de que chegou a hora de um sistema:</p>
      <ul>
        <li>duas pessoas apagam o trabalho uma da outra;</li>
        <li>ninguém sabe qual é a versão certa do arquivo;</li>
        <li>o mesmo pedido é digitado em três lugares;</li>
        <li>qualquer funcionário consegue ver tudo.</li>
      </ul>
      <p>
        Se você se reconheceu na lista, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> ou fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "ia-no-google-planilhas",
  title: "IA no Google Planilhas: como usar a função =AI para classificar, resumir e ganhar tempo",
  seoTitle: "IA no Google Planilhas: como usar a função =AI",
  description:
    "Aprenda a usar a função de IA do Google Planilhas na empresa: exemplos de comando, passo a passo, limites, planos e cuidados com dados de clientes.",
  keyword: "IA no Google Planilhas",
  category: "IA e automação",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "O Google Planilhas tem uma função de IA, escrita como =AI ou =Gemini, que gera, resume e classifica textos a partir das células que você indicar. Ela exige um plano com IA do Google ou do Google Workspace e atende até 350 células por geração. Use para organizar mensagens e avaliações, confira os resultados e deixe as contas para as fórmulas comuns.",
  faq: [
    {
      question: "A função de IA funciona em arquivo do Excel?",
      answer:
        "O Google informa que os recursos do Gemini funcionam melhor em arquivos nativos. Para um .xlsx, use “Arquivo” e “Salvar como planilha do Google”.",
    },
    {
      question: "A resposta se atualiza sozinha quando mudo o texto?",
      answer: "Não conte com isso. Para refazer o resultado, selecione as células e clique em “Atualizar e inserir”.",
    },
    {
      question: "Por que aparece que a função de IA não está disponível?",
      answer:
        "Segundo o Google, pode ser falta de um plano com acesso, uma configuração do administrador da conta ou o idioma configurado.",
    },
  ],
  sources: [
    { title: "Usar a função de IA no Google Planilhas", publisher: "Google", url: FUNCAO },
    { title: "Colaborar com o Gemini no Google Planilhas", publisher: "Google", url: PAINEL },
  ],
  cta: "site",
  related: ["google-workspace-com-gemini-para-empresas", "como-escrever-prompt-para-empresa", "gemini-notebook-para-empresas"],
  Content,
};
