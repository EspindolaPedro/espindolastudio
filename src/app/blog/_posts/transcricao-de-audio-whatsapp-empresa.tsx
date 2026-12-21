import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FAQ = "https://faq.whatsapp.com/241617298315321/?cms_platform=android&locale=pt_BR";
const BLOG = "https://blog.whatsapp.com/introducing-voice-message-transcripts";

function Content() {
  return (
    <>
      <p>
        Cliente que manda áudio de três minutos para perguntar o preço é rotina em qualquer empresa que atende pelo
        WhatsApp. No meio de uma reunião ou no balcão cheio, ouvir cada áudio atrasa o atendimento. O próprio WhatsApp
        tem um recurso de inteligência artificial que transforma o áudio em texto, de graça, e funciona em português.
        Neste guia eu mostro como ativar, como usar no dia a dia da empresa e quais cuidados ter.
      </p>

      <h2>O que é a transcrição de mensagens de voz do WhatsApp?</h2>
      <p>
        É um recurso que gera uma versão escrita das mensagens de voz que você recebe. Segundo a{" "}
        <Ext href={FAQ}>Central de Ajuda do WhatsApp</Ext>, quem recebe o áudio pode gerar a transcrição, e ela não é
        exibida para quem enviou. O cliente não fica sabendo que você leu em vez de ouvir.
      </p>
      <p>
        As transcrições são geradas no próprio aparelho. O WhatsApp informa que, nas conversas protegidas por
        criptografia de ponta a ponta, ninguém fora da conversa, nem o WhatsApp, consegue ouvir os áudios ou ver as
        transcrições. No momento, o recurso funciona em inglês, português, espanhol e russo.
      </p>

      <h2>Como ativar a transcrição de áudio?</h2>
      <p>O recurso vem desativado. No Android, o caminho indicado pelo WhatsApp é:</p>
      <ol>
        <li>Toque em Configurações.</li>
        <li>Toque em Conversas.</li>
        <li>Ative a opção “Transcrição de mensagens de voz”.</li>
        <li>Toque em “Escolher idioma” e selecione português.</li>
        <li>Toque em “Configurar agora” ou espere uma rede Wi-Fi.</li>
      </ol>
      <p>
        Depois, para transcrever, toque e segure a mensagem de voz e escolha “Transcrever”. Pode levar alguns instantes.
        O WhatsApp avisa que o recurso foi lançado só em alguns aparelhos; se não aparecer para você, mantenha o
        aplicativo atualizado. Quando o recurso foi anunciado, o{" "}
        <Ext href={BLOG}>blog do WhatsApp</Ext> informou que a liberação seria gradual.
      </p>

      <h2>Como usar isso no atendimento da empresa?</h2>
      <Table
        caption="Usos práticos para quem atende pelo WhatsApp"
        head={["Situação", "Como a transcrição ajuda"]}
        rows={[
          ["Áudio longo com pedido ou orçamento", "Ler em segundos e copiar os itens para o sistema ou planilha"],
          ["Atendimento em ambiente barulhento", "Responder sem precisar de fone ou de silêncio"],
          ["Vários áudios acumulados", "Passar o olho em todos e priorizar o que é urgente"],
          ["Cliente com informação importante (endereço, horário)", "Conferir por escrito e evitar erro de entendimento"],
        ]}
      />
      <Note title="A transcrição pode errar">
        <p>
          O próprio WhatsApp avisa que as transcrições podem ter erros. Nomes, valores, endereços e números de pedido
          merecem uma conferida no áudio antes de você confirmar com o cliente.
        </p>
      </Note>

      <h2>Quais cuidados ter com a privacidade?</h2>
      <p>
        A Central de Ajuda faz uma ressalva importante para empresas: conversas com contas do WhatsApp Business
        conectadas a outros apps por um serviço seguro da Meta não são consideradas protegidas por criptografia de ponta a
        ponta, e isso inclui as mensagens de voz. Mesmo assim, a transcrição continua sendo feita no aparelho. Contas do
        aplicativo Business que não estão conectadas a outros apps seguem com criptografia de ponta a ponta.
      </p>
      <p>
        Se você copia o conteúdo dos áudios para outras ferramentas, como planilhas ou IAs, lembre que são dados de
        clientes. Veja o guia sobre{" "}
        <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">ChatGPT, dados de clientes e LGPD</Link>.
      </p>
      <p>
        A transcrição resolve o áudio. Para responder perguntas repetidas sem ninguém digitar, o próximo passo são as{" "}
        <Link href="/blog/mensagens-automaticas-whatsapp-business">mensagens automáticas do WhatsApp Business</Link> ou
        um <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>. Se quiser montar
        isso integrado ao seu site, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "transcricao-de-audio-whatsapp-empresa",
  title: "Transcrição de áudio no WhatsApp: como ler os áudios dos clientes em vez de ouvir",
  seoTitle: "Transcrição de áudio no WhatsApp: como ativar",
  description:
    "Como ativar a transcrição de mensagens de voz do WhatsApp em português, usar no atendimento da empresa e os cuidados com erros e privacidade.",
  keyword: "transcrição de áudio WhatsApp",
  category: "IA e automação",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 4,
  answer:
    "O WhatsApp tem um recurso gratuito que transforma mensagens de voz em texto, gerado no próprio aparelho e disponível em português. Para ativar, vá em Configurações, Conversas, ative a Transcrição de mensagens de voz e escolha o idioma; depois toque e segure o áudio e escolha Transcrever.",
  faq: [
    {
      question: "O cliente fica sabendo que transcrevi o áudio?",
      answer: "Não. Segundo a Central de Ajuda do WhatsApp, a transcrição não é exibida para a pessoa que enviou a mensagem de voz.",
    },
    {
      question: "A transcrição funciona em português?",
      answer: "Sim. No momento, o WhatsApp informa que as transcrições estão disponíveis em inglês, português, espanhol e russo.",
    },
    {
      question: "Por que a opção não aparece no meu celular?",
      answer:
        "O WhatsApp informa que o recurso foi lançado apenas em alguns aparelhos. A orientação é manter o aplicativo atualizado para receber o recurso quando ele estiver disponível.",
    },
  ],
  sources: [
    { title: "Como ativar ou desativar a transcrição de mensagens de voz", publisher: "WhatsApp", url: FAQ },
    { title: "Introducing voice message transcripts", publisher: "WhatsApp", url: BLOG, date: "21/11/2024" },
  ],
  cta: "site",
  related: ["mensagens-automaticas-whatsapp-business", "atendimento-com-ia-no-whatsapp", "chatgpt-na-empresa-dados-de-clientes-lgpd"],
  Content,
};
