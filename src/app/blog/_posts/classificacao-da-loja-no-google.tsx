import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CLASSIFICACOES = "https://support.google.com/merchants/answer/190657?hl=pt-BR";
const TOP_QUALITY = "https://support.google.com/merchants/answer/14286226?hl=pt-BR";
const QUALIDADE = "https://support.google.com/merchants/answer/13420291?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Em alguns anúncios e listagens de produtos no Google aparecem estrelas com a nota da loja e o número de
        avaliações. Essas são as classificações da loja, diferentes das avaliações do Perfil da Empresa no Maps. Para uma
        loja virtual pouco conhecida, elas ajudam a passar confiança antes do primeiro clique. Neste guia eu explico como
        funcionam, quantas avaliações o Google costuma exigir e como conferir a nota da sua loja.
      </p>

      <h2>O que são as classificações da loja no Google?</h2>
      <p>
        Segundo a <Ext href={CLASSIFICACOES}>página do Google Merchant Center sobre classificações da loja</Ext>, elas
        mostram uma nota de até 5 estrelas, o número de avaliações, às vezes uma informação extra como o tempo médio de
        entrega, e um link para avaliações recentes. Podem aparecer em anúncios de texto, em anúncios e listagens
        gratuitas do Shopping e no YouTube.
      </p>
      <p>
        Não confunda com as{" "}
        <Link href="/blog/como-conseguir-avaliacoes-no-google">avaliações do Perfil da Empresa no Google</Link>, que
        aparecem no Maps e na busca local.
      </p>

      <h2>Quais são os requisitos para a nota aparecer?</h2>
      <Table
        caption="Regras das classificações da loja segundo o Google"
        head={["Regra", "O que o Google informa"]}
        rows={[
          ["Quantidade de avaliações", "Em geral, pelo menos 100 avaliações qualificadas e únicas"],
          ["Nota mínima em anúncios", "Média de pelo menos 3,5 de 5 estrelas para aparecer em anúncios de texto e de Shopping"],
          ["País", "A nota é calculada separadamente em cada país; avaliações de um país só contam para ele"],
          ["Origem das avaliações", "Google Avaliações do Consumidor (gratuito) ou parceiros de avaliação reconhecidos"],
          ["Atualização", "A nota não é atualizada em tempo real; há um atraso"],
        ]}
      />
      <p>
        Entre os parceiros de avaliação listados pelo Google aparecem empresas como Trustpilot, Yotpo, Feefo e RA
        Trustvox. A página também traz um endereço para consultar a nota de qualquer loja:{" "}
        <code>google.com/storepages?q=seusite.com.br</code>.
      </p>
      <Note title="Sobre o Brasil">
        <p>
          A página de classificações não traz uma lista de países. Já a página do programa de qualidade da loja, escrita
          para quem usa o app do Google na Shopify, mostra o selo de loja de alta qualidade só para alguns países, e o
          Brasil não aparece na tabela. Por isso, eu trato a nota da loja como algo a construir, sem prometer que o selo
          vai aparecer.
        </p>
      </Note>

      <h2>O que é o selo de loja de alta qualidade?</h2>
      <p>
        O <Ext href={TOP_QUALITY}>selo Top Quality Store</Ext> é dado a lojas selecionadas que se destacam. O Google diz
        que considera envio rápido, políticas de devolução transparentes, site de qualidade e boas avaliações de clientes.
        A <Ext href={QUALIDADE}>página do programa de qualidade</Ext> cita métricas como custo de frete e de devolução,
        velocidade de entrega e prazo de devolução, cada uma classificada como “Excelente”, “Comparável” ou
        “Oportunidade”.
      </p>

      <h2>Como melhorar a nota da sua loja?</h2>
      <ol>
        <li>
          <strong>Peça avaliação depois da entrega</strong>, por e-mail ou WhatsApp, quando o cliente já recebeu o
          produto. Pedir antes costuma gerar nota sobre a espera, não sobre a compra.
        </li>
        <li>
          <strong>Cumpra o prazo que promete.</strong> Prazo de entrega é uma das métricas que o próprio Google cita.
        </li>
        <li>
          <strong>Deixe frete e devolução claros</strong> no site e no Merchant Center, como eu mostro no guia de{" "}
          <Link href="/blog/frete-e-devolucao-no-google">frete e devolução no Google</Link>.
        </li>
        <li>
          <strong>Cadastre os produtos no Google Shopping.</strong> As listagens gratuitas são um dos lugares onde a
          nota pode aparecer. Veja como no guia de{" "}
          <Link href="/blog/produtos-gratis-no-google-shopping">produtos grátis no Google Shopping</Link>.
        </li>
      </ol>
      <p>
        Avaliação boa nasce de operação boa: site rápido, informação clara e entrega no prazo. Se você quer uma loja
        virtual preparada para isso, conheça a <Link href="/loja-virtual">criação de lojas virtuais da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "classificacao-da-loja-no-google",
  title: "Classificação da loja no Google: como ter as estrelas da sua loja virtual nos anúncios",
  seoTitle: "Classificação da loja no Google: como ter as estrelas",
  description:
    "As estrelas da loja virtual no Google pedem, em geral, 100 avaliações e nota mínima de 3,5 para anúncios. Veja as regras e como consultar a nota da sua loja.",
  keyword: "classificação da loja Google",
  category: "Loja virtual",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "As classificações da loja são as estrelas que o Google mostra para lojas virtuais em anúncios, no Shopping e no YouTube. Segundo o Google, a loja geralmente precisa de pelo menos 100 avaliações qualificadas e, para aparecer em anúncios, de média mínima de 3,5 estrelas. A nota é calculada separadamente em cada país.",
  faq: [
    {
      question: "Quantas avaliações a loja precisa para ter estrelas no Google?",
      answer: "O Google informa que, em geral, a loja precisa coletar pelo menos 100 avaliações qualificadas e únicas.",
    },
    {
      question: "Qual a nota mínima para aparecer nos anúncios?",
      answer:
        "Para anúncios de texto e de Shopping, a média precisa ser de pelo menos 3,5 de 5 estrelas, segundo a página de classificações da loja.",
    },
    {
      question: "Como vejo a nota da minha loja no Google?",
      answer:
        "O Google indica o endereço google.com/storepages?q= seguido do domínio da loja para consultar a classificação.",
    },
  ],
  sources: [
    { title: "Classificações da loja do Google: uma visão geral para comerciantes", publisher: "Google Merchant Center", url: CLASSIFICACOES },
    { title: "Sobre Top Quality Stores", publisher: "Google Merchant Center", url: TOP_QUALITY },
    { title: "Sobre o programa Qualidade da Loja", publisher: "Google Merchant Center", url: QUALIDADE },
  ],
  cta: "loja",
  related: ["produtos-gratis-no-google-shopping", "frete-e-devolucao-no-google"],
  Content,
};
