import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PONTUACAO = "https://support.google.com/google-ads/answer/9061546?hl=pt-BR";
const AUTO = "https://support.google.com/google-ads/answer/10279006?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        A conta do Google Ads mostra uma nota de 0 a 100% e uma lista de sugestões para aumentar essa nota. Muita gente clica
        em “Aplicar todas” achando que 100% significa mais vendas. Não significa. Veja como usar a lista a seu favor.
      </p>

      <h2>O que é a pontuação de otimização?</h2>
      <p>
        É uma <Ext href={PONTUACAO}>estimativa do Google</Ext> sobre o quanto a conta está preparada para render. Ela é
        calculada em tempo real, com base nas configurações, nas estatísticas e nas recomendações disponíveis.
      </p>
      <p>
        O detalhe que quase ninguém percebe: a nota muda quando você aplica <em>ou dispensa</em> uma sugestão. O próprio
        Google explica que a conta pode chegar a 100% das duas formas. Ou seja, dá para ter nota máxima recusando o que não
        serve para o seu negócio.
      </p>

      <h2>Nota alta quer dizer que a campanha dá lucro?</h2>
      <p>
        Não. A nota não conhece a sua margem, o seu estoque nem quantos dos contatos viraram clientes. Para isso, olhe o custo
        por contato, o custo por venda e o faturamento que veio dos anúncios.
      </p>

      <h2>Quais recomendações aceitar e quais analisar com calma?</h2>
      <p>A separação abaixo é nossa, pensada para empresas com verba pequena.</p>
      <Table
        caption="Como tratamos as recomendações mais comuns"
        head={["Recomendação", "Nossa sugestão", "Por quê"]}
        rows={[
          ["Remover palavras-chave redundantes", "Costuma valer", "Organiza a conta sem abrir para buscas novas"],
          ["Melhorar anúncios responsivos", "Revise o texto antes", "O Google pode usar textos do seu site. Confira se estão corretos"],
          ["Atualizar o acompanhamento de conversões", "Costuma valer", "Sem medir direito, o resto é chute"],
          ["Palavras em correspondência ampla", "Analise com calma", "Alcança mais buscas, inclusive as que não interessam"],
          ["Incluir Rede de Display ou parceiros de pesquisa", "Analise com calma", "Leva o anúncio para fora da busca do Google"],
          ["Mudar a estratégia de lances", "Só com conversões medidas", "A escolha depende dos dados que a conta já tem"],
          ["Aumentar o orçamento", "Decisão sua", "Só faz sentido se o que já roda dá retorno"],
        ]}
      />

      <h2>O que é a aplicação automática de recomendações?</h2>
      <p>
        É uma opção que deixa o Google <Ext href={AUTO}>aplicar as sugestões sozinho</Ext>, no nível da conta. Ela não aumenta
        o seu orçamento, mas pode adicionar palavras em correspondência ampla, trocar a estratégia de lances e incluir a Rede
        de Display, se esses itens estiverem marcados.
      </p>
      <p>Para conferir se está ligada na sua conta:</p>
      <ol>
        <li>Abra a página “Recomendações”.</li>
        <li>Entre nas configurações de aplicação automática, na barra superior.</li>
        <li>Veja quais itens estão marcados e desmarque o que você não quer.</li>
        <li>Na guia “Histórico”, confira o que já foi aplicado.</li>
      </ol>
      <Note title="Vale olhar agora">
        <p>
          Se outra pessoa montou a sua conta, essa opção pode ter ficado ligada sem você saber. Se palavras estranhas
          apareceram na campanha, o “Histórico de alterações” ajuda a descobrir de onde vieram.
        </p>
      </Note>

      <h2>Como dispensar uma recomendação?</h2>
      <p>
        Passe o cursor no canto superior direito do card e clique no X. Para um tipo inteiro, use os três pontos e “Dispensar
        tudo”. A sugestão pode voltar depois de um tempo se o Google entender que ficou relevante de novo.
      </p>

      <h2>Qual rotina funciona para uma empresa pequena?</h2>
      <ul>
        <li>Olhe a página de recomendações uma vez por semana.</li>
        <li>Pergunte em cada sugestão: isso traz mais do cliente que eu quero?</li>
        <li>Aplique uma mudança por vez e anote a data.</li>
        <li>
          Revise os termos de pesquisa e atualize as{" "}
          <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>.
        </li>
      </ul>
      <p>
        Em um e-commerce de camisas que atendemos, foram € 3,04 mil investidos no Google Ads e € 15,1 mil em vendas, com 88
        conversões. É esse tipo de número que decide se a campanha vai bem. Se quiser ajuda para chegar nele, veja a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "pontuacao-de-otimizacao-google-ads",
  title: "Pontuação de otimização do Google Ads: preciso chegar a 100% e aceitar todas as recomendações?",
  seoTitle: "Pontuação de otimização do Google Ads: vale 100%?",
  description:
    "Entenda a pontuação de otimização do Google Ads, quais recomendações aceitar, quais dispensar e como conferir se a aplicação automática está ligada.",
  keyword: "pontuação de otimização Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "Não é preciso aceitar tudo. A pontuação de otimização vai de 0 a 100% e é uma estimativa do Google sobre o potencial da conta, não uma medida de lucro. Ela também sobe quando você dispensa recomendações que não servem. Analise cada sugestão pelo efeito em contatos e vendas, e confira se a aplicação automática está ligada.",
  faq: [
    {
      question: "Pontuação baixa faz o anúncio aparecer menos?",
      answer:
        "A pontuação é uma estimativa para orientar melhorias. O que decide a exibição em cada busca é a classificação do anúncio, que considera lance, qualidade, concorrência e outros fatores.",
    },
    {
      question: "A aplicação automática pode aumentar meu gasto?",
      answer:
        "Segundo o Google, ela não aumenta o orçamento. Mas pode mudar palavras, lances e segmentação, o que altera em que buscas o seu dinheiro é usado.",
    },
    {
      question: "Pontuação de otimização é igual a Índice de Qualidade?",
      answer:
        "Não. A pontuação avalia a conta e as campanhas. O Índice de Qualidade é uma nota das palavras-chave, ligada ao anúncio e à página de destino.",
    },
  ],
  sources: [
    { title: "Sobre a pontuação de otimização", publisher: "Google", url: PONTUACAO },
    { title: "Sobre a aplicação automática de recomendações", publisher: "Google", url: AUTO },
  ],
  cta: "trafego",
  related: ["indice-de-qualidade-google-ads", "correspondencia-de-palavras-chave-google-ads", "estrategias-de-lances-google-ads"],
  Content,
};
