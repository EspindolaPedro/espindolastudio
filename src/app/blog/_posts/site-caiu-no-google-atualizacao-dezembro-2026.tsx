import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const STATUS = "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X";
const GUIA = "https://developers.google.com/search/docs/appearance/core-updates?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        O site da sua empresa recebia visitas do Google e, em dezembro, o movimento caiu? Pode ter relação com a atualização
        principal que o Google fez neste mês. Também pode ser só o efeito das festas. Dá para descobrir com uma comparação
        simples, antes de sair mudando o site inteiro.
      </p>

      <h2>O que foi a atualização do Google de dezembro de 2026?</h2>
      <p>
        Foi uma atualização principal (core update), uma mudança ampla no sistema que decide a ordem dos resultados. O{" "}
        <Ext href={STATUS}>painel de status da Pesquisa Google</Ext> informa que ela foi lançada em 2 de dezembro e concluída
        em 18 de dezembro, para todos os idiomas e regiões. O Google citou melhorias em como o sistema entende conteúdo
        relevante, inclusive em perguntas mais longas e complexas.
      </p>
      <p>
        Essas mudanças <Ext href={GUIA}>não miram sites específicos</Ext>. Cair não significa que o site foi punido: outras
        páginas podem ter passado a responder melhor.
      </p>

      <h2>Como saber se a queda veio da atualização?</h2>
      <p>
        O Google recomenda esperar pelo menos uma semana inteira depois da conclusão e só então comparar no{" "}
        <Link href="/blog/google-search-console-para-empresas">Search Console</Link>:
      </p>
      <ol>
        <li>Abra o relatório de desempenho e escolha comparar períodos.</li>
        <li>Coloque uma semana completa depois de 18 de dezembro e uma semana completa antes de 2 de dezembro.</li>
        <li>Veja quais páginas e quais buscas perderam posição, e não só o total de cliques.</li>
        <li>Confira separadamente a pesquisa na web, em imagens e em vídeos.</li>
      </ol>
      <Note title="Cuidado com o calendário">
        <p>
          A semana antes do lançamento pegou a Black Friday, e a semana depois pegou o Natal. Se a posição ficou igual e só os
          cliques caíram, a explicação mais provável é menos gente pesquisando. Compare também com dezembro do ano passado e
          repita a análise em janeiro.
        </p>
      </Note>

      <h2>O que fazer em cada situação?</h2>
      <Table
        caption="Como agir conforme o tamanho da queda"
        head={["O que você viu", "O que fazer"]}
        rows={[
          ["Posição igual, menos cliques", "Provável queda de procura. Acompanhe em janeiro"],
          ["Queda pequena, como da posição 2 para a 4", "O Google recomenda não tomar medida drástica"],
          ["Queda grande, como da posição 4 para a 29", "Revise o site como um todo, começando pelas páginas mais afetadas"],
          [
            "Páginas sumiram do Google",
            "Pode ser outro problema, como erro técnico. Veja a indexação no Search Console",
          ],
        ]}
      />
      <p>
        No último caso, siga o guia sobre{" "}
        <Link href="/blog/meu-site-nao-aparece-no-google">site que não aparece no Google</Link>.
      </p>

      <h2>O que melhorar no site de uma empresa pequena?</h2>
      <p>
        O Google pede para evitar consertos rápidos baseados em boato e focar no que ajuda quem visita. Na prática, para uma
        empresa local, sugerimos:
      </p>
      <ul>
        <li>uma página para cada serviço importante, com explicação de verdade, e não três linhas genéricas;</li>
        <li>respostas às perguntas que o cliente faz no WhatsApp: preço, prazo, região atendida e garantia;</li>
        <li>fotos de trabalhos próprios e informação clara de quem é a empresa;</li>
        <li>textos antigos corrigidos. Apagar conteúdo é o último recurso, segundo o Google.</li>
      </ul>

      <h2>Em quanto tempo o site se recupera?</h2>
      <p>
        Algumas melhorias aparecem em dias, mas o Google diz que pode levar vários meses, e às vezes é preciso esperar a
        próxima atualização principal. Também não há garantia de voltar à posição anterior. Desconfie de quem promete
        recuperar o primeiro lugar em uma semana.
      </p>
      <p>
        Se o site já não representa a sua empresa, talvez refazer a base seja melhor do que remendar. Veja como trabalhamos na{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "site-caiu-no-google-atualizacao-dezembro-2026",
  title: "Meu site caiu no Google em dezembro: como saber se foi a atualização principal e o que fazer",
  seoTitle: "Site caiu no Google em dezembro de 2026? O que fazer",
  description:
    "O Google concluiu em 18 de dezembro uma atualização principal. Veja como comparar no Search Console, separar o efeito das festas e o que melhorar.",
  keyword: "site caiu no Google",
  category: "Sites",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "O Google lançou uma atualização principal em 2 de dezembro de 2026 e concluiu em 18 de dezembro. Para saber se ela derrubou o seu site, compare no Search Console uma semana completa depois do dia 18 com uma semana antes do dia 2, olhando a posição e não só os cliques. Queda pequena não pede mudança drástica; queda grande pede revisão do conteúdo.",
  faq: [
    {
      question: "Atualização principal é punição?",
      answer:
        "Não. É uma mudança ampla nos sistemas de classificação, que não mira sites específicos. O site pode cair porque outras páginas passaram a atender melhor à busca.",
    },
    {
      question: "Devo apagar páginas antigas para recuperar a posição?",
      answer:
        "Só em último caso. O Google orienta melhorar o conteúdo e apagar apenas o que não tem como recuperar, como páginas feitas para o buscador e não para pessoas.",
    },
    {
      question: "Anunciar no Google Ads recupera a posição orgânica?",
      answer:
        "O anúncio não faz parte das orientações do Google para recuperar posição. Ele pode trazer visitas enquanto você melhora o site, mas é outro espaço da página de resultados.",
    },
  ],
  sources: [
    { title: "December 2026 core update", publisher: "Google Search Status Dashboard", url: STATUS, date: "18/12/2026" },
    { title: "Principais atualizações da Pesquisa Google e seu site", publisher: "Google Search Central", url: GUIA, date: "08/12/2026" },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "meu-site-nao-aparece-no-google", "titulo-e-descricao-do-site-no-google"],
  Content,
};
