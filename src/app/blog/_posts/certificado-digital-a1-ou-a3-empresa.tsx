import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ITI = "https://www.gov.br/iti/pt-br/assuntos/certificado-digital";
const SERPRO = "https://www.gov.br/pt-br/servicos/obter-certificacao-digital";
const LEI = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm";
const AJUSTE = "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ007_05";
const NFSE = "https://www.gov.br/nfse/pt-br/perguntas-frequentes";

function Content() {
  return (
    <>
      <p>
        O contador pede o certificado digital, o sistema de notas pede o arquivo e o site de venda oferece A1, A3, cartão, token
        e nuvem. Escolher errado significa pagar de novo ou ficar com o emissor de notas parado. Este guia explica a diferença
        entre os tipos e qual combina com um sistema de gestão ou loja virtual.
      </p>

      <h2>O que é o certificado digital da empresa?</h2>
      <p>
        O <Ext href={ITI}>ITI, órgão federal responsável pelo tema</Ext>, define o certificado ICP-Brasil como uma identidade
        digital que identifica com segurança pessoas, empresas, sistemas e equipamentos no ambiente eletrônico. Com ele, a
        empresa faz assinaturas eletrônicas qualificadas, o nível mais alto de confiabilidade previsto na{" "}
        <Ext href={LEI}>Lei nº 14.063/2020</Ext>. O da pessoa jurídica é conhecido como e-CNPJ, e o da pessoa física, como
        e-CPF.
      </p>

      <h2>Qual a diferença entre certificado A1 e A3?</h2>
      <Table
        caption="Certificado A1 e A3 lado a lado"
        head={["", "A1", "A3"]}
        rows={[
          ["Onde fica", "Arquivo no computador ou dispositivo móvel", "Cartão, token ou nuvem"],
          ["Validade", "1 ano", "De 1 a 5 anos"],
          ["Uso em vários computadores", "Sim, por cópia do arquivo", "Token ou cartão precisa estar conectado a cada uso"],
          ["Se perder", "Dá para restaurar a partir do backup", "Perdeu a mídia física, perdeu o certificado"],
          ["Combina com", "Sistema que emite notas sozinho", "Assinaturas pontuais feitas por uma pessoa"],
        ]}
      />
      <p>
        Os dados de armazenamento e validade são do ITI e da{" "}
        <Ext href={SERPRO}>página do Serpro no portal gov.br</Ext>. Há também o certificado em nuvem: ele não depende de mídia
        física e, no caso do Serpro, cada uso pede autorização no celular.
      </p>

      <h2>Qual escolher para sistema de gestão e loja virtual?</h2>
      <p>
        Se o seu ERP, loja virtual ou sistema sob medida emite notas de forma automática, o A1 costuma ser a escolha prática. Como
        é um arquivo, ele pode ser instalado no servidor e assinar cada nota sem ninguém plugar um token. Já o A3 em cartão ou
        token exige a mídia conectada, o que atrapalha a automação.
      </p>
      <p>Antes de comprar, faça três perguntas ao fornecedor do sistema:</p>
      <ol>
        <li>Vocês aceitam A1, A3 ou os dois?</li>
        <li>Onde o arquivo fica guardado e quem tem acesso a ele?</li>
        <li>O sistema avisa antes de o certificado vencer?</li>
      </ol>

      <h2>Toda empresa precisa de certificado digital para emitir nota?</h2>
      <p>Depende do tipo de nota e do porte:</p>
      <ul>
        <li>
          <strong>Nota de produto (NF-e):</strong> o <Ext href={AJUSTE}>Ajuste SINIEF 07/05</Ext> exige assinatura digital
          certificada por entidade da ICP-Brasil, com CPF ou CNPJ do contribuinte.
        </li>
        <li>
          <strong>Nota de serviço no emissor nacional (NFS-e):</strong> as{" "}
          <Ext href={NFSE}>perguntas frequentes do portal</Ext> listam três formas de acesso: usuário e senha, certificado
          digital ou conta gov.br prata ou ouro.
        </li>
        <li>
          <strong>MEI:</strong> a Lei nº 14.063/2020 obriga a assinatura qualificada na emissão de notas fiscais eletrônicas,
          mas abre exceção para pessoas físicas e MEIs.
        </li>
      </ul>
      <p>
        Regras estaduais e municipais podem mudar o caminho. Confirme com o seu contador e, em Mato Grosso do Sul, com a
        Secretaria de Fazenda do estado e a prefeitura. Para notas de serviço, veja também o que mudou na{" "}
        <Link href="/blog/nfs-e-nacional-reforma-tributaria">NFS-e nacional</Link>.
      </p>

      <h2>Como emitir o certificado?</h2>
      <ol>
        <li>Escolha uma Autoridade Certificadora credenciada na ICP-Brasil. A lista oficial está no site do ITI.</li>
        <li>Solicite o certificado de pessoa jurídica. Preço e documentos são informados pela própria certificadora.</li>
        <li>Agende a validação, presencial ou por videoconferência.</li>
        <li>Baixe o arquivo (A1) ou receba a mídia ou o acesso em nuvem (A3).</li>
      </ol>
      <Note title="Trate o arquivo como a assinatura da empresa">
        <p>
          Quem tem o arquivo A1 e a senha consegue assinar em nome do seu CNPJ. Não envie por WhatsApp, limite quem tem acesso,
          guarde um backup protegido e coloque o vencimento na agenda com um mês de antecedência.
        </p>
      </Note>
      <p>
        Vai contratar ou desenvolver um sistema que emite notas? Inclua o certificado na conversa desde o início. O guia sobre{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link> ajuda a decidir, e a{" "}
        <Link href="/">Espindola Studio</Link> pode avaliar o seu caso.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "certificado-digital-a1-ou-a3-empresa",
  title: "Certificado digital A1 ou A3: qual a empresa precisa para emitir nota e usar no sistema",
  seoTitle: "Certificado digital A1 ou A3: qual escolher",
  description:
    "Entenda a diferença entre certificado digital A1 e A3, qual funciona melhor com sistema e loja virtual e quando ele é exigido para emitir nota.",
  keyword: "certificado digital A1 ou A3",
  category: "Sistemas",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "O certificado A1 é um arquivo com validade de 1 ano, que pode ser instalado no servidor e costuma ser o mais prático para sistemas que emitem notas sozinhos. O A3 fica em cartão, token ou nuvem, vale de 1 a 5 anos e combina com assinaturas feitas por uma pessoa. Antes de comprar, confirme qual o seu sistema aceita.",
  faq: [
    {
      question: "Qual a validade do certificado A1 e do A3?",
      answer: "Segundo o ITI, o A1 vale 1 ano e o A3 vale de 1 a 5 anos.",
    },
    {
      question: "MEI precisa de certificado digital para emitir nota?",
      answer:
        "A Lei nº 14.063/2020 dispensa o MEI da assinatura qualificada obrigatória nas notas fiscais eletrônicas. O emissor nacional de NFS-e também aceita usuário e senha ou conta gov.br. Confirme regras locais para notas de produto.",
    },
    {
      question: "Dá para emitir o certificado sem sair de casa?",
      answer:
        "Sim. O ITI prevê validação por videoconferência, além da presencial. A certificadora informa os documentos e se o seu caso pode ser feito a distância.",
    },
    {
      question: "Assinatura do gov.br substitui o certificado digital?",
      answer:
        "Nem sempre. São níveis diferentes de assinatura. O INPI, por exemplo, não aceita a assinatura do gov.br no registro de software e exige certificado da ICP-Brasil.",
    },
  ],
  sources: [
    { title: "Certificado digital", publisher: "ITI", url: ITI, date: "14/10/2026" },
    { title: "Obter certificado digital", publisher: "Governo Federal / Serpro", url: SERPRO, date: "15/12/2025" },
    { title: "Lei nº 14.063, de 23 de setembro de 2020", publisher: "Presidência da República", url: LEI },
    { title: "Ajuste SINIEF 07/05", publisher: "Confaz", url: AJUSTE },
    { title: "Perguntas frequentes da NFS-e", publisher: "Portal da NFS-e", url: NFSE },
    {
      title: "Guia básico de programas de computador",
      publisher: "INPI",
      url: "https://www.gov.br/inpi/pt-br/servicos/programas-de-computador/guia-basico",
    },
  ],
  cta: "site",
  related: ["assinatura-eletronica-de-contratos", "sistema-sob-medida-ou-software-pronto", "de-quem-e-o-codigo-do-sistema-sob-medida"],
  Content,
};
