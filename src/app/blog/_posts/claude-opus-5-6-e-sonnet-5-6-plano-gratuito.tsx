import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ANTHROPIC = "https://www.anthropic.com/news/claude-opus-5-6";

function Content() {
  return (
    <>
      <p>
        A Anthropic lançou em 21 de dezembro de 2026 dois modelos novos do Claude, a inteligência artificial que concorre
        com o ChatGPT e o Gemini. Para quem tem empresa, o ponto que mais interessa é simples: um deles, o Claude Sonnet
        5.6, virou o modelo padrão do plano gratuito. Abaixo eu separo o que foi anunciado do que realmente muda no dia a
        dia de um negócio pequeno ou médio.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        No <Ext href={ANTHROPIC}>anúncio oficial</Ext>, a Anthropic apresentou o Claude Opus 5.6, voltado a trabalhos mais
        complexos, e o Claude Sonnet 5.6, pensado para tarefas do dia a dia e de grande volume. Os pontos principais:
      </p>
      <Table
        caption="O que muda em cada modelo, segundo a Anthropic"
        head={["Ponto", "Claude Opus 5.6", "Claude Sonnet 5.6"]}
        rows={[
          ["Quem pode usar nos aplicativos do Claude", "Planos pagos", "Planos pagos e plano gratuito (é o padrão)"],
          [
            "Destaque informado",
            "Lê fontes com mais profundidade, confere mais o próprio trabalho e entende melhor gráficos e documentos densos",
            "Mais confiável em trabalho de grande volume, com respostas mais claras segundo os primeiros testadores",
          ],
          [
            "Preço para desenvolvedores (por milhão de tokens)",
            "US$ 4 na entrada e US$ 20 na saída, igual ao anterior",
            "US$ 2 na entrada e US$ 10 na saída, igual ao anterior",
          ],
        ]}
      />
      <p>Outras novidades do mesmo anúncio:</p>
      <ul>
        <li>
          <strong>Limite de uso maior nas festas:</strong> até o dobro de uso em planos pagos elegíveis, de 21 de dezembro a
          3 de janeiro, para contas criadas antes do anúncio.
        </li>
        <li>
          <strong>Modelos 3D por conversa:</strong> o Claude 3D Builds cria e ajusta objetos em 3D a partir de uma
          descrição, com opção de exportar para impressão 3D.
        </li>
        <li>
          <strong>Travas de segurança mais rígidas:</strong> pedidos em áreas como biologia, cibersegurança e criptografia
          podem ser desviados para um modelo anterior. A própria empresa admite que as travas estão conservadoras e podem
          atrapalhar alguns usos legítimos.
        </li>
      </ul>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        <strong>O teste gratuito ficou melhor.</strong> Quem nunca pagou por IA encontra no plano gratuito do Claude um
        modelo que acabou de sair. Para escrever propostas, resumir um contrato longo ou organizar uma
        planilha, já dá para avaliar se a ferramenta ajuda antes de assinar qualquer coisa.
      </p>
      <p>
        <strong>Não é motivo para trocar de ferramenta correndo.</strong> A comparação publicada pela Anthropic traz notas
        altas em programação, trabalho jurídico e saúde, mas a mesma tabela mostra o Gemini 4 Neon, do Google, na frente em
        um teste de automação de processos de empresas (71% contra 63% do Opus 5.6). E são números divulgados por quem vende
        o produto. Nenhuma tabela substitui testar com as tarefas do seu negócio.
      </p>
      <p>
        <strong>Sistemas que usam o Claude por trás podem melhorar sem mudar o preço por token.</strong> Se a sua empresa
        tem um atendimento ou sistema com essa IA, vale perguntar ao fornecedor se ele pretende atualizar. Peça teste antes:
        a Anthropic avisa que, no uso para programação, o Sonnet 5.6 custa em torno de 10% a mais por tarefa na configuração
        padrão, porque consulta mais ferramentas.
      </p>
      <Note title="O que não mudou">
        <p>
          IA continua errando. Preço, prazo, cláusula e número precisam de conferência humana antes de chegar ao cliente. E o
          cuidado com dados pessoais continua o mesmo em qualquer ferramenta, gratuita ou paga.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>Escolha uma tarefa repetitiva real, como responder pedidos de orçamento ou resumir reuniões.</li>
        <li>
          Rode a mesma tarefa na IA que você já usa e no plano gratuito do Claude, com o mesmo pedido. O guia sobre{" "}
          <Link href="/blog/como-escrever-prompt-para-empresa">como escrever um bom prompt</Link> ajuda a comparar de forma
          justa.
        </li>
        <li>Compare o tempo de correção, e não só o texto bonito. A melhor IA é a que dá menos retrabalho.</li>
        <li>
          Não use dados reais de clientes no teste. Antes disso, veja o que considerar sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">IA, dados de clientes e LGPD</Link>.
        </li>
      </ol>
      <p>
        Se a ideia é colocar IA dentro do seu site ou sistema, e não só em uma aba do navegador, conheça o trabalho da{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "claude-opus-5-6-e-sonnet-5-6-plano-gratuito",
  title: "Anthropic lança Claude Opus 5.6 e Sonnet 5.6, e o plano gratuito ganha modelo novo",
  seoTitle: "Claude Opus 5.6 e Sonnet 5.6: o que muda para empresas",
  description:
    "A Anthropic lançou o Claude Opus 5.6 e o Sonnet 5.6, que virou padrão no plano gratuito. Veja o que muda para a sua empresa e como testar.",
  keyword: "Claude Sonnet 5.6 gratuito",
  category: "Notícias",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 4,
  answer:
    "Em 21 de dezembro de 2026, a Anthropic lançou o Claude Opus 5.6 e o Claude Sonnet 5.6. O Sonnet 5.6 passou a ser o modelo padrão do plano gratuito do Claude, e o Opus 5.6 ficou nos planos pagos. Os preços por token para desenvolvedores continuam iguais aos dos modelos anteriores.",
  faq: [
    {
      question: "O Claude Sonnet 5.6 é gratuito?",
      answer:
        "Sim, nos aplicativos do Claude. A Anthropic informa que os usuários gratuitos têm acesso ao Sonnet 5.6 como modelo padrão. Os planos pagos incluem também o Opus 5.6.",
    },
    {
      question: "O Claude Opus 5.6 ficou mais caro?",
      answer:
        "O preço por token não mudou: US$ 4 por milhão de tokens de entrada e US$ 20 por milhão de saída, igual ao Opus 5.5, segundo a Anthropic.",
    },
    {
      question: "Devo trocar o ChatGPT pelo Claude?",
      answer:
        "Só depois de testar com as suas tarefas. Rode o mesmo pedido nas duas ferramentas e veja qual exige menos correção. As notas de comparação foram divulgadas pela própria fabricante.",
    },
  ],
  sources: [
    { title: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6", publisher: "Anthropic", url: ANTHROPIC, date: "21/12/2026" },
  ],
  cta: "site",
  related: ["como-escrever-prompt-para-empresa", "chatgpt-business-para-empresas", "chatgpt-na-empresa-dados-de-clientes-lgpd"],
  Content,
};
