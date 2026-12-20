import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PEQUENA = "https://support.google.com/merchants/answer/12159030?hl=pt-BR";
const SPEC = "https://support.google.com/merchants/answer/16989427?hl=pt-BR";
const IMAGEM = "https://support.google.com/merchants/answer/6324350?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Se a sua loja virtual aparece no Google Shopping, nos anúncios de produto ou nas listagens gratuitas, marque esta
        data: 31 de janeiro de 2027. A partir dela, o Google passa a exigir fotos de produto com pelo menos 500 x 500
        pixels. Muita loja pequena ainda tem fotos antigas, tiradas no celular e recortadas, abaixo disso. Neste guia eu
        explico o que muda, como descobrir quais produtos estão em risco e como corrigir.
      </p>

      <h2>O que muda nas imagens de produto do Google?</h2>
      <p>
        Segundo a <Ext href={PEQUENA}>ajuda do Google Merchant Center sobre imagens pequenas</Ext>, até 31 de janeiro de
        2027 valem os mínimos antigos. Depois disso, o mínimo passa a ser 500 x 500 pixels para todas as imagens de
        produto, em todas as categorias, tanto a imagem principal quanto as adicionais.
      </p>
      <Table
        caption="Tamanho mínimo das imagens de produto no Google"
        head={["Tipo de produto", "Até 31/01/2027", "A partir de 31/01/2027"]}
        rows={[
          ["Vestuário", "250 x 250 pixels", "500 x 500 pixels"],
          ["Demais produtos", "100 x 100 pixels", "500 x 500 pixels"],
          ["Recomendado pelo Google", "1500 x 1500 pixels ou mais", "1500 x 1500 pixels ou mais"],
        ]}
      />
      <p>
        A mesma página informa que, a partir dessa data, o Google reprova produtos sem imagem no tamanho correto. A{" "}
        <Ext href={SPEC}>atualização de 2026 da especificação de dados de produtos</Ext> diz que o Google vai otimizar
        algumas imagens menores que 500 x 500 para evitar a reprovação, mas sem dizer quais. Não conte com isso.
      </p>

      <h2>Como saber se a minha loja tem produtos com imagem pequena?</h2>
      <ol>
        <li>Entre no Merchant Center e abra a área de produtos que precisam de atenção.</li>
        <li>
          Procure o aviso de imagem muito pequena para os requisitos que vão entrar em vigor. O Google já está avisando
          os produtos que passam no mínimo antigo, mas ficam abaixo de 500 x 500.
        </li>
        <li>Baixe a lista e separe por categoria: assim você sabe quantas fotos precisa refazer.</li>
      </ol>

      <h2>Quais outras regras de imagem derrubam produtos?</h2>
      <p>
        A <Ext href={IMAGEM}>página de especificação do link da imagem</Ext> lista os principais motivos de reprovação.
        Vale aproveitar a troca das fotos para corrigir tudo de uma vez:
      </p>
      <ul>
        <li>Nada de texto promocional sobre a foto, como “Compre agora”, preço, frete grátis ou “Melhor preço”.</li>
        <li>Nada de marca d’água, logotipo da loja sobreposto ou bordas.</li>
        <li>Nada de imagem genérica, como “Foto em breve” ou o logo no lugar do produto.</li>
        <li>Formatos aceitos: JPEG, WebP, PNG, GIF, BMP e TIFF, com até 16 MB por arquivo.</li>
        <li>O Google recomenda que o produto ocupe de 75% a 90% da imagem.</li>
        <li>Cada variação (cor, estampa) deve ter a própria foto mostrando só aquela variação.</li>
      </ul>
      <Note title="Foto boa também vende no site">
        <p>
          A regra é do Google, mas a foto maior e limpa melhora a página do produto e os anúncios no Instagram também.
          Vale padronizar fundo, enquadramento e tamanho de todos os produtos de uma vez.
        </p>
      </Note>

      <h2>O que fazer até 31 de janeiro?</h2>
      <ol>
        <li>Priorize os produtos que mais vendem e os que estão em campanha paga.</li>
        <li>Refaça as fotos em pelo menos 1500 x 1500 pixels, com fundo limpo.</li>
        <li>Atualize as imagens na loja virtual e confira se o feed enviou os links novos ao Merchant Center.</li>
        <li>
          Revise também o restante do cadastro: <Link href="/blog/frete-e-devolucao-no-google">frete e devolução</Link>{" "}
          e a <Link href="/blog/classificacao-da-loja-no-google">classificação da loja no Google</Link>.
        </li>
      </ol>
      <p>
        Se você ainda não aparece no Google Shopping, comece pelo guia de{" "}
        <Link href="/blog/produtos-gratis-no-google-shopping">produtos grátis no Google Shopping</Link>. E se precisa de
        uma loja já preparada para o Google, conheça a <Link href="/loja-virtual">criação de loja virtual</Link> da
        Espindola Studio.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "imagens-de-produto-google-500-pixels",
  title: "Google vai reprovar foto de produto menor que 500 x 500 pixels: o que sua loja precisa fazer",
  seoTitle: "Imagem de produto no Google: mínimo de 500 x 500 px",
  description:
    "A partir de 31/01/2027, o Google exige imagens de produto com pelo menos 500 x 500 pixels no Shopping e nas listagens grátis. Veja como achar e corrigir as fotos.",
  keyword: "tamanho da imagem Google Shopping",
  category: "Loja virtual",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 5,
  answer:
    "A partir de 31 de janeiro de 2027, o Google Merchant Center passa a exigir imagens de produto com pelo menos 500 x 500 pixels, em todas as categorias, e reprova produtos sem imagem no tamanho correto. Até lá valem os mínimos antigos (250 x 250 para vestuário e 100 x 100 para os demais), e o Google recomenda fotos de 1500 x 1500 pixels ou mais.",
  faq: [
    {
      question: "A regra vale para as listagens gratuitas também?",
      answer:
        "Sim. O Google informa que o novo mínimo vale para todas as imagens de produto, em todas as categorias e métodos de marketing.",
    },
    {
      question: "O Google não ajusta a foto sozinho?",
      answer:
        "O Google diz que vai otimizar algumas imagens menores que 500 x 500 quando possível, mas não informa quais. O mais seguro é enviar fotos novas.",
    },
    {
      question: "Qual o tamanho ideal da foto de produto?",
      answer: "O Google recomenda pelo menos 1500 x 1500 pixels, com o produto ocupando de 75% a 90% da imagem.",
    },
  ],
  sources: [
    { title: "Como corrigir: imagem muito pequena", publisher: "Google Merchant Center", url: PEQUENA },
    { title: "Atualização de 2026 da especificação dos dados de produtos do Merchant Center", publisher: "Google Merchant Center", url: SPEC },
    { title: "Link da imagem [image_link]", publisher: "Google Merchant Center", url: IMAGEM },
  ],
  cta: "loja",
  related: ["produtos-gratis-no-google-shopping", "classificacao-da-loja-no-google", "frete-e-devolucao-no-google"],
  Content,
};
