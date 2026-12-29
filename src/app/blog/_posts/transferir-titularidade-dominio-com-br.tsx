import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PROCEDIMENTOS = "https://registro.br/ajuda/procedimentos-administrativos/";
const WHOIS = "https://registro.br/tecnologia/ferramentas/whois/";
const PAGAMENTO = "https://registro.br/ajuda/pagamento-de-dominio/";

function Content() {
  return (
    <>
      <p>
        Muita empresa só descobre que o endereço do site está no nome de outra pessoa quando precisa trocar de agência. O
        domínio .com.br pertence a quem aparece como titular no Registro.br, seja a sua empresa, o ex-sócio ou quem fez o
        site. Veja como conferir e como passar para o seu CNPJ.
      </p>

      <h2>Como saber em nome de quem está o domínio?</h2>
      <p>
        Pesquise o domínio na <Ext href={WHOIS}>consulta Whois do Registro.br</Ext> e olhe o campo do titular. Existem dois papéis
        diferentes, e confundir os dois é o erro mais comum:
      </p>
      <Table
        caption="Titular e contato não são a mesma coisa"
        head={["Papel", "O que é", "Como deveria estar"]}
        rows={[
          ["Titular", "CPF ou CNPJ que detém o domínio", "CNPJ da sua empresa"],
          ["Contato (conta ou ID)", "Pessoa que acessa o painel e administra", "Você ou alguém de confiança da empresa"],
        ]}
      />

      <h2>Como transferir a titularidade do domínio?</h2>
      <p>
        Só o titular atual pode pedir a troca. Ou seja, se o domínio está no nome da agência, é ela que inicia. Pelos{" "}
        <Ext href={PROCEDIMENTOS}>procedimentos do Registro.br</Ext>, o caminho é:
      </p>
      <ol>
        <li>O titular atual entra na conta e abre a aba “Titularidade”.</li>
        <li>Escolhe o domínio e clica em “Procedimento de Transferência de Titularidade”.</li>
        <li>Preenche o formulário e clica em “Gerar Documento”.</li>
        <li>Assina o documento de forma eletrônica, com gov.br de nível Prata ou Ouro ou outra assinatura aceita.</li>
        <li>Envia tudo para o e-mail que aparece no cabeçalho da solicitação.</li>
      </ol>
      <p>O prazo de análise informado é de 2 dias úteis, contados do recebimento dos documentos.</p>

      <h2>Quais documentos são pedidos?</h2>
      <Table
        caption="Documentos conforme quem assina e quem recebe"
        head={["Situação", "O que enviar"]}
        rows={[
          ["Titular atual é pessoa física", "Solicitação assinada e documento oficial com CPF"],
          ["Titular atual é MEI ou empresa individual", "Solicitação assinada e certificado de microempreendedor"],
          [
            "Titular atual é outra empresa",
            "Solicitação assinada pelo administrador, situação cadastral com quadro societário e contrato social ou equivalente",
          ],
          ["Novo titular é pessoa física", "Documento de identidade com CPF"],
          ["Novo titular é empresa", "Comprovante de inscrição e situação do CNPJ na Receita Federal"],
        ]}
      />
      <p>Os arquivos devem ter até 25 MB cada, em PDF, JPG ou PNG.</p>

      <h2>E se o domínio já é meu, mas perdi o acesso?</h2>
      <p>
        Aí o procedimento é outro. Se o titular é o seu CNPJ e a conta que administra é de um antigo funcionário ou
        fornecedor, peça a transferência de contato do titular. Ela serve para quem não tem acesso à conta vinculada ao CNPJ e
        não consegue reabilitá-la. Nesse caso, a sua própria empresa comprova quem é, sem depender do antigo responsável.
      </p>
      <Note title="Se a agência não quiser transferir">
        <p>
          Como o pedido parte do titular atual, tente primeiro um acordo por escrito. Sem acordo, junte contrato, notas e
          comprovantes de pagamento e procure um advogado. Este texto é informativo e não substitui essa orientação.
        </p>
      </Note>

      <h2>O que cuidar antes e depois da troca?</h2>
      <ul>
        <li>
          Confira o vencimento. O Registro.br avisa os contatos do domínio{" "}
          <Ext href={PAGAMENTO}>30 dias antes de cada expiração</Ext>. Se o e-mail cadastrado é da agência antiga, o aviso
          não chega até você.
        </li>
        <li>Anote as configurações de DNS antes de mexer, pois elas ligam o domínio ao site e ao e-mail.</li>
        <li>Separe os acessos: domínio, hospedagem, e-mail e site são coisas diferentes, e você precisa de todos.</li>
        <li>No próximo contrato, escreva que o domínio será registrado no CNPJ da sua empresa.</li>
      </ul>
      <p>
        Está começando agora? Veja <Link href="/blog/como-registrar-dominio-com-br">como registrar um domínio
        .com.br</Link>. Se vai aproveitar para trocar de site, conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "transferir-titularidade-dominio-com-br",
  title: "Domínio no nome da agência: como transferir a titularidade do .com.br para a sua empresa",
  seoTitle: "Como transferir a titularidade de domínio .com.br",
  description:
    "O domínio do seu site está no nome da agência ou do ex-sócio? Veja quem pode pedir a transferência no Registro.br, os documentos e o prazo.",
  keyword: "transferir titularidade de domínio",
  category: "Sites",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "Para transferir um domínio .com.br, o titular atual gera a solicitação no painel do Registro.br, assina de forma eletrônica e envia por e-mail com os documentos das duas partes. A análise leva 2 dias úteis após o recebimento. Se o domínio já está no seu CNPJ e você só perdeu o acesso, o procedimento é a transferência de contato do titular.",
  faq: [
    {
      question: "A agência pode registrar o domínio no nome dela?",
      answer:
        "O registro aceita o CPF ou CNPJ de quem faz o cadastro, então isso acontece. O recomendado é que o titular seja o CNPJ da sua empresa e que isso esteja no contrato.",
    },
    {
      question: "Quanto tempo demora a transferência de titularidade?",
      answer: "O Registro.br informa prazo de análise de 2 dias úteis, contados do recebimento da documentação.",
    },
    {
      question: "O site sai do ar durante a transferência?",
      answer:
        "O procedimento descrito pelo Registro.br trata do titular, não das configurações do site. Por segurança, anote o DNS antes e teste o site e o e-mail depois.",
    },
  ],
  sources: [
    { title: "Procedimentos administrativos", publisher: "Registro.br", url: PROCEDIMENTOS },
    { title: "Whois", publisher: "Registro.br", url: WHOIS },
    { title: "Pagamento de domínio", publisher: "Registro.br", url: PAGAMENTO },
  ],
  cta: "site",
  related: ["como-registrar-dominio-com-br", "mudar-de-dominio-sem-perder-o-google-redirecionamento-301", "de-quem-e-o-codigo-do-sistema-sob-medida"],
  Content,
};
