import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TRANSICAO = "https://support.google.com/gemini/answer/18560919?hl=pt-BR";
const CRIAR = "https://support.google.com/gemini/answer/17094296?hl=pt-BR";
const ESCREVER = "https://support.google.com/gemini/answer/17102773?hl=pt-BR";
const PRIVACIDADE = "https://support.google.com/gemini/answer/13594961?hl=pt-BR";

function Content() {
  return (
    <>
      <p>Se toda semana você cola no Gemini o mesmo texto de três parágrafos explicando como a sua empresa fala, existe um jeito melhor. As habilidades guardam essas instruções e o Gemini passa a usá-las quando o assunto aparece.</p>

      <h2>O que são as habilidades do Gemini?</h2>
      <p>São <Ext href={CRIAR}>instruções personalizadas que você cria uma vez e usa em qualquer conversa</Ext>. Elas podem incluir arquivos, como um modelo de orçamento. Dá para chamar uma habilidade digitando / na conversa ou deixar que o Gemini perceba sozinho quando ela é útil.</p>

      <h2>O que aconteceu com os Gems?</h2>
      <p>As habilidades estão tomando o lugar deles. Segundo o <Ext href={TRANSICAO}>Google, a troca vale desde novembro de 2026 para contas pessoais</Ext> e chega em 2027 às contas de trabalho e escolares. Os Gems existentes serão recriados automaticamente como habilidades.</p>
      <Note title="Usa o Gemini pelo Google Workspace?">
        <p>A página do Google ainda informa que a liberação para contas de trabalho virá “em breve”. Se a opção não aparecer para você, continue com os Gems e guarde as instruções em um documento para facilitar a mudança.</p>
      </Note>

      <h2>Quais tarefas da empresa valem uma habilidade?</h2>
      <Table
        caption="Ideias para pequenas empresas"
        head={["Tarefa", "O que escrever nas instruções"]}
        rows={[
          ["Responder avaliações no Google", "Tom de voz, tamanho máximo e o que nunca prometer"],
          ["Montar orçamento", "Itens obrigatórios, prazo de validade e formas de pagamento"],
          ["Descrever produto da loja", "Ordem das informações, medidas e palavras proibidas"],
          ["Transformar um texto em post", "Estrutura da legenda e chamada final"],
          ["Resumir reunião", "Decisões, responsáveis e prazos, em lista"],
        ]}
      />
      <p>O próprio Google indica <Ext href={ESCREVER}>quando não vale criar uma</Ext>: tarefa que você fará uma única vez, que o Gemini já resolve bem ou que muda o tempo todo.</p>

      <h2>Como criar uma habilidade no computador?</h2>
      <ol>
        <li>Entre em gemini.google.com com uma conta de maior de 18 anos.</li>
        <li>Na barra lateral, clique em <strong>Personalizar</strong>. Se não aparecer, clique antes em <strong>Mais</strong>.</li>
        <li>Abra <strong>Habilidades</strong> e clique em <strong>Criar</strong>.</li>
        <li>Escolha <strong>Criar manualmente</strong> ou <strong>Criar com o Gemini</strong>, que ajuda a montar o texto.</li>
        <li>Preencha nome, descrição e instruções. Adicione arquivos, se precisar.</li>
        <li>Clique em <strong>Criar</strong> e teste com um caso real.</li>
      </ol>

      <h2>Como escrever instruções que funcionam?</h2>
      <p>O ponto mais importante é a descrição, porque o Gemini olha só o nome e a descrição para decidir se a habilidade serve. O Google sugere escrever “Use quando…” com situações específicas. Um exemplo nosso:</p>
      <ul>
        <li><strong>Nome:</strong> responder-avaliacao-do-google</li>
        <li><strong>Descrição:</strong> Escreve respostas para avaliações de clientes. Use quando o usuário colar uma avaliação do Google, positiva ou negativa.</li>
        <li><strong>Instruções:</strong> Responda em até quatro linhas. Agradeça e cite um ponto do comentário. Em avaliação negativa, peça desculpas pelo ocorrido e convide para conversar pelo telefone da loja. Não ofereça desconto nem discuta detalhes do atendimento.</li>
      </ul>
      <p>Deixe as regras curtas e inclua um exemplo do resultado que você espera. Se quiser praticar antes, veja <Link href="/blog/como-escrever-prompt-para-empresa">como escrever um bom prompt</Link>.</p>

      <h2>É seguro colocar dados da empresa?</h2>
      <p>Regras de tom, modelos e perguntas frequentes não costumam ser problema. Já CPF, contratos e dados de clientes devem ficar de fora. O <Ext href={PRIVACIDADE}>aviso de privacidade do Gemini</Ext> pede que o usuário não insira informações confidenciais que não queira ver analisadas por revisores ou usadas para melhorar os serviços. Contas de trabalho podem ter termos diferentes.</p>
      <p>E lembre: a habilidade ajuda a escrever, mas quem confere o preço e o prazo é você. Quando a tarefa precisa rodar sozinha, sem alguém copiando e colando, o caminho já é uma automação, que a <Link href="/">Espindola Studio</Link> desenvolve sob medida.</p>
    </>
  );
}

export const post: Post = {
  slug: "habilidades-do-gemini-para-empresas",
  title: "Habilidades do Gemini: como ensinar a IA a trabalhar do jeito da sua empresa",
  seoTitle: "Habilidades do Gemini: como criar para a empresa",
  description:
    "As habilidades estão substituindo os Gems. Veja o que são, como criar a sua passo a passo, ideias para pequenas empresas e cuidados com dados.",
  keyword: "habilidades do Gemini",
  category: "IA e automação",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 5,
  answer:
    "Habilidades são instruções que você salva no Gemini para ele repetir uma tarefa do seu jeito, como responder avaliações ou montar orçamentos. Elas estão substituindo os Gems: desde novembro de 2026 nas contas pessoais e em 2027 nas de trabalho. Para criar uma, abra Personalizar, Habilidades e Criar em gemini.google.com.",
  faq: [
    { question: "Vou perder os Gems que já criei?", answer: "Segundo o Google, eles serão recriados automaticamente como habilidades. Também é possível refazer à mão, copiando nome, descrição e instruções." },
    { question: "Quantas habilidades posso ter?", answer: "Você pode criar quantas quiser, mas só 100 podem ficar ativas ao mesmo tempo. Os arquivos de uma habilidade podem somar até 100 MB." },
    { question: "Posso compartilhar uma habilidade com a equipe?", answer: "Sim, pelo site gemini.google.com. Se a habilidade tiver arquivos, é preciso compartilhar o acesso a eles também." },
  ],
  sources: [
    { title: "Sobre a transição dos Gems para habilidades", publisher: "Ajuda do Gemini", url: TRANSICAO },
    { title: "Criar e gerenciar habilidades para os apps do Gemini", publisher: "Ajuda do Gemini", url: CRIAR },
    { title: "Escrever habilidades eficazes para os apps do Gemini", publisher: "Ajuda do Gemini", url: ESCREVER },
    { title: "Central de privacidade dos apps do Gemini", publisher: "Ajuda do Gemini", url: PRIVACIDADE },
  ],
  cta: "site",
  related: ["como-escrever-prompt-para-empresa", "google-workspace-com-gemini-para-empresas", "chatgpt-na-empresa-dados-de-clientes-lgpd"],
  Content,
};
