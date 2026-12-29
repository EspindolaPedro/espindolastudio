import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PRIMEIRO =
  "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/julho/receita-federal-gera-o-primeiro-cnpj-em-formato-alfanumerico/";
const FAQ_RFB =
  "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf";
const CALCULO = "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/documentos-tecnicos/cnpj";

function Content() {
  return (
    <>
      <p>
        Um cliente novo tenta se cadastrar no seu sistema, digita o CNPJ dele e aparece “CNPJ inválido”. O número está certo:
        é que agora existe CNPJ com letras. Se o seu sistema, a sua loja ou a sua planilha só aceita números, você pode perder
        a venda ou travar na nota fiscal.
      </p>

      <h2>O que é o CNPJ alfanumérico?</h2>
      <p>
        É o novo formato do CNPJ, que pode misturar letras e números. A{" "}
        <Ext href={PRIMEIRO}>Receita Federal gerou o primeiro em 31 de julho de 2026</Ext>, para uma filial do Banco do Brasil:
        00.000.000/E08G-12. A emissão no novo formato começou aos poucos em 2026.
      </p>
      <Table
        caption="CNPJ antigo e novo, lado a lado"
        head={["Ponto", "Só números", "Alfanumérico"]}
        rows={[
          ["Tamanho", "14 caracteres", "14 caracteres"],
          ["12 primeiras posições", "Números", "Números e letras maiúsculas de A a Z"],
          ["2 últimas posições (dígito verificador)", "Números", "Números"],
          ["Continua válido?", "Sim", "Sim"],
        ]}
      />

      <h2>O CNPJ da minha empresa vai mudar?</h2>
      <p>
        Não. As <Ext href={FAQ_RFB}>perguntas e respostas da Receita</Ext> deixam claro que os números atuais continuam
        válidos e que você não precisa fazer nenhum pedido. O novo formato vale para novas inscrições, inclusive filiais
        abertas por empresas que já existem. Mesmo as novas ainda podem sair só com números.
      </p>

      <h2>Então por que preciso mexer no sistema?</h2>
      <p>
        Porque o seu cliente ou fornecedor pode ter um CNPJ com letras. A Receita alerta para dificuldade na emissão de notas e
        falhas na comunicação com clientes e fornecedores de quem não se adaptar. Ela recomenda revisar:
      </p>
      <ul>
        <li>cadastros de clientes, fornecedores e parceiros;</li>
        <li>emissão e recebimento de documentos fiscais;</li>
        <li>ERP, sistema contábil e faturamento;</li>
        <li>integrações entre sistemas;</li>
        <li>qualquer validação que aceite só números.</li>
      </ul>

      <h2>Como testar em cinco minutos?</h2>
      <p>
        A Receita usa um exemplo oficial no material dela: <strong>12.ABC.345/01DE-35</strong>. Use esse número em um cadastro
        de teste, sem emitir nota, e veja:
      </p>
      <ol>
        <li>O campo deixa digitar letras, inclusive no celular?</li>
        <li>O sistema aceita o número como válido ou acusa erro?</li>
        <li>Depois de salvar, ele aparece igual, com as letras?</li>
        <li>A busca encontra o cliente por esse CNPJ?</li>
        <li>O número sai certo em relatórios e na planilha exportada?</li>
      </ol>
      <Note title="Não esqueça os formulários do site">
        <p>
          Uma máscara antiga no campo de CNPJ da loja ou da página de orçamento pode apagar letras. O cliente digita, a
          letra some e ele desiste. Teste também essas telas.
        </p>
      </Note>

      <h2>O que pedir ao programador ou fornecedor?</h2>
      <ul>
        <li>Guardar o CNPJ como texto, e não como número.</li>
        <li>Aceitar letras nas 12 primeiras posições e converter minúsculas em maiúsculas.</li>
        <li>
          Atualizar o cálculo do dígito verificador. Ele continua no módulo 11, mas cada caractere passa a valer o código ASCII
          menos 48, então a letra A vale 17. A Receita publica{" "}
          <Ext href={CALCULO}>o manual e arquivos de referência</Ext>.
        </li>
        <li>Revisar integrações com banco, transportadora, marketplace e emissor de notas.</li>
        <li>Usar em leitura e busca a mesma regra, para não duplicar cadastros.</li>
      </ul>
      <p>
        Se o sistema é de mensalidade, pergunte ao suporte por escrito se ele já aceita o novo formato. Se é próprio e ninguém
        dá manutenção, vale ler sobre{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida ou software pronto</Link>. A{" "}
        <Link href="/">Espindola Studio</Link> desenvolve sites e sistemas e pode avaliar o seu caso.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "cnpj-alfanumerico-sistema-da-empresa",
  title: "CNPJ com letras: como saber se o sistema da sua empresa aceita o CNPJ alfanumérico",
  seoTitle: "CNPJ alfanumérico: o seu sistema aceita? Como testar",
  description:
    "O CNPJ com letras já é emitido pela Receita. Veja o que muda, por que o seu CNPJ continua igual e como testar se o sistema e o site aceitam.",
  keyword: "CNPJ alfanumérico sistema",
  category: "Sistemas",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "O CNPJ alfanumérico mistura letras e números e começou a ser emitido em 31 de julho de 2026, só para novas inscrições. O CNPJ da sua empresa não muda, mas o seu sistema, a loja e os formulários precisam aceitar o novo formato para cadastrar clientes e emitir notas. Teste com o exemplo da Receita: 12.ABC.345/01DE-35.",
  faq: [
    {
      question: "Preciso trocar o CNPJ da minha empresa?",
      answer: "Não. Os CNPJs só com números continuam válidos e não é preciso fazer nenhum pedido à Receita Federal.",
    },
    {
      question: "Uma filial nova pode ter letras no CNPJ?",
      answer:
        "Sim. O novo formato alcança novas inscrições, inclusive filiais de empresas que já existem. A matriz continua com o número atual.",
    },
    {
      question: "As letras do CNPJ têm algum significado?",
      answer: "Não. Segundo a Receita, elas são aleatórias e não indicam estado, atividade ou tipo de empresa.",
    },
  ],
  sources: [
    { title: "Receita Federal gera o primeiro CNPJ em formato alfanumérico", publisher: "Ministério da Fazenda", url: PRIMEIRO, date: "31/07/2026" },
    { title: "Perguntas e respostas: CNPJ alfanumérico", publisher: "Receita Federal", url: FAQ_RFB },
    { title: "Cálculo do DV do CNPJ alfanumérico", publisher: "Receita Federal", url: CALCULO },
  ],
  cta: "site",
  related: ["nfs-e-nacional-reforma-tributaria", "certificado-digital-a1-ou-a3-empresa", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
