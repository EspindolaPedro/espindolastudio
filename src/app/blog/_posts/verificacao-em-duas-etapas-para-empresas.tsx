import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CERT = "https://cartilha.cert.br/fasciculos/autenticacao/fasciculo-autenticacao.pdf";
const CONTA = "https://support.google.com/accounts/answer/185839?hl=pt-BR";
const ADS = "https://support.google.com/google-ads/answer/12864186?hl=pt-BR";

function Content() {
  return (
    <>
      <p>Pense na senha do e-mail da empresa. Quem entra ali consegue pedir “esqueci minha senha” no banco, na loja virtual, no Instagram e na conta de anúncios. A verificação em duas etapas coloca uma segunda porta nesse caminho, e ativar leva poucos minutos.</p>

      <h2>O que é a verificação em duas etapas?</h2>
      <p>É uma confirmação extra no login, além da senha: um código, um toque no celular ou uma chave física. Segundo a <Ext href={CERT}>cartilha do CERT.br</Ext>, mesmo que alguém descubra a sua senha, ainda vai precisar dessa outra informação para entrar.</p>

      <h2>Qual método é mais seguro?</h2>
      <Table
        caption="Métodos em ordem de preferência, com base no CERT.br e no Google"
        head={["Método", "Como funciona", "Quando usar"]}
        rows={[
          ["Chave de segurança física", "Um pequeno dispositivo que confirma o login", "E-mail principal e contas de administrador. O CERT.br a considera a opção mais segura"],
          ["Aplicativo gerador de códigos", "O celular mostra um código que muda", "Boa escolha para a equipe"],
          ["Aviso no celular", "Você toca em “Sim” para permitir o acesso", "Prático para a Conta do Google. Recuse se não foi você"],
          ["Código por SMS", "Chega por mensagem de texto", "Só quando não houver outra opção"],
        ]}
      />
      <p>O Google também oferece a chave de acesso, que usa a digital, o rosto ou o bloqueio de tela. Ela <Ext href={CONTA}>dispensa a segunda etapa porque confirma que o aparelho está com você</Ext>.</p>

      <h2>Por quais contas devo começar?</h2>
      <ol>
        <li><strong>E-mail principal</strong>, porque ele recupera as outras senhas.</li>
        <li><strong>Banco e meios de pagamento.</strong></li>
        <li><strong>Domínio e hospedagem do site.</strong></li>
        <li><strong>Contas de anúncios.</strong> O Google <Ext href={ADS}>recomenda a verificação a todos os anunciantes</Ext>, e o administrador pode configurar a exigência na conta.</li>
        <li><strong>WhatsApp, Instagram e Facebook da empresa.</strong> Procure a opção nas configurações de segurança de cada um.</li>
        <li><strong>Sistema de gestão e painel da loja virtual.</strong></li>
      </ol>

      <h2>Como ativar na Conta do Google?</h2>
      <ol>
        <li>Abra a sua Conta do Google e entre em <strong>Segurança e login</strong>.</li>
        <li>Em “Como você faz login no Google”, escolha <strong>Ativar a verificação em duas etapas</strong>.</li>
        <li>Siga as instruções e cadastre mais de um método.</li>
      </ol>
      <p>Se a conta for do Google Workspace, as instruções podem não funcionar e a configuração fica com o administrador.</p>

      <h2>E quando várias pessoas usam a mesma senha?</h2>
      <p>Aqui a verificação costuma travar: o código chega no celular de uma pessoa e as outras ficam de fora. Passar o código no grupo do WhatsApp anula a proteção, e o CERT.br orienta a nunca repassar senhas nem códigos.</p>
      <p>A solução é dar um usuário para cada pessoa, com a permissão que ela precisa. Isso também facilita muito <Link href="/blog/acesso-de-ex-funcionario-sistemas-da-empresa">cortar o acesso quando alguém sai da empresa</Link>.</p>
      <Note title="Se o seu sistema só tem um login para todo mundo">
        <p>Pergunte ao fornecedor se ele oferece usuários individuais, níveis de permissão, verificação em duas etapas e registro de quem fez o quê. Se a resposta for não para tudo, está na hora de planejar a troca.</p>
      </Note>

      <h2>E se eu perder o celular?</h2>
      <ul>
        <li>Gere os códigos de backup hoje e guarde em local seguro, fora do próprio celular.</li>
        <li>Mantenha telefone e e-mail de recuperação atualizados. No Google, a mudança pode levar até 7 dias para valer.</li>
        <li>Ao trocar de aparelho, transfira o aplicativo de códigos antes de apagar o antigo.</li>
        <li>Tenha um segundo administrador nas contas mais importantes.</li>
        <li>Remova o aparelho perdido da lista de dispositivos confiáveis.</li>
      </ul>
      <p>A verificação reduz o risco de invasão, mas não recupera arquivo perdido. Para isso, veja <Link href="/blog/backup-para-empresas">como montar o backup da empresa</Link>. Se você precisa de um sistema com acessos individuais desde o início, fale com a <Link href="/">Espindola Studio</Link>.</p>
    </>
  );
}

export const post: Post = {
  slug: "verificacao-em-duas-etapas-para-empresas",
  title: "Verificação em duas etapas na empresa: por quais contas começar e qual método usar",
  seoTitle: "Verificação em duas etapas para empresas: guia",
  description:
    "Veja qual método de verificação em duas etapas é mais seguro, por quais contas da empresa começar e o que fazer quando a equipe divide a senha.",
  keyword: "verificação em duas etapas empresa",
  category: "Sistemas",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 5,
  answer:
    "A verificação em duas etapas pede uma confirmação além da senha e deve começar pelo e-mail principal da empresa, que recupera todas as outras contas. Prefira chave de segurança física ou aplicativo gerador de códigos, e deixe o SMS para quando não houver alternativa. Cada pessoa da equipe deve ter o próprio usuário.",
  faq: [
    { question: "Verificação por SMS serve?", answer: "É melhor do que só a senha, mas o CERT.br recomenda usar SMS apenas se não houver outra opção. Prefira o aplicativo de códigos ou a chave física." },
    { question: "Recebi um pedido de login que não fiz. O que faço?", answer: "Recuse. Depois acesse a conta diretamente, sem clicar em links, e troque a senha, porque alguém pode tê-la descoberto." },
    { question: "Posso passar o código para o suporte ou para um colega?", answer: "Não. O CERT.br orienta a nunca repassar senhas ou códigos de verificação por mensagem, e-mail ou ligação." },
  ],
  sources: [
    { title: "Fascículo Autenticação da Cartilha de Segurança para Internet", publisher: "CERT.br", url: CERT, date: "11/2022" },
    { title: "Ativar a verificação em duas etapas", publisher: "Ajuda da Conta do Google", url: CONTA },
    { title: "Proteger sua conta do Google Ads: verificação em duas etapas", publisher: "Ajuda do Google Ads", url: ADS },
  ],
  cta: "site",
  related: ["acesso-de-ex-funcionario-sistemas-da-empresa", "backup-para-empresas", "vazamento-de-dados-comunicar-anpd"],
  Content,
};
