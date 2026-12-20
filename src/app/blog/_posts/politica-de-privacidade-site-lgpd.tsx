import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";

function Content() {
  return (
    <>
      <p>
        Se o site da sua empresa tem formulário de contato, botão de WhatsApp com rastreamento, pixel de anúncio ou
        cadastro de clientes, ele trata dados pessoais. E quem trata dados pessoais precisa explicar isso de forma clara.
        O lugar natural para essa explicação é a política de privacidade. Neste guia eu mostro o que a LGPD pede, o que
        colocar na página e os erros mais comuns.
      </p>
      <Note title="Este guia não substitui orientação jurídica">
        <p>
          Eu sou desenvolvedor, não advogado. O conteúdo abaixo resume o que está na lei para ajudar você a se organizar.
          Para casos com dados sensíveis, como clínicas, vale revisar com um profissional de direito.
        </p>
      </Note>

      <h2>O site da minha empresa precisa de política de privacidade?</h2>
      <p>
        A <Ext href={LGPD}>Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</Ext> não usa a expressão “política de
        privacidade”, mas cria a obrigação que ela cumpre. O princípio da transparência (art. 6º, VI) garante ao titular
        informações claras, precisas e facilmente acessíveis sobre o tratamento dos dados. E o art. 9º lista o que a
        pessoa tem direito de saber. Na prática, publicar essas informações em uma página do site é a forma mais simples
        de deixá-las acessíveis.
      </p>

      <h2>O que a política de privacidade precisa ter?</h2>
      <p>O art. 9º da LGPD dá o roteiro. Transformei cada item em uma pergunta que a sua página deve responder:</p>
      <Table
        caption="Conteúdo mínimo, com base no art. 9º da LGPD"
        head={["O que a lei pede", "Como fica no site"]}
        rows={[
          ["Finalidade do tratamento", "Para que você usa os dados: responder orçamento, entregar pedido, enviar ofertas"],
          ["Forma e duração", "Como os dados são coletados e por quanto tempo ficam guardados"],
          ["Identificação do controlador", "Razão social e CNPJ da empresa"],
          ["Contato do controlador", "E-mail ou canal para assuntos de dados pessoais"],
          ["Uso compartilhado", "Com quem os dados são compartilhados (plataforma da loja, Google, Meta, transportadora) e por quê"],
          ["Responsabilidades", "Quem faz o tratamento e quais cuidados toma"],
          ["Direitos do titular", "Os direitos do art. 18 e como pedir cada um"],
        ]}
      />
      <p>
        O art. 18 lista os direitos que você deve explicar: confirmar se há tratamento, acessar os dados, corrigir,
        pedir anonimização, bloqueio ou eliminação, portabilidade, saber com quem os dados foram compartilhados e revogar
        o consentimento, entre outros. A lei diz que esses pedidos são atendidos sem custo para o titular.
      </p>
      <p>
        Há ainda o encarregado de dados (art. 41): a identidade e o contato dele devem ser divulgados publicamente, de
        preferência no site da empresa. A política de privacidade é um bom lugar para isso.
      </p>

      <h2>Quais erros são mais comuns?</h2>
      <ul>
        <li>
          <strong>Copiar a política de outro site.</strong> O texto precisa refletir o que o seu site faz de verdade. Se
          você usa pixel do Meta ou Google Analytics, diga isso.
        </li>
        <li>
          <strong>Esconder o link.</strong> A lei fala em informação facilmente acessível. Deixe o link no rodapé de
          todas as páginas e junto dos formulários.
        </li>
        <li>
          <strong>Esquecer os cookies.</strong> Se o site usa ferramentas de anúncio e análise, a política deve citar
          isso. Veja também o guia do <Link href="/blog/banner-de-cookies-lgpd">banner de cookies e LGPD</Link>.
        </li>
        <li>
          <strong>Não ter ninguém para responder.</strong> Um e-mail que ninguém lê não atende o titular.
        </li>
      </ul>

      <h2>O que acontece se eu não tiver?</h2>
      <p>
        O art. 52 da LGPD prevê sanções aplicadas pela ANPD, que vão de advertência e publicização da infração até multa
        simples de até 2% do faturamento da empresa no Brasil no último exercício, limitada a R$ 50 milhões por infração.
        A lei exige procedimento com direito de defesa antes da sanção. Mais do que o risco de multa, uma política clara
        passa confiança para quem está decidindo se manda os dados para você.
      </p>
      <p>
        Nos sites que eu crio, a política de privacidade entra junto com o resto, adaptada às ferramentas que o site usa
        de fato. Se o seu site precisa disso ou de uma reforma completa, conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>, em Campo Grande (MS).
      </p>
    </>
  );
}

export const post: Post = {
  slug: "politica-de-privacidade-site-lgpd",
  title: "Política de privacidade no site: o que a LGPD exige da sua empresa",
  seoTitle: "Política de privacidade no site: o que a LGPD exige",
  description:
    "O site da sua empresa precisa de política de privacidade? Veja o que a LGPD pede (arts. 6º, 9º, 18 e 41), o que colocar na página e os erros mais comuns.",
  keyword: "política de privacidade site LGPD",
  category: "Sites",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 5,
  answer:
    "Se o site coleta dados pessoais, por formulário, cadastro, pixel ou análise de visitas, a LGPD exige que a empresa informe de forma clara e acessível a finalidade, a forma e a duração do tratamento, quem é o controlador e como contatá-lo, com quem os dados são compartilhados e quais são os direitos do titular. A política de privacidade é a página que reúne essas informações.",
  faq: [
    {
      question: "Site sem formulário precisa de política de privacidade?",
      answer:
        "Se o site usa ferramentas que coletam dados dos visitantes, como pixel de anúncio ou análise de acessos, ele trata dados pessoais e deve informar isso. Um site sem nenhuma coleta é raro hoje.",
    },
    {
      question: "Posso copiar a política de outra empresa?",
      answer:
        "Não é uma boa ideia. A política precisa descrever o que o seu site faz de verdade: quais dados coleta, para quê, com quem compartilha e por quanto tempo guarda.",
    },
    {
      question: "Qual é a multa da LGPD?",
      answer:
        "O art. 52 prevê, entre outras sanções, multa simples de até 2% do faturamento da empresa no Brasil no último exercício, limitada a R$ 50 milhões por infração, aplicada pela ANPD após processo com direito de defesa.",
    },
  ],
  sources: [{ title: "Lei nº 13.709, de 14 de agosto de 2018 (LGPD)", publisher: "Presidência da República", url: LGPD }],
  cta: "site",
  related: ["banner-de-cookies-lgpd", "chatgpt-na-empresa-dados-de-clientes-lgpd", "criacao-de-site-campo-grande"],
  Content,
};
