import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GBP_LINKS = "https://support.google.com/business/answer/6218037?hl=pt-BR";
const GBP_PROVEDOR = "https://support.google.com/business/answer/7475773?hl=pt-BR";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";

function Content() {
  return (
    <>
      <p>
        Clínica, salão, barbearia, estúdio de pilates, oficina, escritório de advocacia: quase todo negócio que vive de
        horário marcado ainda agenda pelo WhatsApp, com alguém trocando mensagens até achar um horário livre. Um sistema
        de agendamento online resolve isso, mas existe muita opção, de aplicativo pronto a sistema sob medida. Neste
        guia eu explico o que o sistema precisa ter, como ligar ele ao Google e quando vale fazer um próprio.
      </p>

      <h2>O que um sistema de agendamento online precisa ter?</h2>
      <p>Independente de ser pronto ou sob medida, eu confiro estes pontos antes de indicar qualquer opção:</p>
      <Table
        head={["Recurso", "Por que importa"]}
        rows={[
          ["Agenda por profissional e por serviço", "Cada serviço tem duração diferente, e cada profissional tem sua própria agenda"],
          ["Link público para o cliente marcar sozinho", "É esse link que vai no Instagram, no site, no WhatsApp e no Google"],
          ["Confirmação e lembrete automático", "Ajuda a reduzir faltas sem ninguém da equipe precisar ligar"],
          ["Bloqueio de horários e intervalos", "Evita encaixe em horário de almoço, folga ou feriado"],
          ["Regra de cancelamento e remarcação", "O cliente remarca sozinho dentro do prazo que você definir"],
          ["Cadastro do cliente com histórico", "Facilita o atendimento e o retorno"],
          ["Exportação dos dados", "Se um dia você trocar de sistema, os dados são da sua empresa"],
        ]}
      />

      <h2>Dá para o cliente agendar direto pelo Google?</h2>
      <p>
        Dá. Segundo a <Ext href={GBP_LINKS}>Ajuda do Perfil da Empresa no Google</Ext>, você pode adicionar ao perfil
        links que ajudam o cliente a agendar um horário, fazer reservas, pedir comida ou fazer compras, com até 10 links
        por categoria. É possível marcar um deles como “Preferido pela empresa”. A mesma página informa que alguns links
        de agendamento podem ser adicionados automaticamente por parceiros terceirizados.
      </p>
      <p>
        Há dois caminhos, de acordo com a página sobre{" "}
        <Ext href={GBP_PROVEDOR}>agendamentos por meio de um provedor</Ext>:
      </p>
      <Table
        head={["Caminho", "Como funciona", "Ponto de atenção"]}
        rows={[
          [
            "Provedor integrado ao Google (Reserve com o Google)",
            "O cliente agenda sem sair do Google; o provedor aparece no perfil em até uma semana",
            "O Google avisa que o provedor pode cobrar pelo serviço",
          ],
          [
            "Link próprio",
            "Você cola no perfil o link do seu sistema de agendamento",
            "Segundo o Google, links personalizados não têm dados de desempenho no perfil",
          ],
        ]}
      />
      <p>
        Se você ainda não tem o perfil bem configurado, comece pelo guia de{" "}
        <Link href="/blog/como-colocar-empresa-no-google-maps">como colocar a empresa no Google Maps</Link>.
      </p>

      <h2>Sistema pronto ou sob medida?</h2>
      <p>Na maioria dos casos, um sistema pronto resolve. O sob medida passa a fazer sentido quando:</p>
      <ul>
        <li>O agendamento precisa conversar com outra coisa que só a sua empresa tem, como planos, pacotes ou créditos.</li>
        <li>Você paga mensalidade por profissional e a equipe cresceu a ponto de o custo pesar.</li>
        <li>A regra de negócio é específica, como salas, equipamentos ou turmas com limite de vagas.</li>
        <li>O agendamento faz parte de um produto maior, como um aplicativo da sua marca.</li>
      </ul>
      <p>
        Um exemplo é o <strong>Gym Turbo</strong>, projeto de academia digital da Espindola Studio: quando o serviço
        digital é o próprio produto, faz sentido o sistema ser pensado para ele. Para comparar com calma, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>.
      </p>

      <h2>E os dados dos clientes?</h2>
      <p>
        Um sistema de agendamento guarda nome, telefone e, muitas vezes, informações de saúde. Pela{" "}
        <Ext href={LGPD}>LGPD</Ext>, dados de saúde são dados pessoais sensíveis (art. 5º, II), e a lei pede que o
        tratamento use o mínimo necessário e tenha medidas de segurança (art. 6º). Na prática:
      </p>
      <ol>
        <li>Peça no agendamento só o que é preciso para marcar o horário.</li>
        <li>Dê acesso ao sistema com login individual para cada pessoa da equipe.</li>
        <li>Confira em que país e por quem os dados ficam armazenados, se o sistema for de terceiros.</li>
        <li>Deixe claro na política de privacidade do site como os dados do agendamento são usados.</li>
      </ol>
      <Note title="Comece pequeno">
        <p>
          O melhor sistema é o que a equipe realmente usa. Teste uma ferramenta pronta por um mês com um profissional
          só, coloque o link no Google e no Instagram e veja quantos clientes marcam sozinhos antes de investir em algo
          maior.
        </p>
      </Note>
      <p>
        Se o seu negócio já passou desse ponto e precisa de um sistema próprio, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "sistema-de-agendamento-online",
  title: "Sistema de agendamento online: o que precisa ter e como ligar ao Google",
  seoTitle: "Sistema de agendamento online para empresas: guia prático",
  description:
    "O que um sistema de agendamento online precisa ter, como colocar o botão de agendar no Perfil da Empresa no Google e quando vale fazer um sistema sob medida.",
  keyword: "sistema de agendamento online",
  category: "Sistemas",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 6,
  answer:
    "Um bom sistema de agendamento online precisa ter agenda por profissional e serviço, link público para o cliente marcar sozinho, lembretes automáticos e exportação dos dados. Ele pode ser ligado ao Perfil da Empresa no Google por um provedor integrado ou por um link próprio. Na maioria dos casos um sistema pronto resolve; o sob medida vale quando a regra de negócio é específica.",
  faq: [
    {
      question: "Como colocar um botão de agendamento no Google?",
      answer:
        "No Perfil da Empresa no Google, adicione o link do seu sistema de agendamento ou ative um provedor integrado. O Google permite até 10 links por categoria e marcar um como preferido.",
    },
    {
      question: "O agendamento pelo Google é pago?",
      answer:
        "O Google avisa que o provedor de agendamento pode cobrar pelo serviço. Confira o preço diretamente com o provedor escolhido.",
    },
    {
      question: "Quando vale um sistema de agendamento sob medida?",
      answer:
        "Quando o agendamento precisa se integrar a planos, pacotes, salas ou a um aplicativo da sua marca, ou quando a mensalidade por profissional do sistema pronto ficou cara demais.",
    },
  ],
  sources: [
    { title: "Gerenciar seus links de empresas locais", publisher: "Ajuda do Perfil da Empresa no Google", url: GBP_LINKS },
    { title: "Set up bookings through a provider", publisher: "Ajuda do Perfil da Empresa no Google", url: GBP_PROVEDOR },
    { title: "Lei nº 13.709, de 14 de agosto de 2018 (LGPD)", publisher: "Planalto", url: LGPD },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "como-colocar-empresa-no-google-maps"],
  Content,
};
