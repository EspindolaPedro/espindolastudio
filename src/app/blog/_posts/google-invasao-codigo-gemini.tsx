import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GOOGLE =
  "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/";
const TECNOBLOG = "https://tecnoblog.net/noticias/surpresa-natalina-hacker-invade-google-e-rouba-codigo-do-gemini/";
const CERT = "https://cartilha.cert.br/fasciculos/autenticacao/fasciculo-autenticacao.pdf";
const ANPD =
  "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte";

function Content() {
  return (
    <>
      <p>
        Um invasor entrou em um ambiente de testes do Google no Natal e copiou código de dois modelos de inteligência
        artificial. Se a sua empresa usa o Gemini, o Gmail ou o Drive, a primeira pergunta é se os seus dados vazaram. Pelo
        que o Google informou até agora, não há sinal disso. Mas a porta de entrada do ataque interessa a qualquer negócio.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Em <Ext href={GOOGLE}>comunicado oficial</Ext>, o Google contou que a invasão ocorreu nos dias 24 e 25 de dezembro de
        2026, em um ambiente de testes na nuvem separado dos demais. O invasor explorou uma vulnerabilidade que envolvia a
        credencial de um funcionário e obteve cópias de código de versões do Gemini 4 Hydrogen e do Gemini 4 Carbon.
      </p>
      <Table
        caption="O que se sabe até 30 de dezembro de 2026"
        head={["Ponto", "O que o Google informou"]}
        rows={[
          ["Dados de clientes e usuários", "Nenhum sinal de acesso indevido"],
          ["Modelos alterados", "Nenhum sinal de adulteração"],
          ["Participação de alguém de dentro", "Nenhum sinal"],
          ["Produtos e serviços", "Funcionando normalmente"],
          ["Quem fez", "Ainda não identificado. A empresa trabalha com as autoridades"],
        ]}
      />
      <p>
        O <Ext href={TECNOBLOG}>Tecnoblog</Ext> observa que o Google não detalhou a falha nem esclareceu se os chamados pesos
        dos modelos, que guardam o que a IA aprendeu no treinamento, estavam entre os arquivos copiados.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        No uso do dia a dia, nada muda por enquanto. O comunicado não pede troca de senha nem outra providência dos clientes.
        Como a investigação continua, vale acompanhar a página oficial.
      </p>
      <p>
        A lição está no caminho do ataque: a credencial de uma pessoa. A pequena empresa também depende de contas de pessoas
        para abrir o e-mail, o gerenciador de anúncios, o painel do site e o sistema de vendas. Muitas vezes com a mesma
        senha, dividida entre três funcionários.
      </p>
      <p>
        Há outro ponto em comum. O invasor entrou em um ambiente de testes. Empresas menores também têm os seus: a cópia
        antiga do site, a versão de teste do sistema, a planilha exportada para “só conferir uma coisa”. Se houver dados reais
        de clientes ali, a proteção precisa ser a mesma do sistema principal.
      </p>
      <Note title="Cuidado com o golpe que vem depois">
        <p>
          Notícia grande costuma virar isca. Desconfie de mensagem dizendo que a sua conta Google foi afetada e pedindo senha
          ou código. Em vez de clicar, digite o endereço do serviço no navegador e confira por lá.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Ligue a verificação em duas etapas</strong> no e-mail principal, nas contas de anúncio e no painel do site.
          A <Ext href={CERT}>cartilha do CERT.br</Ext> recomenda chave física ou aplicativo gerador de códigos e deixa o SMS
          para quando não houver outra opção.
        </li>
        <li>
          <strong>Negue pedidos de login que você não fez.</strong> Se o celular pedir autorização do nada, alguém pode já ter
          a sua senha. Recuse e troque a senha.
        </li>
        <li>
          <strong>Acabe com a senha compartilhada.</strong> O <Ext href={ANPD}>guia de segurança da ANPD</Ext> para pequenos
          negócios sugere não permitir contas ou senhas divididas entre funcionários.
        </li>
        <li>
          <strong>Dê a cada pessoa só o acesso necessário.</strong> Quem publica post não precisa ser administrador de tudo.
        </li>
        <li>
          <strong>Procure cópias de teste esquecidas</strong> do site e do sistema. Apague ou proteja as que tiverem dados
          reais.
        </li>
        <li>
          <strong>Revise quem já saiu.</strong> Temos um passo a passo sobre{" "}
          <Link href="/blog/acesso-de-ex-funcionario-sistemas-da-empresa">como cortar o acesso de ex-funcionários</Link>.
        </li>
      </ol>
      <p>
        Se o seu site ou sistema depende de um login único que todo mundo conhece, a{" "}
        <Link href="/">Espindola Studio</Link> pode ajudar a organizar isso.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-invasao-codigo-gemini",
  title: "Hacker invade ambiente de testes do Google e copia código do Gemini: o que a sua empresa deve fazer",
  seoTitle: "Hacker invade Google e copia código do Gemini",
  description:
    "O Google confirmou a invasão de um ambiente de testes e a cópia de código do Gemini. Veja se há risco para os seus dados e o que revisar na empresa.",
  keyword: "hacker Google Gemini",
  category: "Notícias",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 4,
  answer:
    "O Google confirmou que um invasor entrou em um ambiente de testes na nuvem em 24 e 25 de dezembro de 2026 e copiou código de versões do Gemini 4 Hydrogen e do Gemini 4 Carbon. A empresa diz não haver sinal de acesso a dados de clientes ou usuários. O ataque explorou uma falha ligada à credencial de um funcionário, um bom motivo para revisar senhas e acessos na sua empresa.",
  faq: [
    {
      question: "Meus dados no Gmail ou no Gemini vazaram?",
      answer:
        "O Google afirma não ter encontrado sinal de acesso indevido a dados de clientes, de usuários ou de treinamento. A investigação continua, então acompanhe o comunicado oficial.",
    },
    {
      question: "Preciso trocar a senha da conta Google?",
      answer:
        "O comunicado não pede isso. Vale trocar se a senha for repetida em outros serviços ou conhecida por mais de uma pessoa, e ativar a verificação em duas etapas.",
    },
    {
      question: "Devo parar de usar o Gemini na empresa?",
      answer:
        "Pelo que foi divulgado, não há motivo ligado a este caso. O Google diz que os serviços seguem normais. O cuidado de sempre continua valendo: não cole dados pessoais de clientes sem necessidade.",
    },
  ],
  sources: [
    { title: "Unauthorized exfiltration from a testing environment", publisher: "Google", url: GOOGLE, date: "29/12/2026" },
    {
      title: "Surpresa natalina: hacker invade Google e rouba código do Gemini",
      publisher: "Tecnoblog",
      url: TECNOBLOG,
      date: "30/12/2026",
    },
    { title: "Fascículo Autenticação da Cartilha de Segurança para Internet", publisher: "CERT.br", url: CERT },
    {
      title: "Guia orientativo sobre segurança da informação para agentes de tratamento de pequeno porte",
      publisher: "ANPD",
      url: ANPD,
      date: "10/2021",
    },
  ],
  cta: "site",
  related: [
    "acesso-de-ex-funcionario-sistemas-da-empresa",
    "vazamento-de-dados-comunicar-anpd",
    "chatgpt-na-empresa-dados-de-clientes-lgpd",
  ],
  Content,
};
