import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FREE_LISTINGS = "https://support.google.com/merchants/answer/9199328?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Pouca gente sabe, mas a sua loja virtual pode aparecer na aba Shopping do Google sem pagar nada por isso. São as
        chamadas listagens gratuitas do Google Merchant Center. Não substituem os anúncios, mas são um canal de vendas
        que muitas lojas pequenas deixam parado. Neste guia eu explico onde os produtos aparecem, o que o Google exige e
        os cuidados para não ter produtos recusados.
      </p>

      <h2>O que são as listagens gratuitas do Google?</h2>
      <p>
        Segundo a <Ext href={FREE_LISTINGS}>Ajuda do Google Merchant Center</Ext>, as listagens gratuitas geram tráfego
        orgânico e permitem que os produtos que você vende apareçam sem custo em vários lugares do Google:
      </p>
      <Table
        head={["Onde o produto pode aparecer", "Observação da página do Google"]}
        rows={[
          ["Pesquisa Google", "Em resultados com informações de produto"],
          ["Aba Shopping", "Junto com os anúncios do Shopping, que continuam nos espaços pagos"],
          ["Google Imagens e Google Lens", "Quando alguém busca por imagem"],
          ["Google Maps e Perfil da Empresa", "No módulo de produtos do perfil"],
          ["YouTube e Gemini", "O YouTube está disponível em países limitados"],
        ]}
      />
      <p>
        O Google também informa que, na maioria dos casos, as listagens gratuitas já vêm ativadas por padrão em contas
        novas do Merchant Center. Mas faz uma ressalva honesta: ativar o recurso não garante que os produtos serão
        exibidos.
      </p>

      <h2>O que o Google exige para mostrar os produtos de graça?</h2>
      <p>
        Pela <Ext href={FREE_LISTINGS}>página oficial</Ext>, os pontos principais são:
      </p>
      <ol>
        <li>
          <strong>Seguir as políticas</strong> de exibição de produtos sem custo.
        </li>
        <li>
          <strong>Política de devolução no site:</strong> o Google recomenda também cadastrá-la no Merchant Center e
          lembra que ela pode influenciar a decisão de compra.
        </li>
        <li>
          <strong>Configurações de frete:</strong> obrigatórias em uma lista de países que inclui o Brasil.
        </li>
        <li>
          <strong>Dados de produto completos:</strong> entre os atributos obrigatórios estão identificador, título,
          link, imagem, preço, descrição e disponibilidade, além de marca e GTIN (o código de barras) quando se aplicam.
        </li>
      </ol>
      <Note title="Onde eu vejo mais erro">
        <p>
          Preço e estoque diferentes entre o site e o Merchant Center. Por isso, prefira uma plataforma de loja com
          integração direta, que envia os produtos automaticamente, em vez de planilha atualizada à mão.
        </p>
      </Note>

      <h2>Listagem gratuita ou anúncio do Shopping?</h2>
      <p>
        As duas coisas convivem. A <Ext href={FREE_LISTINGS}>Ajuda do Google</Ext> diz que os anúncios do Shopping
        continuam aparecendo nos espaços de anúncio da aba Shopping e que as listagens gratuitas funcionam junto com as
        campanhas pagas que você já tem.
      </p>
      <Table
        head={["", "Listagem gratuita", "Anúncio (Shopping ou Performance Max)"]}
        rows={[
          ["Custo", "Sem custo", "Você paga pelo anúncio"],
          ["Controle de alcance", "Nenhum: depende do Google", "Você define orçamento e metas"],
          ["Base necessária", "Merchant Center com produtos aprovados", "O mesmo, mais uma conta do Google Ads"],
          ["Quando usar", "Sempre, para qualquer loja", "Quando quer escalar as vendas"],
        ]}
      />
      <p>
        Na prática, a listagem gratuita é o primeiro passo: com o catálogo aprovado no Merchant Center, você já tem a
        base pronta para anunciar depois. Para entender a campanha paga mais usada para isso, leia o guia de{" "}
        <Link href="/blog/performance-max-google-ads">Performance Max no Google Ads</Link>. Foi com Google Ads que uma
        loja de camisas que atendemos fez € 15,1 mil em vendas com € 3,04 mil investidos.
      </p>

      <h2>Por onde começar?</h2>
      <ol>
        <li>Crie a conta no Google Merchant Center com o e-mail da empresa.</li>
        <li>Publique no site a política de troca e devolução e as regras de frete.</li>
        <li>Conecte a plataforma da loja ao Merchant Center para enviar os produtos.</li>
        <li>Corrija os produtos com problema que aparecerem no painel.</li>
        <li>Acompanhe cliques e vendas vindos das listagens gratuitas.</li>
      </ol>
      <p>
        Se a sua loja ainda não existe ou não integra com o Google, veja{" "}
        <Link href="/blog/quanto-custa-loja-virtual">quanto custa uma loja virtual</Link> ou conheça o serviço de{" "}
        <Link href="/loja-virtual">loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "produtos-gratis-no-google-shopping",
  title: "Como mostrar os produtos da sua loja no Google Shopping de graça",
  seoTitle: "Google Shopping grátis: listagens gratuitas do Merchant Center",
  description:
    "Como funcionam as listagens gratuitas do Google Merchant Center, onde os produtos aparecem, o que o Google exige da loja e a diferença para os anúncios do Shopping.",
  keyword: "google shopping grátis",
  category: "Loja virtual",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "Com as listagens gratuitas do Google Merchant Center, os produtos da sua loja podem aparecer sem custo na Pesquisa, na aba Shopping, no Google Imagens, no Maps e em outros lugares do Google. Para isso, cadastre os produtos com dados completos, publique a política de devolução e configure o frete, que é obrigatório no Brasil.",
  faq: [
    {
      question: "É possível aparecer no Google Shopping sem pagar?",
      answer:
        "Sim. Pelas listagens gratuitas do Google Merchant Center, os produtos podem aparecer sem custo na aba Shopping e em outros lugares do Google, junto com os anúncios pagos.",
    },
    {
      question: "O que preciso para usar as listagens gratuitas?",
      answer:
        "Uma conta no Merchant Center, produtos com dados obrigatórios (título, link, imagem, preço, descrição, disponibilidade), política de devolução e configurações de frete, obrigatórias no Brasil.",
    },
    {
      question: "Listagem gratuita garante que o produto vai aparecer?",
      answer: "Não. O próprio Google informa que ativar as listagens gratuitas não garante que os produtos serão exibidos aos clientes.",
    },
  ],
  sources: [
    { title: "Sobre as listagens gratuitas (mostrar produtos sem custo no Google)", publisher: "Ajuda do Google Merchant Center", url: FREE_LISTINGS },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "pix-na-loja-virtual"],
  Content,
};
