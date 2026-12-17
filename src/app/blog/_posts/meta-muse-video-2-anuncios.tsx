import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const META_MUSE = "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/";
const ADS_CREATIVE_STUDIO = "https://www.facebook.com/business/tools/ads-creative-studio";
const TECHCRUNCH = "https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/";
const META_AI_LABELS = "https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media";

function Content() {
  return (
    <>
      <p>
        Na quarta-feira, 16 de dezembro de 2026, a Meta lançou o Muse Video 2 e o Muse Image 2, os novos modelos de IA
        que geram vídeos e imagens dentro do Muse, do Meta AI e de outros aplicativos da empresa. Para quem anuncia no
        Facebook e no Instagram, o ponto principal é outro: a Meta disse que esses modelos vão passar a gerar as imagens
        do Advantage+ creative e os vídeos do Ads Creative Studio. Abaixo eu explico o que foi anunciado e o que isso
        muda, na prática, para uma pequena empresa que faz anúncios.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Segundo o <Ext href={META_MUSE}>anúncio oficial da Meta</Ext>, o Muse Video 2 cria clipes de até 30 segundos com
        áudio sincronizado ao que aparece na tela, e consegue juntar vários clipes para contar uma história mais longa.
        Também dá para estender um clipe mantendo movimento, luz e som, e pedir mudanças em um ponto específico do vídeo.
        O Muse Image 2 foi apresentado como mais realista para retratos, produtos, cartazes, lugares e ilustrações.
      </p>
      <Table
        caption="Principais pontos do anúncio (Meta, 16/12/2026)"
        head={["Ponto", "O que a Meta informou"]}
        rows={[
          ["Vídeo", "Clipes de até 30 segundos com áudio sincronizado; vídeos maiores juntando cenas"],
          ["Referência", "Dá para enviar uma imagem ou vídeo como referência para manter personagens e estilo"],
          ["Onde aparece", "App Muse, Meta AI, efeitos de vídeo nos Stories do Instagram, app Edits e o Meta AI nas conversas do WhatsApp, Messenger e Direct"],
          ["Anúncios", "Os modelos vão gerar imagens no Advantage+ creative e vídeos no Ads Creative Studio"],
          ["Marca d’água", "Imagens e vídeos criados no Muse ou no Meta AI levam uma marca d’água invisível (Content Seal) que ajuda a rotular o conteúdo como gerado por IA"],
        ]}
      />
      <p>
        A Meta não informou na página de lançamento quais países recebem cada recurso nem se haverá cobrança. A
        reportagem do <Ext href={TECHCRUNCH}>TechCrunch</Ext> destaca que a empresa apresenta o Muse como um estúdio
        criativo que pequenos negócios podem usar para fazer anúncios.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        Criar vídeo sempre foi o gargalo de quem anuncia com pouca verba. Com a IA de vídeo chegando ao{" "}
        <Ext href={ADS_CREATIVE_STUDIO}>Ads Creative Studio</Ext>, fica mais fácil testar mais de uma versão de anúncio
        sem contratar gravação. Isso é útil, mas tem limites.
      </p>
      <ul>
        <li>
          <strong>Mais variações para testar.</strong> No Meta Ads, quem testa criativos diferentes descobre mais rápido o
          que vende. Um vídeo gerado a partir da foto do produto pode virar uma variação a mais na campanha.
        </li>
        <li>
          <strong>Produto real continua vendendo mais confiança.</strong> Na minha experiência com lojas de roupa e de
          alimentos, o cliente quer ver o produto de verdade, a embalagem, o tecido, a entrega. Vídeo inteiro inventado
          por IA pode passar uma promessa que o produto não cumpre, e isso vira reclamação e devolução.
        </li>
        <li>
          <strong>Rótulo de IA.</strong> A marca d’água invisível ajuda a Meta a identificar o conteúdo como gerado por IA
          quando ele é compartilhado nos apps dela. Nas{" "}
          <Ext href={META_AI_LABELS}>regras de transparência da Meta</Ext>, conteúdo criado com IA pode receber o rótulo
          visível de conteúdo de IA. Para a maioria das empresas isso não é problema, mas vale saber antes de postar.
        </li>
      </ul>
      <Note title="Sem exagero">
        <p>
          IA não corrige oferta fraca. Se o preço, a página de destino ou o atendimento no WhatsApp não convencem, um vídeo
          mais bonito só gasta a verba mais rápido. O criativo é uma das peças, não a campanha inteira.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>
          <strong>Separe boas fotos dos seus produtos</strong>, com fundo limpo e boa luz. Elas servem de referência para
          qualquer ferramenta de IA e também para anúncios comuns.
        </li>
        <li>
          <strong>Use a IA como variação, não como único criativo.</strong> Mantenha na campanha um vídeo real do produto
          e teste a versão gerada ao lado, comparando custo por conversa ou por compra.
        </li>
        <li>
          <strong>Confira o resultado antes de publicar</strong>: cor, formato e detalhes do produto precisam bater com o
          que o cliente vai receber.
        </li>
        <li>
          <strong>Entenda as regras de rótulo</strong> no guia sobre{" "}
          <Link href="/blog/rotulo-de-ia-no-instagram-e-facebook">rótulo de IA no Instagram e no Facebook</Link> e veja
          como usar as variações automáticas no guia de{" "}
          <Link href="/blog/ia-generativa-meta-ads">IA generativa no Meta Ads</Link>.
        </li>
      </ol>
      <p>
        Se quiser ajuda para montar e testar criativos no Meta Ads com método, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "meta-muse-video-2-anuncios",
  title: "Meta lança o Muse Video 2 e leva a IA de vídeo para os anúncios do Facebook e do Instagram",
  seoTitle: "Muse Video 2: a IA de vídeo da Meta chega aos anúncios",
  description:
    "A Meta lançou em 16/12/2026 o Muse Video 2 e o Muse Image 2, que vão gerar criativos no Advantage+ e no Ads Creative Studio. Veja o que muda para quem anuncia.",
  keyword: "Meta Muse Video 2",
  category: "Notícias",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 4,
  answer:
    "Em 16 de dezembro de 2026, a Meta lançou o Muse Video 2 e o Muse Image 2, modelos de IA que criam vídeos de até 30 segundos com áudio sincronizado e imagens mais realistas. Segundo a Meta, eles vão gerar imagens no Advantage+ creative e vídeos no Ads Creative Studio, além de aparecer no Instagram, no WhatsApp e no Messenger. O conteúdo gerado leva uma marca d’água invisível que ajuda a rotulá-lo como IA.",
  faq: [
    {
      question: "O Muse Video 2 já está disponível no Brasil?",
      answer:
        "A Meta não informou países na página de lançamento. Ela disse que os recursos começam a chegar ao app Muse, ao Meta AI e a outros apps e que vão aparecer em mais lugares em breve.",
    },
    {
      question: "Dá para usar o Muse para criar anúncios?",
      answer:
        "Segundo a Meta, os novos modelos vão gerar imagens no Advantage+ creative e vídeos no Ads Creative Studio, as ferramentas de criativo para anunciantes.",
    },
    {
      question: "O vídeo feito com IA da Meta é marcado como IA?",
      answer:
        "Sim. A Meta informou que imagens e vídeos gerados no Muse ou no Meta AI levam o Content Seal, uma marca d’água invisível que ajuda a rotular o conteúdo como gerado por IA nos apps da empresa.",
    },
  ],
  sources: [
    { title: "Tell Your Story With New Muse Image and Video Features", publisher: "Meta", url: META_MUSE, date: "16/12/2026" },
    {
      title: "Meta’s Muse can now make images and videos",
      publisher: "TechCrunch",
      url: TECHCRUNCH,
      date: "16/12/2026",
    },
    { title: "Transparency for AI-generated media", publisher: "Meta Transparency Center", url: META_AI_LABELS },
  ],
  cta: "trafego",
  related: ["ia-generativa-meta-ads", "rotulo-de-ia-no-instagram-e-facebook"],
  Content,
};
