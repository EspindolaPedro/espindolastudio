import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const RECURSOS = "https://support.google.com/google-ads/answer/7331111?hl=pt-BR";
const SITELINK = "https://support.google.com/google-ads/answer/2375416?hl=pt-BR";
const DESTAQUE = "https://support.google.com/google-ads/answer/6079510?hl=pt-BR";
const SNIPPET = "https://support.google.com/google-ads/answer/6280012?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Repare nos anúncios do topo do Google: alguns têm links extras embaixo, frases como “Parcelamos em 10x” e até o
        telefone. Isso não é um anúncio mais caro, são os recursos de anúncio (antes chamados de extensões). Eles são
        gratuitos para adicionar e deixam o anúncio maior e mais útil. Neste guia eu mostro quais existem, os limites de
        cada um e como montar os principais.
      </p>

      <h2>O que são os recursos de anúncio do Google Ads?</h2>
      <p>
        Segundo a <Ext href={RECURSOS}>página oficial sobre recursos</Ext>, são informações extras que aparecem junto do
        anúncio, como links para outras páginas do site, frases de destaque, local, telefone, preços e promoções. O
        Google afirma que não há custo para adicionar recursos à campanha: você continua pagando pelos cliques como
        sempre, com no máximo dois cliques cobrados por impressão do anúncio e dos recursos.
      </p>
      <Table
        caption="Principais recursos para pequenas empresas"
        head={["Recurso", "O que mostra", "Limite informado pelo Google"]}
        rows={[
          ["Sitelink", "Links para outras páginas do site, como “Orçamento” ou “Nossos serviços”", "Texto de até 25 caracteres"],
          ["Frase de destaque", "Frases curtas como “Entrega no mesmo dia” ou “Atendimento 24h”", "Até 25 caracteres cada"],
          ["Snippet estruturado", "Uma lista com cabeçalho, como “Serviços: limpeza, manutenção, instalação”", "Pelo menos 3 valores"],
          ["Ligação", "O telefone da empresa", "Detalhes no guia do recurso de ligação"],
          ["Local", "Endereço da empresa junto do anúncio", "Útil para quem atende no local"],
        ]}
      />

      <h2>Como configurar os sitelinks?</h2>
      <p>
        Pela <Ext href={SITELINK}>página de sitelinks</Ext>, o Google exige pelo menos 2 sitelinks para aparecer no
        computador e pelo menos 1 no celular. No computador aparecem até 6, e no celular até 8. Um clique em um sitelink
        custa o mesmo que um clique no título do anúncio.
      </p>
      <ol>
        <li>Escolha páginas que respondem dúvidas de quem está quase comprando: preços, serviços, localização, contato.</li>
        <li>Escreva textos curtos e claros, dentro dos 25 caracteres.</li>
        <li>Prefira que cada sitelink leve para uma página diferente, e teste todos: link quebrado desperdiça clique.</li>
        <li>Crie de 4 a 6, para o Google ter opções de combinação.</li>
      </ol>

      <h2>Frases de destaque e snippets: o que escrever?</h2>
      <p>
        As <Ext href={DESTAQUE}>frases de destaque</Ext> servem para diferenciais curtos. O Google mostra até 10,
        dependendo do espaço e do dispositivo. Use o que realmente pesa na decisão: forma de pagamento, prazo de entrega,
        garantia, atendimento em Campo Grande.
      </p>
      <p>
        Os <Ext href={SNIPPET}>snippets estruturados</Ext> mostram uma lista sob um cabeçalho fixo, como “Serviços”,
        “Marcas” ou “Modelos”. O Google pede pelo menos 3 valores e recomenda 4 ou mais por cabeçalho. No computador
        aparecem até 2 cabeçalhos, e no celular 1.
      </p>
      <Note title="O recurso não aparece sempre">
        <p>
          O Google deixa claro que adicionar um recurso não garante que ele seja exibido. Ele aparece quando o sistema
          prevê que vai melhorar o desempenho e quando a posição do anúncio é alta o bastante. Por isso a recomendação
          oficial é cadastrar pelo menos 4 tipos de recurso.
        </p>
      </Note>

      <h2>Vale a pena perder tempo com isso?</h2>
      <p>
        Sim, porque o custo é zero e o anúncio fica mais completo. Nas campanhas de pesquisa que eu gerencio, os
        recursos são parte da configuração básica, junto com as{" "}
        <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link> e o{" "}
        <Link href="/blog/recurso-de-ligacao-google-ads">recurso de ligação</Link>. Para melhorar o anúncio como um
        todo, veja também o guia do <Link href="/blog/indice-de-qualidade-google-ads">Índice de Qualidade</Link>.
      </p>
      <p>
        Se quiser campanhas de Google Ads configuradas do jeito certo desde o início, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "sitelinks-e-recursos-google-ads",
  title: "Sitelinks e recursos de anúncio no Google Ads: o que são e como configurar",
  seoTitle: "Sitelinks no Google Ads: como configurar os recursos",
  description:
    "Sitelinks, frases de destaque e snippets deixam o anúncio do Google maior sem custo extra. Veja limites, quantos criar e o que escrever em cada um.",
  keyword: "sitelinks Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "Recursos de anúncio, antes chamados de extensões, são informações extras como sitelinks, frases de destaque, telefone e endereço que aparecem junto do anúncio no Google. Segundo o Google, adicioná-los não tem custo: você paga só pelos cliques, como sempre. Os sitelinks pedem pelo menos 2 para aparecer no computador e têm texto de até 25 caracteres.",
  faq: [
    {
      question: "Sitelink custa mais caro?",
      answer:
        "Não. O Google informa que não há custo para adicionar recursos, e um clique no sitelink custa o mesmo que um clique no título do anúncio.",
    },
    {
      question: "Quantos sitelinks preciso criar?",
      answer:
        "O Google exige pelo menos 2 para aparecer no computador e 1 no celular. No computador aparecem até 6 e no celular até 8.",
    },
    {
      question: "Por que meus sitelinks não aparecem?",
      answer:
        "Adicionar um recurso não garante que ele seja exibido. O Google mostra os recursos quando prevê melhora no desempenho e quando a posição do anúncio é alta o bastante. Recursos reprovados também não aparecem.",
    },
  ],
  sources: [
    { title: "Sobre os recursos", publisher: "Google Ads", url: RECURSOS },
    { title: "Sobre recursos de sitelink", publisher: "Google Ads", url: SITELINK },
    { title: "Sobre os recursos de frase de destaque", publisher: "Google Ads", url: DESTAQUE },
    { title: "Sobre os recursos de snippet estruturado", publisher: "Google Ads", url: SNIPPET },
  ],
  cta: "trafego",
  related: ["recurso-de-ligacao-google-ads", "indice-de-qualidade-google-ads"],
  Content,
};
