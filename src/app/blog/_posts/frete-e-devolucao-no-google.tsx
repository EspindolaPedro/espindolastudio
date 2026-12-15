import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GSC_HELP = "https://support.google.com/webmasters/answer/14907594?hl=pt-BR";
const BLOG_2025 = "https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        Prazo de entrega, custo do frete e regra de devolução pesam muito na decisão de quem compra pela internet. O
        Google sabe disso e permite que a loja virtual informe essas políticas para elas aparecerem nos resultados de
        pesquisa. Desde novembro de 2025, dá para fazer isso direto no Search Console, sem precisar de conta no Merchant
        Center. Neste guia eu mostro como, com base na documentação oficial do Google.
      </p>

      <h2>O que mudou para as lojas virtuais?</h2>
      <p>
        Em 12 de novembro de 2025, o Google anunciou no{" "}
        <Ext href={BLOG_2025}>blog da Central da Pesquisa</Ext> duas novas formas de informar frete e devolução, mesmo
        para quem não tem conta no Merchant Center:
      </p>
      <ul>
        <li>
          <strong>Pelo Search Console:</strong> a configuração “Frete e devoluções” passou a ficar disponível para todos
          os sites que o Google identifica como loja on-line, com lançamento gradual para todos os países e idiomas.
        </li>
        <li>
          <strong>Por dados estruturados:</strong> um código no site que informa uma política de frete geral, no nível
          da organização, em vez de repetir a marcação em cada produto.
        </li>
      </ul>
      <p>
        Segundo o mesmo texto, com essas informações as políticas da loja podem aparecer em mais resultados de
        pesquisa, incluindo painéis de informações, perfis de marca e resultados de produtos, o que ajuda a destacar
        vantagens como frete rápido ou grátis.
      </p>

      <h2>Como cadastrar o frete no Search Console?</h2>
      <p>
        O passo a passo está na <Ext href={GSC_HELP}>Central de Ajuda do Search Console</Ext>. Você precisa ser
        proprietário ou usuário pleno da propriedade.
      </p>
      <ol>
        <li>Abra as Configurações da propriedade no Search Console.</li>
        <li>Em Shopping, escolha “Entregas e devoluções”.</li>
        <li>Na guia Frete, clique em “Adicionar política de frete” e selecione o país.</li>
        <li>Informe o prazo de entrega, com o número mínimo e máximo de dias até o item chegar.</li>
        <li>
          Escolha o custo: taxa fixa, grátis acima de um valor, grátis ou outro. Depois clique em Enviar.
        </li>
      </ol>

      <h2>E a política de devolução?</h2>
      <p>
        No mesmo lugar, na guia Devolução, você informa o país, o endereço da página onde o cliente lê a política de
        devolução, quantos dias ele tem para devolver e o custo da devolução (taxa fixa, grátis ou uma porcentagem do
        preço). Segundo a <Ext href={GSC_HELP}>Central de Ajuda</Ext>, os dados de frete são aprovados
        automaticamente, mas a política de devolução é verificada manualmente e pode levar de 10 a 13 dias. Até lá ela
        fica como “pendente”.
      </p>
      <Note title="Prazo de devolução no Brasil">
        <p>
          Ao preencher o período de devolução, lembre que o Código de Defesa do Consumidor garante ao cliente o direito
          de desistir da compra feita fora da loja física. Eu explico isso no guia sobre{" "}
          <Link href="/blog/direito-de-arrependimento-loja-virtual">devolução na loja virtual e o prazo de 7 dias</Link>.
          A política que você informa ao Google precisa estar de acordo com a lei e com o que está escrito no site.
        </p>
      </Note>

      <h2>Search Console, Merchant Center ou dados estruturados: qual usar?</h2>
      <Table
        head={["Forma", "Para quem serve", "Ponto de atenção"]}
        rows={[
          ["Search Console", "Loja que quer o jeito mais simples, sem mexer em código", "Tem precedência sobre os dados estruturados do site"],
          ["Dados estruturados no site", "Loja com desenvolvedor ou plataforma que gera a marcação", "Política do produto vence a política geral da organização"],
          ["Merchant Center", "Quem já anuncia no Shopping ou usa as listagens gratuitas", "Políticas criadas lá só são gerenciadas lá"],
        ]}
      />
      <p>
        Essas regras de precedência estão no <Ext href={BLOG_2025}>anúncio do Google</Ext> e na{" "}
        <Ext href={GSC_HELP}>Central de Ajuda</Ext>. Se você já mostra seus produtos de graça no Google, como explico no
        guia de <Link href="/blog/produtos-gratis-no-google-shopping">listagens gratuitas do Google Shopping</Link>, o
        caminho natural é manter tudo no Merchant Center.
      </p>

      <h2>Que cuidado tomar para não ter a listagem recusada?</h2>
      <p>
        A <Ext href={GSC_HELP}>Central de Ajuda</Ext> faz um alerta importante: o custo de frete enviado ao Google e o
        que aparece no site precisam ser iguais. Se o Google encontrar na listagem um frete mais baixo do que o cobrado
        no site, ela pode ser rejeitada. Outras práticas recomendadas pelo Google:
      </p>
      <ul>
        <li>descrições claras e curtas para as políticas;</li>
        <li>informações precisas e atualizadas, para não confundir o cliente;</li>
        <li>revisão periódica sempre que mudar transportadora, prazo ou regra de frete grátis.</li>
      </ul>
      <p>
        Na prática, recomendo revisar isso junto com qualquer promoção de frete, como Black Friday e Natal. Se você quer uma loja que já nasce com essas páginas e integrada ao Google, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "frete-e-devolucao-no-google",
  title: "Frete e devolução no Google: como mostrar as políticas da sua loja virtual na pesquisa",
  seoTitle: "Frete e devolução no Google: configure no Search Console",
  description:
    "Como informar prazo, custo de frete e política de devolução da loja virtual ao Google pelo Search Console, sem Merchant Center, e os cuidados para a listagem não ser recusada.",
  keyword: "frete e devolução no google",
  category: "Loja virtual",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "Desde novembro de 2025, qualquer site que o Google identifica como loja on-line pode cadastrar prazo de entrega, custo de frete e política de devolução em Configurações, Shopping, Entregas e devoluções, no Search Console, sem conta no Merchant Center. O frete é aprovado automaticamente e a devolução passa por verificação manual de 10 a 13 dias.",
  faq: [
    {
      question: "Preciso de conta no Merchant Center para mostrar o frete no Google?",
      answer:
        "Não. Desde novembro de 2025, a configuração de frete e devoluções do Search Console está disponível para sites identificados pelo Google como loja on-line, mesmo sem Merchant Center.",
    },
    {
      question: "Quanto tempo o Google leva para aprovar a política de devolução?",
      answer:
        "Segundo a Central de Ajuda do Search Console, o frete é aprovado automaticamente e a política de devolução é verificada manualmente, o que pode levar de 10 a 13 dias.",
    },
    {
      question: "O que acontece se o frete informado ao Google for diferente do site?",
      answer:
        "Se o Google encontrar um custo de frete mais baixo na listagem do que no site, a listagem pode ser rejeitada. Os valores precisam ser iguais.",
    },
  ],
  sources: [
    { title: "Configurações de frete e devolução", publisher: "Ajuda do Search Console (Google)", url: GSC_HELP },
    {
      title: "Mais maneiras de compartilhar suas políticas de frete e devolução com o Google",
      publisher: "Google Search Central Blog",
      url: BLOG_2025,
      date: "12/11/2025",
    },
  ],
  cta: "loja",
  related: ["produtos-gratis-no-google-shopping", "direito-de-arrependimento-loja-virtual"],
  Content,
};
