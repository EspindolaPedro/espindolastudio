import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const AUSENTE = "https://support.google.com/webmasters/answer/7474347?hl=pt-BR";
const FAQ_GOOGLE = "https://developers.google.com/search/help/crawling-index-faq?hl=pt-br";
const NOINDEX = "https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=pt-br";
const GUIA = "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        O site ficou pronto, você procura no Google e nada. Antes de pagar alguém para “colocar no Google”, descubra qual dos
        dois problemas você tem: o site está fora do índice ou está lá, só que muito embaixo. O caminho para resolver é
        diferente em cada caso, e o teste leva um minuto.
      </p>

      <h2>Como saber se o meu site está no Google?</h2>
      <p>
        Pesquise <strong>site:seudominio.com.br</strong>, tudo junto e sem espaço. É o teste que o{" "}
        <Ext href={AUSENTE}>próprio Google indica</Ext>.
      </p>
      <ul>
        <li>
          <strong>Apareceram páginas:</strong> o site está no índice. O problema é posição.
        </li>
        <li>
          <strong>Não apareceu nada:</strong> o site ainda não foi indexado ou algo está bloqueando.
        </li>
      </ul>

      <h2>Quanto tempo o Google leva para mostrar um site novo?</h2>
      <p>
        O Google diz que normalmente leva de um ou dois dias a algumas semanas, e recomenda esperar pelo menos uma semana
        antes de concluir que há um problema. Também{" "}
        <Ext href={FAQ_GOOGLE}>não dá garantia</Ext> de quando ou se uma página será indexada. Desconfie de quem promete data
        certa.
      </p>

      <h2>Por que o site não aparece e como resolver?</h2>
      <Table
        caption="Causas comuns, com base na documentação do Google"
        head={["Causa", "Como perceber", "O que fazer"]}
        rows={[
          ["Site muito novo", "Foi publicado há poucos dias", "Pedir a indexação no Search Console e esperar"],
          [
            "Página com “noindex”",
            "A inspeção de URL avisa que a página está bloqueada",
            "Retirar a regra. É comum ela sobrar da fase de construção",
          ],
          ["Bloqueio no robots.txt ou por senha", "O Google não consegue abrir a página", "Liberar o acesso do rastreador"],
          ["Nenhum link aponta para o site", "Site isolado, sem menções", "Colocar o link nas redes, no Perfil da Empresa e em parceiros"],
          [
            "Mudança de domínio malfeita",
            "O site sumiu depois da troca",
            "Usar redirecionamento 301 das páginas antigas para as novas",
          ],
          ["Domínio com histórico ruim ou site invadido", "Aviso de ação manual ou de segurança", "Corrigir e pedir reconsideração"],
        ]}
      />
      <p>
        A regra <Ext href={NOINDEX}>noindex</Ext> merece atenção porque tira a página da pesquisa mesmo que outros sites
        tenham links para ela. Se quem fez o seu site usou essa trava durante a construção, confirme que ela saiu.
      </p>

      <h2>Meu site está no Google, mas ninguém acha. E agora?</h2>
      <p>
        Faça outro teste: pesquise o nome da empresa e depois o serviço com a cidade, como “dentista em Campo Grande”. Se você
        aparece pelo nome e some pelo serviço, faltam páginas que respondam ao que o cliente procura. Algumas ações que
        costumam ajudar:
      </p>
      <ol>
        <li>Crie uma página para cada serviço importante, com título claro, em vez de listar tudo na página inicial.</li>
        <li>Escreva cidade e região atendida em texto, e não só dentro de imagem.</li>
        <li>
          Mantenha o <Link href="/blog/como-colocar-empresa-no-google-maps">Perfil da Empresa no Google</Link> completo, com
          o link do site.
        </li>
        <li>
          Acompanhe as pesquisas em que você aparece pelo{" "}
          <Link href="/blog/google-search-console-para-empresas">Search Console</Link>.
        </li>
      </ol>
      <p>
        Tenha paciência com o resultado: o <Ext href={GUIA}>guia de SEO do Google</Ext> avisa que algumas mudanças fazem
        efeito em horas e outras demoram vários meses, e que não existe segredo para chegar ao primeiro lugar.
      </p>
      <Note title="Precisa de clientes antes disso?">
        <p>
          Anúncio e pesquisa orgânica são coisas separadas. Dá para aparecer com uma campanha paga enquanto o site ganha
          posição, sem esperar os meses do SEO.
        </p>
      </Note>
      <p>
        Se quiser um site já entregue com indexação liberada e páginas pensadas para a pesquisa, conheça a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "meu-site-nao-aparece-no-google",
  title: "Meu site não aparece no Google: como descobrir o motivo e resolver",
  seoTitle: "Meu site não aparece no Google: o que fazer",
  description:
    "Seu site não aparece no Google? Faça o teste do site:, veja as causas mais comuns e o que fazer em cada caso, com base na documentação do Google.",
  keyword: "meu site não aparece no Google",
  category: "Sites",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "Pesquise site:seudominio.com.br no Google. Se não aparecer nada, o site ainda não foi indexado ou está bloqueado, e o próximo passo é inspecionar o endereço no Search Console. Se aparecer, ele está no Google, mas em posição baixa, e o trabalho passa a ser de conteúdo e SEO.",
  faq: [
    {
      question: "Quanto tempo demora para um site aparecer no Google?",
      answer:
        "Segundo o Google, normalmente de um ou dois dias a algumas semanas. A recomendação é esperar pelo menos uma semana antes de procurar um problema.",
    },
    {
      question: "Preciso pagar para o site aparecer no Google?",
      answer:
        "Não. A indexação na pesquisa é gratuita, e a maioria dos sites é encontrada automaticamente. O que se paga são os anúncios, que aparecem identificados.",
    },
    {
      question: "Enviar o sitemap garante a indexação?",
      answer: "Não. O Google informa que o sitemap ajuda a conhecer o site, mas não garante indexação nem melhora a posição.",
    },
    {
      question: "O que é noindex?",
      answer:
        "É uma regra no código da página que pede aos buscadores para não mostrá-la. Se ela ficar ativa por engano depois da publicação, a página não aparece no Google.",
    },
  ],
  sources: [
    { title: "Por que minha página não está na Pesquisa Google?", publisher: "Google Search Console", url: AUSENTE },
    { title: "Perguntas frequentes sobre rastreamento e indexação", publisher: "Google Search Central", url: FAQ_GOOGLE },
    { title: "Bloquear a indexação da Pesquisa com noindex", publisher: "Google Search Central", url: NOINDEX },
    { title: "Guia de SEO para iniciantes", publisher: "Google Search Central", url: GUIA },
  ],
  cta: "site",
  related: [
    "google-search-console-para-empresas",
    "mudar-de-dominio-sem-perder-o-google-redirecionamento-301",
    "como-colocar-empresa-no-google-maps",
  ],
  Content,
};
