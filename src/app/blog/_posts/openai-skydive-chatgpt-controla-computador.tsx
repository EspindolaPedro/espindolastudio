import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OPENAI_SKYDIVE = "https://openai.com/index/meet-skydive/";
const TECHCRUNCH = "https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/";

function Content() {
  return (
    <>
      <p>
        Na segunda-feira, 14 de dezembro de 2026, a OpenAI lançou o Skydive, um modo do aplicativo do ChatGPT para computador
        em que a IA usa o seu computador por você: vê a tela, clica, digita e navega entre os programas, recebendo as
        instruções por voz ou por texto. A novidade chama atenção pela velocidade, mas por enquanto está restrita a
        poucos planos e só ao Mac. Abaixo eu explico o que foi anunciado e o que isso significa, na prática, para quem
        tem uma pequena ou média empresa.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Segundo o <Ext href={OPENAI_SKYDIVE}>anúncio oficial da OpenAI</Ext>, o Skydive é uma nova forma de usar o
        computador que transforma pedidos em ações. A grande diferença em relação ao recurso de uso do computador que já
        existia no ChatGPT está no jeito de “enxergar” a tela: antes, o modelo pedia uma captura de tela, agia e pedia
        outra. Agora, ele recebe um vídeo contínuo da área de trabalho, inclusive enquanto executa as ações.
      </p>
      <Table
        caption="Principais pontos do anúncio (OpenAI, 14/12/2026)"
        head={["Ponto", "O que a OpenAI informou"]}
        rows={[
          ["Onde funciona", "App do ChatGPT para macOS; a versão para Windows foi prometida para breve, sem data"],
          ["Quem tem acesso", "Assinantes Pro fora do Espaço Econômico Europeu, Reino Unido e Suíça, e assinantes Business Premium no mundo todo"],
          ["Velocidade", "Mais de 10 vezes mais rápido que o recurso anterior; em um teste padrão, tarefas caíram de cerca de 11 para cerca de 2 minutos"],
          ["Limite de uso", "Consome os limites do plano; a OpenAI estima, por exemplo, 5 horas por semana no Business Premium"],
          ["Controle", "Botão de parar, tecla Esc duas vezes, e o mouse do usuário tem prioridade sobre o da IA"],
          ["Ações sensíveis", "Pausa de alguns segundos para revisão antes de, por exemplo, enviar uma mensagem ou apagar arquivos de vez"],
        ]}
      />
      <p>
        A cobertura do <Ext href={TECHCRUNCH}>TechCrunch</Ext> acrescenta que, na demonstração, o Skydive escreveu um
        e-mail e desenhou um diagrama, e cita os planos de US$ 100 por mês (cerca de 5 horas semanais de uso) e de US$ 500
        por mês (cerca de 25 horas). A própria equipe da OpenAI admitiu à reportagem que o recurso consome muito
        processamento.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        No dia a dia de uma empresa brasileira, quase nada muda agora. O recurso é pago em planos caros, cobrados em
        dólar, e funciona só no Mac. Mesmo assim, vale entender a direção, porque ela afeta como o seu negócio vai ser
        operado e encontrado nos próximos anos.
      </p>
      <ul>
        <li>
          <strong>Tarefas repetitivas de tela tendem a ser delegadas.</strong> Copiar dados de um sistema para outro,
          preencher cadastros e montar relatórios são exatamente o tipo de trabalho que uma IA operando o computador faz
          bem. Para uma empresa pequena, isso pode significar ganhar horas da equipe, quando o custo cair.
        </li>
        <li>
          <strong>Integração direta ainda é melhor.</strong> Na minha experiência, quando dois sistemas conversam por
          integração (por exemplo, o site mandando o pedido direto para o sistema de gestão), o resultado é mais barato e
          mais confiável do que qualquer IA clicando na tela. A própria OpenAI reconhece que sites lentos limitam a
          velocidade do Skydive.
        </li>
        <li>
          <strong>Segurança e LGPD continuam sendo sua responsabilidade.</strong> Uma IA que enxerga a tela inteira
          enxerga também dados de clientes. A OpenAI diz que não guarda imagens, vídeo da tela ou áudio, mas pode reter
          transcrições, um resumo da tela e o registro de ações quando os filtros de segurança acusam algo. Antes de
          liberar esse tipo de ferramenta para a equipe, defina o que pode e o que não pode ficar aberto.
        </li>
      </ul>
      <Note title="Sem exagero">
        <p>
          O Skydive não substitui um funcionário nem um sistema bem feito. Ele é um assistente rápido para tarefas que
          alguém já sabe fazer. Se o processo da empresa é confuso, a IA só vai repetir a confusão mais rápido.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Liste as tarefas de tela mais repetitivas</strong> da sua equipe e quanto tempo elas tomam por semana.
          Essa lista mostra onde automação (com ou sem IA) se paga.
        </li>
        <li>
          <strong>Veja se essas tarefas podem ser resolvidas com integração</strong> entre sistemas, que costuma ser a
          solução definitiva. Explico quando vale ter algo próprio no guia sobre{" "}
          <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>.
        </li>
        <li>
          <strong>Crie uma regra simples de uso de IA</strong> com dados de clientes. O guia sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">ChatGPT na empresa e LGPD</Link> ajuda a montar.
        </li>
        <li>
          <strong>Espere a versão para Windows e preços menores</strong> antes de investir, se a empresa não usa Mac ou
          não tem plano Pro ou Business Premium.
        </li>
      </ol>
      <p>
        Se quiser automatizar processos da empresa com integração e IA, do jeito certo para o seu tamanho, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "openai-skydive-chatgpt-controla-computador",
  title: "OpenAI lança o Skydive, modo em que o ChatGPT usa o computador por você em tempo real",
  seoTitle: "Skydive: ChatGPT agora controla o computador por voz",
  description:
    "A OpenAI lançou em 14/12/2026 o Skydive, que deixa o ChatGPT operar o Mac por voz ou texto. Veja quem tem acesso, os limites e o que muda para a sua empresa.",
  keyword: "OpenAI Skydive",
  category: "Notícias",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 4,
  answer:
    "Em 14 de dezembro de 2026, a OpenAI lançou o Skydive, um modo do ChatGPT para Mac que vê a tela em vídeo contínuo e clica, digita e navega pelos programas a partir de pedidos por voz ou texto. Segundo a OpenAI, ele é mais de 10 vezes mais rápido que o recurso anterior de uso do computador. Por enquanto, está disponível só para assinantes Pro (fora da Europa, Reino Unido e Suíça) e Business Premium.",
  faq: [
    {
      question: "O Skydive funciona no Windows?",
      answer:
        "Ainda não. A OpenAI lançou o recurso no app do ChatGPT para macOS e disse que a versão para Windows chega em breve, sem informar data.",
    },
    {
      question: "Quem pode usar o Skydive no Brasil?",
      answer:
        "Assinantes do ChatGPT Pro e do Business Premium. A restrição regional do plano Pro vale para o Espaço Econômico Europeu, Reino Unido e Suíça, não para o Brasil.",
    },
    {
      question: "A IA pode enviar mensagens ou apagar arquivos sozinha?",
      answer:
        "Segundo a OpenAI, antes de ações sensíveis, como enviar uma mensagem ou apagar arquivos de forma definitiva, o Skydive pausa por alguns segundos para o usuário revisar. O usuário também pode parar a qualquer momento.",
    },
  ],
  sources: [
    { title: "Meet Skydive", publisher: "OpenAI", url: OPENAI_SKYDIVE, date: "14/12/2026" },
    {
      title: "OpenAI's Skydive offers high-speed voice-controlled computer use",
      publisher: "TechCrunch",
      url: TECHCRUNCH,
      date: "14/12/2026",
    },
  ],
  cta: "site",
  related: ["chatgpt-na-empresa-dados-de-clientes-lgpd", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
