import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LOCAL_BUSINESS = "https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=pt-br";
const DIRETRIZES = "https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=pt-br";
const TESTE = "https://search.google.com/test/rich-results";

function Content() {
  return (
    <>
      <p>
        O Google lê o texto do seu site, mas entende melhor quando as informações principais vêm organizadas em um
        formato que ele reconhece. Isso se chama dados estruturados. Para uma empresa local, eles dizem ao Google, sem
        margem para dúvida, qual é o nome, o endereço, o telefone e o horário de funcionamento. Neste guia eu explico o
        que o Google pede, mostro um exemplo e digo o que esperar.
      </p>

      <h2>O que são dados estruturados de empresa local?</h2>
      <p>
        São um bloco de código, invisível para o visitante, que descreve a empresa usando o vocabulário LocalBusiness. A{" "}
        <Ext href={LOCAL_BUSINESS}>documentação do Google Search Central</Ext> explica que, com esses dados, você pode
        informar ao Google o horário de funcionamento, os departamentos, as avaliações e outros detalhes da empresa. O
        Google recomenda o formato JSON-LD, colocado dentro de uma tag de script na página.
      </p>

      <h2>Quais informações o Google pede?</h2>
      <Table
        caption="Propriedades de LocalBusiness segundo o Google"
        head={["Propriedade", "Obrigatória?", "Observação do Google"]}
        rows={[
          ["name", "Sim", "Nome da empresa"],
          ["address", "Sim", "Endereço físico, com o máximo de campos possível"],
          ["telephone", "Recomendada", "Inclua o código do país e o DDD"],
          ["url", "Recomendada", "Endereço completo da página daquele local, funcionando"],
          ["geo", "Recomendada", "Latitude e longitude com pelo menos 5 casas decimais"],
          ["openingHoursSpecification", "Recomendada", "Horários de abertura e fechamento por dia da semana"],
          ["priceRange", "Recomendada", "Faixa de preço com menos de 100 caracteres"],
          ["menu e servesCuisine", "Recomendadas", "Só para restaurantes e similares"],
        ]}
      />
      <p>
        Um exemplo simples para uma empresa de Campo Grande ficaria assim (os dados são fictícios):
      </p>
      <pre>
        <code>{`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Nome da Empresa",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Exemplo, 100",
    "addressLocality": "Campo Grande",
    "addressRegion": "MS",
    "postalCode": "79000-000",
    "addressCountry": "BR"
  },
  "telephone": "+55-67-0000-0000",
  "url": "https://www.suaempresa.com.br",
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "08:00",
    "closes": "18:00"
  }]
}
</script>`}</code>
      </pre>
      <p>
        Se o vocabulário do schema.org tiver um tipo mais específico para o seu negócio, como Restaurant ou Dentist, eu
        prefiro usar ele no lugar de LocalBusiness. O exemplo da própria documentação do Google usa Restaurant.
      </p>

      <h2>Como testar se ficou certo?</h2>
      <ol>
        <li>
          Cole a URL da página no <Ext href={TESTE}>Teste de pesquisa aprimorada</Ext> do Google e corrija os erros
          críticos.
        </li>
        <li>
          Use a inspeção de URL do Search Console para pedir que o Google veja a página de novo. Expliquei como no guia
          do <Link href="/blog/google-search-console-para-empresas">Google Search Console</Link>.
        </li>
        <li>Envie o sitemap e espere o Google rastrear e indexar a página outra vez.</li>
      </ol>
      <Note title="Não é garantia de destaque">
        <p>
          As <Ext href={DIRETRIZES}>diretrizes gerais de dados estruturados</Ext> deixam claro que o Google não garante
          que os dados apareçam nos resultados, mesmo com o código correto. Também proíbem marcar informação que o
          visitante não vê na página ou usar os dados para enganar. Coloque no código só o que está escrito no site.
        </p>
      </Note>

      <h2>Vale a pena para uma pequena empresa?</h2>
      <p>
        Na minha visão, sim, porque é um trabalho feito uma vez e reforça as mesmas informações do{" "}
        <Link href="/blog/como-colocar-empresa-no-google-maps">Perfil da Empresa no Google</Link>. O importante é que
        nome, endereço, telefone e horário sejam iguais no site, no código e no perfil. Informação desencontrada confunde
        o cliente e o buscador.
      </p>
      <p>
        Se quiser um site preparado para o Google desde o início, conheça a{" "}
        <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "dados-estruturados-empresa-local",
  title: "Dados estruturados para empresa local: o que o Google pede e como colocar no site",
  seoTitle: "Dados estruturados LocalBusiness: guia para empresas",
  description:
    "Dados estruturados LocalBusiness informam ao Google nome, endereço, telefone e horário da empresa. Veja o que é obrigatório, um exemplo e como testar.",
  keyword: "dados estruturados empresa local",
  category: "Sites",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 6,
  answer:
    "Dados estruturados de empresa local são um código invisível no site, no padrão LocalBusiness, que informa ao Google o nome, o endereço, o telefone e o horário da empresa. Segundo o Google, só nome e endereço são obrigatórios, o formato recomendado é o JSON-LD e o código pode ser testado no Teste de pesquisa aprimorada. O Google não garante que os dados apareçam em destaque.",
  faq: [
    {
      question: "Quais campos são obrigatórios no LocalBusiness?",
      answer:
        "Segundo a documentação do Google, os obrigatórios são name (nome) e address (endereço). Telefone, URL, coordenadas, horário e faixa de preço são recomendados.",
    },
    {
      question: "Qual formato usar: JSON-LD, Microdata ou RDFa?",
      answer: "O Google aceita os três e indica o JSON-LD como recomendado.",
    },
    {
      question: "Colocar dados estruturados faz o site subir no Google?",
      answer:
        "O Google não promete isso. As diretrizes dizem que não há garantia de que os dados estruturados apareçam nos resultados, mesmo com o código correto.",
    },
  ],
  sources: [
    { title: "Dados estruturados de empresa local (LocalBusiness)", publisher: "Google Search Central", url: LOCAL_BUSINESS },
    { title: "Diretrizes gerais de dados estruturados", publisher: "Google Search Central", url: DIRETRIZES },
    { title: "Teste de pesquisa aprimorada", publisher: "Google", url: TESTE },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "como-colocar-empresa-no-google-maps"],
  Content,
};
