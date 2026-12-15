import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GOOGLE_BLOG = "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/";
const GBP_CALLS = "https://support.google.com/business/answer/7690269?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Nesta segunda-feira, 14 de dezembro de 2026, o Google lançou um novo agente no aplicativo Gemini que resolve
        tarefas pelo usuário: organiza a agenda, rascunha e-mails, compara preços, compra quando aparece uma promoção e
        até liga para empresas para pedir orçamento. Por enquanto, o agente completo vale só para alguns países, mas a
        direção é clara: o cliente da sua empresa vai, cada vez mais, mandar uma IA pesquisar e perguntar no lugar dele.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        No <Ext href={GOOGLE_BLOG}>anúncio oficial no blog do Google</Ext>, a empresa apresentou o novo Gemini agent, uma
        conversa contínua em uma nova aba “Agent” do aplicativo. Os pontos principais:
      </p>
      <Table
        head={["O que o agente faz", "Detalhe informado pelo Google"]}
        rows={[
          ["Resumo diário", "Prioridades do dia, conflitos de agenda e e-mails importantes, com avisos como uma fatura a vencer"],
          ["Tarefas em segundo plano", "Pesquisa produtos e preços na web, coloca prazos na agenda e prepara respostas no Gmail"],
          ["Compras", "Monitora ofertas de um produto e finaliza a compra com Google Pay quando a promoção aparece"],
          ["Ligações para empresas", "Liga para empresas para comparar orçamentos, checar estoque ou marcar um serviço e devolve um resumo"],
          ["Controle do usuário", "Ações importantes, como enviar mensagem ou concluir compra, pedem confirmação"],
        ]}
      />
      <p>
        Onde está disponível: o agente começou a ser liberado sem custo nos Estados Unidos, Canadá, Austrália e Coreia
        do Sul, com expansão para mais países prevista para o início do ano que vem. As ligações para empresas, pelo
        próprio rodapé do anúncio, funcionam só nos Estados Unidos, Canadá, Austrália e Nova Zelândia. Já os novos
        recursos de agente do Gemini Live, por voz, foram lançados globalmente em mais de 70 idiomas.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        No Brasil, nada muda amanhã: o agente completo ainda não chegou aqui, e as ligações automáticas também não. Mas
        acho importante olhar para o que vem. Hoje o cliente pesquisa, abre três sites, manda mensagem para duas
        empresas e decide. Com um agente desses, quem pesquisa, compara e pergunta é a IA, e ela vai usar as informações
        que encontrar sobre a sua empresa na internet.
      </p>
      <p>Na minha leitura, três coisas ficam mais importantes:</p>
      <ul>
        <li>
          <strong>Informação clara e atualizada:</strong> horário, endereço, telefone, preços e serviços precisam estar
          certos no site e no Perfil da Empresa no Google. Um agente não “adivinha” o que está desatualizado.
        </li>
        <li>
          <strong>Preço e disponibilidade visíveis:</strong> se o agente vai comparar orçamentos, a empresa que mostra
          faixa de preço, prazo e condições sai na frente de quem só diz “chama no WhatsApp”.
        </li>
        <li>
          <strong>Atendimento que responde rápido:</strong> o Google já explica, na{" "}
          <Ext href={GBP_CALLS}>ajuda do Perfil da Empresa</Ext>, que pode ligar para empresas em nome de clientes para
          fazer agendamentos e confirmar preço e disponibilidade de produtos e serviços, em regiões e idiomas
          específicos. A empresa que atende bem esse tipo de contato entra na lista de opções.
        </li>
      </ul>
      <Note title="Sem exagero">
        <p>
          Isso não significa que site, anúncio e WhatsApp deixam de importar. O agente consulta exatamente essas fontes.
          O que muda é que informação confusa ou desatualizada passa a custar mais caro, porque a IA simplesmente escolhe
          outra empresa.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Revise o Perfil da Empresa no Google:</strong> horário (inclusive de fim de ano), telefone, categorias
          e serviços. O guia de <Link href="/blog/como-colocar-empresa-no-google-maps">como colocar a empresa no Google
          Maps</Link> mostra o caminho.
        </li>
        <li>
          <strong>Deixe preços, prazos e condições no site</strong>, pelo menos em faixa (“a partir de”), numa página
          fácil de ler.
        </li>
        <li>
          <strong>Se tem loja virtual, informe frete e devolução ao Google.</strong> Explico como no guia de{" "}
          <Link href="/blog/frete-e-devolucao-no-google">frete e devolução no Google</Link>.
        </li>
        <li>
          <strong>Combine com a equipe como atender ligações e mensagens</strong> de quem pede orçamento rápido. Respostas
          objetivas valem para pessoas e para robôs.
        </li>
        <li>
          <strong>Fique de olho na chegada ao Brasil.</strong> O Google falou em expansão no início do próximo ano, sem
          citar países. Quando chegar, vale testar o agente pesquisando a sua própria empresa.
        </li>
      </ol>
      <p>
        Se o site da sua empresa não mostra com clareza o que você faz, quanto custa e como contratar, esse é o melhor
        momento para resolver. Conheça a <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "gemini-agente-liga-para-empresas",
  title: "Google lança agente do Gemini que compara preços, compra e liga para empresas pelo usuário",
  seoTitle: "Novo agente do Gemini liga para empresas e faz compras",
  description:
    "O Google lançou em 14/12/2026 o novo agente do Gemini, que organiza a agenda, compra e liga para empresas pelo usuário. Veja onde já funciona e o que muda para a sua empresa.",
  keyword: "agente do Gemini liga para empresas",
  category: "Notícias",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 4,
  answer:
    "Em 14 de dezembro de 2026, o Google lançou o novo agente do Gemini, que trabalha numa conversa contínua: organiza agenda e e-mails, compara preços, finaliza compras com confirmação do usuário e liga para empresas para pedir orçamento. Ele começou nos Estados Unidos, Canadá, Austrália e Coreia do Sul, com expansão prevista para mais países no início do próximo ano; as ligações ainda não funcionam no Brasil.",
  faq: [
    {
      question: "O novo agente do Gemini já funciona no Brasil?",
      answer:
        "Ainda não. Segundo o Google, ele começou nos Estados Unidos, Canadá, Austrália e Coreia do Sul e deve chegar a mais países no início do próximo ano. Os novos recursos de agente do Gemini Live, por voz, foram lançados globalmente em mais de 70 idiomas.",
    },
    {
      question: "O Gemini pode ligar para a minha empresa?",
      answer:
        "As ligações do novo agente estão disponíveis só nos Estados Unidos, Canadá, Austrália e Nova Zelândia. Fora isso, o Google já faz ligações automáticas em nome de clientes em regiões e idiomas específicos, como explica a ajuda do Perfil da Empresa.",
    },
    {
      question: "O agente compra sozinho?",
      answer:
        "Não sem permissão. O Google informa que ações importantes, como enviar mensagens ou concluir compras, pedem confirmação do usuário por voz ou com um toque.",
    },
  ],
  sources: [
    { title: "Meet the new Gemini agent, built to stay steps ahead", publisher: "Google", url: GOOGLE_BLOG, date: "14/12/2026" },
    {
      title: "Sobre as mensagens de texto e ligações automáticas do Google para sua empresa",
      publisher: "Ajuda do Perfil da Empresa no Google",
      url: GBP_CALLS,
    },
  ],
  cta: "site",
  related: ["google-gemini-agent-para-empresas", "como-colocar-empresa-no-google-maps"],
  Content,
};
