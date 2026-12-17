import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TRANSPARENCIA = "https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media";
const AJUDA_FACEBOOK = "https://www.facebook.com/help/7434563519957988/";
const META_ABORDAGEM = "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/";
const ANUNCIOS_POLITICOS = "https://www.facebook.com/government-nonprofits/blog/political-ads-ai-disclosure-policy";

function Content() {
  return (
    <>
      <p>
        Com tanta ferramenta de IA gerando foto, vídeo e voz, muita empresa já usa IA nos posts do Instagram e do
        Facebook. A dúvida é: preciso avisar que foi feito com IA? Em alguns casos, sim, e não avisar pode limitar o
        alcance do post. Neste guia eu explico quando a Meta coloca o rótulo sozinha, quando você precisa marcar e o que
        acontece se não marcar, com base nas páginas oficiais da Meta.
      </p>

      <h2>Quando a Meta coloca o rótulo de IA sozinha?</h2>
      <p>
        Segundo a <Ext href={TRANSPARENCIA}>Central de Transparência da Meta</Ext> (atualizada em 2 de dezembro de 2026),
        a Meta identifica conteúdo de IA por sinais técnicos embutidos no arquivo, seguindo padrões do setor como C2PA e
        IPTC, que as ferramentas da própria Meta e algumas de terceiros usam.
      </p>
      <ul>
        <li>
          <strong>Conteúdo criado com IA:</strong> recebe o rótulo visível de conteúdo de IA direto no post.
        </li>
        <li>
          <strong>Conteúdo só editado com IA:</strong> a informação fica no menu do post, não em destaque.
        </li>
      </ul>
      <p>
        A <Ext href={AJUDA_FACEBOOK}>Central de Ajuda do Facebook</Ext> explica que conteúdo feito com as ferramentas de
        IA da Meta é rotulado automaticamente, mesmo se você baixar e publicar de novo. A própria Meta admite que não
        consegue rotular todo conteúdo gerado por IA.
      </p>

      <h2>Quando a minha empresa precisa marcar o post como IA?</h2>
      <Table
        caption="Quando o rótulo é exigido, segundo a Central de Transparência da Meta"
        head={["Tipo de conteúdo", "Precisa marcar?"]}
        rows={[
          ["Foto ou vídeo fotorrealista criado ou muito alterado com IA", "Sim"],
          ["Áudio com som realista criado com IA, como uma música gerada por IA", "Sim"],
          ["Desenho, arte digital, animação ou efeito criativo óbvio", "Não"],
          ["Ajustes pequenos, como desfoque de fundo, filtro de beleza ou correção de cor", "Não"],
          ["Perfil que mostra com frequência uma pessoa gerada por IA", "Sim, com o rótulo de perfil ou Página gerada por IA"],
        ]}
      />
      <Note title="Exemplo prático">
        <p>
          Uma foto real do seu produto com fundo trocado por IA, mas com aparência realista, pode exigir o rótulo. Uma
          arte ilustrada para anunciar a promoção da semana não exige. Na dúvida, marque: pelas regras da Meta, quem perde
          recomendação é o conteúdo que deveria ter rótulo e não tem.
        </p>
      </Note>

      <h2>O que acontece se eu não marcar?</h2>
      <p>
        A Central de Transparência diz que, quando a Meta detecta conteúdo que precisava do rótulo e não foi marcado, ele
        deixa de ser recomendado (no Explorar, nas sugestões de Reels e no Feed para quem não te segue), mas continua
        visível para quem já te acompanha. Falhas repetidas podem trazer outras consequências para a conta. Pela{" "}
        <Ext href={META_ABORDAGEM}>atualização da Meta de 2 de dezembro de 2026</Ext>, você é avisado quando o alcance
        for limitado e pode marcar o conteúdo ou pedir revisão.
      </p>
      <p>
        Para anúncios sobre temas sociais, eleições ou política, a regra é mais dura. A{" "}
        <Ext href={ANUNCIOS_POLITICOS}>política de divulgação da Meta para esses anúncios</Ext> exige informar o uso de IA
        em imagens, vídeos ou áudios realistas, e a falta de divulgação pode levar à remoção do anúncio e a penalidades
        na conta.
      </p>

      <h2>Como adicionar o rótulo de IA no Facebook?</h2>
      <p>Segundo a Central de Ajuda do Facebook:</p>
      <ol>
        <li>
          <strong>Em um post:</strong> na hora de criar, toque em “Rótulo de IA desativado” e ative “Adicionar rótulo de
          IA”.
        </li>
        <li>
          <strong>Em Reels e Stories:</strong> ative “Adicionar rótulo de IA” no menu da esquerda.
        </li>
        <li>
          <strong>Na Página:</strong> em Editar Página, use a opção “Página gerada por IA” e salve.
        </li>
      </ol>

      <h2>Como usar IA nos posts sem perder confiança?</h2>
      <ul>
        <li>Use IA para variações, fundos e artes, e mantenha fotos reais do produto e da equipe.</li>
        <li>Não mostre uma pessoa “real” criada por IA como se fosse cliente ou funcionário.</li>
        <li>
          Nos anúncios, use as variações automáticas com critério, como expliquei no guia de{" "}
          <Link href="/blog/ia-generativa-meta-ads">IA generativa no Meta Ads</Link>.
        </li>
      </ul>
      <p>
        A Meta está levando a geração de vídeo por IA para as ferramentas de anúncio, como contei na notícia sobre o{" "}
        <Link href="/blog/meta-muse-video-2-anuncios">Muse Video 2</Link>. Se quiser ajuda para criar conteúdo e
        anúncios com IA do jeito certo, conheça a <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "rotulo-de-ia-no-instagram-e-facebook",
  title: "Rótulo de IA no Instagram e no Facebook: quando a sua empresa precisa marcar",
  seoTitle: "Rótulo de IA no Instagram e Facebook: quando marcar",
  description:
    "Quando a Meta rotula conteúdo de IA sozinha, quando a empresa precisa marcar o post, como adicionar o rótulo e o que acontece com o alcance se não marcar.",
  keyword: "rótulo de IA Instagram",
  category: "IA e automação",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "A Meta exige que você marque como IA fotos e vídeos fotorrealistas e áudios realistas criados ou muito alterados com IA. Desenhos, animações e ajustes pequenos, como correção de cor, não precisam. Conteúdo que precisava do rótulo e não foi marcado deixa de ser recomendado para novas pessoas, segundo a Central de Transparência da Meta.",
  faq: [
    {
      question: "Post com arte feita por IA precisa de rótulo?",
      answer:
        "Não, se for desenho, arte digital, animação ou tiver efeito criativo óbvio. O rótulo é exigido para imagens e vídeos fotorrealistas e áudios realistas criados ou muito alterados com IA.",
    },
    {
      question: "O rótulo de IA diminui o alcance do post?",
      answer:
        "As páginas da Meta não dizem que o rótulo reduz o alcance. O que reduz é deixar de marcar quando era exigido: o conteúdo fica fora das recomendações.",
    },
    {
      question: "Imagem feita no Meta AI já vem marcada?",
      answer:
        "Sim. Segundo a Central de Ajuda do Facebook, conteúdo criado com as ferramentas de IA da Meta recebe o rótulo automaticamente, mesmo se for baixado e publicado de novo.",
    },
  ],
  sources: [
    { title: "Transparency for AI-generated media", publisher: "Meta Transparency Center", url: TRANSPARENCIA, date: "02/12/2026" },
    { title: "Como rotular conteúdo de IA no Facebook", publisher: "Central de Ajuda do Facebook", url: AJUDA_FACEBOOK },
    {
      title: "Our Approach to Labeling AI-Generated Content and Manipulated Media",
      publisher: "Meta",
      url: META_ABORDAGEM,
      date: "atualizado em 02/12/2026",
    },
    { title: "Política de divulgação de IA em anúncios políticos", publisher: "Meta", url: ANUNCIOS_POLITICOS, date: "19/02/2026" },
  ],
  cta: "trafego",
  related: ["ia-generativa-meta-ads", "meta-muse-video-2-anuncios"],
  Content,
};
