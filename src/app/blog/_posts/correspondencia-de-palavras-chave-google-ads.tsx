import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CORRESP = "https://support.google.com/google-ads/answer/7478529?hl=pt-BR";
const NEGATIVAS = "https://support.google.com/google-ads/answer/2453972?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Você cadastra “dentista em Campo Grande” no Google Ads e, dias depois, descobre que pagou cliques de quem buscava
        “curso de odontologia”. Na maioria das vezes, o culpado é o tipo de correspondência da palavra-chave. Neste guia
        eu explico os três tipos que existem hoje, como escrever cada um e qual usar em cada situação.
      </p>

      <h2>Quais são os tipos de correspondência do Google Ads?</h2>
      <p>
        Segundo a <Ext href={CORRESP}>página oficial do Google sobre opções de correspondência</Ext>, existem três tipos.
        A diferença está em quantas buscas cada um alcança e em quanto controle você tem.
      </p>
      <Table
        caption="Os três tipos de correspondência, segundo o Google"
        head={["Tipo", "Como escrever", "Quando o anúncio pode aparecer"]}
        rows={[
          ["Ampla (padrão)", "dentista campo grande", "Em buscas relacionadas, mesmo sem os termos exatos"],
          ["De frase", "“dentista campo grande” entre aspas", "Em buscas que incluem o significado da palavra-chave"],
          ["Exata", "[dentista campo grande] entre colchetes", "Em buscas com o mesmo significado ou a mesma intenção"],
        ]}
      />
      <p>
        O Google explica que os tipos mais amplos alcançam tudo o que os mais restritos alcançam, e mais. Na ampla, o
        sistema também considera as buscas recentes da pessoa, o conteúdo da sua página de destino e as outras
        palavras-chave do grupo de anúncios.
      </p>

      <h2>Qual tipo de correspondência usar?</h2>
      <p>
        O Google recomenda usar a correspondência ampla junto com os Lances Inteligentes e chama essa combinação de
        essencial, porque o lance passa a considerar o contexto de cada busca. Isso faz sentido quando a conta já mede
        conversões e tem histórico. Para quem está começando com pouca verba, eu costumo seguir esta lógica:
      </p>
      <ul>
        <li>
          <strong>Conta nova, pouca verba</strong>: comece com frase e exata nos termos que mais trazem cliente. Você
          paga só por buscas próximas do que vende.
        </li>
        <li>
          <strong>Conversões medidas e alguns dados acumulados</strong>: teste a ampla com uma{" "}
          <Link href="/blog/estrategias-de-lances-google-ads">estratégia de lances inteligente</Link>, de olho no
          relatório de termos de pesquisa.
        </li>
        <li>
          <strong>Sempre</strong>: mantenha uma lista de negativas atualizada.
        </li>
      </ul>
      <Note title="Não duplique palavras-chave">
        <p>
          O Google trata termos muito parecidos, como “carro vermelho” e “vermelho carro”, como duplicados e usa só um
          deles. Cadastrar variações assim não aumenta alcance, só bagunça a conta.
        </p>
      </Note>

      <h2>Como as palavras-chave negativas se encaixam nisso?</h2>
      <p>
        As negativas também têm tipo de correspondência, mas funcionam diferente. Pela{" "}
        <Ext href={NEGATIVAS}>página do Google sobre palavras-chave negativas</Ext>:
      </p>
      <ul>
        <li>A negativa ampla bloqueia buscas que contêm todos os termos, em qualquer ordem.</li>
        <li>A negativa de frase bloqueia buscas com os termos na mesma ordem, mesmo com palavras extras.</li>
        <li>A negativa exata bloqueia só a busca idêntica, sem palavras a mais.</li>
        <li>Negativas não cobrem plural nem sinônimos sozinhas: é preciso cadastrar as variações.</li>
      </ul>
      <p>
        No exemplo do dentista, negativar “curso” e “faculdade” evita boa parte dos cliques de estudantes. Eu detalhei
        isso no guia de <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>.
      </p>

      <h2>Como saber se a correspondência está certa?</h2>
      <ol>
        <li>Abra o relatório de termos de pesquisa toda semana nas primeiras semanas da campanha.</li>
        <li>Termos bons e frequentes viram palavra-chave de frase ou exata.</li>
        <li>Termos que nunca vão comprar viram negativa.</li>
        <li>
          Confira o <Link href="/blog/indice-de-qualidade-google-ads">Índice de Qualidade</Link> das palavras
          principais.
        </li>
      </ol>
      <p>
        Se quiser uma conta de Google Ads configurada desse jeito desde o primeiro dia, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "correspondencia-de-palavras-chave-google-ads",
  title: "Tipos de correspondência de palavras-chave no Google Ads: ampla, de frase ou exata?",
  seoTitle: "Correspondência de palavras-chave no Google Ads",
  description:
    "Entenda a correspondência ampla, de frase e exata no Google Ads, como escrever cada uma, qual usar com pouca verba e como as negativas entram nessa conta.",
  keyword: "correspondência de palavras-chave Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 5,
  answer:
    "O Google Ads tem três tipos de correspondência: ampla (padrão, sem símbolo), de frase (entre aspas) e exata (entre colchetes). A ampla alcança mais buscas e o Google recomenda usá-la com Lances Inteligentes; frase e exata dão mais controle, o que costuma ser melhor para contas novas com pouca verba.",
  faq: [
    {
      question: "Qual é a correspondência padrão do Google Ads?",
      answer: "A correspondência ampla. Se você digita a palavra-chave sem aspas nem colchetes, ela entra como ampla.",
    },
    {
      question: "A correspondência de frase ainda existe com o sinal de mais?",
      answer:
        "Hoje o Google lista apenas três tipos: ampla, de frase (entre aspas) e exata (entre colchetes). O sinal de mais é ignorado nas negativas.",
    },
    {
      question: "Palavra negativa bloqueia o plural automaticamente?",
      answer:
        "Não. Segundo o Google, negativas não cobrem singular, plural nem sinônimos automaticamente. É preciso cadastrar cada variação.",
    },
  ],
  sources: [
    { title: "Sobre as opções de correspondência de palavra-chave", publisher: "Google Ads", url: CORRESP },
    { title: "Sobre as palavras-chave negativas", publisher: "Google Ads", url: NEGATIVAS },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "estrategias-de-lances-google-ads", "indice-de-qualidade-google-ads"],
  Content,
};
