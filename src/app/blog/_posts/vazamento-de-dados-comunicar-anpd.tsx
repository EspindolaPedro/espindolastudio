import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ANPD = "https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis";

function Content() {
  return (
    <>
      <p>
        Um funcionário clicou num link falso e a planilha de clientes foi parar na internet. O sistema da loja foi
        invadido. Um notebook com dados de pacientes foi roubado. Quando isso acontece, a primeira reação é tentar
        resolver em silêncio. Só que a LGPD tem regras e prazos para esse momento, e o prazo é curto. Neste guia eu
        explico, a partir das orientações da ANPD, quando é preciso comunicar e o que fazer nas primeiras horas.
      </p>

      <h2>Que tipo de incidente entra na regra da LGPD?</h2>
      <p>
        Pense em situações como vazamento de planilha, invasão do sistema, perda de um aparelho com cadastros ou
        dados enviados para a pessoa errada. Quando o caso envolve dados pessoais, entra a regra da LGPD. Segundo a{" "}
        <Ext href={ANPD}>página oficial da ANPD sobre comunicação de incidentes</Ext>, a lei obriga o controlador, que
        é a empresa que decide sobre os dados, a comunicar aos titulares e à ANPD os incidentes que possam causar risco
        ou dano relevante a eles.
      </p>

      <h2>Quando a empresa precisa comunicar o incidente?</h2>
      <p>A ANPD lista três condições que precisam acontecer juntas:</p>
      <ol>
        <li>a ocorrência do incidente foi confirmada;</li>
        <li>o incidente envolve dados pessoais protegidos pela LGPD;</li>
        <li>ele pode trazer risco ou dano relevante aos titulares dos dados.</li>
      </ol>
      <p>
        Para avaliar o risco, a ANPD manda considerar o contexto, a quantidade de pessoas atingidas, o tipo e o volume de
        dados, os possíveis danos materiais, morais ou de reputação, e se os dados estavam protegidos a ponto de ninguém
        conseguir identificar as pessoas. Larga escala, dados sensíveis e grupos vulneráveis, como crianças,
        adolescentes e idosos, pesam contra.
      </p>

      <h2>Qual é o prazo para comunicar a ANPD?</h2>
      <Table
        caption="Prazos e canais, segundo a ANPD"
        head={["Etapa", "O que a ANPD orienta"]}
        rows={[
          ["Comunicar a ANPD e os titulares", "Em até 3 dias úteis, salvo prazo diferente em lei específica"],
          ["Completar informações que faltaram", "Em até 20 dias úteis a partir da comunicação, de forma fundamentada"],
          ["Canal de envio", "Peticionamento eletrônico no sistema SEI!ANPD, com login gov.br"],
          ["Quem envia", "O encarregado de dados ou um representante legal do controlador"],
        ]}
      />
      <p>
        Se você ainda não tem todas as informações, pode fazer uma comunicação preliminar e completar depois. A ANPD
        também deixa claro que comunicar só à autoridade não basta: os titulares precisam ser avisados.
      </p>

      <h2>O que dizer aos clientes afetados?</h2>
      <p>
        A ANPD pede que o aviso seja feito o mais rápido possível, de preferência individualmente e pelo canal que você
        já usa com o cliente, como e-mail ou SMS. O texto deve ter linguagem simples e trazer, no mínimo:
      </p>
      <ul>
        <li>quais tipos de dados foram afetados;</li>
        <li>as medidas de segurança adotadas;</li>
        <li>os riscos e possíveis impactos para a pessoa;</li>
        <li>o motivo do atraso, se o aviso não foi imediato;</li>
        <li>o que a empresa fez ou vai fazer para reduzir os danos;</li>
        <li>a data em que a empresa soube do incidente;</li>
        <li>um contato para dúvidas, incluindo o do encarregado, quando houver.</li>
      </ul>
      <Note title="Fornecedor também tem dever">
        <p>
          Se o vazamento aconteceu em um sistema terceirizado, a obrigação de comunicar continua sendo da sua empresa. A
          ANPD orienta que o operador, como a empresa de software, avise o controlador sem demora injustificada e passe
          as informações necessárias. Vale colocar isso no contrato.
        </p>
      </Note>

      <h2>Como se preparar antes que aconteça?</h2>
      <ul>
        <li>Defina quem é o encarregado de dados e quem decide em caso de incidente.</li>
        <li>Saiba onde ficam os dados de clientes: sistema, planilhas, WhatsApp, e-mail.</li>
        <li>Tenha cópias de segurança e controle de quem acessa o quê.</li>
        <li>
          Mantenha a <Link href="/blog/politica-de-privacidade-site-lgpd">política de privacidade do site</Link>{" "}
          atualizada, com o canal de contato.
        </li>
      </ul>
      <p>
        A ANPD informa que deixar de comunicar em tempo razoável pode levar às sanções do artigo 52 da LGPD. Um sistema
        bem construído, com acesso por usuário e registro de ações, facilita muito saber o que aconteceu. Se a sua
        empresa precisa de um sistema sob medida pensado assim, veja o guia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> e fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "vazamento-de-dados-comunicar-anpd",
  title: "Vazamento de dados na empresa: quando e como comunicar a ANPD e os clientes",
  seoTitle: "Vazamento de dados: como comunicar a ANPD",
  description:
    "Sua empresa teve vazamento ou invasão? Veja quando a LGPD exige comunicar, o prazo de 3 dias úteis da ANPD, o que dizer aos clientes e como se preparar.",
  keyword: "vazamento de dados comunicar ANPD",
  category: "Sistemas",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 5,
  answer:
    "Se o incidente envolve dados pessoais e pode causar risco ou dano relevante às pessoas, a empresa precisa comunicar a ANPD e os titulares em até 3 dias úteis, segundo a ANPD. A comunicação à autoridade é feita pelo sistema SEI!ANPD e pode ser preliminar, com complemento em até 20 dias úteis.",
  faq: [
    {
      question: "Todo vazamento precisa ser comunicado à ANPD?",
      answer:
        "Não. Segundo a ANPD, a comunicação é obrigatória quando o incidente foi confirmado, envolve dados pessoais e pode causar risco ou dano relevante aos titulares.",
    },
    {
      question: "Qual o prazo para comunicar?",
      answer:
        "A ANPD informa que a comunicação à autoridade e aos titulares deve ser feita em até 3 dias úteis, salvo prazo diferente previsto em lei específica.",
    },
    {
      question: "Se o vazamento foi no sistema do fornecedor, quem comunica?",
      answer:
        "A obrigação é do controlador, ou seja, da sua empresa. O fornecedor, como operador, deve avisar você sem demora injustificada e passar as informações necessárias.",
    },
  ],
  sources: [{ title: "Comunicação de Incidente de Segurança (CIS)", publisher: "ANPD", url: ANPD }],
  cta: "site",
  related: ["politica-de-privacidade-site-lgpd", "chatgpt-na-empresa-dados-de-clientes-lgpd", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
