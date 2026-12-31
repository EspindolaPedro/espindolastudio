import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const DECRETO = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10854.htm";
const MTE =
  "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/fiscalizacao-do-trabalho/Perguntas%20e%20Respostas%20REP";

function Content() {
  return (
    <>
      <p>
        Relógio na parede, folha de papel ou celular? Quem tem equipe na rua ou em mais de um endereço logo pensa no aplicativo.
        Ele é permitido, mas não vale qualquer aplicativo. Um formulário que grava horário não atende às regras do ponto
        eletrônico.
      </p>

      <h2>Minha empresa é obrigada a controlar o ponto?</h2>
      <p>
        O <Ext href={CLT}>artigo 74 da CLT</Ext> obriga estabelecimentos com mais de 20 trabalhadores a anotar entrada e saída.
        O registro pode ser manual, mecânico ou eletrônico. Quem tem menos gente pode controlar por escolha, e costuma ser útil
        para calcular horas extras e evitar discussão. Se o trabalho é externo, a CLT prevê que o registro fique com o empregado.
      </p>

      <h2>Ponto por aplicativo é permitido?</h2>
      <p>
        Sim. O <Ext href={MTE}>Ministério do Trabalho e Emprego</Ext> explica que a Portaria 671/2021 criou o REP-P, o registrador
        de ponto via programa, que permite inclusive a marcação pelo celular. Existem três tipos de registro eletrônico:
      </p>
      <Table
        caption="Tipos de registrador eletrônico de ponto"
        head={["Tipo", "O que é", "Exigência principal"]}
        rows={[
          ["REP-C", "O relógio de ponto convencional", "Modelo registrado no Ministério pelo fabricante"],
          ["REP-A", "Sistema alternativo", "Autorização em acordo ou convenção coletiva"],
          ["REP-P", "Programa, como aplicativo ou sistema web", "Registro do programa no INPI"],
        ]}
      />
      <p>Para o REP-P, não é preciso acordo coletivo nem homologação no Ministério.</p>

      <h2>O que o sistema não pode fazer?</h2>
      <p>
        O <Ext href={DECRETO}>Decreto 10.854/2021</Ext> define limites claros. O sistema de ponto eletrônico não pode:
      </p>
      <ul>
        <li>alterar ou apagar a marcação feita pelo empregado;</li>
        <li>bloquear a marcação fora de certos horários;</li>
        <li>marcar o ponto sozinho, no horário do contrato;</li>
        <li>exigir autorização prévia para registrar hora extra.</li>
      </ul>
      <Note title="E se a pessoa esquecer de bater o ponto?">
        <p>
          A marcação original não pode ser mudada. O ajuste é feito depois, no programa que trata os registros, sem apagar o que
          foi marcado. Desconfie do sistema que promete “editar o ponto”.
        </p>
      </Note>

      <h2>O que perguntar antes de contratar?</h2>
      <ol>
        <li>Qual é o número do registro do programa no INPI?</li>
        <li>Vocês entregam o Atestado Técnico e Termo de Responsabilidade assinado?</li>
        <li>O sistema gera o AFD, arquivo com as marcações originais, e o AEJ, arquivo da jornada já tratada?</li>
        <li>
          O funcionário acessa o comprovante após cada marcação? O Ministério exige que seja possível extrair, no mínimo, os das
          últimas 48 horas.
        </li>
        <li>O que acontece quando o celular está sem internet? A marcação off-line não é obrigatória no REP-P.</li>
        <li>Se eu cancelar, como recebo o histórico?</li>
      </ol>

      <h2>Vale a pena criar um sistema de ponto próprio?</h2>
      <p>
        Para a maioria das empresas, não. Quem desenvolve assume o registro no INPI, a assinatura digital dos comprovantes e dos
        arquivos com certificado ICP-Brasil e a responsabilidade técnica. Um produto pronto e regularizado costuma sair mais em
        conta.
      </p>
      <p>
        O desenvolvimento sob medida faz sentido em volta do ponto: juntar as horas com a escala, a obra, a ordem de serviço ou o
        cálculo de comissão. Veja{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">quando escolher sistema sob medida ou software pronto</Link>.
      </p>

      <h2>E os dados dos funcionários?</h2>
      <p>
        Aplicativos de ponto podem guardar localização e foto. Pergunte o que é coletado, por quanto tempo e quem vê. Peça só o
        necessário e explique à equipe antes de começar. Quando alguém sair, siga a{" "}
        <Link href="/blog/acesso-de-ex-funcionario-sistemas-da-empresa">lista para cortar os acessos</Link>.
      </p>
      <p>
        Este texto é informativo. Acordos coletivos podem trazer regras próprias, então confirme com o seu contador ou advogado
        trabalhista. Se precisar integrar o ponto a outro sistema, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "ponto-eletronico-por-aplicativo",
  title: "Ponto eletrônico por aplicativo é permitido? O que a lei exige e o que perguntar ao fornecedor",
  seoTitle: "Ponto eletrônico por aplicativo é permitido?",
  description:
    "Ponto pelo celular é permitido pela Portaria 671. Veja quem é obrigado a controlar, o que o sistema não pode fazer e o que perguntar antes de contratar.",
  keyword: "ponto eletrônico por aplicativo",
  category: "Sistemas",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 5,
  answer:
    "Sim, o ponto por aplicativo é permitido pela Portaria 671/2021, na modalidade REP-P, desde que o programa tenha registro no INPI e cumpra os requisitos técnicos. O controle de jornada é obrigatório para estabelecimentos com mais de 20 trabalhadores. O sistema não pode apagar marcações, bater o ponto sozinho nem exigir autorização prévia para marcar hora extra.",
  faq: [
    {
      question: "Preciso de acordo com o sindicato para usar ponto no celular?",
      answer:
        "Para o REP-P, não. O acordo ou convenção coletiva é exigido no REP-A, o modelo alternativo, segundo o Ministério do Trabalho e Emprego.",
    },
    {
      question: "Empresa com 10 funcionários precisa de ponto eletrônico?",
      answer:
        "A CLT só obriga a anotação de entrada e saída em estabelecimentos com mais de 20 trabalhadores. Abaixo disso, o controle é opcional, salvo regra específica em acordo coletivo.",
    },
    {
      question: "Posso usar planilha ou folha de papel?",
      answer:
        "A CLT aceita registro manual, mecânico ou eletrônico. A folha preenchida pelo funcionário é registro manual. Já uma planilha digital não substitui um sistema de ponto eletrônico regularizado.",
    },
  ],
  sources: [
    { title: "Consolidação das Leis do Trabalho, artigo 74", publisher: "Planalto", url: CLT },
    { title: "Decreto nº 10.854/2021, artigos 31 e 32", publisher: "Planalto", url: DECRETO },
    {
      title: "Perguntas e Respostas sobre a Portaria nº 671/2021",
      publisher: "Ministério do Trabalho e Emprego",
      url: MTE,
      date: "28/04/2025",
    },
  ],
  cta: "site",
  related: [
    "sistema-sob-medida-ou-software-pronto",
    "acesso-de-ex-funcionario-sistemas-da-empresa",
    "certificado-digital-a1-ou-a3-empresa",
  ],
  Content,
};
