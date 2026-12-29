import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TRAFEGO = "https://support.google.com/google-ads/answer/11182074?hl=pt-BR";
const CARD = "https://blog.google/products/ads-commerce/invalid-traffic-overview-google-ads/";

function Content() {
  return (
    <>
      <p>
        “O concorrente fica clicando no meu anúncio para gastar a minha verba.” É uma das maiores desconfianças de quem
        começa no Google Ads. A boa notícia é que o Google não cobra pelos cliques que identifica como inválidos, e hoje dá
        para ver isso na conta. A parte difícil é separar clique falso de campanha mal configurada.
      </p>

      <h2>O que o Google considera clique inválido?</h2>
      <p>
        É o clique que não representa interesse verdadeiro na sua empresa. A{" "}
        <Ext href={TRAFEGO}>Central de Ajuda do Google Ads</Ext> cita estes exemplos:
      </p>
      <ul>
        <li>robôs e programas que imitam a navegação de uma pessoa;</li>
        <li>cliques acidentais, causados pela posição ruim do anúncio em um site;</li>
        <li>sites que enganam o visitante para gerar clique;</li>
        <li>concorrentes que clicam de propósito para aumentar o seu gasto.</li>
      </ul>

      <h2>Eu pago pelo clique do concorrente?</h2>
      <p>
        Se o Google identificar o clique como inválido antes de fechar a fatura, você não paga. Se identificar depois, ele
        lança um crédito quando for apropriado e possível. Isso não quer dizer que todo clique ruim é detectado, e por isso
        vale acompanhar.
      </p>

      <h2>Onde vejo os cliques inválidos na conta?</h2>
      <Table
        caption="Três lugares para conferir no Google Ads"
        head={["Onde", "O que mostra"]}
        rows={[
          [
            "Coluna “Cliques inválidos”, na tabela de campanhas",
            "Cliques filtrados antes da cobrança. Se o número sobe, o filtro está trabalhando",
          ],
          [
            "Card “Tráfego inválido”, na Visão geral",
            "Economia estimada e valor creditado no período. Ainda está sendo liberado aos poucos",
          ],
          ["Resumo do Faturamento, em “Ajustes”", "Créditos com o nome “Atividade inválida”"],
        ]}
      />
      <p>
        O card é novo: o Google <Ext href={CARD}>anunciou a ferramenta em 12 de novembro de 2026</Ext>. Se não aparece para
        você, use a coluna.
      </p>

      <h2>Pico de cliques é sempre fraude?</h2>
      <p>
        Não. O próprio Google lembra que um pico pode vir de data sazonal, de um concorrente que parou de anunciar ou de uma
        mudança sua no orçamento, nas palavras-chave ou no local. Antes de acusar o vizinho, confira nesta ordem:
      </p>
      <ol>
        <li>O histórico de alterações da conta, para ver o que mudou perto do pico.</li>
        <li>
          Os termos de pesquisa. Busca sem relação com o seu serviço se resolve com{" "}
          <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>.
        </li>
        <li>
          A <Link href="/blog/segmentacao-por-local-google-ads">segmentação por local</Link>. A opção “Presença” limita os
          anúncios a quem está na região, e não a quem só demonstra interesse por ela.
        </li>
        <li>A página de destino. Muito clique e nenhum contato também pode ser site lento ou confuso.</li>
      </ol>

      <h2>Como pedir uma investigação ao Google?</h2>
      <p>
        Se a suspeita continuar, envie o formulário de qualidade do clique, que fica no fim da página de ajuda. A análise
        cobre só os últimos 60 dias e costuma levar vários dias úteis. Separe antes:
      </p>
      <ul>
        <li>o número da conta (10 dígitos) e as datas exatas;</li>
        <li>nomes das campanhas, dos grupos de anúncios e palavras-chave suspeitas;</li>
        <li>registros do servidor do site, com endereços IP e os códigos de clique do Google (GCLID);</li>
        <li>uma explicação curta do motivo da suspeita.</li>
      </ul>
      <Note title="Não espere uma lista de culpados">
        <p>
          O Google avisa que a investigação não confirma se um clique específico foi válido ou inválido, para não revelar
          como faz a detecção. O resultado é um e-mail com as conclusões e o crédito, se houver.
        </p>
      </Note>

      <h2>E os contatos falsos no formulário?</h2>
      <p>
        O filtro de cliques não bloqueia quem chega ao seu site. Proteja o formulário com reCAPTCHA, valide os dados no
        servidor e acompanhe quais contatos viraram orçamento. Olhar para a venda, e não só para o clique, é a base da{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "cliques-invalidos-google-ads",
  title: "Concorrente clicando no meu anúncio: como o Google Ads trata cliques inválidos",
  seoTitle: "Cliques inválidos no Google Ads: como ver e contestar",
  description:
    "Você paga pelo clique do concorrente? Veja o que o Google Ads considera clique inválido, onde conferir na conta e como pedir investigação.",
  keyword: "cliques inválidos Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "O Google Ads não cobra por cliques que identifica como inválidos, o que inclui robôs, cliques acidentais e concorrentes clicando de propósito. Quando a detecção vem depois da cobrança, ele lança um crédito, se for apropriado e possível. Você confere na coluna “Cliques inválidos” e pode pedir investigação dos últimos 60 dias.",
  faq: [
    {
      question: "Como saber se um concorrente está clicando no meu anúncio?",
      answer:
        "O Google não informa quem clicou. Você pode comparar datas, locais, termos de pesquisa e os registros do servidor do site, e enviar esses dados no pedido de investigação.",
    },
    {
      question: "O Google devolve dinheiro em conta?",
      answer:
        "A devolução descrita pelo Google é um crédito na conta de anúncios, que aparece no faturamento como “Atividade inválida”.",
    },
    {
      question: "Até quando posso pedir a investigação?",
      answer: "O pedido só pode tratar de atividade dos últimos 60 dias, então não deixe para depois.",
    },
  ],
  sources: [
    { title: "Sobre tráfego inválido", publisher: "Google Ads", url: TRAFEGO },
    { title: "New transparency tool for invalid traffic in Google Ads", publisher: "Google", url: CARD, date: "12/11/2026" },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "google-ads-gastou-mais-que-o-orcamento-diario", "segmentacao-por-local-google-ads"],
  Content,
};
