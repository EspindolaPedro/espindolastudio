import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const AD_STANDARDS = "https://transparency.meta.com/policies/ad-standards/";
const ACCOUNT_QUALITY = "https://www.facebook.com/accountquality";

function Content() {
  return (
    <>
      <p>
        Você monta o anúncio, escolhe o público, coloca a verba e, horas depois, aparece o aviso: anúncio reprovado.
        Isso acontece com muita empresa, e quase sempre tem conserto. Neste guia eu explico como a Meta analisa os
        anúncios, os motivos de reprovação que mais pegam pequenas empresas e como pedir uma nova análise, com base nos{" "}
        <Ext href={AD_STANDARDS}>Padrões de Publicidade da Meta</Ext>.
      </p>

      <h2>Como funciona a análise de anúncios da Meta?</h2>
      <p>
        Segundo os Padrões de Publicidade, a análise começa automaticamente antes de o anúncio ir ao ar e costuma ser
        concluída em até 24 horas, mas pode demorar mais em alguns casos. Enquanto isso, o status fica “Em análise”.
      </p>
      <ul>
        <li>
          <strong>O que é analisado:</strong> imagens, vídeo, texto, informações de segmentação e também a página de
          destino ou outro lugar para onde o anúncio leva.
        </li>
        <li>
          <strong>A análise não acaba na aprovação:</strong> a Meta diz que os anúncios podem ser revisados de novo a
          qualquer momento, inclusive depois de estarem rodando.
        </li>
        <li>
          <strong>Conta também é analisada:</strong> além do anúncio, a Meta avalia a conta empresarial e os ativos
          ligados a ela, como contas de anúncio e Páginas. Violações podem levar a restrições nesses ativos.
        </li>
      </ul>

      <h2>Por que o meu anúncio foi reprovado?</h2>
      <p>
        A Meta organiza as regras por tema. Estes são os pontos dos Padrões de Publicidade que mais aparecem no dia a dia
        de pequenas empresas:
      </p>
      <Table
        caption="Regras dos Padrões de Publicidade da Meta que costumam causar reprovação"
        head={["Regra", "O que a Meta diz", "Exemplo de texto que dá problema"]}
        rows={[
          [
            "Atributos pessoais",
            "O anúncio não pode afirmar nem sugerir atributos pessoais, como saúde física ou mental e situação financeira",
            "“Você está acima do peso?” ou “Está endividado?”",
          ],
          [
            "Saúde e bem-estar",
            "Produtos e serviços de dieta, emagrecimento, ganho de peso e procedimentos estéticos só podem ser mostrados a maiores de 18 anos",
            "Campanha de clínica estética com público a partir de 13 anos",
          ],
          [
            "Produtos financeiros",
            "O anúncio não pode pedir diretamente dados pessoais identificáveis",
            "“Mande seu CPF nos comentários para simular”",
          ],
          [
            "Página de destino",
            "A página para onde o anúncio leva também passa pela análise",
            "Link quebrado ou página com conteúdo diferente do anúncio",
          ],
        ]}
      />
      <Note title="O erro mais comum">
        <p>
          Na minha experiência, o motivo que mais derruba anúncio de pequena empresa é falar diretamente com uma
          característica da pessoa. Troque “Você tem manchas na pele?” por “Tratamento para manchas na pele”. A oferta é a
          mesma, e o texto deixa de apontar o dedo para quem está vendo.
        </p>
      </Note>

      <h2>Como pedir uma nova análise do anúncio reprovado?</h2>
      <p>Os Padrões de Publicidade descrevem dois caminhos:</p>
      <ol>
        <li>
          <strong>Editar o anúncio.</strong> Quem tem anúncio reprovado normalmente recebe a chance de corrigir. Depois
          de editado, ele é tratado como um anúncio novo e passa pela análise outra vez.
        </li>
        <li>
          <strong>Pedir revisão da decisão.</strong> Se você acredita que o anúncio foi reprovado por engano, pode pedir
          uma revisão na <Ext href={ACCOUNT_QUALITY}>Qualidade da Conta</Ext>. O mesmo vale para conta de anúncios,
          Página ou conta empresarial restrita.
        </li>
      </ol>
      <p>
        Antes de pedir revisão, leia o motivo informado na reprovação e compare com o texto, a imagem e a página. Se o
        motivo faz sentido, editar costuma ser mais rápido do que contestar.
      </p>

      <h2>Como evitar novas reprovações?</h2>
      <ul>
        <li>Escreva sobre o produto ou serviço, não sobre a condição da pessoa.</li>
        <li>Confira se a página de destino abre no celular e fala da mesma oferta do anúncio.</li>
        <li>Em saúde, estética e emagrecimento, ajuste a idade do público para 18 anos ou mais.</li>
        <li>Não peça dados pessoais no texto do anúncio; leve a pessoa para o WhatsApp ou para um formulário.</li>
        <li>
          Antes de criar, veja como os concorrentes anunciam na{" "}
          <Link href="/blog/biblioteca-de-anuncios-meta">Biblioteca de Anúncios da Meta</Link>.
        </li>
      </ul>
      <p>
        Reprovações repetidas podem levar a restrições na conta, e aí o prejuízo é maior. Se quiser alguém cuidando das
        suas campanhas dentro das regras, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "anuncio-reprovado-meta-ads",
  title: "Anúncio reprovado no Meta Ads: por que acontece e como pedir nova análise",
  seoTitle: "Anúncio reprovado no Facebook e Instagram: o que fazer",
  description:
    "Entenda como a Meta analisa os anúncios, os motivos de reprovação mais comuns para pequenas empresas e como editar ou pedir revisão na Qualidade da Conta.",
  keyword: "anúncio reprovado Meta Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "A Meta analisa texto, imagem, vídeo, segmentação e página de destino de cada anúncio, normalmente em até 24 horas, e reprova o que viola os Padrões de Publicidade. Para resolver, você pode editar o anúncio, que passa por nova análise, ou pedir revisão da decisão na Qualidade da Conta se acredita que houve engano.",
  faq: [
    {
      question: "Quanto tempo a Meta leva para analisar um anúncio?",
      answer:
        "Segundo os Padrões de Publicidade da Meta, a análise costuma ser concluída em até 24 horas, mas pode levar mais tempo em alguns casos.",
    },
    {
      question: "Um anúncio aprovado pode ser reprovado depois?",
      answer:
        "Sim. A Meta informa que os anúncios continuam sujeitos a nova análise a qualquer momento, inclusive depois de começarem a rodar.",
    },
    {
      question: "Onde peço revisão de um anúncio reprovado?",
      answer:
        "Na Qualidade da Conta (facebook.com/accountquality). Lá também é possível pedir revisão de conta de anúncios, Página ou conta empresarial restrita.",
    },
    {
      question: "Editar o anúncio reprovado resolve?",
      answer:
        "Se o motivo da reprovação foi corrigido, sim. O anúncio editado é tratado como novo e passa pela análise de novo.",
    },
  ],
  sources: [
    { title: "Padrões de Publicidade (Advertising Standards)", publisher: "Meta Transparency Center", url: AD_STANDARDS, date: "consultado em 17/12/2026" },
  ],
  cta: "trafego",
  related: ["biblioteca-de-anuncios-meta", "anuncio-clique-para-whatsapp-meta-ads"],
  Content,
};
