import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PMAX_SOBRE = "https://support.google.com/google-ads/answer/10724817?hl=pt-BR";
const PMAX_GUIA = "https://support.google.com/google-ads/answer/14951594?hl=pt-BR";
const PMAX_CUSTOS = "https://support.google.com/google-ads/answer/15899323?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Quem abre o Google Ads hoje logo esbarra na sugestão de criar uma campanha Performance Max. A promessa é
        aparecer em todos os canais do Google com uma campanha só. Mas ela serve para qualquer empresa? Neste guia eu
        explico o que a Performance Max faz, o que ela exige para funcionar e quando eu prefiro começar por outro tipo de
        campanha.
      </p>

      <h2>O que é a campanha Performance Max?</h2>
      <p>
        Segundo a <Ext href={PMAX_SOBRE}>Ajuda do Google Ads</Ext>, a Performance Max é um tipo de campanha com base em
        metas que dá acesso a todo o inventário do Google Ads em uma única campanha: YouTube, Display, Pesquisa,
        Discover, Gmail e Maps. Em vez de você escolher palavra-chave por palavra-chave e canal por canal, o Google usa
        os seus objetivos de conversão para decidir onde e para quem mostrar os anúncios.
      </p>
      <Table
        head={["Peça da campanha", "O que é, segundo o Google"]}
        rows={[
          ["Metas de conversão", "As ações que importam para você (venda, contato), com meta opcional de ROAS ou CPA"],
          ["Grupos de recursos", "Conjuntos de imagens, textos, logotipos e vídeos que o Google combina nos anúncios"],
          ["Sinais de público", "Indicações de quem é o seu cliente, que aceleram o aprendizado da campanha"],
          ["Orçamento", "Valor médio diário; o Google sugere até três níveis, e o menor é o mínimo recomendado"],
        ]}
      />

      <h2>Para quem a Performance Max é recomendada?</h2>
      <p>
        A <Ext href={PMAX_SOBRE}>página oficial</Ext> diz que ela é a opção recomendada quando a empresa tem metas de
        conversão específicas, como aumentar vendas on-line ou gerar leads. Os objetivos aceitos incluem vendas, leads,
        tráfego do site e visitas à loja física.
      </p>
      <p>
        Na prática, ela costuma fazer mais sentido para loja virtual com catálogo de produtos e conversões bem medidas.
        Foi o caso de uma loja de camisas que atendemos: com € 3,04 mil investidos no Google Ads, a loja fez € 15,1 mil
        em vendas e 88 conversões.
      </p>

      <h2>O que precisa estar pronto antes de criar?</h2>
      <ol>
        <li>
          <strong>Acompanhamento de conversões:</strong> o <Ext href={PMAX_GUIA}>guia do Google</Ext> orienta ativar a
          medição com uma tag do Google e medir cada conversão. Sem isso, a campanha otimiza no escuro.
        </li>
        <li>
          <strong>Meta certa:</strong> segundo o mesmo guia, quando você escolhe a meta certa, o Google consegue otimizar
          a campanha ao longo do tempo. Conversão de “visitou a página” não é venda.
        </li>
        <li>
          <strong>Bons recursos criativos:</strong> imagens, vídeos e textos de qualidade, porque são eles que viram os
          anúncios em cada canal.
        </li>
        <li>
          <strong>Paciência com o aprendizado:</strong> o Google informa que, no período inicial, a estratégia de lances
          fica com o status “Aprendizado”, enquanto a IA analisa os dados e ajusta a abordagem. Os anúncios também passam
          por revisão, que leva alguns dias.
        </li>
      </ol>
      <Note title="Atenção com o orçamento">
        <p>
          O <Ext href={PMAX_GUIA}>Google avisa</Ext> que o gasto pode variar por dia: em alguns dias a campanha gasta
          menos que o orçamento médio diário e, em outros, mais. Planeje pelo valor do mês, não do dia.
        </p>
      </Note>

      <h2>Performance Max ou campanha de pesquisa?</h2>
      <p>
        Uma regra da <Ext href={PMAX_SOBRE}>própria página do Google</Ext> ajuda a decidir: campanhas de pesquisa com
        palavra-chave em correspondência exata têm prioridade sobre a Performance Max. Ou seja, as duas podem conviver.
      </p>
      <Table
        head={["Situação", "Por onde eu começaria"]}
        rows={[
          ["Serviço local (clínica, oficina, advocacia)", "Pesquisa, com palavras-chave e negativas bem definidas"],
          ["Loja virtual com catálogo e conversões medidas", "Performance Max, com pesquisa para os termos mais importantes"],
          ["Sem medição de conversões ainda", "Nenhuma das duas: primeiro configure a medição"],
          ["Verba muito curta", "Pesquisa, para controlar exatamente onde o dinheiro vai"],
        ]}
      />
      <p>
        Se for de pesquisa, não esqueça das{" "}
        <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>. E, para saber quanto
        reservar por mês, leia <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>.
      </p>

      <h2>Como avaliar se a Performance Max está dando certo?</h2>
      <p>
        O <Ext href={PMAX_CUSTOS}>Google orienta</Ext> analisar a campanha como um todo, porque o sistema otimiza em
        todos os canais com base nos objetivos de conversão, e diz que os relatórios por canal servem para segurança da
        marca, não para avaliar a performance. Por isso, olhe para custo por venda (ou por lead) e retorno sobre o
        investimento no período, e não para o desempenho de um canal isolado.
      </p>
      <p>
        Quer ajuda para decidir e montar a estrutura certa? Veja a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "performance-max-google-ads",
  title: "Performance Max no Google Ads: o que é, quando usar e o que preparar antes",
  seoTitle: "Performance Max no Google Ads: quando vale a pena",
  description:
    "O que é a campanha Performance Max do Google Ads, em quais canais ela aparece, o que precisa estar pronto antes de criar e quando é melhor começar por pesquisa.",
  keyword: "performance max google ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "A Performance Max é um tipo de campanha do Google Ads com base em metas que mostra seus anúncios em YouTube, Display, Pesquisa, Discover, Gmail e Maps a partir de uma única campanha. O Google a recomenda para quem tem metas de conversão claras, como vendas on-line ou leads. Antes de criar, configure o acompanhamento de conversões e bons recursos criativos.",
  faq: [
    {
      question: "Em quais canais a Performance Max aparece?",
      answer: "Segundo o Google, em YouTube, Display, Pesquisa, Discover, Gmail e Maps, tudo a partir de uma única campanha.",
    },
    {
      question: "Performance Max funciona sem acompanhamento de conversões?",
      answer:
        "Ela depende das metas de conversão para otimizar. O guia do Google orienta ativar a tag do Google e medir cada conversão antes de investir.",
    },
    {
      question: "Performance Max substitui a campanha de pesquisa?",
      answer:
        "Não necessariamente. O Google informa que campanhas de pesquisa com palavra-chave em correspondência exata têm prioridade sobre a Performance Max, então as duas podem rodar juntas.",
    },
    {
      question: "Quanto tempo a Performance Max fica em aprendizado?",
      answer:
        "O Google não informa um prazo fixo. Diz apenas que, no período inicial, a estratégia de lances fica com status “Aprendizado” enquanto a IA ajusta a campanha.",
    },
  ],
  sources: [
    { title: "Sobre as campanhas Performance Max", publisher: "Ajuda do Google Ads", url: PMAX_SOBRE },
    { title: "Guia para começar a usar as campanhas Performance Max", publisher: "Ajuda do Google Ads", url: PMAX_GUIA },
    { title: "Entender os custos nas campanhas Performance Max", publisher: "Ajuda do Google Ads", url: PMAX_CUSTOS },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "google-ads-ou-meta-ads"],
  Content,
};
