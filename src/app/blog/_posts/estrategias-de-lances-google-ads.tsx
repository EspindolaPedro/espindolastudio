import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SMART_BIDDING = "https://support.google.com/google-ads/answer/7065882?hl=pt-BR";
const CHOOSE_STRATEGY = "https://support.google.com/google-ads/answer/2472725?hl=pt-BR";
const TARGET_CPA = "https://support.google.com/google-ads/answer/6268632?hl=pt-BR";
const MAX_CONVERSIONS = "https://support.google.com/google-ads/answer/7381968?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Na hora de criar uma campanha no Google Ads, uma das telas que mais confundem o dono de empresa é a de lances:
        Maximizar cliques, Maximizar conversões, CPA desejado, ROAS desejado, CPC manual. A escolha errada faz a verba ir
        embora sem trazer contato. Neste guia eu explico, com base na Central de Ajuda do Google Ads, o que cada
        estratégia faz e qual eu uso em cada fase de uma conta.
      </p>

      <h2>O que é a estratégia de lances?</h2>
      <p>
        É a regra que diz ao Google quanto você aceita pagar em cada leilão e o que ele deve buscar: cliques, conversões,
        valor de venda ou visibilidade. A página{" "}
        <Ext href={CHOOSE_STRATEGY}>“Determinar uma estratégia de lances com base nas suas metas”</Ext> separa as opções
        por objetivo, e é esse o raciocínio que eu sigo: primeiro a meta, depois a estratégia.
      </p>

      <h2>Quais são as estratégias e para que serve cada uma?</h2>
      <Table
        caption="Resumo das estratégias, segundo a Central de Ajuda do Google Ads"
        head={["Estratégia", "O que o Google busca", "Quando faz sentido"]}
        rows={[
          ["Maximizar cliques", "O maior número de cliques dentro do orçamento diário médio", "Campanha nova, ainda sem dados de conversão"],
          ["Maximizar conversões", "O maior número de conversões sem passar do orçamento", "Quando a conversão já está medida e você quer volume"],
          ["CPA desejado", "O máximo de conversões perto do custo por conversão que você definiu", "Quando você já sabe quanto pode pagar por cliente"],
          ["Maximizar valor da conversão", "O maior valor de vendas gastando o orçamento", "Loja virtual que envia o valor de cada venda"],
          ["ROAS desejado", "Valor de conversão buscando um retorno específico sobre o investimento", "Loja virtual com histórico de vendas"],
          ["Parcela de impressões desejada", "Aparecer no topo ou na primeira página", "Proteger a própria marca, com cuidado"],
          ["CPC manual", "Você define o lance máximo por palavra-chave ou grupo", "Quem tem tempo e experiência para ajustar lances"],
        ]}
      />
      <p>
        As estratégias automáticas fazem parte dos{" "}
        <Ext href={SMART_BIDDING}>Lances inteligentes</Ext>, que ajustam o lance em cada leilão usando sinais como
        dispositivo, localização, dia da semana e hora, idioma, navegador, listas de remarketing e a pesquisa exata que
        a pessoa digitou. Nenhum gestor consegue fazer isso manualmente com a mesma granularidade.
      </p>

      <h2>Qual estratégia usar em uma conta nova?</h2>
      <p>
        O próprio Google indica que Maximizar cliques pode ser útil para campanhas novas que ainda não têm dados de
        conversão suficientes. E, para quem não sabe quais termos dão lucro ou não tem tempo de gerenciar lances, a
        página diz que Maximizar cliques provavelmente é melhor que o CPC manual.
      </p>
      <p>
        Mesmo assim, o caminho que costumo seguir é este:
      </p>
      <ol>
        <li>
          <strong>Configurar a conversão antes de tudo.</strong> O Google é claro: para usar os Lances inteligentes, é
          preciso ativar o acompanhamento de conversões, e as ações devem estar marcadas como “Principal”.
        </li>
        <li>
          <strong>Começar com Maximizar conversões</strong> (ou Maximizar cliques, se ainda não há conversão confiável),
          com um orçamento que a empresa aguente. Segundo a{" "}
          <Ext href={MAX_CONVERSIONS}>página da estratégia</Ext>, ela tenta gastar todo o orçamento diário médio, então
          confira esse valor antes.
        </li>
        <li>
          <strong>Migrar para CPA desejado quando houver histórico.</strong> A{" "}
          <Ext href={TARGET_CPA}>página do CPA desejado</Ext> recomenda usar como meta o CPA médio dos últimos 30 dias.
        </li>
      </ol>
      <Note title="Quantas conversões preciso para avaliar?">
        <p>
          O Google recomenda esperar pelo menos 30 conversões, ou um mês ou mais, antes de avaliar o resultado de uma
          estratégia de Lances inteligentes (50 conversões no caso do ROAS desejado). Trocar de estratégia toda semana
          atrapalha o aprendizado.
        </p>
      </Note>

      <h2>Quais erros mais vejo nessa escolha?</h2>
      <ul>
        <li>
          <strong>Maximizar conversões sem conversão configurada:</strong> o algoritmo otimiza para algo que não está
          medindo, e o resultado vira loteria.
        </li>
        <li>
          <strong>CPA desejado irreal:</strong> colocar uma meta muito abaixo do custo real trava a entrega da campanha.
        </li>
        <li>
          <strong>Limitar lances no CPA desejado:</strong> o Google não recomenda, porque isso pode restringir a
          otimização automática.
        </li>
        <li>
          <strong>Esquecer que o gasto diário varia:</strong> o Google avisa que, com CPA desejado, o orçamento precisa
          comportar gastos de até o dobro do orçamento diário médio em alguns dias, sem passar do limite mensal.
        </li>
      </ul>
      <p>
        Em um e-commerce de camisas que atendi pelo Google Ads, com a conversão de compra bem configurada, a conta somou
        88 conversões e € 15,1 mil em vendas para € 3,04 mil investidos. Isso só foi possível porque o algoritmo tinha
        um sinal confiável para aprender. Escolher bem o lance também passa por cuidar das{" "}
        <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link> e do{" "}
        <Link href="/blog/indice-de-qualidade-google-ads">Índice de Qualidade</Link>.
      </p>
      <p>
        Se quiser ajuda para configurar conversões e escolher a estratégia certa, veja a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "estrategias-de-lances-google-ads",
  title: "Estratégias de lances no Google Ads: qual escolher para a sua campanha",
  seoTitle: "Estratégia de lances no Google Ads: qual escolher",
  description:
    "Maximizar cliques, Maximizar conversões, CPA desejado ou ROAS desejado? Entenda cada estratégia de lances do Google Ads e qual usar em cada fase da conta.",
  keyword: "estratégia de lances google ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 6,
  answer:
    "A estratégia de lances define o que o Google Ads busca em cada leilão: cliques, conversões, valor de venda ou visibilidade. Em conta nova, o Google indica Maximizar cliques até haver dados de conversão; com a conversão medida, Maximizar conversões e depois CPA desejado, usando como meta o CPA médio dos últimos 30 dias. O Google recomenda avaliar só depois de pelo menos 30 conversões.",
  faq: [
    {
      question: "Qual a melhor estratégia de lances para começar no Google Ads?",
      answer:
        "Para campanhas novas sem dados de conversão, o Google indica Maximizar cliques. Se a conversão já estiver configurada, Maximizar conversões é um bom começo, sempre com o orçamento diário conferido.",
    },
    {
      question: "Posso usar CPA desejado sem histórico?",
      answer:
        "Pode. O Google diz que é possível começar sem histórico de conversões, mas, quando há histórico, recomenda usar como meta o CPA médio dos últimos 30 dias.",
    },
    {
      question: "Quanto tempo esperar para avaliar uma estratégia?",
      answer:
        "O Google recomenda pelo menos 30 conversões, ou um mês ou mais. Para ROAS desejado, 50 conversões.",
    },
    {
      question: "CPC manual ainda vale a pena?",
      answer:
        "Só para quem tem tempo e experiência para ajustar lances. Para quem não sabe quais termos dão lucro, o próprio Google diz que Maximizar cliques provavelmente é melhor.",
    },
  ],
  sources: [
    { title: "Sobre os Lances Inteligentes", publisher: "Ajuda do Google Ads", url: SMART_BIDDING },
    { title: "Determinar uma estratégia de lances com base nas suas metas", publisher: "Ajuda do Google Ads", url: CHOOSE_STRATEGY },
    { title: "Sobre os lances de CPA desejado", publisher: "Ajuda do Google Ads", url: TARGET_CPA },
    { title: "Sobre a estratégia de lances Maximizar Conversões", publisher: "Ajuda do Google Ads", url: MAX_CONVERSIONS },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "indice-de-qualidade-google-ads"],
  Content,
};
