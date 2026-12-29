import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GOOGLE = "https://support.google.com/mail/answer/16604719?hl=pt-BR";
const ENVIAR_COMO = "https://support.google.com/mail/answer/22370?hl=pt-BR";
const TECNOBLOG = "https://tecnoblog.net/noticias/gmail-vai-piorar-na-semana-que-vem-veja-o-que-muda/";

function Content() {
  return (
    <>
      <p>
        Muita empresa pequena tem um e-mail como contato@suaempresa.com.br e lê tudo dentro de um Gmail comum. Se o seu
        Gmail busca essas mensagens sozinho no outro servidor, atenção: esse recurso acaba em janeiro de 2027. Quem não
        ajustar pode parar de ver pedidos de orçamento sem perceber.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        O Google vai desligar dois recursos do Gmail. Na{" "}
        <Ext href={GOOGLE}>página oficial sobre a mudança</Ext>, a empresa informa que novos usuários já não têm acesso
        desde o fim do primeiro trimestre de 2026 e que os usuários atuais podem usar os recursos até janeiro de 2027. O{" "}
        <Ext href={TECNOBLOG}>Tecnoblog</Ext> noticiou em 28 de dezembro que o desligamento começa em 1º de janeiro.
      </p>
      <Table
        caption="O que acaba e o que continua no Gmail"
        head={["Recurso", "Situação"]}
        rows={[
          ["Verificar e-mail de outras contas (busca por POP)", "Acaba"],
          ["Gmailify (filtro de spam e categorias do Gmail em conta de outro provedor)", "Acaba"],
          ["Mensagens que já foram importadas", "Continuam no seu Gmail"],
          ["Ler outra conta no app do Gmail no celular (IMAP)", "Continua"],
          ["Ler o Gmail em programas como Outlook, por POP ou IMAP", "Continua"],
          ["Importação única de mensagens antigas pelo Gmail na web", "Continua, mas sem sincronizar as novas"],
        ]}
      />
      <p>
        Segundo o Tecnoblog, o Google também pretendia encerrar o envio com endereço de outro provedor, mas voltou atrás em
        dezembro. A opção <Ext href={ENVIAR_COMO}>“Enviar e-mail como”</Ext> segue na Central de Ajuda.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        O risco maior é o silêncio. O cliente manda a mensagem, ela chega ao servidor do seu domínio e fica lá. Você abre o
        Gmail, não vê nada e acha que o movimento caiu.
      </p>
      <ul>
        <li>
          <strong>Você é afetado</strong> se o e-mail do seu domínio fica em uma hospedagem e o Gmail vai buscar as
          mensagens.
        </li>
        <li>
          <strong>Você não é afetado por essa mudança</strong> se o e-mail do seu domínio já funciona direto no Google
          Workspace, sem buscar mensagens em outro lugar.
        </li>
        <li>
          <strong>Confira também o formulário do site.</strong> Se ele envia os contatos para o endereço do domínio, esses
          avisos seguem o mesmo caminho e podem parar de aparecer.
        </li>
      </ul>
      <Note title="Como a configuração antiga engana">
        <p>
          Como o envio pelo endereço da empresa pode continuar funcionando, a caixa parece normal. Só a entrada de mensagens
          novas é que para. Por isso, vale testar em vez de supor.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Descubra se você usa o recurso.</strong> No computador, abra o Gmail, clique na engrenagem, em “Ver todas
          as configurações” e na aba “Contas e importação”. Veja se há algum endereço em “Verificar e-mail de outras
          contas”.
        </li>
        <li>
          <strong>Se houver, escolha um caminho.</strong> O Google indica duas saídas: ativar o encaminhamento automático no
          provedor do seu e-mail ou adicionar a conta no app do Gmail do celular.
        </li>
        <li>
          <strong>Mantenha uma cópia no servidor</strong> ao ligar o encaminhamento, se o provedor oferecer essa opção.
        </li>
        <li>
          <strong>Teste.</strong> Mande uma mensagem de outro endereço para o e-mail da empresa e preencha o formulário do
          site. Confirme que os dois chegaram.
        </li>
        <li>
          <strong>Olhe o webmail da hospedagem</strong> nos primeiros dias de janeiro para ver se ficou algo parado.
        </li>
      </ol>
      <p>
        Se a gambiarra já dava trabalho, pode ser a hora de migrar para uma caixa própria. Comparamos as opções no guia de{" "}
        <Link href="/blog/email-profissional-com-dominio">e-mail profissional com o domínio da empresa</Link>. E se o
        formulário do seu site não é confiável, conheça os <Link href="/">sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "gmail-encerra-busca-de-emails-pop-janeiro-2027",
  title: "Gmail deixa de buscar e-mails de outras contas em janeiro: confira se a sua empresa vai parar de receber mensagens",
  seoTitle: "Gmail encerra busca por POP em janeiro: o que fazer",
  description:
    "O Gmail encerra em janeiro de 2027 a busca de e-mails de outras contas por POP e o Gmailify. Veja se a sua empresa é afetada e como não perder mensagens.",
  keyword: "Gmail POP janeiro 2027",
  category: "Notícias",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "O Google encerra em janeiro de 2027 a opção do Gmail que busca mensagens de outras contas por POP, além do Gmailify. Empresas que leem o e-mail do próprio domínio dentro de um Gmail comum podem deixar de ver mensagens novas. A saída é ativar o encaminhamento automático no provedor do e-mail ou adicionar a conta no app do Gmail no celular.",
  faq: [
    {
      question: "Vou perder os e-mails que já estão no Gmail?",
      answer: "Não. O Google informa que todas as mensagens sincronizadas antes do encerramento continuam no Gmail.",
    },
    {
      question: "O app do Gmail no celular continua lendo o e-mail da empresa?",
      answer:
        "Sim. O app no Android, iPhone e iPad usa conexão IMAP, que não faz parte do encerramento. Você pode adicionar a conta do domínio nele.",
    },
    {
      question: "Quem usa Google Workspace precisa fazer algo?",
      answer:
        "Se o e-mail do domínio já chega direto no Workspace, essa mudança não atinge a entrada das mensagens. Confira apenas se alguém da equipe usa o Gmail para buscar mensagens de outro provedor.",
    },
  ],
  sources: [
    { title: "Saiba mais sobre as mudanças futuras no Gmailify e no POP do Gmail", publisher: "Google", url: GOOGLE },
    { title: "Enviar e-mails de um endereço ou alias diferente", publisher: "Google", url: ENVIAR_COMO },
    { title: "Gmail vai piorar na semana que vem; veja o que muda", publisher: "Tecnoblog", url: TECNOBLOG, date: "28/12/2026" },
  ],
  cta: "site",
  related: ["email-profissional-com-dominio", "google-workspace-com-gemini-para-empresas", "transferir-titularidade-dominio-com-br"],
  Content,
};
