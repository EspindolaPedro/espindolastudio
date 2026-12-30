import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const DIAG = "https://support.google.com/google-ads/answer/148778?hl=pt-BR";
const ANALISE = "https://support.google.com/google-ads/answer/1722120?hl=pt-BR";
const RANK = "https://support.google.com/google-ads/answer/1722122?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Você criou a campanha, colocou o cartão, pesquisou o seu serviço no Google e nada. O concorrente aparece, você não.
        Antes de mexer em tudo, saiba que procurar o próprio anúncio na busca é a pior forma de testar. Existe uma ferramenta
        gratuita dentro da conta que diz o motivo.
      </p>

      <h2>Por que não devo pesquisar o meu próprio anúncio?</h2>
      <p>
        Porque cada busca sua pode gerar uma exibição sem interesse real de compra e bagunçar as suas estatísticas. A{" "}
        <Ext href={DIAG}>Ferramenta de Diagnóstico e Visualização de Anúncios</Ext> mostra um resultado semelhante sem somar
        impressões. Além disso, o anúncio que aparece para o cliente pode não aparecer para você: o Google considera o local,
        o aparelho e o horário de cada pesquisa.
      </p>

      <h2>Como usar a ferramenta de diagnóstico?</h2>
      <ol>
        <li>Na conta do Google Ads, abra “Ferramentas” e procure “Solução de problemas”.</li>
        <li>Entre em “Diagnóstico e visualização de anúncios”.</li>
        <li>Digite a pesquisa que o seu cliente faria.</li>
        <li>Veja se o anúncio aparece. Se não aparecer, leia o motivo que a ferramenta mostra.</li>
      </ol>

      <h2>Quais são os motivos mais comuns?</h2>
      <Table
        caption="O que conferir, na ordem em que recomendamos"
        head={["Motivo", "O que fazer"]}
        rows={[
          ["Conta em verificação de faturamento ou suspensa", "Resolva o aviso da conta primeiro. Sem isso, nenhum anúncio roda"],
          ["Anúncio em análise", "Espere. A maioria das análises termina em até um dia útil"],
          ["Anúncio reprovado", "Passe o cursor sobre o status, leia a política e corrija"],
          ["Campanha ou grupo pausado", "Um anúncio “Qualificado” não roda se a campanha estiver pausada"],
          ["Orçamento do dia já usado", "O anúncio pode deixar de aparecer quando a campanha atinge o orçamento médio diário"],
          ["Palavra-chave com pouca busca", "Troque por termos com mais volume no Planejador de palavras-chave"],
          ["Mudança recente na estratégia de lances", "Dê tempo. A campanha está se ajustando"],
          ["Classificação do anúncio baixa", "Melhore o anúncio, a página e, se fizer sentido, o lance"],
        ]}
      />

      <h2>Quanto tempo o Google leva para aprovar um anúncio?</h2>
      <p>
        Segundo a <Ext href={ANALISE}>página sobre a análise de anúncios</Ext>, a maioria é revisada em até um dia útil. Se
        passar de dois dias úteis, confira o status. Se passar de uma semana, fale com o suporte. Um detalhe que atrasa muita
        gente: editar o anúncio durante a análise reinicia o processo.
      </p>
      <p>
        Vai lançar uma promoção com data marcada? Envie os anúncios vários dias antes e deixe a campanha pausada. O Google
        analisa anúncios pausados do mesmo jeito.
      </p>

      <h2>O anúncio está aprovado e mesmo assim não aparece. E agora?</h2>
      <p>
        Aí o assunto costuma ser o leilão. A cada pesquisa, o Google calcula a{" "}
        <Ext href={RANK}>classificação do anúncio</Ext>, que considera o lance, a qualidade do anúncio e da página, a
        concorrência, o contexto da busca, os recursos do anúncio e uma nota mínima. Quem fica abaixo do mínimo não aparece,
        mesmo com saldo na conta.
      </p>
      <p>
        Por isso, aumentar o lance nem sempre resolve. Se a página demora, não fala do serviço anunciado ou não funciona bem
        no celular, você paga mais para competir pior.
      </p>
      <Note title="Resolva uma coisa por vez">
        <p>
          Trocar lance, palavras e texto no mesmo dia impede você de saber o que funcionou. Comece pelo motivo apontado na
          ferramenta, mude só aquilo e observe por alguns dias.
        </p>
      </Note>

      <h2>E se o anúncio aparece, mas só às vezes?</h2>
      <p>
        Isso é esperado. Orçamento, horário, região e concorrência mudam ao longo do dia. Veja se a sua{" "}
        <Link href="/blog/programacao-de-anuncios-google-ads">programação de horários</Link> e a{" "}
        <Link href="/blog/segmentacao-por-local-google-ads">segmentação por local</Link> combinam com o lugar e a hora em que
        você testou. O número que importa é quantos contatos ou vendas chegaram, e não quantas vezes você se viu na busca.
      </p>
      <p>
        Prefere que alguém cuide disso? Conheça a <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>, a
        partir de R$ 597 por mês para empresas que faturam acima de R$ 10 mil mensais.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "anuncio-nao-aparece-no-google-ads",
  title: "Meu anúncio não aparece no Google: 8 motivos e como descobrir o seu",
  seoTitle: "Anúncio não aparece no Google Ads: 8 motivos",
  description:
    "Criou a campanha e não vê o anúncio no Google? Veja os 8 motivos mais comuns, quanto demora a aprovação e como usar a ferramenta de diagnóstico.",
  keyword: "anúncio não aparece Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "O anúncio pode não aparecer por problema na conta, análise em andamento, reprovação, campanha pausada, orçamento do dia já usado, palavra com pouca busca, ajuste de lances ou classificação baixa no leilão. Para descobrir o motivo, use a Ferramenta de Diagnóstico e Visualização de Anúncios em vez de pesquisar no Google. A maioria das análises de anúncio termina em até um dia útil.",
  faq: [
    {
      question: "Quanto tempo demora para o anúncio começar a aparecer?",
      answer:
        "O Google informa que a maioria das análises termina em até um dia útil. Depois de aprovado, o anúncio ainda precisa vencer o leilão de cada pesquisa.",
    },
    {
      question: "Pesquisar o meu anúncio prejudica a campanha?",
      answer:
        "Pode atrapalhar as estatísticas, porque gera impressões sem interesse de compra. A ferramenta de diagnóstico mostra a prévia sem esse efeito.",
    },
    {
      question: "O que significa “Qualificado” no status do anúncio?",
      answer:
        "Significa que ele foi aprovado e pode ser veiculado. Se mesmo assim não roda, confira se a campanha está pausada e use a ferramenta de diagnóstico.",
    },
    {
      question: "Aumentar o lance faz o anúncio aparecer?",
      answer:
        "Às vezes. O lance é só um dos fatores. A qualidade do anúncio e da página também conta, e há uma classificação mínima para aparecer.",
    },
  ],
  sources: [
    { title: "Sobre a Ferramenta de Diagnóstico e Visualização de Anúncios", publisher: "Google", url: DIAG },
    { title: "Sobre o processo de análise de anúncios", publisher: "Google", url: ANALISE },
    { title: "Sobre a classificação do anúncio", publisher: "Google", url: RANK },
  ],
  cta: "trafego",
  related: ["indice-de-qualidade-google-ads", "google-ads-gastou-mais-que-o-orcamento-diario", "pontuacao-de-otimizacao-google-ads"],
  Content,
};
