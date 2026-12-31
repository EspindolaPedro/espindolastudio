import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const MEET = "https://support.google.com/meet/answer/14754931?hl=pt-BR&co=GENIE.Platform%3DDesktop";

function Content() {
  return (
    <>
      <p>
        A reunião durou uma hora, todo mundo concordou e, na semana seguinte, cada um lembra de uma coisa. A IA já consegue
        escrever a ata sozinha, em português. O recurso do Google Meet se chama “Anota pra Mim” e exige alguns cuidados.
      </p>

      <h2>O que a IA entrega depois da reunião?</h2>
      <p>
        Segundo a <Ext href={MEET}>ajuda do Google Meet</Ext>, o Gemini cria um documento no Google Docs logo após o término. Ele
        traz:
      </p>
      <ul>
        <li>um resumo dos principais assuntos;</li>
        <li>as próximas etapas, com as tarefas combinadas;</li>
        <li>os detalhes da conversa, em uma versão mais longa.</li>
      </ul>
      <p>
        O arquivo fica no Google Drive de quem organizou, e o link vai para o e-mail e para o evento na agenda.
      </p>

      <h2>O que preciso ter para usar?</h2>
      <Table
        head={["Requisito", "O que diz o Google"]}
        rows={[
          ["Plano", "Edição do Google Workspace ou plano com IA do Google que inclua o recurso"],
          ["Quem precisa do plano", "O organizador da reunião"],
          ["Idioma", "Português do Brasil é aceito, um idioma por reunião"],
          ["Duração recomendada", "De 15 minutos a 8 horas"],
          ["Zoom e Teams", "Funciona pelo Chrome no computador, compartilhando a tela com áudio"],
          ["Reunião presencial", "Também funciona"],
        ]}
      />
      <p>
        Para comparar os planos, veja{" "}
        <Link href="/blog/google-workspace-com-gemini-para-empresas">Google Workspace com Gemini para empresas</Link>.
      </p>

      <h2>Como ativar?</h2>
      <ol>
        <li>Abra o Google Agenda no computador e edite o evento com o Meet.</li>
        <li>Entre em “Opções da videochamada” e depois em “Registros da reunião”.</li>
        <li>Marque “Anota pra Mim com o Gemini”.</li>
        <li>Se a reunião já começou, clique em “Anota pra Mim”, no canto superior direito.</li>
        <li>Nas configurações, escolha o idioma e quem vai receber a ata.</li>
      </ol>

      <h2>Quem recebe a ata?</h2>
      <p>
        Este é o ponto que mais merece atenção. O organizador escolhe entre todos os convidados, só os da empresa ou apenas
        organizadores. E “convidados” são todos os que estão no convite, não só quem apareceu.
      </p>
      <Note title="O erro mais fácil de cometer">
        <p>
          Você faz a reunião com o cliente, ele sai e a equipe continua conversando sobre preço e margem. Se a ata vai para todos
          os convidados, essa parte pode ir junto. Pare a anotação quando o cliente sair ou envie só para organizadores.
        </p>
      </Note>

      <h2>Preciso avisar o cliente?</h2>
      <p>
        O Google orienta avisar os participantes antes de ativar. O Meet também informa a todos que as anotações estão sendo
        feitas e mostra um ícone de lápis na tela. Nossa sugestão é ir além: avise no convite, diga no início e ofereça desligar.
        Em reunião presencial ou em outro aplicativo, não dependa do aviso automático.
      </p>
      <p>
        O próprio Google recomenda não incluir conversas confidenciais ou sensíveis no resumo. Isso vale para dados de saúde,
        problemas com funcionários e negociações. Veja também os{" "}
        <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">cuidados da LGPD ao usar IA com dados de clientes</Link>.
      </p>

      <h2>Posso confiar na ata?</h2>
      <p>
        Como rascunho, sim. O Google avisa que o resumo pode sair incompleto ou impreciso. Antes de encaminhar, confira:
      </p>
      <ul>
        <li>valores, prazos e quantidades;</li>
        <li>nomes de pessoas e de produtos;</li>
        <li>quem ficou responsável por cada tarefa;</li>
        <li>o que foi decidido e o que foi só uma ideia.</li>
      </ul>
      <p>
        Uma rotina simples resolve: uma pessoa revisa no mesmo dia, corrige e manda as tarefas no grupo da equipe. A ata não
        substitui contrato nem pedido assinado.
      </p>
      <p>
        Quer que essas tarefas entrem sozinhas no seu sistema? A <Link href="/">Espindola Studio</Link> cria automações e
        sistemas sob medida.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "ata-de-reuniao-com-ia-google-meet",
  title: "Ata de reunião com IA: como o Google Meet anota por você e quais cuidados tomar",
  seoTitle: "Ata de reunião com IA no Google Meet",
  description:
    "O Anota pra Mim do Google Meet cria a ata da reunião em português. Veja o que é preciso, como ativar, quem recebe e o que revisar antes de enviar.",
  keyword: "ata de reunião com IA",
  category: "IA e automação",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 4,
  answer:
    "Para gerar ata de reunião com IA no Google Meet, ative o “Anota pra Mim”, que cria resumo e próximas etapas em português e salva no Google Docs. O organizador precisa ter um plano do Google Workspace ou de IA do Google com o recurso. Avise os participantes, confira quem vai receber o documento e revise valores e prazos antes de encaminhar.",
  faq: [
    {
      question: "Funciona com Zoom e Microsoft Teams?",
      answer:
        "Sim, segundo o Google, usando o Chrome no computador e compartilhando a tela com áudio. O recurso não funciona dessa forma no Safari, no Firefox nem no Linux.",
    },
    {
      question: "O cliente precisa ter conta paga?",
      answer: "Não. Quem precisa ter o plano com o recurso é o organizador da reunião.",
    },
    {
      question: "Posso parar a anotação no meio?",
      answer:
        "Pode. As pessoas da organização anfitriã podem parar quando quiserem, a não ser que os controles do organizador estejam ativados. Nesse caso, só organizador e coorganizadores.",
    },
  ],
  sources: [{ title: "Recurso Anota pra Mim no Google Meet", publisher: "Ajuda do Google Meet", url: MEET }],
  cta: "site",
  related: [
    "google-workspace-com-gemini-para-empresas",
    "transcricao-de-audio-whatsapp-empresa",
    "chatgpt-na-empresa-dados-de-clientes-lgpd",
  ],
  Content,
};
