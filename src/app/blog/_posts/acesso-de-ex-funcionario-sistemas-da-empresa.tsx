import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ANPD =
  "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte";
const WORKSPACE = "https://knowledge.workspace.google.com/admin/users/maintain-data-security-after-an-employee-leaves?hl=pt-BR";
const CERT = "https://cartilha.cert.br/fasciculos/autenticacao/fasciculo-autenticacao.pdf";

function Content() {
  return (
    <>
      <p>
        O funcionário saiu na sexta. Na segunda, ele ainda entra no e-mail da empresa, na conta de anúncios e na lista de
        clientes. Não precisa haver má intenção para dar problema: basta a senha antiga vazar em outro lugar. Cortar acessos é
        rápido quando existe uma lista. Sem lista, sempre fica alguma porta aberta.
      </p>

      <h2>Quais acessos preciso cortar?</h2>
      <Table
        caption="Lista para conferir na saída de alguém da equipe"
        head={["Onde", "O que fazer"]}
        rows={[
          ["E-mail da empresa", "Trocar a senha, encerrar sessões e guardar as mensagens importantes"],
          ["Sistema de vendas, estoque ou agenda", "Desativar o usuário, sem apagar o histórico dele"],
          ["Google Ads e Meta Ads", "Remover a pessoa da lista de usuários da conta"],
          ["Instagram e Facebook", "Remover a permissão. Se a senha era dividida, trocar"],
          ["WhatsApp Business", "Conferir os aparelhos conectados e remover os antigos"],
          ["Painel do site e hospedagem", "Remover o usuário e trocar senhas compartilhadas"],
          ["Pastas e planilhas na nuvem", "Tirar o compartilhamento e passar os arquivos para outra conta"],
          ["Banco e meios de pagamento", "Remover o usuário e rever os limites"],
        ]}
      />

      <h2>Trocar a senha do e-mail resolve?</h2>
      <p>
        Nem sempre. A <Ext href={WORKSPACE}>orientação do Google para administradores do Workspace</Ext> vai além da senha.
        Entre as medidas estão:
      </p>
      <ul>
        <li>remover o e-mail e o telefone de recuperação da pessoa, para ela não recuperar a conta;</li>
        <li>revogar os aplicativos que tinham autorização de acesso;</li>
        <li>redefinir os cookies de login, que mantêm a sessão aberta;</li>
        <li>revogar chaves de segurança e senhas de aplicativo;</li>
        <li>apagar os dados da empresa no celular da pessoa, à distância;</li>
        <li>transferir os arquivos para outra conta antes de excluir a antiga.</li>
      </ul>
      <p>
        Outros serviços têm recursos parecidos, com nomes diferentes. Procure por “sessões”, “dispositivos conectados” e
        “aplicativos autorizados”.
      </p>

      <h2>O que a ANPD recomenda para pequenas empresas?</h2>
      <p>
        O <Ext href={ANPD}>guia de segurança da informação da ANPD</Ext> para negócios de pequeno porte traz quatro ideias que
        evitam esse problema na origem:
      </p>
      <ol>
        <li>
          <strong>Cada pessoa com o próprio usuário.</strong> A ANPD chama a senha dividida entre funcionários de vetor crítico
          de vulnerabilidade.
        </li>
        <li>
          <strong>Menor acesso necessário.</strong> Cada um vê só o que precisa para trabalhar, e poucos são administradores.
        </li>
        <li>
          <strong>Verificação em mais de uma etapa</strong> nos sistemas com dados pessoais. O{" "}
          <Ext href={CERT}>CERT.br</Ext> prefere chave física ou aplicativo de códigos ao SMS.
        </li>
        <li>
          <strong>Termo de confidencialidade</strong> assinado pelos funcionários.
        </li>
      </ol>
      <Note title="O caso do login único">
        <p>
          Se todos entram com o mesmo usuário, cortar uma pessoa obriga a trocar a senha de todas. E, se algo sumir do sistema,
          não há como saber quem apagou.
        </p>
      </Note>

      <h2>O que o sistema da empresa precisa ter?</h2>
      <p>Ao contratar ou encomendar um sistema, pergunte se ele permite:</p>
      <ul>
        <li>criar um usuário por pessoa, sem custo que incentive a dividir login;</li>
        <li>definir perfis, como vendedor, financeiro e administrador;</li>
        <li>desativar alguém na hora e manter o histórico;</li>
        <li>encerrar as sessões abertas daquele usuário;</li>
        <li>ver o registro de quem alterou ou exportou dados.</li>
      </ul>

      <h2>Como transformar isso em rotina?</h2>
      <ol>
        <li>Faça hoje uma planilha com cada serviço que a empresa usa e quem tem acesso.</li>
        <li>Escolha uma pessoa responsável por atualizar a lista.</li>
        <li>Na saída de alguém, siga a lista no mesmo dia.</li>
        <li>A cada três meses, confira se sobrou usuário de quem já saiu.</li>
      </ol>
      <p>
        O intervalo de três meses é sugestão nossa. Vale o mesmo cuidado com agência e fornecedor: quando o contrato acaba, o
        acesso acaba junto. Se descobrir que alguém entrou onde não devia, veja{" "}
        <Link href="/blog/vazamento-de-dados-comunicar-anpd">quando comunicar a ANPD e os clientes</Link>.
      </p>
      <p>
        Seu sistema não separa usuários? A <Link href="/">Espindola Studio</Link> desenvolve sistemas sob medida com perfis de
        acesso.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "acesso-de-ex-funcionario-sistemas-da-empresa",
  title: "Funcionário saiu da empresa: como cortar o acesso a e-mail, sistemas e redes sociais",
  seoTitle: "Funcionário saiu: como cortar os acessos",
  description:
    "Lista do que revogar quando alguém sai da empresa: e-mail, sistema, anúncios, redes e WhatsApp. Com recomendações da ANPD, do CERT.br e do Google.",
  keyword: "acesso de ex-funcionário aos sistemas",
  category: "Sistemas",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "No dia da saída, desative o usuário da pessoa em cada sistema, remova as permissões em contas de anúncio e redes sociais e encerre as sessões abertas no e-mail. Trocar a senha nem sempre basta: é preciso remover dados de recuperação e aplicativos autorizados. Para facilitar, a ANPD sugere que cada funcionário tenha o próprio login e só o acesso necessário.",
  faq: [
    {
      question: "Devo apagar o usuário ou só desativar?",
      answer:
        "No sistema da empresa, prefira desativar, para manter o histórico de vendas e alterações. No e-mail, transfira os dados importantes antes de excluir a conta.",
    },
    {
      question: "Todos usam a mesma senha. O que faço quando alguém sai?",
      answer:
        "Troque a senha no mesmo dia e encerre as sessões abertas. Depois, crie um usuário por pessoa. A ANPD sugere não permitir senhas compartilhadas.",
    },
    {
      question: "Isso tem relação com a LGPD?",
      answer:
        "Tem. Empresas de pequeno porte também precisam adotar medidas de segurança para proteger dados pessoais, e o controle de acesso é uma das medidas do guia da ANPD.",
    },
  ],
  sources: [
    {
      title: "Guia orientativo sobre segurança da informação para agentes de tratamento de pequeno porte",
      publisher: "ANPD",
      url: ANPD,
      date: "10/2021",
    },
    {
      title: "Manter a segurança dos dados depois que um funcionário sai da organização",
      publisher: "Google Workspace",
      url: WORKSPACE,
      date: "03/12/2026",
    },
    { title: "Fascículo Autenticação da Cartilha de Segurança para Internet", publisher: "CERT.br", url: CERT },
  ],
  cta: "site",
  related: ["vazamento-de-dados-comunicar-anpd", "backup-para-empresas", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
