import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SUSPENSOS = "https://support.google.com/business/answer/4569145?hl=pt-BR";
const CONTESTACAO = "https://support.google.com/business/answer/13597551?hl=pt-BR";
const DIRETRIZES = "https://support.google.com/business/answer/3038177?hl=pt-BR";
const QUALIFICACAO = "https://support.google.com/business/answer/13763036?hl=pt-BR";
const POLITICAS = "https://support.google.com/business/answer/13762416?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Para muita empresa local, o Perfil da Empresa no Google (a ficha que aparece no Maps) traz mais clientes do que o
        próprio site. Quando ele é suspenso, as ligações e as rotas param de chegar de um dia para o outro. Neste guia eu
        explico por que o Google suspende perfis, os erros mais comuns e como pedir a volta do jeito certo.
      </p>

      <h2>Por que o Google suspende o Perfil da Empresa?</h2>
      <p>
        Segundo a <Ext href={SUSPENSOS}>ajuda oficial sobre perfis suspensos</Ext>, perfis que não seguem as diretrizes
        podem ser suspensos ou desativados. As{" "}
        <Ext href={DIRETRIZES}>diretrizes para representar sua empresa no Google</Ext> mostram os motivos mais comuns.
      </p>
      <Table
        caption="Violações comuns que levam à suspensão"
        head={["Problema", "O que o Google diz"]}
        rows={[
          [
            "Palavras-chave no nome",
            "Não é permitido acrescentar slogans, produtos, serviços, localização, telefone ou site ao nome da empresa",
          ],
          ["Escritório virtual", "Endereço alugado só para correspondência, onde a empresa não funciona, não pode ter perfil"],
          ["Caixa postal", "Caixas postais como endereço comercial levam à suspensão do perfil"],
          ["Perfil duplicado", "Só deve haver um perfil por local, mesmo em contas diferentes"],
          ["Quem não é dono", "Só o proprietário ou representante autorizado pode verificar e gerenciar o perfil"],
          ["Empresa só on-line", "Marcas e empresas que só vendem pela internet não se qualificam"],
        ]}
      />
      <Note title="Empresa que atende na casa do cliente">
        <p>
          Prestadores que vão até o cliente, como eletricistas e técnicos, devem configurar uma área de atendimento e não
          mostrar o endereço residencial. O Google recomenda que essa área não passe de cerca de 2 horas de distância de
          onde a empresa fica.
        </p>
      </Note>

      <h2>Qual a diferença entre conta restrita, perfil suspenso e desativado?</h2>
      <p>
        Pela <Ext href={POLITICAS}>visão geral das políticas</Ext>, quando a conta do Google de um comerciante é restrita,
        todos os perfis ligados a ela são suspensos. Perfil suspenso não aceita conteúdo novo até ser restabelecido. Já o
        perfil desativado pode acontecer, por exemplo, quando o Google conclui que a empresa não existe naquele endereço.
        Nos dois casos é preciso pedir o restabelecimento.
      </p>

      <h2>Como pedir a reativação do perfil?</h2>
      <p>
        Antes de tudo, corrija o que estiver fora das regras. Depois, siga os passos da{" "}
        <Ext href={SUSPENSOS}>página oficial</Ext>:
      </p>
      <ol>
        <li>
          Abra a ferramenta de contestações do Perfil da Empresa com a conta do Google que gerencia o perfil e selecione o
          perfil suspenso.
        </li>
        <li>Veja a decisão, o motivo e a política citada pelo Google.</li>
        <li>
          Anexe provas. O Google cita registro oficial da empresa, licença comercial, certidões de regularidade fiscal e
          contas de consumo (luz, telefone, água, internet). Todos os documentos precisam ter o mesmo nome e endereço que
          estão no perfil.
        </li>
        <li>Escreva uma explicação curta e envie. Atenção: cada contestação só pode ser enviada uma vez.</li>
      </ol>
      <p>
        Segundo a <Ext href={CONTESTACAO}>página de contestações</Ext>, a análise pode levar até 5 dias úteis, e o Google
        pede para não mandar várias contestações sobre o mesmo problema antes da resposta. Se a contestação for negada, em
        alguns casos dá para pedir outra análise com provas novas.
      </p>
      <Note title="Não crie outro perfil">
        <p>
          O Google avisa para não criar um perfil novo para a mesma empresa enquanto o antigo está suspenso. Perfil
          duplicado é uma das próprias violações das regras e complica a reativação.
        </p>
      </Note>

      <h2>Como evitar uma nova suspensão?</h2>
      <ul>
        <li>Use no perfil o nome que está na fachada, nos documentos e nas notas, sem acrescentar cidade ou serviço.</li>
        <li>Mantenha endereço e telefone iguais no site, no perfil e nos documentos.</li>
        <li>Deixe a gestão do perfil na conta do dono e dê acesso de administrador para agência ou funcionário.</li>
        <li>
          Peça avaliações sem oferecer nada em troca, como eu explico no guia de{" "}
          <Link href="/blog/como-conseguir-avaliacoes-no-google">avaliações no Google</Link>.
        </li>
      </ul>
      <p>
        Se você ainda não tem perfil, comece pelo guia de{" "}
        <Link href="/blog/como-colocar-empresa-no-google-maps">como colocar a empresa no Google Maps</Link>. E para ter um
        site que reforça as informações do perfil, conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "perfil-da-empresa-suspenso-no-google",
  title: "Perfil da Empresa suspenso no Google: por que acontece e como pedir a reativação",
  seoTitle: "Perfil da Empresa suspenso no Google: como resolver",
  description:
    "Seu perfil no Google Maps foi suspenso? Veja os motivos mais comuns segundo o Google, os documentos aceitos e o passo a passo da contestação.",
  keyword: "perfil da empresa suspenso Google",
  category: "Sites",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "O Google suspende o Perfil da Empresa quando ele não segue as diretrizes, por exemplo com palavras-chave no nome, escritório virtual, caixa postal ou perfil duplicado. Para reativar, corrija o problema e envie uma contestação com provas como registro da empresa e contas de consumo com o mesmo nome e endereço do perfil. Segundo o Google, a análise pode levar até 5 dias úteis.",
  faq: [
    {
      question: "Quanto tempo o Google leva para analisar a contestação?",
      answer:
        "O Google informa que análises e decisões sobre contestações podem levar até 5 dias úteis, e pede para não enviar várias contestações sobre o mesmo problema.",
    },
    {
      question: "Posso criar outro perfil enquanto o meu está suspenso?",
      answer: "Não. O Google avisa para não criar um novo perfil para a mesma empresa. Isso viola as regras de perfil único.",
    },
    {
      question: "Quais documentos ajudam na contestação?",
      answer:
        "O Google cita registro oficial da empresa, licença comercial, certidões de regularidade fiscal e contas de consumo, sempre com o mesmo nome e endereço do perfil.",
    },
    {
      question: "Colocar a cidade no nome da empresa pode suspender o perfil?",
      answer:
        "Sim. As diretrizes proíbem acrescentar informações desnecessárias ao nome, como localização, serviços ou slogans, e dizem que isso pode resultar na suspensão.",
    },
  ],
  sources: [
    { title: "Corrigir perfis suspensos ou desativados", publisher: "Google", url: SUSPENSOS },
    { title: "Contestação de restrições de perfil e conteúdo do Perfil da Empresa", publisher: "Google", url: CONTESTACAO },
    { title: "Diretrizes para representar sua empresa no Google", publisher: "Google", url: DIRETRIZES },
    { title: "Diretrizes de qualificação e propriedade da empresa", publisher: "Google", url: QUALIFICACAO },
    { title: "Visão geral das políticas do Perfil da Empresa no Google", publisher: "Google", url: POLITICAS },
  ],
  cta: "site",
  related: ["como-colocar-empresa-no-google-maps", "como-conseguir-avaliacoes-no-google"],
  Content,
};
