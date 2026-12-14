import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GA_QS = "https://support.google.com/google-ads/answer/6167118?hl=pt-BR";
const GA_QUALIDADE = "https://support.google.com/google-ads/answer/156066?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Se você já abriu uma campanha de pesquisa no Google Ads, provavelmente viu uma nota de 1 a 10 ao lado das
        palavras-chave: o Índice de Qualidade. Muita gente trata esse número como nota da campanha ou acha que ele
        define quanto você paga. Não é bem assim. Neste guia eu explico o que o Google diz sobre ele e o que dá para
        melhorar no anúncio e na página de destino.
      </p>

      <h2>O que é o Índice de Qualidade?</h2>
      <p>
        Segundo a <Ext href={GA_QS}>Ajuda do Google Ads</Ext>, o Índice de Qualidade é uma ferramenta de diagnóstico que
        compara a qualidade do seu anúncio com a de outros anunciantes. Ele vai de 1 a 10, é calculado por
        palavra-chave e usa como comparação os anunciantes que apareceram para a mesma pesquisa nos últimos 90 dias.
      </p>
      <p>
        Um detalhe que pouca gente sabe: a mesma página afirma que o Índice de Qualidade não é um fator no leilão de
        anúncios. Ele é um termômetro. O que pesa no leilão é a qualidade real do anúncio e da página, que o índice
        tenta resumir.
      </p>

      <h2>Quais são os três componentes?</h2>
      <Table
        head={["Componente", "O que mede", "Como costuma melhorar"]}
        rows={[
          [
            "Taxa de cliques esperada",
            "A chance de o anúncio receber clique quando aparece",
            "Títulos que repetem o que a pessoa buscou e trazem uma oferta clara",
          ],
          [
            "Relevância do anúncio",
            "O quanto o anúncio combina com a intenção da pesquisa",
            "Grupos de anúncios menores, com palavras-chave do mesmo assunto",
          ],
          [
            "Experiência na página de destino",
            "O quanto a página é relevante e útil para quem clicou",
            "Página que fala exatamente do que o anúncio prometeu, rápida e fácil no celular",
          ],
        ]}
      />
      <p>
        Cada componente recebe uma avaliação de “Acima da média”, “Na média” ou “Abaixo da média”, segundo a{" "}
        <Ext href={GA_QS}>Ajuda do Google Ads</Ext>. A coluna da direita é a minha experiência prática, não uma regra
        do Google.
      </p>

      <h2>O que o Índice de Qualidade não leva em conta?</h2>
      <p>
        De acordo com a <Ext href={GA_QS}>página oficial</Ext>, o índice não considera dispositivo, local, hora do dia
        nem os recursos do anúncio. E a página sobre{" "}
        <Ext href={GA_QUALIDADE}>qualidade do anúncio</Ext> informa que a qualidade não é afetada pelo valor do lance
        nem pelo número de conversões registradas. Ou seja, aumentar o lance não “compra” um índice melhor.
      </p>

      <h2>Como melhorar a experiência na página de destino?</h2>
      <p>
        É o componente em que mais vejo pequenas empresas perderem pontos, porque o anúncio leva para a página inicial
        do site em vez de uma página sobre o serviço anunciado. A página sobre{" "}
        <Ext href={GA_QUALIDADE}>qualidade do anúncio</Ext> lembra que anúncios e páginas de destino de qualidade têm
        mais chance de gerar cliques e conversões.
      </p>
      <p>Checklist que eu uso antes de ligar uma campanha:</p>
      <ul>
        <li>A primeira dobra da página repete a promessa do anúncio, com as mesmas palavras.</li>
        <li>O preço, a faixa de preço ou a condição de orçamento está claro.</li>
        <li>O botão de contato (WhatsApp, telefone ou formulário) aparece sem precisar rolar no celular.</li>
        <li>
          A página carrega rápido. O guia de{" "}
          <Link href="/blog/velocidade-do-site-core-web-vitals">velocidade do site e Core Web Vitals</Link> mostra como
          testar.
        </li>
        <li>Existe uma página para cada serviço principal, em vez de uma página genérica para tudo.</li>
        <li>Endereço, CNPJ e formas de contato estão visíveis, o que passa confiança.</li>
      </ul>
      <Note title="Um aviso honesto">
        <p>
          Índice de Qualidade alto não garante venda, e o próprio Google trata a nota como diagnóstico. Use o índice
          para achar problemas, mas decida pela conversão e pelo custo por cliente.
        </p>
      </Note>

      <h2>Por onde começar?</h2>
      <ol>
        <li>Ative as colunas de Índice de Qualidade e dos três componentes na tabela de palavras-chave.</li>
        <li>Olhe primeiro as palavras-chave que mais gastam, não as de nota mais baixa.</li>
        <li>Veja qual dos três componentes está “Abaixo da média” e ataque só ele.</li>
        <li>Se o problema for a página, crie uma página específica para o serviço anunciado.</li>
      </ol>
      <p>
        Precisa de uma página feita para receber tráfego pago, ou de alguém para cuidar das campanhas? Veja a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago</Link> e a <Link href="/">criação de sites</Link> da Espindola
        Studio.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "indice-de-qualidade-google-ads",
  title: "Índice de Qualidade do Google Ads: o que é e como melhorar a sua nota",
  seoTitle: "Índice de Qualidade do Google Ads: o que é e como melhorar",
  description:
    "Entenda o Índice de Qualidade do Google Ads, seus três componentes e o que fazer no anúncio e na página de destino para melhorar a nota das suas palavras-chave.",
  keyword: "índice de qualidade Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 5,
  answer:
    "O Índice de Qualidade é uma nota de 1 a 10, por palavra-chave, que compara seu anúncio com o de outros anunciantes nos últimos 90 dias. Ele tem três componentes: taxa de cliques esperada, relevância do anúncio e experiência na página de destino. Segundo o Google, é uma ferramenta de diagnóstico e não um fator do leilão.",
  faq: [
    {
      question: "O Índice de Qualidade influencia quanto eu pago por clique?",
      answer:
        "O Google afirma que o Índice de Qualidade não é um fator no leilão. Ele é um diagnóstico que resume a qualidade do anúncio e da página, e essa qualidade sim influencia o desempenho.",
    },
    {
      question: "Aumentar o lance melhora o Índice de Qualidade?",
      answer:
        "Não. Segundo a Ajuda do Google Ads, a qualidade não é afetada pelo valor do lance nem pelo número de conversões registradas.",
    },
    {
      question: "Qual nota é considerada boa?",
      answer:
        "Não existe nota mínima oficial. O mais útil é olhar os três componentes e corrigir os que estão “Abaixo da média”, começando pelas palavras-chave que mais gastam.",
    },
  ],
  sources: [
    { title: "Sobre o Índice de Qualidade de campanhas de pesquisa", publisher: "Ajuda do Google Ads", url: GA_QS },
    { title: "Sobre a qualidade do anúncio", publisher: "Ajuda do Google Ads", url: GA_QUALIDADE },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "segmentacao-por-local-google-ads"],
  Content,
};
