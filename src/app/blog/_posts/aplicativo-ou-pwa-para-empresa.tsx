import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const APPLE = "https://developer.apple.com/programs/";
const PLAY = "https://support.google.com/googleplay/android-developer/answer/6112435?hl=pt-BR";
const PWA = "https://web.dev/articles/what-are-pwas";
const PWA_HUB = "https://web.dev/explore/progressive-web-apps";

function Content() {
  return (
    <>
      <p>
        “Quero um aplicativo para a minha empresa” é um pedido comum, de academia, restaurante, clínica e loja. Antes de
        pensar em App Store e Play Store, vale saber que existe um caminho mais simples para muitos casos: o PWA, um
        sistema web que se instala no celular como se fosse um app. Neste guia eu comparo as duas opções, mostro os
        custos de publicação nas lojas e digo quando cada uma faz sentido.
      </p>

      <h2>O que é um PWA?</h2>
      <p>
        PWA quer dizer Progressive Web App. Segundo o <Ext href={PWA}>guia do web.dev, mantido pelo Google</Ext>, são
        aplicações web construídas com recursos modernos do navegador que oferecem uma experiência de aplicativo e
        alcançam qualquer pessoa, em qualquer aparelho, com um único código. Depois de instalado, o PWA abre pela tela
        inicial do celular ou pela barra de tarefas do computador, como os outros apps, e pode ser feito para carregar
        rápido mesmo com internet ruim ou sem conexão.
      </p>

      <h2>Quanto custa publicar um app nas lojas?</h2>
      <p>
        Além do desenvolvimento, as lojas de aplicativos cobram para você publicar. Os valores abaixo estão nas páginas
        oficiais, em dólar:
      </p>
      <Table
        caption="Custos de conta de desenvolvedor nas lojas (páginas oficiais)"
        head={["Loja", "Custo informado", "Observação"]}
        rows={[
          ["App Store (Apple)", "US$ 99 por ano", "Inscrição como pessoa física ou organização no Apple Developer Program"],
          ["Google Play", "US$ 25, pagamento único", "Precisa ter pelo menos 18 anos; contas pessoais têm exigências de teste antes de publicar"],
          ["PWA", "Sem taxa de loja", "Fica no seu domínio; você paga só a hospedagem do sistema"],
        ]}
      />
      <p>
        Fontes: <Ext href={APPLE}>Apple Developer Program</Ext> e{" "}
        <Ext href={PLAY}>Começar a usar o Play Console</Ext>. O Google Play também pode pedir verificação de identidade
        com documento e cartão de crédito no nome do titular.
      </p>

      <h2>App nativo ou PWA: qual escolher?</h2>
      <Table
        caption="Comparação prática para pequenas e médias empresas"
        head={["Situação", "Caminho que eu costumo indicar"]}
        rows={[
          ["Cardápio, agendamento, área do cliente, pedidos", "PWA ou sistema web responsivo"],
          ["Ferramenta interna da equipe (estoque, comandas, check-in)", "PWA, com instalação no celular da equipe"],
          ["Precisa estar na App Store por imagem de marca", "App nativo ou híbrido"],
          ["Uso pesado de recursos do aparelho, como Bluetooth ou sensores", "App nativo, depois de confirmar o que o navegador suporta"],
          ["Orçamento curto e necessidade de validar a ideia", "PWA primeiro; app nas lojas depois, se fizer sentido"],
        ]}
      />
      <Note title="O que eu pergunto antes de orçar">
        <p>
          Quantas pessoas vão usar? Elas vão procurar o app na loja ou vão chegar por um link no WhatsApp e no Instagram?
          Se o cliente chega por link, o PWA costuma resolver com menos custo e sem depender da aprovação das lojas.
        </p>
      </Note>

      <h2>Quais as limitações do PWA?</h2>
      <ul>
        <li>Ele não aparece sozinho na busca da App Store, então a divulgação depende de você.</li>
        <li>
          Alguns recursos do aparelho variam de navegador para navegador. O{" "}
          <Ext href={PWA_HUB}>material do web.dev sobre PWA</Ext> traz guias sobre o que é preciso para ser instalável e
          como lidar com o uso sem internet.
        </li>
        <li>A instalação no celular depende de o usuário aceitar adicionar o app à tela inicial.</li>
      </ul>
      <p>
        Na Espindola Studio eu desenvolvo sistemas como o Menu Agora, de gestão de cardápios, e o Gym Turbo, de academia
        digital. Antes de escolher entre web e loja de apps, o ponto de partida é entender como o cliente final vai chegar
        até a ferramenta. Se a dúvida é mais ampla, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>. E se quiser
        conversar sobre o seu projeto, <Link href="/">fale com a Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "aplicativo-ou-pwa-para-empresa",
  title: "Aplicativo para empresa: app nas lojas ou PWA? Custos e quando vale cada um",
  seoTitle: "App ou PWA para empresa: custos e qual escolher",
  description:
    "Publicar na App Store custa US$ 99 por ano e no Google Play US$ 25 uma vez. Veja o que é PWA, quando ele substitui um app e quando vale ir para as lojas.",
  keyword: "aplicativo para empresa PWA",
  category: "Sistemas",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "Para muitas pequenas empresas, um PWA resolve: é um sistema web que se instala no celular como app, funciona em qualquer aparelho com um único código e não paga taxa de loja. Publicar nas lojas tem custo extra: US$ 99 por ano no Apple Developer Program e US$ 25 de taxa única no Google Play, além do desenvolvimento. App nativo vale quando estar na loja ou usar recursos específicos do aparelho é essencial.",
  faq: [
    {
      question: "Quanto custa colocar um app na App Store?",
      answer: "A Apple cobra US$ 99 por ano pelo Apple Developer Program, segundo a página oficial do programa.",
    },
    {
      question: "E no Google Play?",
      answer: "O Google cobra uma taxa única de US$ 25 para criar a conta de desenvolvedor no Play Console.",
    },
    {
      question: "PWA funciona sem internet?",
      answer:
        "Pode funcionar. O web.dev, do Google, explica que PWAs podem ser feitos para carregar rápido mesmo com rede ruim ou sem conexão, mas isso depende de como o sistema foi desenvolvido.",
    },
  ],
  sources: [
    { title: "Apple Developer Program", publisher: "Apple", url: APPLE },
    { title: "Começar a usar o Play Console", publisher: "Google Play", url: PLAY },
    { title: "What are Progressive Web Apps?", publisher: "web.dev (Google)", url: PWA, date: "06/01/2020" },
    { title: "Progressive Web Apps", publisher: "web.dev (Google)", url: PWA_HUB },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "sistema-de-agendamento-online"],
  Content,
};
