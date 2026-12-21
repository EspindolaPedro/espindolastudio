import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SOBRE = "https://support.google.com/google-ads/answer/2404244?hl=pt-BR";
const CRIAR = "https://support.google.com/google-ads/answer/12437138?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        “Meu anúncio aparece de madrugada e ninguém atende o telefone.” Essa reclamação é comum entre donos de empresa
        que anunciam no Google. A solução é a programação de anúncios: você escolhe os dias e horários em que a campanha
        pode aparecer, ou paga mais e menos em cada período. Neste guia eu explico como funciona, como configurar e
        quando vale a pena usar.
      </p>

      <h2>O que é a programação de anúncios do Google Ads?</h2>
      <p>
        Segundo a <Ext href={SOBRE}>Central de Ajuda do Google Ads</Ext>, a programação de anúncios serve para duas
        coisas: escolher horários ou dias da semana em que os anúncios podem aparecer e definir ajustes de lance, pagando
        mais ou menos em dias e horários específicos. Por padrão, toda campanha fica liberada para aparecer o dia
        inteiro, todos os dias.
      </p>
      <p>
        O Google lembra um ponto óbvio que muita gente esquece: se ninguém pesquisar as suas palavras-chave naquele
        horário, o anúncio não aparece, com ou sem programação. A ferramenta não funciona em campanhas para apps.
      </p>

      <h2>Como configurar a programação no Google Ads?</h2>
      <p>
        O <Ext href={CRIAR}>passo a passo oficial</Ext> é curto:
      </p>
      <ol>
        <li>No menu Campanhas, abra “Programação de anúncios”.</li>
        <li>Clique no ícone de lápis e escolha a campanha.</li>
        <li>Marque os dias e horários em que os anúncios podem aparecer.</li>
        <li>Salve. As mudanças aparecem na própria página de programação.</li>
      </ol>
      <p>
        É possível criar até seis programações por dia em cada campanha. Na mesma página, o Google mostra um gráfico com
        cliques, impressões, CTR, CPC médio e custo por dia e hora, o que ajuda a decidir com base no que já aconteceu.
      </p>
      <Note title="Cuidado com o horário esquecido">
        <p>
          Quando você cria uma programação, o anúncio só fica qualificado nos períodos listados. Se você esquecer o
          sábado de manhã, por exemplo, a campanha simplesmente não aparece nesse horário.
        </p>
      </Note>

      <h2>Quando vale a pena limitar os horários?</h2>
      <Table
        caption="Situações comuns em pequenas empresas"
        head={["Situação", "O que costuma fazer sentido"]}
        rows={[
          [
            "Anúncio com objetivo de ligação ou WhatsApp",
            "Mostrar só quando alguém pode atender, já que o contato fora de hora tende a esfriar",
          ],
          ["Loja virtual", "Deixar o dia inteiro e, se os dados mostrarem diferença, ajustar lances em vez de cortar"],
          [
            "Serviço de urgência (guincho, chaveiro, desentupidora)",
            "Manter a noite e a madrugada, que muitas vezes são o horário de maior procura",
          ],
          [
            "Verba muito curta",
            "Concentrar nos horários com mais conversões, depois de algumas semanas de dados",
          ],
        ]}
      />
      <p>
        Na minha experiência, o erro mais comum é cortar horário no achismo, antes de ter dados. Rode a campanha por
        algumas semanas, olhe o relatório por dia e hora e só então decida. Se a campanha é de ligação, combine a
        programação com o <Link href="/blog/recurso-de-ligacao-google-ads">recurso de ligação do Google Ads</Link>.
      </p>

      <h2>A programação muda o quanto eu gasto?</h2>
      <p>
        O Google informa que, com a programação ativa, a campanha busca gastar no mês 30,4 vezes o orçamento diário
        médio, independentemente de quantos dias ela fica ativa naquele mês. Ou seja: limitar horários não reduz a
        verba mensal por conta própria. O gasto tende a se concentrar nos horários liberados. Para entender a lógica
        do orçamento, veja o guia sobre{" "}
        <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>.
      </p>
      <p>
        Se quiser alguém analisando esses relatórios e ajustando a conta toda semana, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "programacao-de-anuncios-google-ads",
  title: "Programação de anúncios no Google Ads: como mostrar seus anúncios só no horário certo",
  seoTitle: "Programação de anúncios Google Ads: guia prático",
  description:
    "Como usar a programação de anúncios do Google Ads para escolher dias e horários, ajustar lances e não gastar verba quando ninguém pode atender.",
  keyword: "programação de anúncios Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 4,
  answer:
    "A programação de anúncios do Google Ads permite escolher os dias e horários em que a campanha pode aparecer e ajustar os lances em cada período. Por padrão, a campanha aparece o dia inteiro; com a programação, ela só aparece nos horários listados, com até seis programações por dia em cada campanha.",
  faq: [
    {
      question: "Programação de anúncios reduz o meu gasto?",
      answer:
        "Não necessariamente. O Google informa que, com a programação, a campanha busca gastar no mês 30,4 vezes o orçamento diário médio. O gasto se concentra nos horários liberados.",
    },
    {
      question: "Quantos horários posso configurar?",
      answer: "Segundo a Central de Ajuda do Google Ads, até seis programações por dia em cada campanha.",
    },
    {
      question: "Funciona em todo tipo de campanha?",
      answer: "A Central de Ajuda informa que a programação de anúncios não é compatível com campanhas para apps.",
    },
  ],
  sources: [
    { title: "Sobre a programação de anúncios", publisher: "Google Ads", url: SOBRE },
    { title: "Criar uma programação de anúncios", publisher: "Google Ads", url: CRIAR },
  ],
  cta: "trafego",
  related: ["recurso-de-ligacao-google-ads", "segmentacao-por-local-google-ads", "quanto-investir-em-trafego-pago"],
  Content,
};
