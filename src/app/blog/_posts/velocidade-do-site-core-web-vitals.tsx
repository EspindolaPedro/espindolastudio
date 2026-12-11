import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CWV_SEARCH = "https://developers.google.com/search/docs/appearance/core-web-vitals?hl=pt-br";
const WEB_VITALS = "https://web.dev/articles/vitals?hl=pt-br";
const CWV_REPORT = "https://support.google.com/webmasters/answer/9205520?hl=pt-BR";
const PSI = "https://pagespeed.web.dev/";

function Content() {
  return (
    <>
      <p>
        “Meu site está lento?” é uma pergunta que quase todo dono de empresa já fez olhando para o próprio celular. O
        Google tem uma resposta objetiva para isso: as Core Web Vitals, três medidas da experiência de quem visita a
        página. Neste guia eu explico o que cada uma significa, quais são os números que o Google considera bons e como
        você mesmo pode testar o seu site em poucos minutos.
      </p>

      <h2>O que são as Core Web Vitals?</h2>
      <p>
        São três métricas definidas pelo Google para medir carregamento, resposta e estabilidade visual de uma página.
        Os limites considerados bons estão na{" "}
        <Ext href={CWV_SEARCH}>documentação da Central da Pesquisa Google</Ext> e no{" "}
        <Ext href={WEB_VITALS}>web.dev</Ext>, o site de referência do Google para desenvolvedores:
      </p>
      <Table
        head={["Métrica", "O que mede, em português claro", "Bom é"]}
        rows={[
          ["LCP (Largest Contentful Paint)", "Quanto tempo o maior conteúdo da tela (foto principal, título) leva para aparecer", "Até 2,5 segundos"],
          ["INP (Interaction to Next Paint)", "Quanto o site demora para reagir quando a pessoa toca em um botão ou menu", "Até 200 milissegundos"],
          ["CLS (Cumulative Layout Shift)", "Quanto os elementos “pulam” de lugar enquanto a página carrega", "Até 0,1"],
        ]}
      />
      <p>
        Um detalhe importante do <Ext href={WEB_VITALS}>web.dev</Ext>: a referência é o 75º percentil das visitas,
        separado entre celular e computador. Em outras palavras, não basta o site abrir rápido no seu computador. Ele
        precisa ser bom para pelo menos 75% das visitas reais, inclusive de quem está no 4G.
      </p>

      <h2>Velocidade do site influencia a posição no Google?</h2>
      <p>
        A <Ext href={CWV_SEARCH}>Central da Pesquisa Google</Ext> recomenda fortemente que os donos de sites tenham boas
        Core Web Vitals para ter sucesso na Pesquisa, e diz que elas, junto com outros aspectos de experiência da página,
        estão alinhadas com o que os principais sistemas de classificação procuram recompensar.
      </p>
      <p>
        A minha leitura prática: velocidade não salva um site com conteúdo fraco, mas um site lento desperdiça o cliente
        que já chegou, seja pela busca orgânica, seja por anúncio pago. Se você paga por clique no Google Ads ou no Meta
        Ads, cada segundo de espera é dinheiro indo embora antes de a página abrir.
      </p>

      <h2>Como testar a velocidade do meu site?</h2>
      <ol>
        <li>
          <strong>PageSpeed Insights:</strong> abra o <Ext href={PSI}>PageSpeed Insights</Ext>, cole o endereço do
          site e veja o resultado separado em celular e computador. Quando há dados suficientes, ele mostra as medidas
          de visitantes reais.
        </li>
        <li>
          <strong>Search Console:</strong> se o site estiver cadastrado, o{" "}
          <Ext href={CWV_REPORT}>relatório de Core Web Vitals</Ext> mostra quais páginas estão boas, precisam de
          melhoria ou estão ruins.
        </li>
        <li>
          <strong>Teste no seu celular, fora do Wi-Fi:</strong> não é uma métrica oficial, mas mostra rapidamente o que o
          seu cliente sente.
        </li>
      </ol>
      <Note title="Cuidado com a nota de 0 a 100">
        <p>
          A nota grande do PageSpeed vem de um teste de laboratório. O que o Google usa como referência são as medidas de
          visitantes reais (LCP, INP e CLS). Uma nota 70 com as três métricas no verde vale mais do que perseguir o 100.
        </p>
      </Note>

      <h2>O que mais deixa um site de empresa lento?</h2>
      <p>Pelo que eu vejo nos sites que chegam para reforma, as causas mais comuns são:</p>
      <Table
        head={["Problema", "Métrica afetada", "Como resolver"]}
        rows={[
          ["Foto do topo enorme, sem compressão", "LCP", "Redimensionar e usar formatos modernos, como WebP ou AVIF"],
          ["Muitos plugins e scripts de terceiros (chat, pop-up, rastreadores duplicados)", "INP e LCP", "Manter só o que é usado e carregar o resto depois"],
          ["Banner, imagem ou anúncio sem espaço reservado", "CLS", "Definir largura e altura dos elementos"],
          ["Tema pesado com construtor visual", "Todas", "Avaliar refazer o site com uma base mais leve"],
        ]}
      />
      <p>
        Se o seu site precisa ser refeito, veja o que ele deve ter para gerar contatos em{" "}
        <Link href="/blog/criacao-de-site-campo-grande">criação de site em Campo Grande MS</Link>, ou fale com a gente
        pela <Link href="/">página inicial da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "velocidade-do-site-core-web-vitals",
  title: "Velocidade do site e Core Web Vitals: o que o Google mede e como testar o seu",
  seoTitle: "Velocidade do site: Core Web Vitals explicadas",
  description:
    "O que são LCP, INP e CLS, os limites que o Google considera bons, se a velocidade do site influencia a posição no Google e como testar o site da sua empresa.",
  keyword: "velocidade do site Google",
  category: "Sites",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "O Google mede a experiência do site com três Core Web Vitals: LCP (carregamento, bom até 2,5 segundos), INP (resposta ao toque, bom até 200 milissegundos) e CLS (estabilidade visual, bom até 0,1). A Central da Pesquisa Google recomenda fortemente ter boas Core Web Vitals. Para testar, use o PageSpeed Insights e o relatório do Search Console.",
  faq: [
    {
      question: "Qual é um bom tempo de carregamento para um site?",
      answer:
        "Pelo critério do Google, o maior conteúdo da página (LCP) deve aparecer em até 2,5 segundos para pelo menos 75% das visitas.",
    },
    {
      question: "Site lento perde posição no Google?",
      answer:
        "O Google recomenda fortemente boas Core Web Vitals e diz que elas estão alinhadas com o que seus sistemas de classificação procuram recompensar. Conteúdo útil continua sendo essencial.",
    },
    {
      question: "Como saber se meu site passa nas Core Web Vitals?",
      answer:
        "Teste no PageSpeed Insights e, se o site estiver no Search Console, abra o relatório de Core Web Vitals, que separa as páginas boas das que precisam de melhoria.",
    },
  ],
  sources: [
    { title: "Core Web Vitals e os resultados da Pesquisa Google", publisher: "Google Search Central", url: CWV_SEARCH },
    { title: "Web Vitals", publisher: "web.dev (Google)", url: WEB_VITALS },
    { title: "Relatório de Core Web Vitals", publisher: "Ajuda do Search Console", url: CWV_REPORT },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "banner-de-cookies-lgpd"],
  Content,
};
