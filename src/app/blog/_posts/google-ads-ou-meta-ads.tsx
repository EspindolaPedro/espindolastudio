import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GOOGLE_CAMPAIGNS = "https://support.google.com/google-ads/answer/2567043?hl=pt-BR";
const TIC_EMPRESAS = "https://cetic.br/media/analises/TIC-Empresas-2025-lancamento.pdf";

function Content() {
  return (
    <>
      <p>
        Google Ads e Meta Ads não competem entre si: eles alcançam o cliente em momentos diferentes. A escolha certa
        depende de uma pergunta simples: <strong>as pessoas já procuram o que você vende?</strong> Abaixo eu explico a
        diferença, mostro como decido o canal para cada cliente da Espindola Studio e quando faz sentido usar os dois.
      </p>

      <h2>Qual é a diferença entre Google Ads e Meta Ads?</h2>
      <p>
        No Google, o anúncio aparece para quem <strong>está buscando</strong>. Segundo a{" "}
        <Ext href={GOOGLE_CAMPAIGNS}>Ajuda do Google Ads</Ext>, as campanhas de pesquisa são anúncios de texto nos
        resultados da busca que alcançam as pessoas enquanto elas pesquisam os produtos e serviços que você oferece.
      </p>
      <p>
        No Meta Ads (Instagram e Facebook), o anúncio aparece para quem <strong>não está procurando agora</strong>, mas
        tem o perfil de quem compra. É o anúncio no meio do feed, dos stories e dos reels. Ele cria a vontade de
        comprar, em vez de responder a uma busca.
      </p>
      <Table
        head={["", "Google Ads", "Meta Ads"]}
        rows={[
          ["Momento do cliente", "Já está procurando a solução", "Ainda não está procurando"],
          ["Onde aparece", "Pesquisa do Google, YouTube, sites parceiros", "Instagram, Facebook, Messenger"],
          ["Ponto forte", "Captar demanda que já existe", "Criar demanda e mostrar o produto"],
          ["O que mais pesa", "Palavras-chave e página de destino", "Criativo (imagem ou vídeo) e oferta"],
          ["Bom para", "Serviços urgentes e buscados", "Produtos visuais e lançamentos"],
        ]}
      />

      <h2>Quando o Google Ads é a melhor escolha?</h2>
      <p>Prefiro começar pelo Google quando o cliente já digita o que precisa. Exemplos:</p>
      <ul>
        <li>Serviços urgentes: desentupidora, chaveiro, guincho, assistência técnica.</li>
        <li>Serviços que a pessoa compara antes de fechar: advogado, contador, clínica, dentista.</li>
        <li>Buscas com cidade: “dentista em Campo Grande”, “conserto de celular perto de mim”.</li>
        <li>Lojas virtuais com produtos que as pessoas procuram pelo nome ou pelo modelo.</li>
      </ul>
      <p>
        A vantagem é que a intenção já existe. O desafio é que a página de destino precisa responder rápido o que a
        pessoa buscou; anúncio bom levando para um site lento ou confuso desperdiça o clique.
      </p>

      <h2>Quando o Meta Ads funciona melhor?</h2>
      <ul>
        <li>Produtos visuais: moda, decoração, comida, estética, cosméticos.</li>
        <li>Ofertas que as pessoas não sabem que existem (um serviço novo, um produto diferente).</li>
        <li>Negócios que vendem pela conversa: o anúncio abre o WhatsApp e o atendimento fecha a venda.</li>
        <li>Remarketing: mostrar de novo o produto para quem visitou a loja e não comprou.</li>
      </ul>
      <p>
        O WhatsApp pesa muito aqui. Na pesquisa{" "}
        <Ext href={TIC_EMPRESAS}>TIC Empresas 2025, do Cetic.br</Ext>, 80% das empresas brasileiras que venderam pela
        internet usaram mensagens de WhatsApp ou chat como canal de venda, contra 32% que venderam pelo próprio site.
        Para muitos negócios locais, o caminho anúncio no Instagram → conversa no WhatsApp é o mais natural.
      </p>

      <h2>Como eu decido o canal para cada cliente?</h2>
      <p>Antes de qualquer campanha, respondo quatro perguntas com o dono do negócio:</p>
      <ol>
        <li>
          <strong>Existe busca?</strong> Se as pessoas pesquisam o serviço no Google, começo por lá.
        </li>
        <li>
          <strong>O produto vende pela imagem?</strong> Se uma foto ou um vídeo curto já desperta desejo, o Meta tende a
          trazer mais volume.
        </li>
        <li>
          <strong>Onde a venda fecha?</strong> No site, no WhatsApp ou na loja física. Isso define o objetivo da
          campanha e o que vamos medir.
        </li>
        <li>
          <strong>Qual é a verba?</strong> Com verba pequena, concentro tudo em um canal. Dividir pouco dinheiro em dois
          lugares atrasa o aprendizado dos dois.
        </li>
      </ol>
      <Note title="Dois resultados reais, um em cada plataforma">
        <p>
          Num e-commerce de camisas personalizadas, o Google Ads gerou € 15,1 mil em vendas com € 3,04 mil investidos
          (88 conversões): as pessoas já buscavam o produto. Num e-commerce de temperos, o Meta Ads gerou R$ 8.530 em
          vendas com R$ 2.674 investidos (42 compras): o produto vende pela imagem e pela oferta. Os prints estão na
          página de <Link href="/trafego-pago">gestão de tráfego pago</Link>.
        </p>
      </Note>

      <h2>Vale a pena anunciar nos dois ao mesmo tempo?</h2>
      <p>
        Sim, quando o primeiro canal já está dando lucro e há verba para o segundo. Os dois se completam: o Meta faz a
        pessoa conhecer a marca, e o Google captura essa pessoa quando ela pesquisa depois. O remarketing também
        funciona entre os canais.
      </p>
      <p>
        O que não recomendo é começar pelos dois com uma verba que mal sustenta um. Se você ainda está definindo quanto
        investir, leia <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago por mês</Link>.
      </p>

      <h2>Quais erros fazem o anúncio não dar resultado em nenhum dos dois?</h2>
      <ul>
        <li>
          <strong>Não medir a conversão.</strong> Sem Pixel do Meta ou conversões do Google configuradas, as
          plataformas otimizam para cliques, não para clientes.
        </li>
        <li>
          <strong>Levar o clique para a página errada.</strong> Anúncio de um produto abrindo a página inicial obriga o
          cliente a procurar de novo.
        </li>
        <li>
          <strong>Demorar para responder.</strong> Lead de anúncio esfria rápido.
        </li>
        <li>
          <strong>Trocar tudo toda semana.</strong> Mudanças constantes impedem a campanha de acumular dados.
        </li>
      </ul>
    </>
  );
}

export const post: Post = {
  slug: "google-ads-ou-meta-ads",
  title: "Google Ads ou Meta Ads: qual escolher para a sua empresa?",
  seoTitle: "Google Ads ou Meta Ads: qual escolher? (2026)",
  description:
    "A diferença entre anunciar no Google e no Instagram/Facebook, quando cada um funciona melhor, como escolher o canal certo para o seu negócio e quando usar os dois.",
  keyword: "google ads ou facebook ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  readingMinutes: 6,
  answer:
    "Use Google Ads quando as pessoas já pesquisam o que você vende (serviços urgentes, buscas com cidade, produtos procurados pelo nome). Use Meta Ads quando o produto vende pela imagem ou quando o cliente ainda não sabe que precisa dele, principalmente se a venda fecha no WhatsApp. Com verba pequena, comece por um canal só.",
  faq: [
    {
      question: "Google Ads ou Facebook Ads: qual é mais barato?",
      answer:
        "Não há um mais barato para todo negócio. O custo depende da concorrência no seu mercado e de quanto cada clique ou contato vira venda. O que importa é o custo por cliente, não o custo por clique.",
    },
    {
      question: "Qual é melhor para negócio local?",
      answer:
        "Se as pessoas pesquisam o serviço com o nome da cidade, o Google Ads costuma trazer contatos mais prontos para comprar. Se o negócio vende pela imagem ou pela conversa no WhatsApp, o Meta Ads costuma trazer mais volume.",
    },
    {
      question: "Posso anunciar no Google e no Instagram ao mesmo tempo?",
      answer:
        "Pode, e os dois se completam. Mas com verba pequena é melhor provar um canal primeiro e só depois expandir, para não dividir o pouco dinheiro e atrasar o aprendizado das campanhas.",
    },
  ],
  sources: [
    {
      title: "Escolher o tipo certo de campanha",
      publisher: "Google Ads, Central de Ajuda",
      url: GOOGLE_CAMPAIGNS,
    },
    {
      title: "TIC Empresas 2025: principais resultados",
      publisher: "Cetic.br | NIC.br",
      url: TIC_EMPRESAS,
      date: "15/06/2026",
    },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "atendimento-com-ia-no-whatsapp"],
  Content,
};
