import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TITULO = "https://developers.google.com/search/docs/appearance/title-link?hl=pt-br";
const DESCRICAO = "https://developers.google.com/search/docs/appearance/snippet?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        Quando a sua empresa aparece no Google, o cliente vê duas coisas antes de clicar: um título azul e um pequeno texto
        embaixo. Muitos sites deixam ali um “Início” ou o mesmo texto em todas as páginas. Arrumar isso é barato e melhora a
        primeira impressão de quem já estava procurando você.
      </p>

      <h2>De onde o Google tira o título e a descrição?</h2>
      <p>
        O título costuma vir do elemento <code>&lt;title&gt;</code> da página, mas o Google também olha o título visível, os
        cabeçalhos e até os links que apontam para ela. A geração é automática, como explica a{" "}
        <Ext href={TITULO}>documentação sobre links de título</Ext>. Já o texto de baixo sai principalmente do conteúdo da
        página. A metadescrição entra quando <Ext href={DESCRICAO}>descreve melhor a página</Ext> do que o restante do texto.
      </p>
      <p>Ou seja: você não controla 100% do que aparece, mas influencia bastante.</p>

      <h2>Como escrever um bom título para cada página?</h2>
      <Table
        caption="Exemplos de título para uma clínica fictícia"
        head={["Página", "Título fraco", "Título melhor"]}
        rows={[
          ["Inicial", "Início", "Clínica Exemplo: dentista em Campo Grande MS"],
          ["Serviço", "Serviços", "Implante dentário em Campo Grande | Clínica Exemplo"],
          ["Contato", "Página 4", "Endereço, horário e WhatsApp | Clínica Exemplo"],
        ]}
      />
      <ul>
        <li>Use um título diferente em cada página, que diga o que há nela.</li>
        <li>Coloque o nome da empresa de forma curta, no começo ou no fim.</li>
        <li>Não repita a mesma palavra várias vezes. O Google diz que isso pode parecer spam.</li>
        <li>Deixe um único título principal bem visível na página, coerente com o do Google.</li>
        <li>Atualize títulos com ano ou promoção vencida.</li>
      </ul>

      <h2>E a metadescrição, o que colocar?</h2>
      <p>
        Pense nela como a vitrine da página: o que você oferece, para quem, onde e qual o próximo passo. Informação concreta
        vence frase bonita. O Google mostra como bom exemplo uma descrição que conta o que a loja vende e inclui horário e
        localização.
      </p>
      <p>
        Exemplo: “Implante dentário com avaliação e plano por escrito. Atendimento de segunda a sexta no centro de Campo
        Grande. Agende pelo WhatsApp.” Só prometa o que a empresa cumpre.
      </p>

      <h2>Existe um tamanho máximo?</h2>
      <p>
        Oficialmente, não. O Google afirma que não há limite para o título nem para a metadescrição, mas corta o texto
        conforme a largura do aparelho. Por isso, ponha o mais importante no começo.
      </p>
      <Note title="Comece pelas páginas que importam">
        <p>
          Se o site tem muitas páginas, o próprio Google sugere priorizar a inicial e as mais acessadas. Você descobre quais
          são no <Link href="/blog/google-search-console-para-empresas">Search Console</Link>.
        </p>
      </Note>

      <h2>Mudei o título e o Google não atualizou. E agora?</h2>
      <p>
        O Google precisa visitar a página de novo, o que pode levar alguns dias ou semanas. Dá para pedir um novo rastreamento
        no Search Console. Se mesmo assim aparecer outro texto, compare: às vezes o título está genérico, repetido ou diferente
        do que a página mostra.
      </p>
      <p>
        Se o seu site não deixa editar esses campos ou foi feito sem eles, veja como trabalhamos na{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "titulo-e-descricao-do-site-no-google",
  title: "Título e descrição do site no Google: como mudar o texto que aparece na busca",
  seoTitle: "Título e descrição do site no Google: como mudar",
  description:
    "Saiba de onde o Google tira o título e a descrição do seu site, como escrever cada um e o que fazer quando a mudança não aparece na busca.",
  keyword: "título e descrição do site no Google",
  category: "Sites",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "Para mudar o texto do seu site no Google, edite o título (title) e a metadescrição de cada página e depois peça um novo rastreamento no Search Console. O Google gera esse texto de forma automática e pode usar outros trechos da página, então o conteúdo visível precisa combinar com o título. A atualização pode levar alguns dias ou semanas.",
  faq: [
    {
      question: "Qual o tamanho ideal do título para o Google?",
      answer:
        "O Google não define limite, mas corta o texto conforme a largura do aparelho. Coloque o serviço e a cidade no começo e deixe o nome da empresa curto.",
    },
    {
      question: "Por que o Google mostra um título diferente do que eu escrevi?",
      answer:
        "Porque o título é gerado automaticamente. Se o seu estiver vago, repetido, desatualizado ou diferente do conteúdo, o Google pode usar o título visível ou outro texto da página.",
    },
    {
      question: "Consigo mudar isso no WordPress ou no Wix?",
      answer:
        "Em geral, sim. O Google explica que plataformas como Wix, WordPress e Blogger podem ter uma página de configurações para isso. Procure as opções de SEO da sua.",
    },
  ],
  sources: [
    { title: "Como influenciar os links de títulos nos resultados da pesquisa", publisher: "Google", url: TITULO, date: "08/12/2026" },
    { title: "Controlar os snippets nos resultados da pesquisa", publisher: "Google", url: DESCRICAO },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "meu-site-nao-aparece-no-google", "dados-estruturados-empresa-local"],
  Content,
};
