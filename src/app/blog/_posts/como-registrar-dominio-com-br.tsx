import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PRICES = "https://registro.br/ajuda/pagamento-de-dominio/";
const RULES = "https://registro.br/dominio/regras/";
const RELEASE = "https://registro.br/dominio/processo-de-liberacao/";

function Content() {
  return (
    <>
      <p>
        O domínio é o endereço do seu site, como espindolastudio.com.br. Ele aparece no cartão de visita, no Instagram,
        nos anúncios e no e-mail da empresa, e perder ou registrar errado dá dor de cabeça. Neste guia eu explico quanto
        custa um domínio .com.br, quem pode registrar, as regras para escolher o nome e o que acontece se esquecer de
        renovar, tudo com base nas páginas oficiais do Registro.br, o órgão responsável pelos domínios .br.
      </p>

      <h2>Quanto custa um domínio .com.br?</h2>
      <p>
        No <Ext href={PRICES}>Registro.br</Ext>, o domínio custa R$ 40 por ano, valor que, segundo a página, vale desde
        2017. Dá para pagar até 10 anos de uma vez, com desconto progressivo:
      </p>
      <Table
        caption="Preços oficiais do Registro.br por período de registro"
        head={["Período", "Valor total", "Equivale por ano"]}
        rows={[
          ["1 ano", "R$ 40", "R$ 40,00"],
          ["2 anos", "R$ 76", "R$ 38,00"],
          ["3 anos", "R$ 112", "R$ 37,33"],
          ["5 anos", "R$ 184", "R$ 36,80"],
          ["10 anos", "R$ 364", "R$ 36,40"],
        ]}
      />
      <p>
        A página informa ainda que alterar os dados do domínio não tem custo e que o pagamento pode ser feito por Pix,
        cartão Visa ou Mastercard e boleto. Empresas de hospedagem e criação de sites também registram domínios .br e
        podem cobrar valores diferentes, mas o preço de referência é o do Registro.br.
      </p>

      <h2>Quem pode registrar um domínio .com.br?</h2>
      <p>
        Segundo as <Ext href={RULES}>regras do Registro.br</Ext>, o registro sob o .br está disponível para pessoas
        físicas (CPF) e jurídicas (CNPJ) legalmente representadas ou estabelecidas no Brasil, com cadastro regular. Ou
        seja, dá para registrar com CPF, mas para uma empresa o ideal é que o titular seja o CNPJ dela.
      </p>
      <Note title="O domínio deve estar no nome da sua empresa">
        <p>
          É comum a agência ou o “sobrinho que fez o site” registrar o domínio no próprio nome. Se a relação acaba, a
          empresa fica refém. Ao contratar um site, peça que o domínio seja registrado no seu CPF ou CNPJ e que você tenha
          acesso à conta no Registro.br.
        </p>
      </Note>

      <h2>Quais as regras para escolher o nome?</h2>
      <p>As <Ext href={RULES}>regras sintáticas do Registro.br</Ext> são estas:</p>
      <ul>
        <li>de 2 a 26 caracteres, sem contar o “.com.br”;</li>
        <li>letras de a a z, números, hífen e alguns caracteres acentuados (à, á, â, ã, é, ê, í, ó, ô, õ, ú, ü, ç);</li>
        <li>não pode ter só números;</li>
        <li>não pode começar nem terminar com hífen.</li>
      </ul>
      <p>
        Um detalhe importante: o Registro.br considera equivalentes os nomes com e sem acento, cedilha ou hífen. Se
        alguém já tem “padaria-sao-jose.com.br”, você não consegue registrar “padariasãojose.com.br”. Para o nome em si,
        algumas dicas práticas:
      </p>
      <ul>
        <li>prefira o nome da marca, curto e fácil de falar por telefone;</li>
        <li>evite acentos e hífens no endereço principal, porque as pessoas costumam digitar sem eles;</li>
        <li>confira se o mesmo nome está livre no Instagram, para manter a marca igual em todo lugar.</li>
      </ul>

      <h2>O que acontece se o domínio vencer?</h2>
      <p>
        A <Ext href={PRICES}>página de pagamento</Ext> informa que o aviso de cobrança é enviado por e-mail aos contatos
        do domínio no registro e 30 dias antes de cada vencimento. Se não houver pagamento, o domínio é congelado e,
        depois de um período, liberado para novo registro.
      </p>
      <p>
        Pelo <Ext href={RELEASE}>processo de liberação</Ext>, domínios removidos por falta de renovação voltam a ficar
        disponíveis em datas programadas, e, se houver mais de um interessado, o domínio pode ir para um processo
        competitivo com ofertas a partir de R$ 50. Ou seja: um concorrente pode ficar com o endereço que era seu.
      </p>
      <Table
        head={["Cuidado", "Como evitar o problema"]}
        rows={[
          ["E-mail de cadastro desatualizado", "Use um e-mail que a empresa sempre lê, e não o de um ex-funcionário"],
          ["Esquecer a renovação", "Pague vários anos de uma vez ou deixe um lembrete na agenda"],
          ["Domínio no nome de terceiros", "Registre no CPF ou CNPJ do dono e guarde o acesso à conta"],
          ["Boleto falso", "O Registro.br informa que não envia boletos por correio; emita a cobrança pelo próprio sistema"],
        ]}
      />

      <h2>Depois de registrar, o site já aparece?</h2>
      <p>
        Não. O domínio é só o endereço. Para o site funcionar, ele precisa estar apontado para uma hospedagem, e as{" "}
        <Ext href={RULES}>regras do Registro.br</Ext> exigem pelo menos dois servidores DNS respondendo pelo nome para o
        registro ser efetivado. Quem cria o site normalmente cuida dessa configuração. Se você está nessa fase, o post
        sobre <Link href="/blog/criacao-de-site-campo-grande">criação de site em Campo Grande</Link> mostra o que o site
        precisa ter, e a página <Link href="/">da Espindola Studio</Link> explica como trabalhamos.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-registrar-dominio-com-br",
  title: "Como registrar um domínio .com.br: preço, regras e cuidados para a sua empresa",
  seoTitle: "Como registrar domínio .com.br: preço e regras 2026",
  description:
    "Quanto custa um domínio .com.br no Registro.br, quem pode registrar, as regras para escolher o nome e o que acontece se o domínio vencer.",
  keyword: "registrar domínio .com.br",
  category: "Sites",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 5,
  answer:
    "Um domínio .com.br custa R$ 40 por ano no Registro.br, com desconto para pagamentos de até 10 anos (R$ 364 por 10 anos). Pode ser registrado por pessoa física (CPF) ou jurídica (CNPJ) estabelecida no Brasil, e o nome deve ter de 2 a 26 caracteres. Registre no nome da sua empresa e mantenha o e-mail de cadastro atualizado: sem renovação, o domínio é congelado e depois liberado para outra pessoa.",
  faq: [
    {
      question: "Quanto custa um domínio .com.br por ano?",
      answer:
        "No Registro.br, R$ 40 por ano. Pagando vários anos de uma vez o valor por ano cai: 2 anos custam R$ 76, 5 anos R$ 184 e 10 anos R$ 364.",
    },
    {
      question: "Posso registrar um .com.br com CPF?",
      answer:
        "Sim. As regras do Registro.br permitem o registro por pessoas físicas (CPF) e jurídicas (CNPJ) estabelecidas no Brasil com cadastro regular.",
    },
    {
      question: "O que acontece se eu não renovar o domínio?",
      answer:
        "O domínio é congelado e, depois de um período, entra no processo de liberação, ficando disponível para novo registro. Se houver mais de um interessado, ele pode ir para um processo competitivo.",
    },
    {
      question: "Dá para mudar o nome do domínio depois de registrado?",
      answer:
        "Não. Segundo o Registro.br, não é possível alterar um nome de domínio. É preciso registrar um novo e, se quiser, cancelar o anterior.",
    },
  ],
  sources: [
    { title: "Pagamento de domínio", publisher: "Registro.br (NIC.br)", url: PRICES },
    { title: "Regras do domínio", publisher: "Registro.br (NIC.br)", url: RULES },
    { title: "Processo de liberação", publisher: "Registro.br (NIC.br)", url: RELEASE },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "quanto-custa-loja-virtual"],
  Content,
};
