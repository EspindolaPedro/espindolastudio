import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TIC_EMPRESAS = "https://cetic.br/media/analises/TIC-Empresas-2025-lancamento.pdf";
const GBP_RANKING = "https://support.google.com/business/answer/7091?hl=pt-BR";
const SEO_GUIDE = "https://developers.google.com/search/docs/fundamentals/seo-starter-guide";
const CORE_WEB_VITALS = "https://developers.google.com/search/docs/appearance/core-web-vitals";

function Content() {
  return (
    <>
      <p>
        Um site que gera clientes não é o mais bonito nem o mais caro: é o que aparece quando alguém de Campo Grande
        procura o seu serviço, carrega rápido no celular e deixa claro em poucos segundos o que você faz e como falar
        com você. Neste guia eu listo o que um site precisa ter para isso, com base nas orientações oficiais do Google
        e no que vejo nos projetos da Espindola Studio, que fica aqui em Campo Grande.
      </p>

      <h2>Sua empresa ainda precisa de um site se já tem Instagram?</h2>
      <p>
        Precisa, e muitas concorrentes ainda não têm. Na pesquisa{" "}
        <Ext href={TIC_EMPRESAS}>TIC Empresas 2025, do Cetic.br</Ext>, 56% das empresas brasileiras com acesso à
        internet tinham website. Entre as pequenas, eram 53%; entre as médias, 76%; e entre as grandes, 87%. Ou seja:
        quase metade das pequenas empresas ainda depende só das redes sociais.
      </p>
      <p>O Instagram é ótimo para mostrar o dia a dia, mas tem limites que o site resolve:</p>
      <ul>
        <li>quem pesquisa no Google por um serviço na cidade encontra sites e perfis de empresa, não posts;</li>
        <li>o site é seu: não depende do alcance do algoritmo nem de uma conta que pode ser bloqueada;</li>
        <li>
          é no site que dá para medir de onde vêm os contatos e anunciar com rastreamento (veja{" "}
          <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads</Link>).
        </li>
      </ul>

      <h2>O que um site precisa ter para gerar clientes?</h2>
      <Table
        head={["Item", "Por que importa"]}
        rows={[
          ["O que você faz e onde, logo no topo", "O visitante decide em segundos se está no lugar certo"],
          ["Botão de WhatsApp visível em toda página", "É o canal de venda online mais usado pelas empresas no Brasil (TIC Empresas 2025)"],
          ["Uma página para cada serviço principal", "Cada página pode aparecer para uma busca diferente"],
          ["Provas reais: fotos, projetos, avaliações", "Confiança vem de evidência, não de adjetivos"],
          ["Endereço, região atendida e horário", "Ajuda o cliente e o Google a entender que você é local"],
          ["Carregamento rápido no celular", "Quem procura um serviço local costuma estar no celular, e o Google mede essa experiência"],
          ["Medição instalada (Analytics, Search Console)", "Sem dados, não dá para saber o que funciona"],
        ]}
      />

      <h2>Como fazer o site aparecer no Google em Campo Grande?</h2>
      <p>
        O <Ext href={SEO_GUIDE}>guia de SEO para iniciantes do Google</Ext> resume a ideia: SEO é ajudar o buscador a
        entender o seu conteúdo. Na prática, isso significa:
      </p>
      <ul>
        <li>
          <strong>Um título único e claro para cada página</strong>, que descreva o conteúdo dela. O guia do Google
          pede títulos únicos, claros, concisos e fiéis ao conteúdo.
        </li>
        <li>
          <strong>Uma descrição curta e específica</strong> de cada página (a meta description), com os pontos mais
          relevantes.
        </li>
        <li>
          <strong>Conteúdo útil de verdade.</strong> O próprio guia diz que criar conteúdo que as pessoas achem útil
          tende a influenciar a presença nos resultados mais do que qualquer outra sugestão.
        </li>
        <li>
          <strong>Falar da cidade com naturalidade</strong>: onde você atende, bairros, como chegar. Sem repetir
          &quot;Campo Grande&quot; em toda frase; isso atrapalha mais do que ajuda.
        </li>
      </ul>

      <h2>E o Perfil da Empresa no Google (antigo Google Meu Negócio)?</h2>
      <p>
        Para buscas locais, o Perfil da Empresa é tão importante quanto o site, e os dois se ajudam: o site é o link
        principal do perfil. Segundo a{" "}
        <Ext href={GBP_RANKING}>Ajuda do Perfil da Empresa no Google</Ext>, os resultados locais se baseiam
        principalmente em três fatores:
      </p>
      <Table
        head={["Fator", "O que significa", "O que você pode fazer"]}
        rows={[
          ["Relevância", "O quanto o perfil corresponde ao que a pessoa buscou", "Categoria certa, serviços e descrição completos"],
          ["Distância", "O quão longe a empresa está de quem buscou", "Endereço ou área de atendimento corretos"],
          ["Destaque", "O quanto a empresa é conhecida", "Avaliações, site bem feito, menções na internet"],
        ]}
      />
      <p>
        A mesma página do Google avisa que não há como pagar por uma classificação local melhor. Os anúncios aparecem
        num espaço marcado como patrocinado; a posição orgânica no mapa vem de perfil completo, avaliações e um site
        que confirme as informações.
      </p>

      <h2>O que significa um site rápido para o Google?</h2>
      <p>
        O Google mede a experiência real dos visitantes com as{" "}
        <Ext href={CORE_WEB_VITALS}>Core Web Vitals</Ext>. Os limites considerados bons são:
      </p>
      <Table
        head={["Métrica", "O que mede", "Bom"]}
        rows={[
          ["LCP", "Tempo para o conteúdo principal aparecer", "até 2,5 segundos"],
          ["INP", "Rapidez de resposta aos toques e cliques", "menos de 200 milissegundos"],
          ["CLS", "Estabilidade visual (nada pulando na tela)", "menos de 0,1"],
        ]}
      />
      <p>
        Você consegue ver esses números do seu site no Search Console, no relatório de Core Web Vitals. Sites cheios de
        plugins, vídeos pesados e imagens sem compressão costumam ficar fora desses limites no celular.
      </p>
      <Note title="Como fazemos na Espindola Studio">
        <p>
          Os sites são desenvolvidos em código (React e Next.js), sem construtor pesado, com imagens otimizadas e o conteúdo
          principal aparecendo antes de qualquer animação. Cada serviço ganha sua própria página, com título,
          descrição e dados estruturados, e o site é entregue com Search Console e Analytics configurados.
        </p>
      </Note>

      <h2>Site institucional, landing page ou loja virtual: qual eu preciso?</h2>
      <Table
        head={["Tipo", "Quando escolher"]}
        rows={[
          ["Site institucional", "Prestadores de serviço que querem aparecer no Google e passar confiança"],
          ["Landing page", "Uma oferta específica, geralmente para receber tráfego pago"],
          ["Loja virtual", "Quem vende produtos e quer receber pedidos e pagamentos online"],
        ]}
      />
      <p>
        Se o seu caso é vender produtos, veja{" "}
        <Link href="/blog/quanto-custa-loja-virtual">quanto custa criar e manter uma loja virtual</Link> e a página de{" "}
        <Link href="/loja-virtual">criação de loja virtual</Link>.
      </p>

      <h2>Quais erros mais vejo em sites de empresas locais?</h2>
      <ul>
        <li>Página inicial bonita, mas sem dizer o que a empresa faz e em qual cidade.</li>
        <li>Telefone e WhatsApp escondidos no rodapé.</li>
        <li>Todos os serviços numa página só, sem detalhe de nenhum.</li>
        <li>Site lento no celular por causa de imagens enormes.</li>
        <li>Perfil da Empresa no Google com endereço, horário ou site diferentes dos do site.</li>
      </ul>
    </>
  );
}

export const post: Post = {
  slug: "criacao-de-site-campo-grande",
  title: "Criação de site em Campo Grande MS: o que o site precisa ter para gerar clientes",
  seoTitle: "Criação de site em Campo Grande MS: guia prático",
  description:
    "O que um site de empresa em Campo Grande precisa ter para aparecer no Google e gerar contatos: conteúdo, velocidade, Perfil da Empresa no Google e os erros mais comuns.",
  keyword: "criação de site Campo Grande MS",
  category: "Sites",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  readingMinutes: 7,
  answer:
    "Um site que gera clientes em Campo Grande precisa dizer logo no topo o que a empresa faz e onde, ter WhatsApp visível, uma página para cada serviço, provas reais, carregamento rápido no celular (LCP até 2,5 s pelo critério do Google) e estar ligado a um Perfil da Empresa no Google completo, já que o ranking local depende de relevância, distância e destaque.",
  faq: [
    {
      question: "Dá para pagar para aparecer no topo do Google Maps?",
      answer:
        "Não na posição orgânica. A Ajuda do Perfil da Empresa no Google afirma que não há como pagar por uma classificação local melhor. O que existe são anúncios, que aparecem marcados como patrocinados.",
    },
    {
      question: "Quanto tempo um site novo leva para aparecer no Google?",
      answer:
        "Não há prazo fixo. Enviar o sitemap e pedir a indexação pelo Search Console ajuda o Google a encontrar as páginas, mas a posição depende da concorrência e da qualidade do conteúdo.",
    },
    {
      question: "Preciso de site se já tenho Instagram?",
      answer:
        "Sim. O site aparece nas buscas do Google, não depende do algoritmo de uma rede social e permite medir e anunciar com rastreamento. Segundo a TIC Empresas 2025, só 53% das pequenas empresas brasileiras têm site, o que ainda é uma vantagem para quem tem.",
    },
  ],
  sources: [
    {
      title: "TIC Empresas 2025: principais resultados",
      publisher: "Cetic.br | NIC.br",
      url: TIC_EMPRESAS,
      date: "15/06/2026",
    },
    {
      title: "Classificação local no Google (relevância, distância e destaque)",
      publisher: "Ajuda do Perfil da Empresa no Google",
      url: GBP_RANKING,
    },
    {
      title: "SEO Starter Guide: The Basics",
      publisher: "Google Search Central",
      url: SEO_GUIDE,
    },
    {
      title: "Understanding Core Web Vitals and Google search results",
      publisher: "Google Search Central",
      url: CORE_WEB_VITALS,
    },
  ],
  cta: "site",
  related: ["quanto-custa-loja-virtual", "google-ads-ou-meta-ads"],
  Content,
};
