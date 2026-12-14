import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const STATUS_HOME = "https://metastatus.com/";
const STATUS_ADS = "https://metastatus.com/ads-manager";
const STATUS_WA = "https://metastatus.com/whatsapp-business-api";

function Content() {
  return (
    <>
      <p>
        Quem tentou mexer em campanha na madrugada deste domingo para segunda pode ter dado de cara com erro. O painel
        oficial de status da Meta registrou instabilidade no Gerenciador de Anúncios e na API do WhatsApp Business entre
        a noite de 13 e a madrugada de 14 de dezembro de 2026. Tudo foi resolvido em poucas horas, segundo a própria Meta,
        mas o episódio é um bom lembrete de quanto uma pequena empresa depende dessas ferramentas. Abaixo eu explico o que
        aconteceu e o que conferir hoje.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Os horários abaixo estão no fuso GMT-4, o mesmo de Campo Grande (MS), exatamente como aparecem no{" "}
        <Ext href={STATUS_HOME}>Meta Status</Ext>, a página em que a Meta informa falhas dos seus produtos para empresas.
      </p>
      <Table
        head={["Produto", "Início", "Resolvido", "O que a Meta informou"]}
        rows={[
          ["Gerenciador de Anúncios: criação e edição", "13/12, 23h50", "14/12, 3h19", "Alguns anunciantes com dificuldade para criar ou editar anúncios"],
          ["Gerenciador de Anúncios: relatórios", "13/12, 23h50", "14/12, 2h54", "Problemas para acessar ou ver os relatórios dos anúncios"],
          ["Gerenciador de Anúncios: entrega", "Sem registro", "Sem registro", "Aparece como “No known issues” (sem problemas conhecidos)"],
          ["WhatsApp Business: Cloud API", "14/12, 1h24", "14/12, 3h07", "Alta instabilidade no envio de mensagens pela API"],
        ]}
      />
      <p>
        As informações do Gerenciador de Anúncios estão na <Ext href={STATUS_ADS}>página de status do Ads Manager</Ext>,
        e as do WhatsApp na <Ext href={STATUS_WA}>página de status da WhatsApp Business Platform</Ext>. Nesta última,
        outros serviços ligados à API, como a Marketing Messages API, a coexistência entre app e API e a plataforma do
        Meta Business Agent, também aparecem marcados como resolvidos. Na atualização das 10h49 de 14 de dezembro, a
        página inicial do Meta Status mostrava ainda o Meta Audience Network com “High disruptions” (alta
        instabilidade) e o restante sem problemas conhecidos ou resolvido.
      </p>
      <p>
        A Meta não informou a causa no painel. Nas mensagens de encerramento, a empresa disse que os serviços foram
        restaurados e pediu desculpas pelo transtorno.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        Pelo que a Meta publicou, o ponto mais importante é este: a entrega dos anúncios não aparece como afetada. O
        problema foi para criar, editar e ver relatórios. Ou seja, campanhas que já estavam rodando, em tese, seguiram
        rodando. O que pode ter acontecido é você não conseguir pausar, ajustar verba ou conferir números durante a
        madrugada.
      </p>
      <p>Onde eu vejo risco real para pequenas e médias empresas:</p>
      <ul>
        <li>
          <strong>Alterações que não foram salvas:</strong> se alguém da equipe tentou editar anúncio naquele horário, a
          mudança pode não ter sido gravada.
        </li>
        <li>
          <strong>Relatórios do dia 13 e 14:</strong> vale conferir se os números de ontem estão completos antes de tomar
          decisão de verba.
        </li>
        <li>
          <strong>Mensagens automáticas pelo WhatsApp:</strong> quem usa a API, por exemplo com chatbot, confirmação de
          pedido ou lembrete de agendamento, pode ter tido mensagens que não saíram entre 1h24 e 3h07.
        </li>
        <li>
          <strong>Quem usa só o app WhatsApp Business no celular:</strong> o painel fala da API, não do aplicativo. Para
          a maioria dos pequenos negócios que atendem pelo app, o painel não indica impacto.
        </li>
      </ul>
      <Note title="Minha opinião">
        <p>
          Falha de algumas horas na madrugada é chata, mas não é motivo para pânico nem para mexer em campanha que está
          funcionando. O erro comum depois de uma instabilidade é pausar, duplicar ou mudar verba por impulso, e isso
          sim atrapalha o aprendizado do algoritmo. Confira, corrija o que não salvou e siga o plano.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Abra o Gerenciador de Anúncios</strong> e confira se as últimas alterações (verba, público, criativo)
          estão como você deixou. Refaça o que não foi salvo.
        </li>
        <li>
          <strong>Compare o investimento de 13 e 14 de dezembro</strong> com os dias anteriores. Se algo parecer fora
          do normal, espere a atualização completa dos relatórios antes de agir.
        </li>
        <li>
          <strong>Se usa a API do WhatsApp:</strong> peça ao fornecedor do chatbot ou do sistema a lista de mensagens
          com erro no período e reenvie as que forem importantes, como confirmações de pedido.
        </li>
        <li>
          <strong>Salve o endereço do <Ext href={STATUS_HOME}>Meta Status</Ext></strong> nos favoritos. Da próxima vez
          que algo estranho acontecer, olhe lá antes de mexer na campanha.
        </li>
        <li>
          <strong>Tenha um canal alternativo:</strong> um formulário no site ou um telefone visível evita perder cliente
          quando uma plataforma fica instável.
        </li>
      </ol>
      <p>
        Se você quer alguém acompanhando as campanhas e reagindo com calma a esse tipo de coisa, veja como funciona a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>. E, se usa anúncios que levam para
        o WhatsApp, o guia de <Link href="/blog/anuncio-clique-para-whatsapp-meta-ads">anúncio de clique para o WhatsApp</Link>{" "}
        ajuda a montar a campanha do jeito certo.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "instabilidade-meta-ads-whatsapp-api-dezembro",
  title: "Gerenciador de Anúncios e API do WhatsApp ficaram instáveis na madrugada de 14/12: o que a Meta informou",
  seoTitle: "Instabilidade no Meta Ads e WhatsApp API em 14/12/2026",
  description:
    "O Meta Status registrou falhas no Gerenciador de Anúncios e na API do WhatsApp Business na madrugada de 14/12/2026. Veja horários, o que foi afetado e o que conferir.",
  keyword: "instabilidade Meta Ads",
  category: "Notícias",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 4,
  answer:
    "Entre 23h50 de 13 de dezembro e 3h19 de 14 de dezembro de 2026 (horário de Campo Grande), o Meta Status registrou falhas para criar, editar e ver relatórios no Gerenciador de Anúncios, e de 1h24 a 3h07 alta instabilidade no envio de mensagens pela API do WhatsApp Business. A entrega dos anúncios não aparece como afetada, e a Meta informou que os serviços foram restaurados.",
  faq: [
    {
      question: "Meus anúncios pararam de rodar durante a falha?",
      answer:
        "Segundo o Meta Status, a entrega dos anúncios não teve problema registrado. As falhas foram na criação, edição e nos relatórios do Gerenciador de Anúncios.",
    },
    {
      question: "O WhatsApp Business do celular caiu também?",
      answer:
        "O painel da Meta registrou a falha na Cloud API do WhatsApp Business, usada por chatbots e sistemas. Ele não traz informação sobre o aplicativo WhatsApp Business do celular.",
    },
    {
      question: "Como saber se a Meta está com problema agora?",
      answer:
        "Consulte o site metastatus.com, onde a Meta informa em tempo real falhas do Gerenciador de Anúncios, da API do WhatsApp e de outros produtos para empresas.",
    },
  ],
  sources: [
    { title: "Facebook Ads Manager Status", publisher: "Meta Status", url: STATUS_ADS, date: "14/12/2026" },
    { title: "WhatsApp Business Platform Status", publisher: "Meta Status", url: STATUS_WA, date: "14/12/2026" },
    { title: "Status and outages of Meta business products", publisher: "Meta Status", url: STATUS_HOME, date: "14/12/2026" },
  ],
  cta: "trafego",
  related: ["anuncio-clique-para-whatsapp-meta-ads", "atendimento-com-ia-no-whatsapp"],
  Content,
};
