import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OPENAI = "https://learn.chatgpt.com/docs/prompting";
const GOOGLE = "https://support.google.com/a/users/answer/14200040?hl=pt-BR";
const CLAUDE = "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices";

function Content() {
  return (
    <>
      <p>
        Duas pessoas usam a mesma IA. Uma recebe um texto genérico e desiste. A outra recebe algo quase pronto para enviar ao
        cliente. A diferença costuma estar no pedido, que o mercado chama de prompt. Este guia reúne o que as orientações oficiais
        da OpenAI, do Google e da Anthropic têm de útil para o dia a dia de uma empresa, com modelos para copiar.
      </p>

      <h2>O que é um prompt e o que ele precisa ter?</h2>
      <p>
        Prompt é a instrução que você escreve para a IA. O <Ext href={OPENAI}>guia da OpenAI</Ext> diz que não é preciso
        linguagem técnica nem fórmula rígida, e que um pedido curto muitas vezes basta. Para tarefas importantes, ele sugere
        quatro partes:
      </p>
      <Table
        caption="As quatro partes de um bom pedido"
        head={["Parte", "Pergunta que ela responde", "Exemplo em uma clínica"]}
        rows={[
          ["Objetivo", "O que a IA deve fazer?", "Escrever uma mensagem de confirmação de consulta"],
          ["Contexto", "Que informação ajuda?", "Clínica odontológica, público adulto, muitas faltas às segundas"],
          ["Formato", "Como deve ficar a resposta?", "Até 4 linhas, tom cordial, para WhatsApp"],
          ["Limites", "O que não pode mudar ou inventar?", "Não prometer desconto nem horário"],
        ]}
      />
      <p>Use só as partes que ajudam. Preencher tudo em um pedido simples é perda de tempo.</p>

      <h2>Como transformar um pedido fraco em um bom pedido?</h2>
      <p>
        O <Ext href={GOOGLE}>Google recomenda</Ext> linguagem natural, clareza, contexto e dividir tarefas grandes em pedidos
        separados. Veja a diferença:
      </p>
      <Table
        caption="Antes e depois"
        head={["Tarefa", "Pedido fraco", "Pedido melhor"]}
        rows={[
          [
            "Post",
            "Faça um post sobre pneus",
            "Escreva uma legenda de até 80 palavras para motoristas de aplicativo, explicando quando trocar o pneu. Termine com convite para revisão. Não cite preço",
          ],
          [
            "Orçamento parado",
            "Escreva um follow-up",
            "Escreva uma mensagem de WhatsApp para um cliente que recebeu orçamento de armários há 5 dias e não respondeu. Tom leve, uma pergunta só no final",
          ],
          [
            "Reunião",
            "Resuma isso",
            "Resuma a ata abaixo em uma tabela com decisão, responsável e prazo. Se faltar o prazo, escreva “não definido”",
          ],
        ]}
      />

      <h2>Quais técnicas dão mais resultado?</h2>
      <ul>
        <li>
          <strong>Mostre exemplos.</strong> A <Ext href={CLAUDE}>documentação da Anthropic</Ext> trata exemplos como uma das
          formas mais confiáveis de acertar formato e tom, e sugere de 3 a 5. Cole três mensagens suas que funcionaram e peça
          uma nova no mesmo estilo.
        </li>
        <li>
          <strong>Explique o motivo da regra.</strong> Em vez de “não use termos técnicos”, diga “quem vai ler nunca reformou
          uma casa”. A mesma documentação mostra que a IA generaliza a partir da explicação.
        </li>
        <li>
          <strong>Mande avisar quando faltar dado.</strong> Uma frase útil, sugerida pela OpenAI, é pedir que a IA use só as
          fontes fornecidas e aponte o que está faltando em vez de adivinhar.
        </li>
        <li>
          <strong>Corrija em vez de recomeçar.</strong> Peça a mudança exata: “deixe a abertura mais direta e mantenha o
          resto”.
        </li>
        <li>
          <strong>Coloque documentos longos no começo</strong> e a pergunta no final. A Anthropic relata melhora na qualidade
          das respostas com essa ordem em textos extensos.
        </li>
      </ul>

      <h2>Um modelo pronto para copiar</h2>
      <Note title="Modelo de prompt para empresa">
        <p>
          Preciso de [resultado]. Quem vai ler é [público]. Contexto: [2 ou 3 fatos sobre a empresa e a situação]. Formato:
          [canal, tamanho e tom]. Não altere [preço, prazo, nomes]. Se faltar alguma informação, me pergunte antes de escrever.
          Siga o estilo destes exemplos: [cole até 3].
        </p>
      </Note>
      <p>
        Guarde os que funcionarem em um documento compartilhado. Em pouco tempo a equipe inteira usa o mesmo padrão, e a
        qualidade deixa de depender de quem está no computador.
      </p>

      <h2>Quais cuidados tomar?</h2>
      <ul>
        <li>Revise tudo antes de enviar. O Google avisa que o Gemini pode sugerir informação incorreta.</li>
        <li>Não use a IA como substituta de orientação médica, jurídica ou financeira.</li>
        <li>
          Não cole dados pessoais de clientes sem avaliar as regras. Comece pelo guia sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">dados de clientes no ChatGPT e LGPD</Link>.
        </li>
      </ul>
      <p>
        Quando o mesmo prompt é usado dezenas de vezes por dia, é sinal de que a tarefa pode virar automação, como no{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Para integrar isso ao seu site ou
        sistema, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-escrever-prompt-para-empresa",
  title: "Como escrever um bom prompt: guia para usar ChatGPT, Gemini e Claude na empresa",
  seoTitle: "Como escrever um bom prompt para a empresa",
  description:
    "Aprenda a escrever prompts que funcionam no ChatGPT, Gemini e Claude, com base nos guias oficiais, exemplos de antes e depois e modelo para copiar.",
  keyword: "como escrever um bom prompt",
  category: "IA e automação",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "Um bom prompt diz o objetivo, dá o contexto, define o formato da resposta e deixa claros os limites, como não inventar preço. Não precisa de linguagem técnica. Mostrar de 3 a 5 exemplos do que você quer e corrigir o resultado em mensagens seguintes melhora muito a resposta.",
  faq: [
    {
      question: "O mesmo prompt funciona no ChatGPT, no Gemini e no Claude?",
      answer:
        "Os princípios são os mesmos nos guias oficiais: clareza, contexto e formato. O resultado varia entre as ferramentas, então teste o mesmo pedido em cada uma.",
    },
    {
      question: "Prompt precisa ser longo?",
      answer:
        "Não. A OpenAI diz que um pedido curto muitas vezes basta. Vale detalhar quando a tarefa é importante ou quando a informação muda o resultado.",
    },
    {
      question: "Como evitar que a IA invente informação?",
      answer:
        "Peça que ela use apenas o material fornecido e aponte o que falta em vez de adivinhar. Mesmo assim, confira números, nomes e prazos antes de usar.",
    },
  ],
  sources: [
    { title: "Prompting overview", publisher: "OpenAI", url: OPENAI },
    { title: "Tips to write prompts for Gemini", publisher: "Google Workspace", url: GOOGLE },
    { title: "Prompting best practices", publisher: "Anthropic", url: CLAUDE },
  ],
  cta: "site",
  related: ["chatgpt-na-empresa-dados-de-clientes-lgpd", "atendimento-com-ia-no-whatsapp", "google-workspace-com-gemini-para-empresas"],
  Content,
};
