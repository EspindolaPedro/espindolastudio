import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const IG_SHOPPING = "https://www.facebook.com/business/help/582645198813984?locale=pt_BR";
const COMMERCE_ELIGIBILITY = "https://www.facebook.com/business/help/2347002662267537?locale=pt_BR";
const SUPPORTED_COUNTRIES = "https://www.facebook.com/help/instagram/321000045119159?locale=pt_BR";
const CHECKOUT_CHANGES = "https://www.facebook.com/business/help/1314349509894768?locale=pt_BR";

function Content() {
  return (
    <>
      <p>
        Muita loja vende pelo Instagram respondendo “preço no direct”. Funciona, mas dá trabalho e perde cliente pelo
        caminho. As etiquetas de produto deixam a pessoa tocar na foto, ver nome e preço e seguir para comprar no site
        da loja. Neste guia eu explico como funciona hoje, depois das mudanças da Meta, quais são os requisitos e como
        o Brasil está nessa história.
      </p>

      <h2>O que são as Lojas e as etiquetas de produto no Instagram?</h2>
      <p>
        Segundo a <Ext href={IG_SHOPPING}>Central de Ajuda da Meta para Empresas</Ext>, ao configurar uma loja no
        Instagram você ganha acesso a estes recursos:
      </p>
      <Table
        head={["Recurso", "O que faz"]}
        rows={[
          ["Loja", "Vitrine no perfil comercial, aberta pelo botão “Ver Loja”"],
          ["Etiquetas de produto", "Marcam produtos do catálogo em fotos e vídeos e levam a pessoa a comprar no seu site"],
          ["Coleções", "Grupos de produtos escolhidos pela loja"],
          ["Página de detalhes do produto", "Mostra preço, descrição e outras informações do item"],
          ["Anúncios com etiquetas de produto", "Anúncios novos ou posts turbinados com produtos marcados"],
        ]}
      />
      <p>
        A Meta observa que não é preciso ter uma Loja para criar anúncios com etiquetas de produto ou turbinar posts que
        as incluam.
      </p>

      <h2>A compra acontece no Instagram ou no meu site?</h2>
      <p>
        No seu site. A Meta explica, na página sobre as{" "}
        <Ext href={CHECKOUT_CHANGES}>mudanças nas Lojas e na finalização da compra</Ext>, que a partir de setembro de
        2025 as Lojas no Facebook e no Instagram passaram a usar a finalização da compra no site. A loja continua com
        página inicial, coleções e páginas de produto, mas o cliente é levado para o seu próprio site para pagar.
      </p>
      <Note title="Na prática: sem loja virtual, não tem etiqueta">
        <p>
          Como a compra termina no site, você precisa de uma loja virtual funcionando, com carrinho e pagamento. O
          Instagram vira a vitrine; a venda acontece na sua loja.
        </p>
      </Note>

      <h2>O Brasil pode usar as Lojas do Instagram?</h2>
      <p>
        Sim, com ressalvas. Na página de{" "}
        <Ext href={SUPPORTED_COUNTRIES}>países com suporte para Lojas do Facebook e do Instagram</Ext>, o Brasil aparece
        entre os países em versão beta aberta para a experiência completa de Lojas e anúncios das Lojas. A própria Meta
        avisa que, nesses países, alguns vendedores podem não ter todos os recursos.
      </p>

      <h2>Quais são os requisitos para vender pelo Instagram?</h2>
      <p>
        Os <Ext href={COMMERCE_ELIGIBILITY}>requisitos de qualificação para comércio</Ext> da Meta são cinco:
      </p>
      <ol>
        <li>
          <strong>Cumprir as políticas</strong>, incluindo os Termos de Uso do Instagram, os Padrões da Comunidade e as
          Políticas Comerciais.
        </li>
        <li>
          <strong>Representar a sua empresa e o seu domínio:</strong> o perfil precisa oferecer produtos disponíveis para
          compra direta no seu site, informar o domínio por onde você vende, e a Meta pode pedir verificação do domínio.
        </li>
        <li>
          <strong>Estar em um país compatível</strong>, como vimos acima.
        </li>
        <li>
          <strong>Demonstrar confiabilidade</strong>, com presença autêntica e estabelecida, o que pode incluir uma base
          suficiente de seguidores. A Meta pode pedir verificação da empresa.
        </li>
        <li>
          <strong>Informar dados corretos</strong>: preço e disponibilidade sem engano, e política de reembolso e
          devolução fácil de achar no site ou no perfil.
        </li>
      </ol>
      <p>
        O último item conversa com a lei brasileira. O guia sobre o{" "}
        <Link href="/blog/direito-de-arrependimento-loja-virtual">prazo de 7 dias para devolução</Link> ajuda a montar
        uma política clara.
      </p>

      <h2>Como eu organizo isso numa loja pequena?</h2>
      <ul>
        <li>
          <strong>Loja virtual com catálogo bem cadastrado:</strong> fotos boas, preço certo e estoque atualizado. É do
          catálogo que saem as etiquetas.
        </li>
        <li>
          <strong>Domínio próprio</strong>, não um link encurtado, já que a Meta pede o domínio único por onde você vende.
        </li>
        <li>
          <strong>Pixel e API de Conversões instalados</strong>, para medir quem veio do Instagram e comprou.
        </li>
        <li>
          <strong>Anúncios com os produtos que mais vendem</strong>, começando com R$ 20 a R$ 30 por dia.
        </li>
      </ul>
      <p>
        Já montei lojas como Uniformes Mundial, Filadélfia, Rari Modas e Excellence pensando justamente nessa ligação
        entre catálogo, Instagram e anúncios. Se quiser a sua pronta para vender, veja a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "vender-pelo-instagram-etiquetas-de-produto",
  title: "Como vender pelo Instagram com etiquetas de produto: requisitos e o que mudou",
  seoTitle: "Vender pelo Instagram com etiquetas de produto",
  description:
    "Como funcionam as Lojas e as etiquetas de produto no Instagram, os 5 requisitos da Meta, a situação do Brasil e por que a compra agora termina no seu site.",
  keyword: "vender pelo instagram",
  category: "Loja virtual",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 5,
  answer:
    "As etiquetas de produto do Instagram marcam itens do seu catálogo em fotos e vídeos, e a pessoa segue para comprar no seu site: desde setembro de 2025, a Meta passou a finalizar as compras das Lojas no site da empresa. O Brasil está em versão beta aberta das Lojas, e a loja precisa cumprir cinco requisitos da Meta, entre eles vender por um domínio próprio e mostrar política de devolução.",
  faq: [
    {
      question: "Ainda dá para finalizar a compra dentro do Instagram?",
      answer:
        "Não. Segundo a Meta, desde setembro de 2025 as Lojas no Facebook e no Instagram usam a finalização da compra no site da empresa.",
    },
    {
      question: "Preciso de site para marcar produtos no Instagram?",
      answer:
        "Sim. Entre os requisitos de comércio, a Meta pede que o perfil ofereça produtos disponíveis para compra direta no seu site e que você informe o domínio por onde vende.",
    },
    {
      question: "O Instagram Shopping funciona no Brasil?",
      answer:
        "O Brasil aparece na lista da Meta como país em versão beta aberta para a experiência completa de Lojas e anúncios das Lojas. Alguns vendedores podem não ter todos os recursos.",
    },
  ],
  sources: [
    { title: "Sobre as compras no Instagram", publisher: "Central de Ajuda da Meta para Empresas", url: IG_SHOPPING },
    { title: "Requisitos de qualificação para comércio", publisher: "Central de Ajuda da Meta para Empresas", url: COMMERCE_ELIGIBILITY },
    {
      title: "Países com suporte para Lojas do Facebook e do Instagram",
      publisher: "Central de Ajuda do Instagram",
      url: SUPPORTED_COUNTRIES,
    },
    {
      title: "Sobre as mudanças nas Lojas e na finalização da compra no Facebook e no Instagram",
      publisher: "Central de Ajuda da Meta para Empresas",
      url: CHECKOUT_CHANGES,
    },
  ],
  cta: "loja",
  related: ["quanto-custa-loja-virtual", "pixel-do-meta-e-api-de-conversoes"],
  Content,
};
