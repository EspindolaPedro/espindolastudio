import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OTIMIZAR = "https://support.google.com/google-ads/answer/6238826?hl=pt-BR";
const EXPERIENCIA = "https://support.google.com/google-ads/answer/1659694?hl=pt-BR";
const DESTINO = "https://support.google.com/google-ads/answer/14086?hl=pt-BR";

function Content() {
  return (
    <>
      <p>O site responde “quem é essa empresa?”. A landing page responde “quero isso, como faço?”. As duas páginas podem ser bonitas e bem escritas, mas quem usa uma no lugar da outra costuma pagar por cliques que não viram contato.</p>

      <h2>Qual é a diferença entre landing page e site?</h2>
      <Table
        caption="Comparação prática"
        head={["", "Landing page", "Site"]}
        rows={[
          ["Tamanho", "Uma página", "Várias páginas"],
          ["Objetivo", "Uma ação: chamar, comprar ou se cadastrar", "Apresentar a empresa e todos os serviços"],
          ["De onde vem a visita", "Principalmente de anúncio, e-mail ou link na bio", "Google, indicação, redes sociais e anúncios"],
          ["Menu", "Pouco ou nenhum, para não distrair", "Completo"],
          ["Busca gratuita no Google", "Disputa poucos assuntos", "Cada página pode disputar um assunto"],
        ]}
      />

      <h2>Quando a landing page é a melhor escolha?</h2>
      <ul>
        <li>Você vai anunciar um serviço específico, como “instalação de ar-condicionado”.</li>
        <li>Existe uma oferta com prazo ou uma turma para fechar.</li>
        <li>Você quer testar uma ideia antes de investir em um site completo.</li>
      </ul>
      <p>O motivo é a coerência. O Google recomenda escolher uma <Ext href={OTIMIZAR}>página que corresponda ao anúncio e às palavras-chave</Ext>. Se o anúncio promete um desconto, a pessoa precisa encontrar aquele desconto ao chegar. Essa <Ext href={EXPERIENCIA}>experiência na página de destino</Ext> faz parte do Índice de Qualidade das palavras-chave.</p>

      <h2>Quando o site completo é a melhor escolha?</h2>
      <ul>
        <li>A empresa tem vários serviços e o cliente compara antes de chamar.</li>
        <li>A venda depende de confiança: equipe, endereço, projetos e avaliações.</li>
        <li>Você quer ser encontrado no Google sem pagar por clique, com uma página para cada serviço.</li>
      </ul>

      <h2>Com verba para uma coisa só, o que fazer primeiro?</h2>
      <ol>
        <li><strong>Vai anunciar neste mês?</strong> Comece pela landing page do serviço que dá mais margem.</li>
        <li><strong>Vive de indicação e as pessoas pesquisam o seu nome?</strong> Comece por um site enxuto.</li>
        <li><strong>Quer os dois?</strong> Faça o site e crie as landing pages dentro dele, no mesmo domínio. Assim a marca, a medição e a manutenção ficam em um lugar só.</li>
      </ol>
      <Note title="Um detalhe do Google Ads">
        <p>A página de destino e o endereço que aparece no anúncio <Ext href={DESTINO}>precisam ter o mesmo domínio</Ext>. É mais um motivo para usar o domínio da empresa, e não um endereço emprestado de uma ferramenta.</p>
      </Note>

      <h2>O que uma landing page precisa ter para gerar contato?</h2>
      <ul>
        <li>Título que repete a promessa do anúncio.</li>
        <li>Explicação clara do que está incluído e para quem serve.</li>
        <li>Prova real: fotos do trabalho e avaliações verdadeiras de clientes.</li>
        <li>Um botão principal, visível no celular, que leve à ação prometida.</li>
        <li>Carregamento rápido. Veja <Link href="/blog/velocidade-do-site-core-web-vitals">como testar a velocidade da sua página</Link>.</li>
        <li>Medição do contato, para saber qual anúncio funcionou.</li>
      </ul>
      <p>Ainda está na dúvida? Conte o que a sua empresa vende e de onde vêm os clientes hoje. A <Link href="/">Espindola Studio</Link> cria os dois formatos e indica por onde começar.</p>
    </>
  );
}

export const post: Post = {
  slug: "landing-page-ou-site",
  title: "Landing page ou site: qual a sua empresa precisa primeiro?",
  seoTitle: "Landing page ou site: qual a empresa precisa?",
  description:
    "Landing page serve para uma ação e combina com anúncios. Site apresenta a empresa e ajuda na busca do Google. Veja como decidir por onde começar.",
  keyword: "landing page ou site",
  category: "Sites",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 4,
  answer:
    "Escolha a landing page se você vai anunciar um serviço ou uma oferta específica, porque ela leva o visitante a uma única ação. Escolha o site se precisa apresentar vários serviços, gerar confiança e ser encontrado no Google. Quem quer os dois pode criar as landing pages dentro do próprio site, no mesmo domínio.",
  faq: [
    { question: "Posso anunciar e mandar para a página inicial do site?", answer: "Pode, mas costuma ser pior quando o anúncio fala de um serviço específico. O Google recomenda que a página corresponda ao anúncio e às palavras-chave." },
    { question: "Landing page aparece na busca gratuita do Google?", answer: "Pode aparecer. Como é uma página só, ela disputa poucos assuntos. Um site com uma página para cada serviço tem mais oportunidades." },
    { question: "O perfil do Instagram substitui a landing page?", answer: "Para conversar com seguidores, ele ajuda. Para anúncio de serviço, a página permite explicar a oferta com calma e medir melhor de onde veio o contato." },
  ],
  sources: [
    { title: "Otimizar seus anúncios e páginas de destino", publisher: "Ajuda do Google Ads", url: OTIMIZAR },
    { title: "Experiência na página de destino: definição", publisher: "Ajuda do Google Ads", url: EXPERIENCIA },
    { title: "Página de destino", publisher: "Ajuda do Google Ads", url: DESTINO },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "indice-de-qualidade-google-ads", "quanto-custa-manter-um-site"],
  Content,
};
