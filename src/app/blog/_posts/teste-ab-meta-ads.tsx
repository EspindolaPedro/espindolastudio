import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SOBRE = "https://www.facebook.com/business/help/1738164643098669";
const PRATICAS = "https://www.facebook.com/business/help/290009911394576";

function Content() {
  return (
    <>
      <p>
        “Esse anúncio com vídeo vende mais que o de foto?” “Público de interesse ou remarketing?” A maioria dos donos de
        empresa responde essas perguntas no chute: liga um anúncio, desliga outro e olha o que pareceu melhor. O Meta Ads
        tem uma ferramenta própria para responder isso com dados, o teste A/B. Neste guia eu explico como ele funciona,
        o que testar primeiro e os cuidados para o resultado valer alguma coisa.
      </p>

      <h2>O que é o teste A/B do Meta Ads?</h2>
      <p>
        Segundo a <Ext href={SOBRE}>Central de Ajuda da Meta</Ext>, o teste A/B compara duas versões de uma estratégia
        mudando uma variável, como imagem, texto, público ou posicionamento. Cada versão é mostrada para uma parte do
        público, e ninguém vê as duas. No fim, o teste aponta qual versão teve o melhor desempenho, com base no custo por
        resultado ou no custo por conversion lift.
      </p>
      <p>
        A própria Meta não recomenda o teste informal, aquele de ligar e desligar conjuntos manualmente. Ela explica que
        isso pode gerar veiculação ineficiente e públicos sobrepostos, o que torna o resultado pouco confiável.
      </p>

      <h2>Como montar um teste A/B que dá resultado confiável?</h2>
      <p>
        As <Ext href={PRATICAS}>boas práticas da Meta para testes A/B</Ext> resumem bem o que importa:
      </p>
      <Table
        caption="Regras de ouro do teste A/B, segundo a Meta"
        head={["Regra", "O que a Meta orienta"]}
        rows={[
          ["Uma variável por vez", "Os conjuntos devem ser idênticos, exceto pelo que está sendo testado"],
          ["Hipótese clara", "Partir de uma pergunta específica e mensurável, não de “o que funciona melhor?”"],
          ["Público próprio", "Grande o bastante e sem uso em outras campanhas ao mesmo tempo"],
          ["Duração", "Pelo menos 7 dias; o Gerenciador permite de 1 a 30 dias"],
          ["Orçamento", "O suficiente para gerar resultados que permitam escolher um vencedor com confiança"],
          ["Mesma verba", "Usar o mesmo orçamento nas duas versões para a comparação ser justa"],
        ]}
      />
      <p>
        A Meta ainda lembra que, se o seu cliente costuma levar mais de 7 dias para comprar depois de ver o anúncio, o
        teste deve durar mais, por exemplo 10 dias. Você pode criar o teste duplicando uma campanha, um conjunto ou um
        anúncio e mudando uma variável, ou comparando duas campanhas que já existem. Atenção: ao duplicar uma campanha, o
        orçamento também é duplicado.
      </p>

      <h2>O que uma pequena empresa deve testar primeiro?</h2>
      <p>
        Com verba curta, teste o que tem mais chance de mudar o resultado. Na minha experiência, a ordem costuma ser:
      </p>
      <ol>
        <li>
          <strong>Criativo</strong>: vídeo contra foto, ou duas promessas diferentes no começo do vídeo.
        </li>
        <li>
          <strong>Oferta</strong>: frete grátis contra desconto, ou orçamento grátis contra visita técnica.
        </li>
        <li>
          <strong>Público</strong>: público aberto contra{" "}
          <Link href="/blog/remarketing-publico-personalizado-meta-ads">públicos personalizados de remarketing</Link>.
        </li>
        <li>
          <strong>Meta de desempenho</strong>: por exemplo, cliques no link contra visualizações da página de destino,
          exemplo que a própria Meta usa.
        </li>
      </ol>
      <Note title="Sem medição, não há vencedor">
        <p>
          Se o objetivo é venda, o teste só funciona com o{" "}
          <Link href="/blog/pixel-do-meta-e-api-de-conversoes">pixel do Meta e a API de Conversões</Link> instalados e
          registrando as compras. Sem isso, você estará comparando cliques, não clientes.
        </p>
      </Note>

      <h2>Quanto investir em um teste A/B?</h2>
      <p>
        A Meta não fixa um valor, apenas pede verba suficiente para gerar resultados. Para pequenas empresas, eu costumo
        recomendar começar com R$ 20 a R$ 30 por dia em campanhas normais; num teste A/B esse valor vale para cada versão,
        já que o orçamento precisa ser igual dos dois lados. Se a verba total é pequena, teste menos coisas e por mais
        tempo. Para calcular a verba do mês, veja o guia{" "}
        <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>.
      </p>
      <p>
        Se quiser alguém montando e lendo esses testes com você, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "teste-ab-meta-ads",
  title: "Teste A/B no Meta Ads: como descobrir qual anúncio vende mais sem chute",
  seoTitle: "Teste A/B no Meta Ads: como fazer do jeito certo",
  description:
    "Como usar o teste A/B do Meta Ads para comparar criativos, públicos e ofertas: duração mínima, orçamento, o que testar primeiro e erros que invalidam o teste.",
  keyword: "teste A/B Meta Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 5,
  answer:
    "O teste A/B do Meta Ads compara duas versões de um anúncio mudando uma única variável, como criativo, texto, público ou posicionamento, e mostra cada versão para uma parte diferente do público. A Meta recomenda testar uma variável por vez, usar o mesmo orçamento nas duas versões e rodar por pelo menos 7 dias.",
  faq: [
    {
      question: "Quanto tempo deve durar um teste A/B no Meta Ads?",
      answer:
        "A Meta recomenda pelo menos 7 dias e permite programar de 1 a 30 dias. Se o seu cliente demora mais para comprar, o teste deve durar mais.",
    },
    {
      question: "Posso testar várias coisas ao mesmo tempo?",
      answer:
        "A recomendação da Meta é testar uma variável por vez, mantendo o resto idêntico. Assim você sabe exatamente o que causou a diferença.",
    },
    {
      question: "Ligar e desligar anúncios não é a mesma coisa?",
      answer:
        "Não. Segundo a Meta, esse teste informal pode sobrepor públicos e deixar a entrega ineficiente, o que torna o resultado pouco confiável.",
    },
  ],
  sources: [
    { title: "Sobre os testes A/B para anúncios da Meta", publisher: "Meta", url: SOBRE },
    { title: "Boas práticas para testes A/B no Gerenciador de Anúncios da Meta", publisher: "Meta", url: PRATICAS },
  ],
  cta: "trafego",
  related: ["remarketing-publico-personalizado-meta-ads", "pixel-do-meta-e-api-de-conversoes", "quanto-investir-em-trafego-pago"],
  Content,
};
