import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LEI = "https://www.planalto.gov.br/ccivil_03/leis/l9609.htm";
const INPI = "https://www.gov.br/inpi/pt-br/servicos/programas-de-computador/guia-basico";

function Content() {
  return (
    <>
      <p>
        A empresa paga por um sistema sob medida, usa por dois anos e decide trocar de desenvolvedor. Aí descobre que não tem o
        código-fonte, nem a senha do servidor, nem um contrato que diga de quem é o programa. Este guia explica o que a lei
        brasileira prevê e o que colocar no contrato para não passar por isso.
      </p>

      <h2>Quem é o dono do código: a empresa ou o desenvolvedor?</h2>
      <p>
        A <Ext href={LEI}>Lei nº 9.609/1998</Ext>, conhecida como Lei do Software, trata disso no artigo 4º. A regra, em resumo:
        salvo combinação em contrário, os direitos sobre o programa pertencem ao empregador ou ao contratante do serviço, quando
        o desenvolvimento era o objeto do contrato ou decorre da natureza do trabalho.
      </p>
      <Table
        caption="Como a Lei nº 9.609/1998 trata cada situação"
        head={["Situação", "Regra geral"]}
        rows={[
          ["Funcionário contratado para desenvolver", "Direitos do empregador, salvo acordo diferente"],
          ["Prestador contratado para criar o sistema", "Direitos do contratante, salvo acordo diferente"],
          ["Estagiário ou bolsista que desenvolve", "Mesmo tratamento do artigo 4º"],
          [
            "Programa feito sem relação com o contrato e sem recursos da empresa",
            "Direitos de quem desenvolveu",
          ],
          ["Software pronto por assinatura", "Você recebe licença de uso, não a propriedade"],
        ]}
      />
      <p>
        O trecho mais importante é “salvo estipulação em contrário”. O contrato pode mudar tudo. Se ele disser que o código
        continua sendo do fornecedor e que você recebe só uma licença, é isso que vale como ponto de partida.
      </p>

      <h2>Ter direito ao código é o mesmo que ter o código?</h2>
      <p>
        Na prática, não. Você pode ter o direito no papel e não ter os arquivos. Sem o código-fonte, o banco de dados e os
        acessos, outro profissional não consegue continuar o trabalho. Por isso a entrega precisa estar escrita, com data e
        formato.
      </p>

      <h2>O que colocar no contrato de um sistema sob medida?</h2>
      <ul>
        <li>
          <strong>Titularidade:</strong> uma frase clara dizendo de quem são os direitos sobre o código feito para o projeto.
        </li>
        <li>
          <strong>O que fica de fora:</strong> bibliotecas de terceiros, código aberto e componentes que o desenvolvedor já
          tinha e reaproveita em outros clientes.
        </li>
        <li>
          <strong>Entrega do código-fonte:</strong> onde fica guardado e quando você recebe acesso. O ideal é um repositório em
          conta da sua empresa desde o começo.
        </li>
        <li>
          <strong>Contas e acessos:</strong> domínio, hospedagem, banco de dados e lojas de aplicativo no nome da empresa.
        </li>
        <li>
          <strong>Dados:</strong> direito de exportar tudo, em formato aberto, a qualquer momento.
        </li>
        <li>
          <strong>Suporte e saída:</strong> prazo de correção de erros e como funciona a transição se o contrato acabar.
        </li>
        <li>
          <strong>Melhorias futuras:</strong> a lei diz que os direitos sobre versões derivadas autorizadas são de quem as fez,
          salvo contrato diferente. Deixe combinado também para as próximas etapas.
        </li>
      </ul>
      <Note title="Reaproveitar código não é má-fé">
        <p>
          Todo desenvolvedor usa peças prontas, e isso deixa o projeto mais rápido e barato. O problema é não avisar. Peça a
          lista do que é exclusivo seu e do que é compartilhado.
        </p>
      </Note>

      <h2>Preciso registrar o sistema no INPI?</h2>
      <p>
        Não é obrigatório. A lei diz que a proteção independe de registro. Mas o{" "}
        <Ext href={INPI}>INPI explica</Ext> que registrar traz mais segurança jurídica, principalmente em disputas sobre autoria
        ou titularidade. O pedido é on-line, exige certificado digital da ICP-Brasil (a assinatura do gov.br não é aceita) e o
        registro sai em até 10 dias após a data do pedido. Ele vale por 50 anos.
      </p>
      <p>
        Faz mais sentido quando o sistema é o próprio negócio, como um aplicativo que você vai vender. Para um controle interno,
        contrato claro e acesso ao código costumam resolver a maior parte do risco.
      </p>

      <h2>E se eu já tenho um sistema sem contrato?</h2>
      <ol>
        <li>Peça agora, enquanto a relação é boa, uma cópia do código-fonte e do banco de dados.</li>
        <li>Transfira para a empresa as contas de domínio e hospedagem.</li>
        <li>Formalize a titularidade em um documento assinado pelas duas partes.</li>
        <li>Guarde propostas, e-mails e notas fiscais que mostrem o que foi contratado.</li>
      </ol>
      <p>
        Este texto é informativo. Para redigir ou discutir um contrato, procure um advogado. Se você ainda está decidindo entre
        desenvolver e assinar algo pronto, leia{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> e conheça a{" "}
        <Link href="/">Espindola Studio</Link>, que já desenvolveu projetos como o Menu Agora e o Gym Turbo.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "de-quem-e-o-codigo-do-sistema-sob-medida",
  title: "De quem é o código do sistema feito sob medida? O que diz a lei e o que pôr no contrato",
  seoTitle: "De quem é o código do sistema sob medida?",
  description:
    "Pagou por um sistema sob medida? Veja o que a Lei do Software diz sobre a propriedade do código-fonte e o que exigir no contrato.",
  keyword: "de quem é o código-fonte do sistema",
  category: "Sistemas",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "Pela Lei nº 9.609/1998, os direitos sobre um programa feito sob contrato pertencem ao contratante, a menos que o contrato diga outra coisa. Por isso, o contrato deve deixar clara a titularidade e prever a entrega do código-fonte, dos acessos e dos dados. O registro no INPI é opcional.",
  faq: [
    {
      question: "O desenvolvedor pode se recusar a entregar o código-fonte?",
      answer:
        "Depende do contrato. A lei atribui os direitos ao contratante como regra geral, mas permite acordo diferente. Por isso, preveja a entrega por escrito e, se houver conflito, procure um advogado.",
    },
    {
      question: "É obrigatório registrar software no INPI?",
      answer: "Não. A proteção independe de registro. Ele serve para dar mais segurança jurídica em disputas de autoria ou titularidade.",
    },
    {
      question: "Quem assina um sistema por mensalidade é dono do código?",
      answer: "Em geral, não. No software por assinatura você recebe uma licença de uso. O que deve ser garantido é a exportação dos seus dados.",
    },
  ],
  sources: [
    { title: "Lei nº 9.609, de 19 de fevereiro de 1998", publisher: "Presidência da República", url: LEI },
    { title: "Guia básico de programas de computador", publisher: "INPI", url: INPI },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "assinatura-eletronica-de-contratos", "certificado-digital-a1-ou-a3-empresa"],
  Content,
};
