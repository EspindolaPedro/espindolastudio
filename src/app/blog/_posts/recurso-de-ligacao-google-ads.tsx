import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CALL_ASSETS = "https://support.google.com/google-ads/answer/2453991?hl=pt-BR";
const CALL_REPORTING = "https://support.google.com/google-ads/answer/2454052?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Para muitas empresas locais, o cliente bom é o que liga: a clínica que precisa agendar, o chaveiro, a
        auto-elétrica, a pizzaria. No Google Ads, o jeito certo de colocar o telefone no anúncio é o recurso de ligação
        (antes chamado de extensão de chamada). Neste guia eu explico como ele funciona, quanto custa e como medir as
        ligações, com base na Central de Ajuda do Google Ads.
      </p>

      <h2>O que é o recurso de ligação no Google Ads?</h2>
      <p>
        Segundo a <Ext href={CALL_ASSETS}>Central de Ajuda do Google Ads</Ext>, os recursos de chamada permitem adicionar
        o número de telefone aos anúncios. Quando aparecem, a pessoa pode tocar em um botão para ligar direto para a
        empresa ou clicar no anúncio para ir ao site. No computador, aparece o botão “Ligue para nós”, que mostra o
        número e um QR code: ao escanear com o celular, o discador abre com o número já preenchido.
      </p>
      <Note title="Não coloque o telefone no texto do anúncio">
        <p>
          A própria página do Google avisa que incluir o número de telefone em outro lugar do texto do anúncio pode
          levar à reprovação. O caminho certo é o recurso de chamada.
        </p>
      </Note>

      <h2>Quanto custa cada ligação?</h2>
      <p>
        Pela <Ext href={CALL_ASSETS}>mesma página</Ext>, o toque no recurso de chamada no celular e o clique no botão
        “Ligue para nós” no computador custam o mesmo que um clique no título do anúncio. Ou seja, não existe uma tarifa
        extra por ligação: você paga como se fosse um clique comum.
      </p>

      <h2>Como adicionar o telefone ao anúncio?</h2>
      <ol>
        <li>No Google Ads, abra a área de recursos e escolha adicionar um recurso de chamada.</li>
        <li>Defina se ele vale para a conta inteira, para uma campanha ou para um grupo de anúncios.</li>
        <li>
          Digite o número da empresa (ou selecione um que já esteja cadastrado). O Google mostra um aviso de que, ao
          continuar, você concorda com os Termos Adicionais dos Anúncios de Chamada.
        </li>
        <li>Ative o Relatório de chamadas, se ainda não estiver ativo (o Google recomenda).</li>
        <li>Escolha contabilizar as ligações como conversão.</li>
        <li>
          Em “Opções avançadas”, programe o recurso para aparecer só nos dias e horários em que alguém pode atender.
        </li>
      </ol>
      <p>
        Um detalhe sobre os níveis: segundo o Google, o mais específico vence. Um recurso criado no grupo de anúncios
        aparece no lugar do da campanha, e o da campanha substitui o da conta.
      </p>

      <h2>Como saber quais ligações vieram do anúncio?</h2>
      <p>
        Com o <Ext href={CALL_REPORTING}>Relatório de chamadas</Ext>. Quando ele está ativo, o Google usa um número de
        encaminhamento de chamadas no anúncio (o Brasil está na lista de países atendidos) e assim mostra a duração, o
        horário de início e se a ligação foi completada, além de contar conversões. O Google
        Ads cria automaticamente uma conversão padrão chamada “Chamadas a partir de anúncios”, e você pode criar a sua
        própria, por exemplo contando só ligações acima de uma duração mínima.
      </p>
      <Table
        caption="Opções de medição (Central de Ajuda do Google Ads)"
        head={["Situação", "O que aparece no anúncio", "Dá para medir?"]}
        rows={[
          ["Relatório de chamadas ativado", "Número de encaminhamento do Google", "Sim, com dados de chamadas e conversões"],
          ["Relatório de chamadas desativado", "O número direto da empresa", "Não, o Google Ads não rastreia as chamadas"],
        ]}
      />
      <p>
        O Google também avisa que contar ligações como conversão pode afetar os lances se a campanha usar lances
        automáticos. Por isso, eu defino bem o que é uma ligação que vale (por exemplo, a partir de um minuto) antes de
        deixar o algoritmo otimizar por ela.
      </p>

      <h2>Quais regras o número precisa seguir?</h2>
      <ul>
        <li>Números alfabéticos, números premium e fax não são permitidos.</li>
        <li>O Google confere se o número realmente representa a empresa anunciada.</li>
        <li>
          Se o site troca o número dinamicamente (rastreamento de chamadas de terceiros), o Google pode não conseguir
          confirmar o número lendo o site. A solução indicada é comprovar a propriedade do domínio, vinculando o Search
          Console ou instalando a tag do Google direto no código do site.
        </li>
        <li>
          O recurso não aparece em todas as impressões. O Google decide no leilão quando mostrar, com base no histórico
          de desempenho e outros fatores.
        </li>
      </ul>

      <h2>Vale a pena para a minha empresa?</h2>
      <p>
        Se o seu cliente costuma fechar por telefone, quase sempre vale, desde que alguém atenda. O erro mais comum que
        vejo é pagar o clique e deixar o telefone tocar sem resposta fora do horário. A programação por dia e hora
        resolve isso. Também combina muito bem com a{" "}
        <Link href="/blog/segmentacao-por-local-google-ads">segmentação por local</Link>, para receber ligações só de
        quem está na sua região.
      </p>
      <p>
        Se quiser que alguém configure as ligações como conversão e acompanhe a qualidade dos contatos, veja como
        funciona a <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>. A recomendação para
        começar é uma verba de R$ 20 a R$ 30 por dia.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "recurso-de-ligacao-google-ads",
  title: "Anúncio para receber ligações no Google Ads: como funciona o recurso de chamada",
  seoTitle: "Recurso de chamada no Google Ads: receba ligações",
  description:
    "Como colocar o telefone da empresa no anúncio do Google Ads com o recurso de chamada, quanto custa cada ligação, como medir com o Relatório de chamadas e as regras do número.",
  keyword: "recurso de chamada google ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "O recurso de chamada do Google Ads coloca o telefone da empresa no anúncio, com um botão para ligar no celular e o botão “Ligue para nós” no computador. Cada toque custa o mesmo que um clique no título, sem tarifa extra. Com o Relatório de chamadas ativado, o Google usa um número de encaminhamento e mede as ligações como conversão.",
  faq: [
    {
      question: "O Google cobra a mais por ligação?",
      answer:
        "Não. Segundo a Central de Ajuda do Google Ads, o toque no recurso de chamada custa o mesmo que um clique no título do anúncio.",
    },
    {
      question: "Posso colocar o telefone no texto do anúncio?",
      answer:
        "Não é recomendado. O Google avisa que incluir o número em outro lugar do texto pode levar à reprovação do anúncio. Use o recurso de chamada.",
    },
    {
      question: "Dá para mostrar o telefone só no horário comercial?",
      answer:
        "Sim. Nas opções avançadas do recurso de chamada, você programa os dias e horários em que ele pode aparecer.",
    },
    {
      question: "Como sei quantas ligações vieram do anúncio?",
      answer:
        "Ative o Relatório de chamadas. O Google passa a usar um número de encaminhamento e mostra os dados das ligações, que podem ser contadas como conversão.",
    },
  ],
  sources: [
    { title: "Sobre os recursos de ligação", publisher: "Ajuda do Google Ads", url: CALL_ASSETS },
    { title: "Sobre o Relatório de chamadas", publisher: "Ajuda do Google Ads", url: CALL_REPORTING },
  ],
  cta: "trafego",
  related: ["segmentacao-por-local-google-ads", "palavras-chave-negativas-google-ads"],
  Content,
};
