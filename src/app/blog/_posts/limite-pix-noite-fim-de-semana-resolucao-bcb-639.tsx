import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const BCB = "https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=639";
const AGENCIA =
  "https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-limita-repasses-de-dinheiro-noite-e-nos-fins-de-semana";

function Content() {
  return (
    <>
      <p>
        Em 18 de dezembro de 2026, o Banco Central aprovou uma regra nova contra golpes: o dinheiro que entra na conta à
        noite, no fim de semana ou no feriado só pode ser repassado até um certo valor antes do próximo dia útil. Para
        empresas, o teto é de R$ 30 mil; para pessoas físicas e empresários individuais, R$ 7 mil. A regra passa a ser
        obrigatória em 1º de março de 2027. Abaixo eu explico o que diz o texto, quem sente o impacto e o que fazer antes
        de março.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        A <Ext href={BCB}>Resolução BCB nº 639, de 18 de dezembro de 2026</Ext>, altera as regras de prevenção de
        fraudes que bancos e instituições de pagamento precisam seguir. Pelo texto, os recursos recebidos pelos clientes
        no período noturno, nos fins de semana e nos feriados não podem ser usados, até o dia útil seguinte, em
        pagamentos que somem mais do que estes limites:
      </p>
      <Table
        caption="Limites da Resolução BCB nº 639 para recursos recebidos nos períodos de referência"
        head={["Quem faz o pagamento", "Limite acumulado até o próximo dia útil"]}
        rows={[
          ["Pessoa física, inclusive empresário individual", "R$ 7.000"],
          ["Pessoa jurídica não autorizada a funcionar pelo Banco Central", "R$ 30.000"],
        ]}
      />
      <p>Os períodos de referência definidos na resolução são:</p>
      <ul>
        <li>
          <strong>Noturno:</strong> das 20h de um dia até as 6h do dia seguinte;
        </li>
        <li>
          <strong>Fim de semana:</strong> da zero hora de sábado até a meia-noite de domingo;
        </li>
        <li>
          <strong>Feriado:</strong> o dia inteiro.
        </li>
      </ul>
      <p>Outros pontos do texto que importam para quem tem empresa:</p>
      <ul>
        <li>
          Conta só o dinheiro que entrou durante o período. O saldo que já estava na conta antes não entra no cálculo, e
          limite de cheque especial ou conta garantida também não conta como saldo anterior.
        </li>
        <li>Pagamentos agendados que caem dentro do período também entram no limite.</li>
        <li>O banco precisa somar as operações, para impedir que alguém fracione pagamentos e escape do teto.</li>
        <li>
          O cliente pode pedir um limite maior. O banco só libera depois de avaliar o risco e o perfil da atividade, e
          precisa revisar esses limites pelo menos uma vez por ano.
        </li>
      </ul>
      <p>
        Entre 1º de janeiro e 28 de fevereiro de 2027, os bancos devem avisar os clientes sobre os novos limites e podem
        oferecer a adoção antecipada. A obrigatoriedade começa em 1º de março de 2027. Segundo a{" "}
        <Ext href={AGENCIA}>Agência Brasil</Ext>, o objetivo do Banco Central é dificultar a movimentação rápida de
        dinheiro obtido com golpes, e o valor acima do limite fica liberado a partir das 6h do dia útil seguinte.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        A regra não proíbe receber Pix à noite nem no fim de semana. O cliente continua pagando normalmente. O que muda é
        o que a empresa pode fazer com esse dinheiro antes do próximo dia útil.
      </p>
      <ul>
        <li>
          <strong>Quem vende muito à noite e no fim de semana</strong> (restaurante, delivery, bar, evento, loja virtual
          em campanha) pode juntar mais de R$ 30 mil recebidos entre sexta à noite e domingo. Pela leitura do texto, o
          que passar disso fica travado para pagamentos até segunda de manhã, ou até o dia útil seguinte se houver
          feriado.
        </li>
        <li>
          <strong>MEI e empresário individual merecem atenção redobrada.</strong> A resolução coloca o empresário
          individual na faixa de R$ 7 mil, a mesma da pessoa física. Para quem fatura bem no sábado e paga fornecedor
          ou funcionário no domingo, isso pode apertar.
        </li>
        <li>
          <strong>Pagamento agendado para o fim de semana conta.</strong> Se você costuma agendar transferências para
          sábado, elas entram no cálculo do período.
        </li>
        <li>
          <strong>Feriado prolongado pede planejamento.</strong> Em feriados emendados, o período de referência fica
          mais longo, e o dinheiro recebido nesse tempo segue a mesma regra.
        </li>
      </ul>
      <Note title="Não é um limite para receber">
        <p>
          Circularam mensagens dizendo que o Pix teria um teto de R$ 7 mil para tudo. Não é isso. O texto fala de
          recursos recebidos em horários específicos e do valor que pode ser repassado antes do dia útil seguinte. Para
          o seu cliente, pagar continua igual.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Olhe o seu extrato de fins de semana</strong> dos últimos meses e veja quanto entra entre sexta 20h e
          segunda 6h. Se fica perto de R$ 30 mil (ou de R$ 7 mil, no caso de empresário individual), a regra vai te
          afetar.
        </li>
        <li>
          <strong>Reorganize pagamentos</strong> de fornecedores e equipe para dias úteis, em horário comercial, quando
          possível.
        </li>
        <li>
          <strong>Converse com o seu banco a partir de janeiro.</strong> É o período em que ele precisa informar os
          limites. Se a sua atividade justifica um teto maior, peça a avaliação com antecedência e tenha em mãos dados
          de faturamento.
        </li>
        <li>
          <strong>Revise o recebimento da loja virtual.</strong> Se você usa Pix direto na conta ou por um intermediador,
          entenda em qual conta o dinheiro cai e quando. O guia sobre{" "}
          <Link href="/blog/pix-na-loja-virtual">Pix na loja virtual</Link> ajuda nessa conversa, e o de{" "}
          <Link href="/blog/pix-automatico-para-empresas">Pix Automático</Link> mostra outra mudança recente do Pix.
        </li>
      </ol>
      <p>
        Se você está montando ou reformando o e-commerce e quer um checkout bem pensado, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "limite-pix-noite-fim-de-semana-resolucao-bcb-639",
  title: "Banco Central limita repasse de dinheiro recebido à noite e no fim de semana: R$ 30 mil para empresas a partir de março",
  seoTitle: "Limite do Pix à noite e no fim de semana: o que muda",
  description:
    "A Resolução BCB nº 639 limita o repasse de valores recebidos à noite, no fim de semana e em feriados: R$ 30 mil para empresas e R$ 7 mil para pessoa física.",
  keyword: "limite Pix noite fim de semana empresa",
  category: "Notícias",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 5,
  answer:
    "Em 18 de dezembro de 2026, o Banco Central publicou a Resolução BCB nº 639: dinheiro recebido entre 20h e 6h, nos fins de semana e nos feriados só pode ser repassado até R$ 30 mil (empresas) ou R$ 7 mil (pessoas físicas e empresários individuais) antes do próximo dia útil. A regra vale a partir de 1º de março de 2027, e o cliente pode pedir ao banco um limite maior.",
  faq: [
    {
      question: "Meu cliente vai deixar de conseguir pagar Pix à noite?",
      answer:
        "Não. A resolução não limita o recebimento. Ela limita quanto do dinheiro recebido nesses períodos pode ser usado em pagamentos antes do próximo dia útil.",
    },
    {
      question: "Quando a regra começa a valer?",
      answer:
        "A obrigatoriedade começa em 1º de março de 2027. Entre 1º de janeiro e 28 de fevereiro de 2027, os bancos devem informar os limites e podem permitir a adoção antecipada.",
    },
    {
      question: "Dá para ter um limite maior que R$ 30 mil?",
      answer:
        "Sim. O cliente pode pedir, e o banco só libera depois de avaliar o risco e a compatibilidade com a atividade da empresa. O limite precisa ser revisado pelo menos uma vez por ano.",
    },
    {
      question: "MEI entra em qual faixa?",
      answer:
        "O texto coloca pessoas naturais, inclusive empresários individuais, na faixa de R$ 7 mil. Confirme com o seu banco como ele vai enquadrar a sua conta.",
    },
  ],
  sources: [
    { title: "Resolução BCB nº 639, de 18 de dezembro de 2026", publisher: "Banco Central do Brasil", url: BCB, date: "18/12/2026" },
    { title: "BC limita repasses de dinheiro à noite e nos fins de semana", publisher: "Agência Brasil", url: AGENCIA, date: "18/12/2026" },
  ],
  cta: "loja",
  related: ["pix-na-loja-virtual", "pix-automatico-para-empresas"],
  Content,
};
