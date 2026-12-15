import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const HELP = "https://www.facebook.com/business/help/2405092116183307?locale=pt_BR";
const LIBRARY = "https://www.facebook.com/ads/library/";

function Content() {
  return (
    <>
      <p>
        Antes de colocar dinheiro em anúncio no Facebook e no Instagram, vale olhar o que os concorrentes já estão
        anunciando. A Meta deixa isso aberto para qualquer pessoa na Biblioteca de Anúncios. Neste guia eu explico o que
        a ferramenta mostra, segundo a própria Central de Ajuda da Meta, e como uso ela no planejamento de campanhas de
        clientes.
      </p>

      <h2>O que é a Biblioteca de Anúncios da Meta?</h2>
      <p>
        Pela <Ext href={HELP}>Central de Ajuda da Meta para Empresas</Ext>, a Biblioteca de Anúncios é a central de
        transparência dos anúncios da empresa. Ela contém todos os anúncios ativos exibidos nas tecnologias da Meta e
        também o conteúdo de marca ativo e público do Facebook e do Instagram marcado com etiqueta de parceria paga.
      </p>
      <p>
        O acesso é livre: segundo a mesma página, qualquer pessoa pode ver e pesquisar a biblioteca, usando qualquer
        termo, nome ou Página. Só para baixar pesquisas é preciso estar conectado ao Facebook e aceitar os Termos de
        Serviço. O endereço é <Ext href={LIBRARY}>facebook.com/ads/library</Ext>.
      </p>

      <h2>O que dá para ver de um concorrente?</h2>
      <p>
        Depende do tipo de anúncio. Para anúncios comuns, como os de uma loja, clínica ou prestador de serviço, a Meta
        mostra o criativo e o texto dos anúncios ativos da Página. Em “Ver detalhes do anúncio” aparecem informações
        extras, como dados da seção Sobre e detalhes do formulário em anúncios de geração de leads. A página da Página
        anunciante também traz contexto, como a data de criação e o histórico de mudanças de nome.
      </p>
      <Table
        caption="O que a Biblioteca mostra, segundo a Central de Ajuda da Meta"
        head={["Tipo de anúncio", "Fica visível", "Informações extras"]}
        rows={[
          ["Anúncios comuns (no Brasil)", "Enquanto estão ativos", "Criativo, texto e detalhes do anúncio"],
          ["Temas sociais, eleições ou política", "Ativos e inativos, por sete anos", "Faixa de valor gasto, faixa de impressões, público por idade, gênero e local"],
          ["Anúncios com impressão no Reino Unido e na UE", "Até um ano após a última impressão", "Datas de veiculação, escolhas de direcionamento e alcance"],
          ["Conteúdo de marca (parceria paga)", "Criado a partir de 17/08/2023", "Criador, parceiro de marca, tipo de post e link"],
        ]}
      />
      <p>
        Ou seja: para o concorrente comum aqui de Campo Grande, você vê o que ele está anunciando agora, mas não vê
        quanto ele gasta nem quantas vendas faz. A Meta só mostra faixas de gasto e de impressões para anúncios sobre
        temas sociais, eleições ou política, e o detalhamento de alcance para anúncios exibidos no Reino Unido e na
        União Europeia.
      </p>

      <h2>Como pesquisar os anúncios de um concorrente?</h2>
      <ol>
        <li>
          Abra a <Ext href={LIBRARY}>Biblioteca de Anúncios</Ext> e escolha o país no seletor (Brasil, no nosso caso).
        </li>
        <li>Em categoria, deixe “Todos os anúncios”.</li>
        <li>
          Digite o nome da empresa concorrente ou uma palavra do seu nicho, como “clínica odontológica” ou “marmita”.
          Segundo a Meta, aparecem os anúncios que contêm o termo e os anúncios de Páginas que têm o termo no nome.
        </li>
        <li>Clique na Página que interessa para ver todos os anúncios ativos dela.</li>
        <li>Abra “Ver detalhes do anúncio” nos que chamarem atenção para ver as informações extras.</li>
      </ol>
      <Note title="Um detalhe da ajuda da Meta">
        <p>
          Anúncios com conteúdo impróprio para menores, como bebida alcoólica ou jogos de azar, não têm o criativo
          mostrado para quem não entrou no Facebook ou para menores de idade. Se você é de um desses setores e quer
          ver a concorrência, entre na sua conta antes de pesquisar.
        </p>
      </Note>

      <h2>O que observar nos anúncios dos concorrentes?</h2>
      <p>
        A biblioteca não mostra resultado, então ela serve para entender a estratégia, não para copiar números. O que eu
        olho quando monto as primeiras campanhas de um cliente:
      </p>
      <ul>
        <li>
          <strong>Há quanto tempo o anúncio está no ar:</strong> volte a pesquisar o mesmo concorrente ao longo de
          algumas semanas. Um anúncio que continua ativo mês após mês é um sinal de que provavelmente está dando
          retorno para quem paga.
        </li>
        <li>
          <strong>Formato:</strong> vídeo curto, imagem única ou carrossel. Se todo o mercado usa vídeo, é sinal do que
          o público está acostumado a ver.
        </li>
        <li>
          <strong>Oferta e chamada:</strong> o concorrente fala de preço, de prazo, de garantia? Leva para o WhatsApp, para
          o site ou para um formulário?
        </li>
        <li>
          <strong>Quantidade de variações:</strong> várias versões do mesmo anúncio costumam indicar que a empresa está
          testando criativos.
        </li>
        <li>
          <strong>O que ninguém está dizendo:</strong> muitas vezes a melhor oportunidade é o argumento que nenhum
          concorrente usa.
        </li>
      </ul>
      <p>
        Uma regra que sigo: inspiração sim, cópia não. Copiar o criativo de outra marca pode gerar problema de direito
        autoral e, na prática, deixa o seu anúncio igual ao de todo mundo.
      </p>

      <h2>Dá para usar a biblioteca para conferir a própria conta?</h2>
      <p>
        Sim, e pouca gente faz isso. Pesquise o nome da sua Página e confira se os anúncios que deveriam estar ativos
        aparecem lá, se não sobrou campanha antiga rodando e se o texto está como você aprovou. Se você contratou alguém
        para anunciar, é um jeito simples de ver o que está no ar sem precisar entrar no Gerenciador.
      </p>
      <p>
        A pesquisa de concorrentes é o primeiro passo do planejamento que faço antes de qualquer campanha. Para dar uma
        referência real, no Meta Ads de um e-commerce de temperos que gerenciei foram R$ 2.674 investidos e R$ 8.530 em
        vendas, com 42 compras. Se quiser ajuda para transformar essa pesquisa em campanha, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>. E, se ainda está decidindo a
        plataforma, leia <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "biblioteca-de-anuncios-meta",
  title: "Biblioteca de Anúncios da Meta: como ver os anúncios dos concorrentes",
  seoTitle: "Biblioteca de Anúncios da Meta: como pesquisar concorrentes",
  description:
    "Como usar a Biblioteca de Anúncios da Meta para ver os anúncios ativos dos concorrentes no Facebook e no Instagram, o que ela mostra e o que observar antes de anunciar.",
  keyword: "biblioteca de anúncios meta",
  category: "Tráfego pago",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "A Biblioteca de Anúncios da Meta é uma ferramenta gratuita e aberta que mostra todos os anúncios ativos no Facebook, Instagram e demais tecnologias da Meta. Qualquer pessoa pode pesquisar por nome, Página ou palavra-chave e ver o criativo e o texto dos anúncios de um concorrente. Para anúncios comuns ela não mostra gasto nem resultados: isso só aparece em anúncios sobre temas sociais, eleições ou política.",
  faq: [
    {
      question: "Preciso de conta no Facebook para usar a Biblioteca de Anúncios?",
      answer:
        "Não. Segundo a Meta, qualquer pessoa pode ver e pesquisar a biblioteca. A conta só é necessária para baixar pesquisas e para ver criativos de anúncios com conteúdo impróprio para menores.",
    },
    {
      question: "Consigo ver quanto o concorrente gasta em anúncios?",
      answer:
        "Não para anúncios comuns no Brasil. A Meta mostra faixas de gasto e de impressões apenas para anúncios sobre temas sociais, eleições ou política.",
    },
    {
      question: "Anúncios antigos ficam na biblioteca?",
      answer:
        "Anúncios comuns aparecem enquanto estão ativos. Anúncios sobre temas sociais, eleições ou política ficam armazenados por sete anos, e anúncios exibidos no Reino Unido e na União Europeia ficam arquivados por um ano após a última impressão.",
    },
  ],
  sources: [
    { title: "Sobre a Biblioteca de Anúncios da Meta", publisher: "Central de Ajuda da Meta para Empresas", url: HELP },
    { title: "Biblioteca de Anúncios", publisher: "Meta", url: LIBRARY },
  ],
  cta: "trafego",
  related: ["google-ads-ou-meta-ads", "anuncio-clique-para-whatsapp-meta-ads"],
  Content,
};
