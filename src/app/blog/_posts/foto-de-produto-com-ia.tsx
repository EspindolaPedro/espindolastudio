import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const IA_GMC = "https://support.google.com/merchants/answer/14743464?hl=pt-BR";
const IMAGEM = "https://support.google.com/merchants/answer/6324350?hl=pt-BR";
const CDC = "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm";

function Content() {
  return (
    <>
      <p>
        Com uma foto de celular e uma ferramenta de IA, dá para trocar o fundo, melhorar a luz e criar uma cena bonita para o
        produto. O perigo é a IA mudar o próprio produto: uma costura a mais, uma cor diferente, um tamanho enganoso. Veja o
        que é permitido e como usar sem criar problema com o cliente nem com o Google.
      </p>

      <h2>Pode usar foto de produto feita com IA?</h2>
      <p>
        O Google aceita imagens geradas por IA nos anúncios e resultados do Shopping, desde que elas sejam identificadas.
        Para o consumidor, vale a regra de sempre: a imagem não pode enganar. O{" "}
        <Ext href={CDC}>Código de Defesa do Consumidor</Ext> exige informação correta sobre as características do produto
        (artigo 31) e proíbe publicidade enganosa, mesmo por omissão (artigo 37).
      </p>

      <h2>O que o Google exige da imagem com IA?</h2>
      <p>
        A <Ext href={IA_GMC}>Central de Ajuda do Merchant Center</Ext> pede que a imagem criada com IA generativa carregue nos
        metadados a informação de que foi feita assim. Metadado é um dado escondido no arquivo, que o cliente não vê. Muitas
        vezes a ferramenta já grava isso, e o seu trabalho é não apagar.
      </p>
      <Table
        caption="Marcações citadas pelo Google (padrão IPTC DigitalSourceType)"
        head={["Marcação", "Quando se aplica"]}
        rows={[
          ["TrainedAlgorithmicMedia", "Imagem criada por um modelo de IA treinado com exemplos"],
          ["CompositeSynthetic", "Montagem que inclui partes sintéticas"],
          ["AlgorithmicMedia", "Imagem criada só por algoritmo, sem dados de treinamento"],
        ]}
      />
      <p>
        Título e descrição escritos com IA também têm regra: no feed de produtos, eles vão em campos próprios,
        structured_title e structured_description, com a indicação de que foram gerados por IA.
      </p>

      <h2>O que reprova a foto, com ou sem IA?</h2>
      <p>
        As <Ext href={IMAGEM}>regras da imagem principal</Ext> continuam valendo. Evite:
      </p>
      <ul>
        <li>texto por cima da foto, como “Compre agora”, preço ou “Frete grátis”;</li>
        <li>logotipo ou marca-d’água colocados na edição;</li>
        <li>desenho ou mockup que não mostra o produto físico;</li>
        <li>
          imagem com menos de 500 x 500 pixels, exigência para todos os produtos a partir de 31 de janeiro de 2027. Detalhamos
          no guia de <Link href="/blog/imagens-de-produto-google-500-pixels">tamanho da imagem no Google</Link>.
        </li>
      </ul>

      <h2>O que dá para fazer com IA sem enganar o cliente?</h2>
      <Table
        caption="Uma régua prática da Espindola Studio"
        head={["Uso", "Nossa recomendação"]}
        rows={[
          ["Trocar o fundo da foto real", "Bom uso, se o produto ficar idêntico"],
          ["Corrigir luz e recorte", "Bom uso. Compare a cor com a peça na mão"],
          ["Cena de ambiente (mesa posta, sala, praia)", "Bom como foto extra, com tamanho realista"],
          ["Vestir a roupa em um modelo virtual", "Com cuidado: caimento e tecido podem mudar. Mostre também a peça real"],
          ["Criar o produto do zero, sem foto", "Não use para vender item que já existe fisicamente"],
        ]}
      />
      <Note title="O teste da caixa aberta">
        <p>
          Antes de publicar, imagine o cliente abrindo a caixa com a foto ao lado. Se ele puder dizer “não é igual”, refaça.
          Foto enganosa vira devolução, reclamação e contestação no cartão.
        </p>
      </Note>

      <h2>Qual é o passo a passo?</h2>
      <ol>
        <li>Tire fotos reais do produto, com boa luz: frente, costas, detalhe e etiqueta.</li>
        <li>Peça à IA para mexer só no fundo e na luz, e escreva no pedido que o produto não pode mudar.</li>
        <li>Compare com o original em tela grande: cor, botões, letras, proporção e quantidade.</li>
        <li>Salve o arquivo sem limpar os metadados. Alguns programas de compressão apagam essa informação.</li>
        <li>Mantenha pelo menos uma foto real na página, junto com medidas e material.</li>
      </ol>
      <p>
        Nas redes sociais a regra é outra: veja quando usar o{" "}
        <Link href="/blog/rotulo-de-ia-no-instagram-e-facebook">rótulo de IA no Instagram e no Facebook</Link>. Para uma loja
        em que as fotos apareçam bem e carreguem rápido, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "foto-de-produto-com-ia",
  title: "Foto de produto com IA: o que o Google exige e como usar sem enganar o cliente",
  seoTitle: "Foto de produto com IA: regras e passo a passo",
  description:
    "Pode usar foto de produto feita com IA na loja virtual? Veja o que o Google Merchant Center exige, o que diz o CDC e um passo a passo seguro.",
  keyword: "foto de produto com IA",
  category: "IA e automação",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "Pode usar foto de produto feita com IA, desde que ela mostre o produto como ele é. O Google Merchant Center exige que a imagem gerada por IA mantenha nos metadados a informação de origem, e o Código de Defesa do Consumidor proíbe publicidade enganosa. O uso mais seguro é partir de uma foto real e mudar só o fundo e a luz.",
  faq: [
    {
      question: "Preciso escrever na página que a foto foi feita com IA?",
      answer:
        "A regra do Merchant Center trata dos metadados do arquivo, não de um aviso visível. Se a imagem for só ilustrativa, avisar o cliente é uma boa prática e evita reclamação.",
    },
    {
      question: "O Google reprova foto com fundo criado por IA?",
      answer:
        "O uso de IA é permitido com a marcação nos metadados. O que leva à reprovação é texto promocional, marca-d’água, imagem genérica ou tamanho abaixo do mínimo.",
    },
    {
      question: "Posso usar IA para escrever a descrição do produto?",
      answer:
        "Pode, mas revise cada informação. No feed do Merchant Center, a descrição gerada por IA deve ir no campo structured_description.",
    },
  ],
  sources: [
    { title: "Conteúdo gerado por IA", publisher: "Google Merchant Center", url: IA_GMC },
    { title: "Link da imagem [image_link]", publisher: "Google Merchant Center", url: IMAGEM },
    { title: "Lei nº 8.078/1990 (Código de Defesa do Consumidor)", publisher: "Planalto", url: CDC },
  ],
  cta: "loja",
  related: ["imagens-de-produto-google-500-pixels", "rotulo-de-ia-no-instagram-e-facebook", "produtos-gratis-no-google-shopping"],
  Content,
};
