import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SOBRE = "https://support.google.com/google-ads/answer/9888656?hl=pt-BR";
const WEB = "https://support.google.com/google-ads/answer/15712870?hl=pt-BR";
const LEADS = "https://support.google.com/google-ads/answer/15713840?hl=pt-BR";
const POLITICA_DADOS = "https://support.google.com/adspolicy/answer/7475709?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        O Google Ads só aprende a trazer clientes se souber quais cliques viraram venda ou contato. Quando a medição
        perde conversões, os lances ficam piores e você paga por cliques que não deveria. As conversões otimizadas
        (enhanced conversions, em inglês) existem para reduzir essa perda. Neste guia eu explico o que são, as duas
        versões e como configurar, com base na Central de Ajuda do Google Ads.
      </p>

      <h2>O que são as conversões otimizadas do Google Ads?</h2>
      <p>
        Segundo a <Ext href={SOBRE}>página oficial do Google</Ext>, as conversões otimizadas aumentam a precisão da
        medição e permitem dar lances melhores. Elas complementam a tag de conversão que você já tem: quando o cliente
        converte, o site envia dados que ele mesmo informou, como e-mail, nome, endereço ou telefone, depois de passar por
        um algoritmo de hash de mão única chamado SHA256. O Google compara esses dados protegidos com as contas Google
        para atribuir a conversão ao anúncio certo.
      </p>
      <Note title="Na prática">
        <p>
          O dado não vai “aberto”. O hash transforma o e-mail em um código que não dá para reverter. Mesmo assim, você
          precisa seguir as <Ext href={POLITICA_DADOS}>políticas de dados do cliente do Google</Ext> e a LGPD, avisando
          na política de privacidade do site como os dados são usados.
        </p>
      </Note>

      <h2>Qual a diferença entre conversões otimizadas para a web e para leads?</h2>
      <Table
        caption="As duas versões, segundo a Central de Ajuda do Google Ads"
        head={["Versão", "Para quem serve", "O que melhora"]}
        rows={[
          [
            <Ext key="web" href={WEB}>Para a web</Ext>,
            "Quem vende ou registra a conversão no próprio site (loja virtual, agendamento online)",
            "A medição de conversões on-line",
          ],
          [
            <Ext key="leads" href={LEADS}>Para leads</Ext>,
            "Quem capta o contato no site e fecha a venda depois, por telefone, WhatsApp ou na loja",
            "A medição de vendas off-line que começaram com um lead do site",
          ],
        ]}
      />
      <p>
        O Google informa que, a partir de abril de 2026, as duas versões passaram a ser combinadas em uma única
        configuração, aceitando dados de tags do site, da Central de Dados e de conexões por API ao mesmo tempo.
      </p>

      <h2>Como configurar as conversões otimizadas?</h2>
      <p>Para a versão web, o Google lista três caminhos:</p>
      <ol>
        <li>
          <strong>Tag do Google</strong>, direto no código do site. É o caminho mais simples para quem já tem a tag
          instalada.
        </li>
        <li>
          <strong>Google Tag Manager</strong>, para quem gerencia as tags por lá.
        </li>
        <li>
          <strong>API do Google Ads</strong>, para sistemas próprios que enviam conversões pelo servidor.
        </li>
      </ol>
      <p>
        Na versão para leads, são dois passos: configurar a tag para capturar o e-mail ou telefone do formulário e depois
        importar as vendas fechadas com os mesmos dados, pela Central de Dados ou por API. O Google avisa que, desde 15
        de junho de 2026, os envios por API dessa versão passam pela API Data Manager e não pela API do Google Ads.
      </p>
      <p>
        Depois de configurar, a <Ext href={LEADS}>página do Google</Ext> indica conferir o relatório de diagnóstico de
        conversões otimizadas dentro da conta, e há uma extensão do Chrome indicada pelo Google para validar a
        configuração na web.
      </p>

      <h2>Vale a pena para uma pequena empresa?</h2>
      <ul>
        <li>
          <strong>Sim, se a campanha usa lances automáticos</strong> com foco em conversão. Quanto melhor a medição, melhor
          o algoritmo decide. Veja o guia de{" "}
          <Link href="/blog/estrategias-de-lances-google-ads">estratégias de lances no Google Ads</Link>.
        </li>
        <li>
          <strong>Sim, se você vende pelo WhatsApp ou telefone</strong> depois do formulário: a versão para leads é a
          forma de o Google saber quais contatos viraram venda.
        </li>
        <li>
          <strong>Antes, confira o básico:</strong> a tag de conversão precisa estar funcionando e contando as ações
          certas. Sem isso, não há o que otimizar.
        </li>
      </ul>
      <p>
        Na Espindola Studio, eu configuro a medição de conversões junto com a campanha, porque é ela que permite ao
        Google Ads otimizar para venda. Foi assim que uma campanha de e-commerce de camisas chegou a € 15,1 mil em vendas
        com € 3,04 mil investidos. Conheça a <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "conversoes-otimizadas-google-ads",
  title: "Conversões otimizadas no Google Ads: o que são e como configurar",
  seoTitle: "Conversões otimizadas Google Ads: como configurar",
  description:
    "Entenda as conversões otimizadas do Google Ads para web e para leads, como o hash SHA256 protege os dados e os caminhos de configuração indicados pelo Google.",
  keyword: "conversões otimizadas Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "As conversões otimizadas do Google Ads complementam a tag de conversão enviando dados que o cliente informou, como e-mail ou telefone, protegidos por hash SHA256. Segundo o Google, isso aumenta a precisão da medição e permite lances melhores. Há uma versão para conversões no site e outra para leads que viram venda fora do site.",
  faq: [
    {
      question: "Conversões otimizadas enviam os dados do cliente para o Google?",
      answer:
        "Os dados, como e-mail e telefone, passam antes por um hash SHA256 de mão única. O Google usa esse código para comparar com contas Google e atribuir a conversão. É preciso seguir as políticas de dados do cliente do Google e a LGPD.",
    },
    {
      question: "Preciso de programador para configurar?",
      answer:
        "Depende do site. Com a tag do Google ou o Google Tag Manager, a configuração é mais simples. Pela API, é preciso integração no sistema.",
    },
    {
      question: "Qual versão usar se eu fecho a venda pelo WhatsApp?",
      answer:
        "A versão para leads, que mede vendas off-line originadas de um lead do site, importando depois as vendas fechadas com os mesmos dados.",
    },
  ],
  sources: [
    { title: "Sobre as conversões otimizadas", publisher: "Google Ads Ajuda", url: SOBRE, date: "consultado em 17/12/2026" },
    { title: "Sobre as conversões otimizadas para a Web", publisher: "Google Ads Ajuda", url: WEB, date: "consultado em 17/12/2026" },
    { title: "Sobre as conversões otimizadas para leads", publisher: "Google Ads Ajuda", url: LEADS, date: "consultado em 17/12/2026" },
  ],
  cta: "trafego",
  related: ["estrategias-de-lances-google-ads", "google-analytics-4-no-site"],
  Content,
};
