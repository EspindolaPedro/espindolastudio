import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GSC_SOBRE = "https://support.google.com/webmasters/answer/9128668?hl=pt-BR";
const GSC_PROPRIEDADE = "https://support.google.com/webmasters/answer/34592?hl=pt-BR";
const GSC_PRIMEIROS = "https://support.google.com/webmasters/answer/10267942?hl=pt-BR";
const GSC_INSPECAO = "https://support.google.com/webmasters/answer/9012289?hl=pt-BR";
const GSC_SITEMAP = "https://support.google.com/webmasters/answer/7451001?hl=pt-BR";
const RECRAWL = "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        Você tem um site, mas não sabe se alguém chega nele pelo Google, nem por quais pesquisas. A ferramenta que
        responde isso é o Google Search Console. Ele é do próprio Google, é gratuito e, para uma pequena empresa, cinco
        minutos por mês nele já mostram muita coisa. Neste guia eu explico como cadastrar o site e o que olhar.
      </p>

      <h2>O que é o Google Search Console e quanto custa?</h2>
      <p>
        Segundo a <Ext href={GSC_SOBRE}>Ajuda do Search Console</Ext>, é um serviço gratuito do Google que ajuda a
        monitorar e manter a presença do site nos resultados da Pesquisa. Basta ter uma Conta do Google. A mesma página
        deixa claro que não é preciso se cadastrar no Search Console para o site aparecer no Google: a ferramenta serve
        para você entender e melhorar como ele aparece.
      </p>

      <h2>Como cadastrar o site: domínio ou prefixo de URL?</h2>
      <p>
        Na hora de adicionar o site, o Google pede para escolher o tipo de propriedade. Segundo a página{" "}
        <Ext href={GSC_PROPRIEDADE}>Adicionar uma propriedade</Ext>:
      </p>
      <Table
        head={["Tipo", "O que inclui", "Como verifica"]}
        rows={[
          [
            "Domínio (ex.: suaempresa.com.br)",
            "Todos os subdomínios e protocolos (http, https, com e sem www)",
            "Somente por registro DNS, no painel onde o domínio está registrado",
          ],
          [
            "Prefixo de URL (ex.: https://suaempresa.com.br/)",
            "Só os endereços que começam exatamente com aquele prefixo",
            "Vários métodos, como arquivo HTML ou tag no site",
          ],
        ]}
      />
      <p>
        Na propriedade de domínio, o Google orienta não incluir o “www”. Na de prefixo, se o site responde em http e em
        https, é preciso uma propriedade para cada um. Depois da verificação, os dados começam a aparecer em alguns
        dias, segundo a mesma página.
      </p>
      <Note title="Minha recomendação">
        <p>
          Se você tem acesso ao painel do domínio (no Registro.br, por exemplo), prefira a propriedade de domínio: ela
          pega o site inteiro de uma vez. Se o domínio está com quem fez o site, peça que essa pessoa faça a
          verificação e adicione você como proprietário. O guia sobre{" "}
          <Link href="/blog/como-registrar-dominio-com-br">registro de domínio .com.br</Link> explica por que o domínio
          deve estar no nome da empresa.
        </p>
      </Note>

      <h2>O que olhar no relatório de desempenho?</h2>
      <p>
        O relatório de desempenho mostra como as pessoas chegam ao site pela Pesquisa. As métricas principais, segundo
        a página <Ext href={GSC_PRIMEIROS}>Primeiros passos no Search Console</Ext>:
      </p>
      <ul>
        <li><strong>Impressões:</strong> quantas vezes o site apareceu nos resultados.</li>
        <li><strong>Cliques:</strong> quantas vezes alguém clicou para entrar.</li>
        <li><strong>CTR:</strong> a taxa de cliques, que é cliques divididos por impressões.</li>
        <li><strong>Posição:</strong> em que posição o site aparece nos resultados.</li>
      </ul>
      <p>Três perguntas que eu respondo com esse relatório todo mês:</p>
      <ol>
        <li>
          <strong>Quais pesquisas trazem gente?</strong> Muitas vezes aparecem termos que você nem sabia, como o nome
          do bairro ou de um serviço específico.
        </li>
        <li>
          <strong>Onde tem muita impressão e pouco clique?</strong> Sinal de que o título e a descrição da página não
          convencem. É o ajuste mais barato que existe.
        </li>
        <li>
          <strong>Quais páginas cresceram ou caíram?</strong> Compare com o mês anterior usando o filtro de data.
        </li>
      </ol>

      <h2>Como pedir para o Google indexar uma página nova?</h2>
      <p>
        Pela <Ext href={GSC_INSPECAO}>Inspeção de URL</Ext>: cole o endereço da página na barra do topo e, se ela ainda
        não estiver no Google, clique em “Solicitar indexação”. A página informa que existe um limite diário de
        solicitações por propriedade. A documentação do Google sobre{" "}
        <Ext href={RECRAWL}>pedir um novo rastreamento</Ext> diz que o rastreamento pode levar de alguns dias a algumas
        semanas e que pedir várias vezes a mesma URL não acelera nada.
      </p>
      <p>
        Para muitas páginas de uma vez, o caminho é o sitemap. Segundo a página de{" "}
        <Ext href={GSC_SITEMAP}>relatório de sitemaps</Ext>, é preciso ter permissão de proprietário para enviar, e
        sites pequenos, com até 500 páginas, podem nem precisar de sitemap. Mesmo assim, se o seu site já gera um, vale
        enviar.
      </p>

      <h2>Quanto tempo por mês isso leva?</h2>
      <p>
        Para uma empresa pequena, uma conferência mensal de 15 a 20 minutos resolve: abrir o desempenho, ver as
        pesquisas e as páginas, e checar se apareceu algum alerta de indexação ou de{" "}
        <Link href="/blog/velocidade-do-site-core-web-vitals">Core Web Vitals</Link>. Se o site ainda não tem nem o
        básico configurado, a <Link href="/">Espindola Studio</Link> pode ajudar a deixar tudo pronto.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-search-console-para-empresas",
  title: "Google Search Console para empresas: como cadastrar o site e o que olhar todo mês",
  seoTitle: "Google Search Console: como cadastrar o site da empresa",
  description:
    "Guia do Google Search Console para donos de empresa: como cadastrar e verificar o site, o que olhar no relatório de desempenho e como pedir a indexação de páginas novas.",
  keyword: "Google Search Console",
  category: "Sites",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 6,
  answer:
    "O Google Search Console é uma ferramenta gratuita do Google que mostra por quais pesquisas o site aparece, quantos cliques recebe e se há problemas de indexação. Para usar, adicione o site como propriedade de domínio (verificada por DNS) ou de prefixo de URL. Depois, acompanhe o relatório de desempenho e use a Inspeção de URL para pedir a indexação de páginas novas.",
  faq: [
    {
      question: "O Google Search Console é pago?",
      answer:
        "Não. Segundo o Google, é um serviço gratuito. Basta ter uma Conta do Google e verificar que você é dono do site.",
    },
    {
      question: "Preciso do Search Console para aparecer no Google?",
      answer:
        "Não. O Google afirma que não é preciso se cadastrar para aparecer na Pesquisa. O Search Console ajuda a entender e melhorar como o site aparece.",
    },
    {
      question: "Quanto tempo o Google leva para indexar uma página?",
      answer:
        "A documentação do Google diz que o rastreamento pode levar de alguns dias a algumas semanas, e que pedir a mesma URL várias vezes não acelera.",
    },
    {
      question: "Qual a diferença entre propriedade de domínio e de prefixo de URL?",
      answer:
        "A de domínio cobre todo o site, com e sem www, http e https, e só é verificada por DNS. A de prefixo cobre só os endereços que começam com aquele prefixo e aceita outros métodos de verificação.",
    },
  ],
  sources: [
    { title: "Sobre o Search Console", publisher: "Ajuda do Search Console (Google)", url: GSC_SOBRE },
    { title: "Adicionar uma propriedade de site ou plataforma ao Search Console", publisher: "Ajuda do Search Console (Google)", url: GSC_PROPRIEDADE },
    { title: "Primeiros passos no Search Console", publisher: "Ajuda do Search Console (Google)", url: GSC_PRIMEIROS },
    { title: "Ferramenta de inspeção de URL", publisher: "Ajuda do Search Console (Google)", url: GSC_INSPECAO },
    { title: "Gerenciar sitemaps com o relatório de sitemaps", publisher: "Ajuda do Search Console (Google)", url: GSC_SITEMAP },
    { title: "Ask Google to recrawl your URLs", publisher: "Google Search Central", url: RECRAWL },
  ],
  cta: "site",
  related: ["velocidade-do-site-core-web-vitals", "criacao-de-site-campo-grande"],
  Content,
};
