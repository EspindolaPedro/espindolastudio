import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GA_SETUP = "https://support.google.com/analytics/answer/9304153?hl=pt-BR";
const GA_AUTO_EVENTS = "https://support.google.com/analytics/answer/9234069?hl=pt-BR";
const GA_KEY_EVENTS = "https://support.google.com/analytics/answer/13128484?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Sem medição, o site da empresa vira uma caixa-preta: você não sabe quantas pessoas entram, de onde vêm nem
        quantas chamam no WhatsApp ou mandam o formulário. O Google Analytics 4 (GA4) resolve isso. Neste guia eu
        mostro como instalar, o que ele já mede sozinho e como marcar os contatos como eventos principais, seguindo a
        Central de Ajuda do Google Analytics.
      </p>

      <h2>Como criar a conta e a propriedade do Google Analytics?</h2>
      <p>
        O passo a passo oficial está na página{" "}
        <Ext href={GA_SETUP}>“Configurar o Google Analytics para um site e/ou app”</Ext>. Resumindo:
      </p>
      <ol>
        <li>Acesse analytics.google.com e clique em “Começar a usar” (ou, em Administrador, Criar e depois Conta).</li>
        <li>Dê um nome à conta e defina as configurações de compartilhamento de dados.</li>
        <li>
          Crie a propriedade com o nome da empresa, o fuso horário e a moeda do relatório (para nós, horário de Campo
          Grande e real). Depois informe categoria, tamanho da empresa e objetivo, e aceite os termos.
        </li>
        <li>
          Em Fluxos de dados, clique em Adicionar fluxo, escolha Web, informe o endereço do site e deixe a medição
          otimizada ativada, como o Google recomenda.
        </li>
        <li>Copie o ID de métricas, que começa com “G-”, nos detalhes do fluxo.</li>
      </ol>

      <h2>Como colocar a tag no site?</h2>
      <Table
        caption="Formas de instalar, segundo a Central de Ajuda do Google Analytics"
        head={["Tipo de site", "Como instalar"]}
        rows={[
          ["Plataforma com campo para o ID (Wix, Shopify, WooCommerce, Squarespace e outras)", "Cole só o ID “G-” no campo da plataforma"],
          ["Criador de sites sem esse campo", "Copie a tag do Google (gtag.js) e cole no recurso de HTML personalizado"],
          ["Site feito em código", "Cole a tag logo depois de <head> em todas as páginas, ou peça ao desenvolvedor"],
          ["Site com Gerenciador de Tags do Google", "Adicione a tag de configuração do Google Analytics no Gerenciador de Tags"],
        ]}
      />
      <p>
        Segundo o Google, a coleta pode levar até 30 minutos para começar. Para conferir, abra o relatório de Tempo real
        e acesse o site pelo celular.
      </p>

      <h2>O que o GA4 mede sozinho?</h2>
      <p>
        Com a medição otimizada ligada, a página de{" "}
        <Ext href={GA_AUTO_EVENTS}>eventos coletados automaticamente</Ext> lista o que entra sem programar nada:
      </p>
      <ul>
        <li>Visualizações de página;</li>
        <li>Rolagem até o fim da página (quando 90% dela fica visível);</li>
        <li>Cliques de saída, para links de outros domínios;</li>
        <li>Pesquisa no site, quando a busca aparece no endereço da página;</li>
        <li>Início e envio de formulário;</li>
        <li>Engajamento com vídeos do YouTube incorporados;</li>
        <li>Download de arquivos como PDF, planilhas e documentos.</li>
      </ul>
      <Note title="Clique no WhatsApp conta como clique de saída">
        <p>
          Como o link do WhatsApp leva para outro domínio, o clique no botão costuma aparecer como clique de saída. Ainda
          assim, prefiro criar um evento próprio para ele, com nome claro, para não misturar com outros links externos.
          Veja como montar esse botão no guia do{" "}
          <Link href="/blog/link-do-whatsapp-no-site">link do WhatsApp no site</Link>.
        </p>
      </Note>

      <h2>Como marcar um contato como evento principal?</h2>
      <p>
        No GA4, as ações que importam para o negócio são marcadas como eventos principais. Pela página{" "}
        <Ext href={GA_KEY_EVENTS}>“Marcar eventos como principais”</Ext>:
      </p>
      <ol>
        <li>Em Administrador, na área Exibição de dados, clique em Eventos.</li>
        <li>Ache o evento (por exemplo, o envio de formulário) e clique na estrela ao lado dele.</li>
        <li>Se o evento ainda não existe, use “Criar evento” e ative “Marcar como evento principal”.</li>
      </ol>
      <p>
        O Google informa que os relatórios padrão podem levar até 24 horas para mostrar o evento, que marcar um evento
        não altera dados antigos e que propriedades padrão aceitam até 30 eventos principais.
      </p>

      <h2>O que olhar todo mês?</h2>
      <ul>
        <li>De onde vêm os visitantes: Google, Instagram, anúncios, acesso direto;</li>
        <li>Quais páginas geram mais contatos (eventos principais);</li>
        <li>Se as campanhas pagas trazem contato ou só visita.</li>
      </ul>
      <p>
        O GA4 mostra o que acontece dentro do site; o{" "}
        <Link href="/blog/google-search-console-para-empresas">Google Search Console</Link> mostra como o site aparece
        na busca. Os dois juntos dão uma visão completa. Se o seu site ainda não mede contatos, conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>, que já entrega o site com a medição configurada.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-analytics-4-no-site",
  title: "Google Analytics 4 no site da empresa: como instalar e medir os contatos",
  seoTitle: "Como instalar o Google Analytics 4 no site da empresa",
  description:
    "Passo a passo para instalar o Google Analytics 4 no site, o que a medição otimizada coleta sozinha e como marcar WhatsApp e formulário como eventos principais.",
  keyword: "como instalar google analytics 4",
  category: "Sites",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 6,
  answer:
    "Para instalar o Google Analytics 4, crie a conta e a propriedade em analytics.google.com, adicione um fluxo de dados Web e copie o ID que começa com “G-”. Cole esse ID na plataforma do site ou a tag do Google no código, logo depois de <head>. Depois, marque o envio de formulário e o clique no WhatsApp como eventos principais para medir os contatos.",
  faq: [
    {
      question: "Quanto tempo o Google Analytics leva para mostrar dados?",
      answer:
        "Segundo o Google, a coleta pode levar até 30 minutos para começar. Eventos principais podem levar até 24 horas para aparecer nos relatórios padrão.",
    },
    {
      question: "Preciso de programador para instalar o GA4?",
      answer:
        "Nem sempre. Plataformas como Wix, Shopify e WooCommerce têm um campo para colar o ID “G-”. Em site feito em código, a tag precisa ir no <head> de todas as páginas.",
    },
    {
      question: "O que é evento principal no Google Analytics 4?",
      answer:
        "É um evento que representa uma ação importante, como enviar um formulário ou comprar. Você marca com a estrela na lista de eventos. Propriedades padrão aceitam até 30.",
    },
  ],
  sources: [
    { title: "Configurar o Google Analytics para um site e/ou app", publisher: "Ajuda do Google Analytics", url: GA_SETUP },
    { title: "Eventos coletados automaticamente", publisher: "Ajuda do Google Analytics", url: GA_AUTO_EVENTS },
    { title: "Marcar eventos como principais", publisher: "Ajuda do Google Analytics", url: GA_KEY_EVENTS },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "link-do-whatsapp-no-site"],
  Content,
};
