import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PLANEJADOR = "https://support.google.com/google-ads/answer/7337243?hl=pt-BR";
const PREVISOES = "https://support.google.com/google-ads/answer/3022575?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Antes de gastar com anúncio no Google, dá para descobrir se as pessoas procuram o que você vende e quanto os
        anunciantes costumam pagar pelo clique. A ferramenta é do próprio Google e fica dentro do Google Ads. O segredo está
        em saber ler os números, porque eles são estimativas, e não promessas.
      </p>

      <h2>O que é o Planejador de palavras-chave?</h2>
      <p>
        É uma ferramenta do Google Ads que sugere termos ligados ao seu negócio e mostra estimativas de buscas por mês e de
        custo. Segundo a <Ext href={PLANEJADOR}>Central de Ajuda do Google</Ext>, para usar é preciso concluir a configuração
        da conta, com as informações de faturamento preenchidas.
      </p>

      <h2>Como usar o Planejador passo a passo?</h2>
      <ol>
        <li>No Google Ads, abra o menu Ferramentas e entre no Planejador de palavras-chave.</li>
        <li>Escolha “Descobrir novas palavras-chave”.</li>
        <li>
          Digite de dois a cinco termos do jeito que o cliente fala, como “conserto de geladeira”. Junte o endereço do seu
          site: o Google informa que usar palavra e site juntos pode trazer mais ideias.
        </li>
        <li>Ajuste o local para a cidade ou o estado que você atende.</li>
        <li>Filtre a lista e salve só os termos de quem está perto de comprar.</li>
        <li>Abra a previsão para ver cliques e custo estimados com o orçamento que você tem.</li>
      </ol>
      <p>
        Se você já tem uma lista pronta, use a opção “Ver volume de pesquisas e previsões” e cole os termos.
      </p>

      <h2>O que significa cada coluna?</h2>
      <Table
        caption="Como ler os principais números do Planejador"
        head={["Coluna", "O que mostra", "Como usar"]}
        rows={[
          [
            "Média de pesquisas mensais",
            "Média de buscas do termo e de variações próximas, por padrão em 12 meses",
            "Comparar termos entre si, e não prever vendas",
          ],
          [
            "Concorrência",
            "Quantos anunciantes aparecem para o termo: baixa, média ou alta",
            "Saber onde a disputa por anúncio é maior",
          ],
          [
            "Lance na parte superior (menores valores)",
            "Faixa mais baixa do que já foi pago para aparecer no topo",
            "Ter um piso para a conta do clique",
          ],
          [
            "Lance na parte superior (maiores valores)",
            "Faixa mais alta do que já foi pago para aparecer no topo",
            "Ver se o clique cabe na sua margem",
          ],
        ]}
      />
      <p>
        As definições estão na página do Google sobre <Ext href={PREVISOES}>as previsões do Planejador</Ext>, que também
        explica que os dados de lance consideram os últimos 30 dias.
      </p>

      <h2>Por que os números de uma cidade parecem estranhos?</h2>
      <p>
        O próprio Google avisa que os resultados podem ser menos precisos em regiões pequenas, porque há menos dados. Termos
        com pouquíssima busca nem aparecem. Para quem anuncia só em Campo Grande ou no interior de Mato Grosso do Sul, isso
        é comum. Uma saída é olhar também o estado inteiro para entender quais termos são mais fortes, e depois anunciar
        apenas na área que você atende, com a{" "}
        <Link href="/blog/segmentacao-por-local-google-ads">segmentação por local</Link> bem configurada.
      </p>
      <Note title="Conta nova tem previsão mais genérica">
        <p>
          Se a sua conta acabou de ser criada, o Google usa médias históricas de todos os anunciantes, já que ainda não tem
          dados da sua empresa. Trate a primeira previsão como um rascunho.
        </p>
      </Note>

      <h2>Como escolher as palavras que trazem cliente?</h2>
      <p>Volume alto não significa venda. Na hora de montar a primeira lista, separe os termos por intenção:</p>
      <ul>
        <li>
          <strong>Quer contratar agora:</strong> “dentista em Campo Grande”, “orçamento de energia solar”. Comece por aqui.
        </li>
        <li>
          <strong>Está comparando:</strong> “melhor plataforma de loja virtual”. Entram depois, se sobrar verba.
        </li>
        <li>
          <strong>Só quer aprender:</strong> “como limpar ar-condicionado”. Funcionam melhor em conteúdo do que em anúncio.
        </li>
        <li>
          <strong>Não é seu cliente:</strong> “vaga”, “curso”, “grátis”. Vão para a lista de{" "}
          <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>.
        </li>
      </ul>
      <p>
        Depois que a campanha estiver no ar, os termos de pesquisa reais valem mais do que qualquer previsão. Se quiser ajuda
        para montar essa lista, conheça a <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "planejador-de-palavras-chave-google-ads",
  title: "Planejador de palavras-chave do Google: como descobrir o que o seu cliente pesquisa",
  seoTitle: "Planejador de palavras-chave: como usar",
  description:
    "Aprenda a usar o Planejador de palavras-chave do Google Ads, ler volume de buscas e lances e escolher os termos que trazem cliente.",
  keyword: "planejador de palavras-chave",
  category: "Tráfego pago",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 5,
  answer:
    "O Planejador de palavras-chave é a ferramenta do Google Ads que sugere termos de busca e mostra estimativas de pesquisas mensais e de custo por clique. Para usar, conclua a configuração da conta, informe seus produtos ou o seu site, escolha a região e salve os termos de quem está perto de comprar. Os números são estimativas e ficam menos precisos em cidades pequenas.",
  faq: [
    {
      question: "Preciso ter campanha ativa para usar o Planejador?",
      answer:
        "O requisito que o Google informa é concluir a configuração da conta do Google Ads, com as informações de faturamento. É isso que libera os recursos básicos, como receber ideias de palavras-chave.",
    },
    {
      question: "O volume de pesquisas é exato?",
      answer:
        "Não. O Google diz que as estatísticas de volume são aproximadas. Use os números para comparar termos, e não como garantia de cliques ou vendas.",
    },
    {
      question: "Por que a minha palavra-chave não aparece?",
      answer:
        "O Planejador não mostra termos com volume muito baixo nem os considerados sensíveis. Teste variações mais simples ou uma região maior.",
    },
  ],
  sources: [
    { title: "Usar o Planejador de palavras-chave", publisher: "Google Ads", url: PLANEJADOR },
    { title: "Sobre as previsões do Planejador de palavras-chave", publisher: "Google Ads", url: PREVISOES },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "correspondencia-de-palavras-chave-google-ads", "quanto-investir-em-trafego-pago"],
  Content,
};
