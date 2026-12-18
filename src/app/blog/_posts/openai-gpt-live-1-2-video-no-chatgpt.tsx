import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OPENAI = "https://openai.com/index/introducing-gpt-live-1-2/";
const PRICING = "https://chatgpt.com/pricing";

function Content() {
  return (
    <>
      <p>
        Nesta sexta-feira, 18 de dezembro de 2026, a OpenAI lançou o GPT-Live-1.2, o novo modelo de voz do ChatGPT. A
        novidade que mais interessa ao dono de empresa é o vídeo ao vivo: o ChatGPT passa a ouvir, falar e enxergar ao
        mesmo tempo, pela câmera do celular ou pelo compartilhamento de tela. Abaixo eu explico o que foi anunciado, o
        que isso muda no dia a dia de uma pequena empresa e quais cuidados tomar.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Segundo o <Ext href={OPENAI}>anúncio oficial da OpenAI</Ext>, o GPT-Live-1.2 é o modelo de voz mais inteligente e
        com fala mais natural da empresa até agora, com suporte nativo a vídeo em “full-duplex”. Na prática, isso quer
        dizer que a conversa flui nos dois sentidos ao mesmo tempo: você pode mostrar algo pela câmera, falar e ouvir a
        resposta sem esperar a sua vez.
      </p>
      <Table
        caption="O que a OpenAI informou no lançamento (18/12/2026)"
        head={["Ponto", "O que foi anunciado"]}
        rows={[
          ["Vídeo ao vivo e tela", "Disponíveis no ChatGPT para iOS e Android nos planos Plus, Pro, Business e Enterprise"],
          ["Modelo padrão", "GPT-Live-1.2 vira a voz padrão dos planos Plus, Pro, Business e Enterprise"],
          ["Planos Free e Go", "Recebem o GPT-Live-1.2 Quip como voz padrão"],
          ["Vozes", "15 vozes novas no ChatGPT, somando 41 em 11 idiomas"],
          ["Para desenvolvedores", "O modelo com vídeo também chegou à API da OpenAI"],
          ["Modo antigo", "Vídeo e tela deixam de usar o Advanced Voice, aposentado no começo de dezembro"],
        ]}
      />
      <p>
        A própria OpenAI listou limitações: o modelo pode perder movimentos rápidos, ler errado textos pequenos e dizer
        que você concluiu uma etapa que na verdade foi pulada. A empresa também informa que a câmera só fica ativa quando
        você liga o vídeo ao vivo. A página não traz lista de países nem preço específico para o recurso.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        Até aqui, para pedir ajuda ao ChatGPT você precisava descrever o problema por escrito ou mandar um print. Com
        vídeo e tela ao vivo, dá para mostrar e perguntar ao mesmo tempo. Vejo três usos práticos para pequenas empresas.
      </p>
      <ul>
        <li>
          <strong>Ajuda em ferramentas que você usa pouco.</strong> Compartilhar a tela do Gerenciador de Anúncios, do
          Google Ads ou do sistema de notas e perguntar “onde eu mudo isso?” tende a ser mais rápido do que procurar
          tutorial. Ainda assim, confira cada passo: a OpenAI admite que o modelo pode dar como feito algo que não foi.
        </li>
        <li>
          <strong>Treinamento de equipe.</strong> Um funcionário novo pode apontar a câmera para a maquininha, o estoque
          ou a vitrine e tirar dúvidas simples por voz. Não substitui o processo escrito da empresa, mas ajuda no começo.
        </li>
        <li>
          <strong>Atendimento por voz no futuro.</strong> Como o modelo chegou à API, empresas de software podem criar
          atendentes que conversam e enxergam. Para o pequeno negócio isso ainda depende de alguém desenvolver e integrar,
          então não é algo para ligar amanhã no WhatsApp.
        </li>
      </ul>
      <Note title="Cuidado com o que aparece na tela">
        <p>
          Ao compartilhar a tela, tudo o que está nela vai para a OpenAI: nome de cliente, CPF, pedido, conversa. Pela{" "}
          <Ext href={PRICING}>página de planos do ChatGPT</Ext>, nos planos Free, Go, Plus e Pro o conteúdo é usado para
          treinar os modelos, com opção de desligar. Feche abas e planilhas com dados de clientes antes de mostrar a tela.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Teste em uma tarefa sem dados sensíveis</strong>, como entender um relatório do Google Ads ou configurar
          uma etiqueta no WhatsApp Business, e veja se a ajuda economiza tempo de verdade.
        </li>
        <li>
          <strong>Defina uma regra simples para a equipe</strong>: nada de mostrar dados de clientes na câmera ou na tela.
          O guia sobre{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">ChatGPT, dados de clientes e LGPD</Link> ajuda a
          montar essa regra.
        </li>
        <li>
          <strong>Escolha o plano certo</strong> se mais pessoas forem usar. Comparei os planos no guia{" "}
          <Link href="/blog/chatgpt-business-para-empresas">ChatGPT para empresas: planos e preços</Link>.
        </li>
        <li>
          <strong>Não terceirize a decisão.</strong> Use a IA para achar o botão, não para decidir verba de anúncio ou
          estratégia. Se quiser alguém cuidando dos seus anúncios com método, conheça a{" "}
          <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
        </li>
      </ol>
    </>
  );
}

export const post: Post = {
  slug: "openai-gpt-live-1-2-video-no-chatgpt",
  title: "OpenAI lança o GPT-Live-1.2 e o ChatGPT passa a ver pela câmera e pela tela em tempo real",
  seoTitle: "GPT-Live-1.2: ChatGPT agora vê pela câmera ao vivo",
  description:
    "A OpenAI lançou em 18/12/2026 o GPT-Live-1.2, com vídeo ao vivo e compartilhamento de tela no ChatGPT. Veja o que muda para pequenas empresas e os cuidados.",
  keyword: "GPT-Live-1.2 ChatGPT vídeo",
  category: "Notícias",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 4,
  answer:
    "Em 18 de dezembro de 2026, a OpenAI lançou o GPT-Live-1.2, novo modelo de voz do ChatGPT que ouve, fala e enxerga ao mesmo tempo. Vídeo ao vivo e compartilhamento de tela estão disponíveis no ChatGPT para iOS e Android nos planos Plus, Pro, Business e Enterprise. A OpenAI avisa que o modelo ainda pode ler errado textos pequenos e perder movimentos rápidos.",
  faq: [
    {
      question: "O vídeo ao vivo do ChatGPT funciona no plano grátis?",
      answer:
        "Segundo a OpenAI, vídeo ao vivo e compartilhamento de tela estão disponíveis para os planos Plus, Pro, Business e Enterprise. Os planos Free e Go recebem o GPT-Live-1.2 Quip como voz padrão.",
    },
    {
      question: "Funciona no computador?",
      answer:
        "O anúncio cita vídeo ao vivo e compartilhamento de tela no ChatGPT para iOS e Android. A página não fala em versão para computador.",
    },
    {
      question: "É seguro mostrar a tela do sistema da empresa?",
      answer:
        "Só se não houver dados de clientes visíveis. Tudo o que aparece na tela é enviado à OpenAI, e nos planos individuais o conteúdo pode ser usado para treinar os modelos se você não desligar essa opção.",
    },
  ],
  sources: [
    { title: "Introducing GPT-Live-1.2 with full-duplex video", publisher: "OpenAI", url: OPENAI, date: "18/12/2026" },
    { title: "Planos e preços do ChatGPT", publisher: "OpenAI", url: PRICING },
  ],
  cta: "trafego",
  related: ["chatgpt-business-para-empresas", "chatgpt-na-empresa-dados-de-clientes-lgpd"],
  Content,
};
