import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GA = "https://support.google.com/analytics/answer/10917952?hl=pt-BR";
const BUILDER = "https://ga-dev-tools.web.app/ga4/campaign-url-builder/";
const META = "https://www.facebook.com/business/help/1016122818401732";

function Content() {
  return (
    <>
      <p>
        Você investe no Instagram, no Google e manda e-mail para a base de clientes. No fim do mês, as vendas entram, mas
        ninguém sabe dizer qual canal trouxe cada uma. Os parâmetros UTM resolvem boa parte disso: são etiquetas no fim
        do link que contam ao Google Analytics de onde veio cada visita. Neste guia eu mostro quais usar, um padrão
        simples para a sua empresa e os erros que bagunçam os relatórios.
      </p>

      <h2>O que são parâmetros UTM?</h2>
      <p>
        São trechos adicionados ao fim de um link, depois do ponto de interrogação, separados por “&amp;”. Quando alguém
        clica, o Google Analytics 4 lê esses trechos e registra a origem da visita. Segundo a{" "}
        <Ext href={GA}>Central de Ajuda do Google Analytics</Ext>, três parâmetros devem estar sempre presentes:
        utm_source, utm_medium e utm_campaign.
      </p>
      <Table
        caption="Principais parâmetros UTM, segundo o Google Analytics"
        head={["Parâmetro", "Para que serve", "Exemplo"]}
        rows={[
          ["utm_source (obrigatório)", "Quem mandou a visita", "instagram, google, newsletter"],
          ["utm_medium (obrigatório)", "O tipo de mídia", "cpc, email, banner"],
          ["utm_campaign (obrigatório)", "O nome da campanha ou promoção", "natal-2026"],
          ["utm_content", "Diferenciar criativos ou links do mesmo anúncio", "video-depoimento"],
          ["utm_term", "A palavra-chave paga", "uniforme-escolar"],
          ["utm_id", "O código da campanha", "123"],
        ]}
      />
      <p>Um link completo fica assim, por exemplo:</p>
      <p>
        <code>https://suaempresa.com.br/?utm_source=instagram&amp;utm_medium=cpc&amp;utm_campaign=natal-2026</code>
      </p>
      <p>
        O Google oferece um <Ext href={BUILDER}>gerador de URL de campanha</Ext> gratuito: você preenche os campos e ele
        monta o link pronto.
      </p>

      <h2>Como usar UTM nos anúncios do Meta Ads?</h2>
      <p>
        Segundo a <Ext href={META}>Central de Ajuda da Meta</Ext>, os parâmetros entram na seção “Rastreamento” do
        anúncio, no campo “Parâmetros de URL”, durante a criação. Alguns detalhes importantes da própria Meta:
      </p>
      <ul>
        <li>Os parâmetros do campo “Parâmetros de URL” substituem os repetidos que estiverem no link do site.</li>
        <li>Nenhum parâmetro pode ficar vazio: sempre coloque uma chave e um valor.</li>
        <li>
          Existem parâmetros dinâmicos, que se preenchem sozinhos com dados do anúncio. O Google Analytics cita como
          exemplo <code>{"utm_campaign={{campaign.name}}"}</code>, que puxa o nome da campanha.
        </li>
        <li>
          Desde 1º de janeiro de 2024, a Meta pode adicionar automaticamente alguns parâmetros ao tráfego, como a fonte
          (Facebook ou Instagram) e o meio “paid”.
        </li>
      </ul>
      <p>
        A Meta também avisa que o parâmetro só acompanha a primeira página visitada pelo anúncio. Se a pessoa sai e volta
        depois por conta própria, a etiqueta se perde. Por isso UTM não substitui o{" "}
        <Link href="/blog/pixel-do-meta-e-api-de-conversoes">pixel do Meta e a API de Conversões</Link>: um complementa o
        outro.
      </p>

      <h2>Quais erros bagunçam os relatórios?</h2>
      <Note title="Maiúscula e minúscula contam">
        <p>
          O Google Analytics diferencia maiúsculas de minúsculas: “Instagram” e “instagram” viram duas origens
          diferentes. O próprio Google recomenda usar tudo em minúsculas.
        </p>
      </Note>
      <ul>
        <li>
          <strong>Cada pessoa da equipe inventar um nome.</strong> Combine um padrão por escrito: “instagram” e não
          “ig”, “cpc” para anúncio pago, nomes de campanha com mês e ano.
        </li>
        <li>
          <strong>Colocar UTM em links internos do site.</strong> A etiqueta é para tráfego que vem de fora.
        </li>
        <li>
          <strong>Esquecer o link da bio e do WhatsApp.</strong> São canais que muita empresa nunca mede. Uma UTM no
          link da bio já mostra quanto o Instagram orgânico traz.
        </li>
      </ul>
      <p>
        Para ver os dados, o site precisa ter o Google Analytics 4 instalado. Se ainda não tem, comece pelo guia{" "}
        <Link href="/blog/google-analytics-4-no-site">como instalar o Google Analytics 4</Link>. E se quiser campanhas
        medidas de ponta a ponta, conheça a <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "parametros-utm-nos-anuncios",
  title: "Parâmetros UTM: como saber qual anúncio, post ou e-mail trouxe cada venda",
  seoTitle: "Parâmetros UTM: guia simples para empresas",
  description:
    "O que são parâmetros UTM, quais são obrigatórios no Google Analytics 4, como usar no Meta Ads e os erros que bagunçam os relatórios da sua empresa.",
  keyword: "parâmetros UTM",
  category: "Tráfego pago",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 5,
  answer:
    "Parâmetros UTM são etiquetas no fim de um link que informam ao Google Analytics de onde veio cada visita, como o canal, o tipo de mídia e a campanha. O Google recomenda usar sempre utm_source, utm_medium e utm_campaign, com valores em letras minúsculas, já que maiúsculas e minúsculas são tratadas como valores diferentes.",
  faq: [
    {
      question: "Quais parâmetros UTM são obrigatórios?",
      answer:
        "Segundo o Google Analytics, utm_source, utm_medium e utm_campaign devem estar sempre presentes. utm_content, utm_term e utm_id são opcionais.",
    },
    {
      question: "UTM substitui o pixel do Meta?",
      answer:
        "Não. A UTM mostra a origem da visita no Google Analytics; o pixel e a API de Conversões informam as vendas ao Meta para otimizar as campanhas. O ideal é usar os dois.",
    },
    {
      question: "Onde coloco a UTM no Meta Ads?",
      answer:
        "Na seção Rastreamento do anúncio, no campo Parâmetros de URL. Os valores desse campo substituem os parâmetros repetidos que estiverem no link do site.",
    },
  ],
  sources: [
    { title: "Criadores de URLs: coletar dados da campanha com URLs personalizados", publisher: "Google Analytics", url: GA },
    { title: "Campaign URL Builder", publisher: "Google Analytics", url: BUILDER },
    { title: "Como adicionar parâmetros de URL aos seus anúncios no Gerenciador de Anúncios da Meta", publisher: "Meta", url: META },
  ],
  cta: "trafego",
  related: ["google-analytics-4-no-site", "pixel-do-meta-e-api-de-conversoes", "teste-ab-meta-ads"],
  Content,
};
