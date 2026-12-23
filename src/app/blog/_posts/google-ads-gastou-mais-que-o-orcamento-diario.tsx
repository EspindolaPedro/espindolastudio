import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LIMITES = "https://support.google.com/google-ads/answer/10486637?hl=pt-BR";
const SUPER = "https://support.google.com/google-ads/answer/1704443?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Você definiu R$ 30 por dia, abriu a conta e viu R$ 55 gastos ontem. Antes de achar que é erro ou golpe, respire: na
        maioria das campanhas isso é regra do Google Ads, e existe um teto mensal que protege a sua verba. Neste guia
        eu explico a conta e mostro quando o valor merece investigação.
      </p>

      <h2>Por que o Google Ads gasta mais que o orçamento diário?</h2>
      <p>
        Porque o número que você digita é uma média, e não um teto do dia. A{" "}
        <Ext href={LIMITES}>Central de Ajuda do Google Ads</Ext> informa que, na maioria das campanhas, o gasto de um dia
        pode chegar a duas vezes o orçamento diário médio, para aproveitar dias com mais procura. Em troca, há um limite
        mensal de 30,4 vezes esse valor (365 dias divididos por 12 meses).
      </p>
      <Table
        caption="Quanto a campanha pode custar, pela regra do Google"
        head={["Orçamento diário médio", "Máximo em um dia (2x)", "Máximo no mês (30,4x)"]}
        rows={[
          ["R$ 10", "R$ 20", "R$ 304"],
          ["R$ 20", "R$ 40", "R$ 608"],
          ["R$ 30", "R$ 60", "R$ 912"],
          ["R$ 50", "R$ 100", "R$ 1.520"],
        ]}
      />
      <p>
        A exceção citada pelo Google é a campanha com pagamento por conversões: ela não tem limite diário, só o mensal.
      </p>

      <h2>E se o gasto passar desses limites?</h2>
      <p>
        Em casos raros, os cliques somam mais do que o limite. O Google chama isso de superfornecimento. Nessa situação,{" "}
        <Ext href={SUPER}>você não paga a diferença</Ext>. O exemplo oficial: com orçamento de R$ 10, a campanha recebe
        R$ 23 em cliques em um dia; são cobrados R$ 20 e o Google cobre os R$ 3 restantes.
      </p>
      <p>
        Por isso existem dois números na conta: o <strong>valor gasto</strong>, que soma todos os cliques, e o{" "}
        <strong>custo faturado</strong>, que é o que você realmente paga. Para comparar os dois, abra o Editor de relatórios
        e escolha o relatório de custo faturado, na parte de Faturamento.
      </p>

      <h2>O que acontece quando eu mudo o orçamento no meio do mês?</h2>
      <p>
        O Google recalcula: o que ainda pode ser gasto no mês passa a ser o novo orçamento diário multiplicado pelos dias
        que faltam. E o limite do dia considera o maior orçamento que você definiu naquele dia. Ou seja, subir para R$ 100
        de manhã e voltar para R$ 30 à tarde não desfaz o limite maior daquele dia.
      </p>

      <h2>Como controlar melhor o gasto?</h2>
      <ol>
        <li>
          <strong>Comece pelo mês.</strong> Tem R$ 900 para investir? Divida por 30,4 e use cerca de R$ 29,60 por dia.
        </li>
        <li>
          <strong>Some todas as campanhas.</strong> O limite é por campanha. Três campanhas de R$ 30 podem custar até
          R$ 180 em um único dia.
        </li>
        <li>
          <strong>Olhe a semana, não o dia.</strong> Um dia acima da média costuma ser compensado por outros abaixo.
        </li>
        <li>
          <strong>Confira de onde vêm os cliques.</strong> Gastar dentro do limite com a pessoa errada também é prejuízo.
          As <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link> resolvem boa parte
          disso.
        </li>
      </ol>
      <Note title="Quando desconfiar">
        <p>
          Procure o suporte se o custo faturado de uma campanha passar de duas vezes o orçamento em um dia (fora do pagamento por conversões), se houver
          campanha que ninguém da empresa criou ou se aparecer cobrança de uma conta que você não reconhece.
        </p>
      </Note>
      <p>
        Costumo recomendar começar com R$ 20 a R$ 30 por dia e só aumentar depois de ver contatos ou vendas chegando. Para
        definir o seu valor, veja o guia sobre{" "}
        <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link> ou conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-ads-gastou-mais-que-o-orcamento-diario",
  title: "Google Ads gastou mais que o orçamento diário: por que acontece e qual é o limite",
  seoTitle: "Google Ads gastou mais que o orçamento diário?",
  description:
    "O Google Ads pode gastar até o dobro do orçamento diário em um dia, mas há um limite mensal. Veja a conta, a tabela e quando desconfiar.",
  keyword: "Google Ads gastou mais que o orçamento",
  category: "Tráfego pago",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 4,
  answer:
    "Na maioria das campanhas, o Google Ads pode gastar em um dia até duas vezes o orçamento diário médio que você definiu. No mês, porém, a cobrança não passa de 30,4 vezes esse valor. Se os cliques ultrapassarem esses limites, o Google cobre a diferença.",
  faq: [
    {
      question: "O Google Ads pode cobrar o dobro todos os dias?",
      answer:
        "Não o mês inteiro. O limite mensal é de 30,4 vezes o orçamento diário médio na maioria das campanhas, então dias acima da média são compensados por dias abaixo.",
    },
    {
      question: "Como transformar a verba mensal em orçamento diário?",
      answer: "Divida o valor do mês por 30,4. Para investir R$ 900 por mês, por exemplo, use cerca de R$ 29,60 por dia.",
    },
    {
      question: "O que é superfornecimento no Google Ads?",
      answer:
        "É quando os cliques ou impressões recebidos somam mais do que o limite diário ou mensal. O Google informa que você não paga esse excedente.",
    },
  ],
  sources: [
    { title: "Sobre os limites de gastos", publisher: "Google Ads", url: LIMITES },
    { title: "Sobre o superfornecimento e o orçamento diário médio", publisher: "Google Ads", url: SUPER },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "programacao-de-anuncios-google-ads", "formas-de-pagamento-google-ads-pix"],
  Content,
};
