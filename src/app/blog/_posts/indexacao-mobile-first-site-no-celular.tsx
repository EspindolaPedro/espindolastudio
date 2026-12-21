import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const MOBILE = "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        Muito dono de empresa confere o próprio site no computador do escritório e acha que está tudo certo. O Google
        olha para outro lugar: a versão do celular. Se no celular falta texto, foto ou informação que existe no
        computador, é essa versão incompleta que o Google usa para decidir onde o seu site aparece. Neste guia eu explico
        como isso funciona e o que conferir no seu site.
      </p>

      <h2>O que é a indexação mobile-first?</h2>
      <p>
        Segundo a <Ext href={MOBILE}>documentação do Google Search Central</Ext>, o Google usa a versão para celular do
        conteúdo de um site, rastreada com o robô de smartphone, para indexar e classificar as páginas. É isso que se
        chama de indexação mobile-first.
      </p>
      <p>
        O Google diz que ter uma versão para celular não é obrigatório para aparecer na busca, mas recomenda isso de
        forma muito enfática. Na prática, um site que não funciona bem no celular está sendo avaliado em desvantagem.
      </p>

      <h2>Qual é o jeito recomendado de ter um site para celular?</h2>
      <Table
        caption="As três configurações descritas pelo Google"
        head={["Configuração", "Como funciona", "Observação"]}
        rows={[
          ["Design responsivo", "O mesmo código e o mesmo endereço em qualquer aparelho; só o layout se adapta", "É a recomendada pelo Google, por ser a mais fácil de implementar e manter"],
          ["Veiculação dinâmica", "O mesmo endereço, mas o servidor entrega um código diferente para cada aparelho", "Exige cuidado para o conteúdo ser igual nas duas versões"],
          ["URLs separados (m.site.com.br)", "Um endereço para computador e outro para celular", "Exige configurações extras, como verificar as duas versões no Search Console"],
        ]}
      />
      <p>
        Com design responsivo, o conteúdo e os metadados são os mesmos no celular e no computador, então a maior parte
        dos problemas simplesmente não existe. É assim que fazemos os sites aqui na Espindola Studio.
      </p>

      <h2>O que conferir no seu site?</h2>
      <p>Da lista de boas práticas do Google, estes são os pontos que mais pegam sites de pequenas empresas:</p>
      <ul>
        <li>
          <strong>Mesmo conteúdo nas duas versões.</strong> Textos, títulos e seções escondidos no celular “para ficar
          mais limpo” deixam de contar para o Google.
        </li>
        <li>
          <strong>Conteúdo que só aparece com clique.</strong> O Google não carrega conteúdo que depende de interação,
          como deslizar, clicar ou digitar. Informação importante precisa estar visível no carregamento.
        </li>
        <li>
          <strong>Mesmo título e descrição.</strong> O title e a meta description devem ser equivalentes nas duas
          versões.
        </li>
        <li>
          <strong>Mesmos dados estruturados.</strong> Se o site tem marcação de empresa local ou de produto, ela precisa
          estar também na versão do celular. Veja o guia de{" "}
          <Link href="/blog/dados-estruturados-empresa-local">dados estruturados para empresa local</Link>.
        </li>
        <li>
          <strong>Imagens com o mesmo texto alternativo</strong> e de boa qualidade também no celular.
        </li>
        <li>
          <strong>Mesma tag robots.</strong> Um “noindex” esquecido só na versão móvel pode tirar a página do Google.
        </li>
      </ul>
      <Note title="Teste rápido">
        <p>
          Abra o seu site no celular e no computador lado a lado. Tudo o que você vê no computador e não encontra no
          celular é um candidato a problema. Depois, use a inspeção de URL do{" "}
          <Link href="/blog/google-search-console-para-empresas">Google Search Console</Link> para ver a página como o
          Google vê.
        </p>
      </Note>
      <p>
        Velocidade também importa no celular, e ela tem guia próprio:{" "}
        <Link href="/blog/velocidade-do-site-core-web-vitals">velocidade do site e Core Web Vitals</Link>. Se o seu site
        foi feito pensando só no computador, talvez seja hora de refazer. Conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "indexacao-mobile-first-site-no-celular",
  title: "Indexação mobile-first: por que o Google julga o seu site pela versão do celular",
  seoTitle: "Indexação mobile-first: o que muda no seu site",
  description:
    "O Google usa a versão para celular do site para indexar e classificar as páginas. Veja o que é a indexação mobile-first e o que conferir no seu site.",
  keyword: "indexação mobile-first",
  category: "Sites",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  readingMinutes: 4,
  answer:
    "Indexação mobile-first significa que o Google usa a versão para celular do seu site, rastreada com o robô de smartphone, para indexar e classificar as páginas. Se o celular mostra menos conteúdo que o computador, é essa versão menor que conta. O Google recomenda o design responsivo, que entrega o mesmo conteúdo em qualquer aparelho.",
  faq: [
    {
      question: "Meu site precisa ter versão para celular para aparecer no Google?",
      answer:
        "Não é obrigatório, segundo o Google, mas é muito recomendado. A versão para celular é a que o Google usa para indexar e classificar as páginas.",
    },
    {
      question: "Qual tipo de site para celular o Google recomenda?",
      answer:
        "O design responsivo, que usa o mesmo código e o mesmo endereço em qualquer aparelho. O Google diz que ele é o mais fácil de implementar e manter.",
    },
    {
      question: "Esconder textos no celular atrapalha?",
      answer:
        "Pode atrapalhar. O Google pede que a versão para celular tenha o mesmo conteúdo da versão para computador, e não carrega conteúdo que depende de clique ou toque para aparecer.",
    },
  ],
  sources: [
    { title: "Práticas recomendadas para a indexação que prioriza dispositivos móveis", publisher: "Google Search Central", url: MOBILE },
  ],
  cta: "site",
  related: ["velocidade-do-site-core-web-vitals", "google-search-console-para-empresas", "dados-estruturados-empresa-local"],
  Content,
};
