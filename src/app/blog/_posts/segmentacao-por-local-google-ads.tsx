import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GA_SEGMENTAR = "https://support.google.com/google-ads/answer/1722043?hl=pt-BR";
const GA_SOBRE = "https://support.google.com/google-ads/answer/2453995?hl=pt-BR";
const GA_AVANCADAS = "https://support.google.com/google-ads/answer/1722038?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Uma reclamação comum de quem anuncia no Google para atender só a própria cidade: “coloquei Campo Grande na
        campanha, mas apareceu clique de gente de outro estado”. Na maioria das vezes não é erro do Google, é a
        configuração de local que vem marcada por padrão. Neste guia eu explico como a segmentação por local funciona,
        segundo a Ajuda do Google Ads, e como configurar para um negócio que atende numa região.
      </p>

      <h2>Como o Google decide onde mostrar o seu anúncio?</h2>
      <p>
        Segundo a <Ext href={GA_SOBRE}>Ajuda do Google Ads</Ext>, existem dois tipos de local para cada pessoa:
      </p>
      <ul>
        <li>
          <strong>Localização física:</strong> onde a pessoa provavelmente está, estimada por sinais como endereço IP,
          GPS, Wi-Fi, Bluetooth e torre de celular.
        </li>
        <li>
          <strong>Local de interesse:</strong> um lugar pelo qual a pessoa demonstrou interesse, por exemplo pelo termo
          pesquisado, por pesquisas e localizações anteriores, pelo conteúdo do site que está vendo ou pelo Google Maps.
        </li>
      </ul>
      <p>
        A mesma página avisa que o anúncio pode aparecer também em áreas próximas e estreitamente relacionadas ao local
        escolhido. O exemplo do próprio Google: ao segmentar a cidade de São Paulo, o anúncio pode aparecer para
        pessoas em municípios da Grande São Paulo.
      </p>

      <h2>Qual é a diferença entre “Presença” e “Presença ou interesse”?</h2>
      <p>
        Essa é a configuração que mais causa surpresa. Ela fica nas opções de local avançadas da campanha.
      </p>
      <Table
        head={["Opção", "Quem vê o anúncio", "Quando faz sentido"]}
        rows={[
          [
            "Presença ou interesse (padrão)",
            "Quem está na região e também quem demonstrou interesse nela, mesmo estando fora",
            "Turismo, imóveis, eventos, quem vende para quem vai se mudar ou visitar a cidade",
          ],
          [
            "Presença",
            "Quem está nos locais segmentados ou costuma frequentar a área",
            "Clínica, restaurante, loja física, prestador de serviço que só atende na cidade",
          ],
        ]}
      />
      <p>
        Segundo a página de <Ext href={GA_AVANCADAS}>opções de local avançadas</Ext>, “Presença ou interesse” é a
        opção padrão e recomendada pelo Google, e a maioria das campanhas tem menos impressões quando sai dela. A página
        de <Ext href={GA_SEGMENTAR}>segmentação por localização</Ext> diz que “Presença” faz sentido quando você quer
        alcançar só as pessoas que estão nos locais escolhidos, e não quem apenas se interessa por eles estando em outro
        lugar.
      </p>
      <Note title="Na prática">
        <p>
          Para um negócio que só atende quem está em Campo Grande, eu costumo começar com “Presença”. Menos impressões
          não é problema quando as impressões que sobram são de gente que pode virar cliente. Depois, com dados, dá para
          testar a opção padrão.
        </p>
      </Note>

      <h2>Posso anunciar só num raio ao redor da empresa?</h2>
      <p>
        Pode. A <Ext href={GA_SEGMENTAR}>Ajuda do Google Ads</Ext> informa que a segmentação por raio exige pelo menos
        1 km ao redor do local. A mesma página faz um alerta importante: com raio muito pequeno ou área muito limitada,
        os anúncios podem aparecer só de vez em quando, ou nem aparecer.
      </p>
      <p>Uma forma simples de pensar o raio, de acordo com o tipo de negócio:</p>
      <Table
        head={["Tipo de negócio", "Ponto de partida que eu usaria"]}
        rows={[
          ["Delivery ou serviço com taxa por distância", "Raio igual à área que você realmente atende"],
          ["Clínica, salão, academia", "A cidade inteira, com “Presença”, e depois ajustar pelos dados"],
          ["Serviço que atende vários municípios de MS", "Cada cidade adicionada como local, com “Presença”"],
          ["Loja virtual que entrega no Brasil todo", "País inteiro, com a opção padrão"],
        ]}
      />

      <h2>E como excluir uma região?</h2>
      <p>
        Dá para excluir locais onde você não quer aparecer. Segundo a página de{" "}
        <Ext href={GA_AVANCADAS}>opções de local avançadas</Ext>, a exclusão usa por padrão o critério “Presença”: o
        Google remove quem provavelmente está nos locais excluídos, e quem está fora dessas áreas continua podendo ver
        o anúncio. A página também diz que essas opções avançadas valem para as redes de Pesquisa e de Display.
      </p>

      <h2>Como conferir se está funcionando?</h2>
      <ol>
        <li>Depois de alguns dias, abra o relatório de locais da campanha e veja de onde vieram os cliques.</li>
        <li>Se aparecerem muitas cidades que você não atende, confira se a opção está em “Presença”.</li>
        <li>Adicione as cidades sem resultado como exclusão.</li>
        <li>
          Combine com <Link href="/blog/palavras-chave-negativas-google-ads">palavras-chave negativas</Link>, porque
          parte do clique errado vem do termo pesquisado, não do local.
        </li>
      </ol>
      <p>
        Se preferir que alguém configure e acompanhe isso por você, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>, feita em Campo Grande para
        empresas de todo o Mato Grosso do Sul.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "segmentacao-por-local-google-ads",
  title: "Segmentação por local no Google Ads: como anunciar só para quem está na sua cidade",
  seoTitle: "Segmentação por local no Google Ads: Presença ou interesse",
  description:
    "Entenda a diferença entre Presença e Presença ou interesse no Google Ads, como usar raio e exclusões e como anunciar só para clientes de Campo Grande ou da sua região.",
  keyword: "segmentação por local Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 5,
  answer:
    "No Google Ads, a opção padrão de local é “Presença ou interesse”, que mostra o anúncio para quem está na região e também para quem só demonstrou interesse nela. Para um negócio que atende apenas na sua cidade, a opção “Presença” limita o anúncio a quem está ou costuma estar no local. Dá para usar raio de no mínimo 1 km e excluir regiões.",
  faq: [
    {
      question: "Por que meu anúncio aparece para gente de outra cidade?",
      answer:
        "Porque a opção padrão é “Presença ou interesse”, que inclui quem pesquisa sobre a sua cidade estando fora dela. O Google também pode mostrar o anúncio em áreas próximas e relacionadas.",
    },
    {
      question: "Qual é o raio mínimo no Google Ads?",
      answer:
        "Segundo a Ajuda do Google Ads, a segmentação por raio exige pelo menos 1 km. Raios muito pequenos podem fazer o anúncio aparecer pouco ou não aparecer.",
    },
    {
      question: "Mudar para “Presença” reduz as impressões?",
      answer:
        "Normalmente sim. O Google diz que a maioria das campanhas tem menos impressões fora da opção padrão. Para negócio local, porém, as impressões que sobram tendem a ser de público que pode comprar.",
    },
  ],
  sources: [
    { title: "Segmentar anúncios por localizações geográficas", publisher: "Ajuda do Google Ads", url: GA_SEGMENTAR },
    { title: "Sobre a segmentação de locais geográficos", publisher: "Ajuda do Google Ads", url: GA_SOBRE },
    { title: "Sobre as opções de local avançadas", publisher: "Ajuda do Google Ads", url: GA_AVANCADAS },
  ],
  cta: "trafego",
  related: ["palavras-chave-negativas-google-ads", "google-ads-ou-meta-ads"],
  Content,
};
