import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const H9_2025 = "https://cetic.br/pt/tics/pesquisa/2025/empresas/H9/";
const H9_2024 = "https://cetic.br/pt/tics/pesquisa/2024/empresas/H9/";
const H9B_2025 = "https://cetic.br/pt/tics/pesquisa/2025/empresas/H9B/";
const H10_2025 = "https://cetic.br/pt/tics/pesquisa/2025/empresas/H10/";
const H13_2025 = "https://cetic.br/pt/tics/pesquisa/2025/empresas/H13/";

function Content() {
  return (
    <>
      <p>
        Fala-se de inteligência artificial o tempo todo, mas quantas empresas brasileiras de fato usam IA? E para quê? A
        pesquisa TIC Empresas 2025, do Cetic.br (do Núcleo de Informação e Coordenação do Ponto BR, o NIC.br), traz números que ajudam
        um dono de pequena empresa a sair do achismo. Neste guia eu resumo os dados e mostro por onde eu começaria.
      </p>

      <h2>Quantas empresas brasileiras usam inteligência artificial?</h2>
      <p>
        Segundo a <Ext href={H9_2025}>TIC Empresas 2025</Ext>, 17% das empresas brasileiras usaram tecnologias de IA. Na{" "}
        <Ext href={H9_2024}>edição de 2024</Ext>, eram 13%. O crescimento aparece em todos os portes:
      </p>
      <Table
        head={["Porte da empresa", "Usaram IA em 2024", "Usaram IA em 2025"]}
        rows={[
          ["De 10 a 49 pessoas", "10%", "15%"],
          ["De 50 a 249 pessoas", "29%", "32%"],
          ["250 pessoas ou mais", "38%", "50%"],
          ["Total", "13%", "17%"],
        ]}
      />
      <p>
        Dois cuidados na leitura: os dados por porte começam em empresas com 10 pessoas ocupadas, e o Cetic.br informa que
        esse indicador foi coletado entre empresas que têm especialistas, área ou departamento de TI, com resultados
        apresentados sobre o total de empresas. Ou seja, mesmo entre pequenas empresas, a maioria ainda não usa IA. Quem
        começa agora não está atrasado.
      </p>

      <h2>Para que as empresas estão usando IA?</h2>
      <p>
        Entre as empresas que usaram IA, a aplicação mais comum foi em marketing ou vendas, segundo o{" "}
        <Ext href={H10_2025}>indicador de tipos de aplicação</Ext>:
      </p>
      <Table
        head={["Área", "% das empresas que usaram IA"]}
        rows={[
          ["Marketing ou vendas", "44%"],
          ["Organização de processos de administração", "35%"],
          ["Gestão de empresas", "34%"],
          ["Segurança digital", "34%"],
          ["Recursos humanos ou recrutamento", "24%"],
          ["Processos de produção", "23%"],
          ["Logística", "22%"],
        ]}
      />
      <p>
        Entre as empresas de 10 a 49 pessoas que usaram IA, marketing ou vendas chega a 46%. Faz sentido: é onde a IA
        ajuda a responder clientes mais rápido, escrever textos de anúncio e organizar contatos.
      </p>

      <h2>As empresas compram IA pronta ou desenvolvem?</h2>
      <p>
        A grande maioria compra pronta. Pelo <Ext href={H9B_2025}>indicador sobre a forma de obtenção</Ext>, 80% das
        empresas que usaram IA adquiriram software ou sistemas prontos, 54% contrataram fornecedores externos para
        desenvolver ou adaptar, e 26% desenvolveram com os próprios funcionários. As respostas se somam, porque uma mesma
        empresa pode usar mais de um caminho.
      </p>

      <h2>Por que muitas empresas ainda não usam IA?</h2>
      <p>
        Entre as empresas que não usaram IA, os obstáculos mais citados na{" "}
        <Ext href={H13_2025}>TIC Empresas 2025</Ext> foram falta de pessoas capacitadas (14%) e falta de conhecimento
        sobre tecnologias de IA adequadas para as atividades da empresa (14%), seguidos de custos que parecem muito altos
        (13%), incompatibilidade com sistemas existentes (13%) e a percepção de que a IA não é útil para a empresa (13%).
      </p>
      <Note title="O que esses números me dizem">
        <p>
          O principal freio não é dinheiro, é não saber por onde começar. E isso se resolve com um primeiro projeto
          pequeno, bem escolhido, e não com um plano de transformação digital.
        </p>
      </Note>

      <h2>Por onde uma pequena empresa deve começar?</h2>
      <p>Seguindo o que os dados mostram (marketing e vendas na frente, solução pronta como base), eu sugiro esta ordem:</p>
      <ol>
        <li>
          <strong>Escolha um gargalo que custa dinheiro:</strong> demora para responder orçamento, cliente sem retorno,
          tarefa repetida que ocupa alguém o dia inteiro.
        </li>
        <li>
          <strong>Teste uma ferramenta pronta antes de desenvolver:</strong> assim como 80% das empresas que usam IA.
        </li>
        <li>
          <strong>Conecte ao que você já usa:</strong> WhatsApp, planilha, CRM. A incompatibilidade com sistemas
          existentes é um dos obstáculos citados, e é aí que uma integração sob medida faz diferença. Veja quando vale em{" "}
          <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>.
        </li>
        <li>
          <strong>Meça antes e depois:</strong> tempo de resposta, conversas que viram venda, horas economizadas.
        </li>
      </ol>
      <p>
        Para a maioria das empresas que atendemos, o primeiro uso com retorno claro é o{" "}
        <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Se quiser conversar
        sobre o seu caso, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "ia-nas-empresas-brasileiras",
  title: "Quantas empresas brasileiras usam IA, para quê, e por onde a sua deve começar",
  seoTitle: "IA para pequenas empresas: dados do Cetic.br e como começar",
  description:
    "Dados da TIC Empresas 2025 do Cetic.br: 17% das empresas usam IA, principalmente em marketing e vendas. Veja os obstáculos e por onde uma pequena empresa deve começar.",
  keyword: "inteligência artificial para pequenas empresas",
  category: "IA e automação",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "Segundo a TIC Empresas 2025, do Cetic.br, 17% das empresas brasileiras com 10 ou mais pessoas usaram inteligência artificial (eram 13% em 2024), e entre as pequenas o índice foi de 15%. O uso mais comum é em marketing ou vendas, e 80% das empresas que usam IA compraram soluções prontas. Para começar, escolha um gargalo concreto e teste uma ferramenta pronta conectada ao que você já usa.",
  faq: [
    {
      question: "Quantas empresas usam inteligência artificial no Brasil?",
      answer:
        "Segundo a TIC Empresas 2025, do Cetic.br, 17% das empresas com 10 ou mais pessoas ocupadas usaram tecnologias de IA, contra 13% na edição de 2024.",
    },
    {
      question: "Pequenas empresas usam IA?",
      answer:
        "Usam cada vez mais: entre as empresas de 10 a 49 pessoas, o uso passou de 10% em 2024 para 15% em 2025, segundo o Cetic.br.",
    },
    {
      question: "Em que área a IA é mais usada nas empresas?",
      answer: "Em marketing ou vendas, citado por 44% das empresas que usaram IA na TIC Empresas 2025.",
    },
    {
      question: "Por que as empresas não usam IA?",
      answer:
        "Os obstáculos mais citados foram falta de pessoas capacitadas e falta de conhecimento sobre tecnologias adequadas (14% cada entre as que não usaram IA), seguidos de custos que parecem altos (13%).",
    },
  ],
  sources: [
    { title: "TIC Empresas 2025: H9, empresas que utilizaram tecnologias de IA", publisher: "Cetic.br / NIC.br", url: H9_2025, date: "2026" },
    { title: "TIC Empresas 2024: H9, empresas que utilizaram tecnologias de IA", publisher: "Cetic.br / NIC.br", url: H9_2024 },
    { title: "TIC Empresas 2025: H9B, forma de obtenção da IA", publisher: "Cetic.br / NIC.br", url: H9B_2025, date: "2026" },
    { title: "TIC Empresas 2025: H10, tipos de aplicação da IA", publisher: "Cetic.br / NIC.br", url: H10_2025, date: "2026" },
    { title: "TIC Empresas 2025: H13, obstáculos ao uso de IA", publisher: "Cetic.br / NIC.br", url: H13_2025, date: "2026" },
  ],
  cta: "site",
  related: ["atendimento-com-ia-no-whatsapp", "google-gemini-agent-para-empresas"],
  Content,
};
