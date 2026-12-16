import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CUSTOM_AUDIENCES = "https://www.facebook.com/business/help/744354708981227?locale=pt_BR";
const WEBSITE_AUDIENCE = "https://www.facebook.com/business/help/1474662202748341?locale=pt_BR";
const LOOKALIKE = "https://www.facebook.com/business/help/164749007013531?locale=pt_BR";

function Content() {
  return (
    <>
      <p>
        A maioria das pessoas que entra no seu site ou vê o seu perfil não compra na primeira vez. O remarketing serve
        para mostrar anúncios de novo justamente para essas pessoas, que já conhecem a empresa. No Meta Ads (Facebook e
        Instagram), isso é feito com os públicos personalizados. Neste guia eu explico os tipos de público, como criar o
        de visitantes do site e como usar o público semelhante para achar gente parecida com seus clientes.
      </p>

      <h2>O que é um público personalizado no Meta Ads?</h2>
      <p>
        Segundo a <Ext href={CUSTOM_AUDIENCES}>Central de Ajuda da Meta para Empresas</Ext>, o público personalizado
        permite criar públicos a partir das suas próprias fontes de dados ou do engajamento nas plataformas da Meta,
        para campanhas de redirecionamento (o remarketing), de novos clientes e outras formas de direcionamento. Cada
        conta de anúncios pode ter até 500 públicos personalizados.
      </p>

      <h2>Quais tipos de público dá para criar?</h2>
      <Table
        caption="Principais fontes de público personalizado (Central de Ajuda da Meta)"
        head={["Fonte", "Quem entra no público", "Bom para"]}
        rows={[
          ["Site", "Pessoas que visitaram o site, rastreadas pelo Pixel da Meta", "Quem viu um produto ou serviço e não chamou"],
          ["Lista de clientes", "Contatos de uma lista de e-mails ou telefones que você envia", "Vender de novo para quem já comprou"],
          ["Catálogo", "Pessoas que interagiram com itens do catálogo de produtos", "Loja virtual"],
          ["Conta do Instagram", "Quem interagiu com seu perfil profissional", "Negócios que vendem pelo Instagram"],
          ["Página do Facebook", "Quem interagiu com a sua Página", "Empresas com Página ativa"],
          ["Vídeo", "Quem assistiu aos seus vídeos nas plataformas da Meta", "Aquecer público com conteúdo"],
          ["Formulário de lead", "Quem abriu ou enviou um formulário dos seus anúncios", "Recuperar quem desistiu no meio"],
          ["Atividade offline", "Compras na loja física ou outras interações fora da internet", "Quem tem loja física"],
        ]}
      />
      <p>
        A Meta também permite criar um público de lista de clientes só para exclusão, usado para tirar pessoas do
        anúncio, por exemplo quem já comprou um produto que não faz sentido oferecer de novo.
      </p>

      <h2>Como criar o público de visitantes do site?</h2>
      <p>
        Pela <Ext href={WEBSITE_AUDIENCE}>página oficial de criação</Ext>, o primeiro passo é conferir se o Pixel da
        Meta está ativo. Depois:
      </p>
      <ol>
        <li>No Gerenciador de Anúncios, abra Públicos, clique em Criar público e escolha Público personalizado.</li>
        <li>Selecione Site como fonte e escolha o seu pixel.</li>
        <li>
          Escolha os eventos, como todos os visitantes ou quem visitou páginas específicas (por exemplo, a página de um
          serviço ou o carrinho).
        </li>
        <li>Defina a retenção, ou seja, por quantos dias a pessoa fica no público.</li>
        <li>Se quiser, inclua ou exclua pessoas com outras regras (até 5 por público), dê um nome e crie.</li>
      </ol>
      <Note title="O público começa vazio">
        <p>
          A Meta avisa que o público do site começa a ser preenchido a partir do momento em que é criado. Por isso,
          crie os públicos logo que instalar o pixel, mesmo antes de anunciar. E espere o status “Pronto” antes de usar.
        </p>
      </Note>
      <p>
        Se o seu site ainda não tem o pixel, o guia sobre{" "}
        <Link href="/blog/pixel-do-meta-e-api-de-conversoes">Pixel do Meta e API de Conversões</Link> mostra por que
        vale instalar os dois.
      </p>

      <h2>E o público semelhante, como funciona?</h2>
      <p>
        O <Ext href={LOOKALIKE}>público semelhante</Ext> usa um público de origem (por exemplo, a lista dos seus
        clientes) para encontrar novas pessoas com características parecidas, como dados demográficos, interesses e
        comportamentos. Você escolhe uma porcentagem: quanto menor, mais parecido com a origem; quanto maior, mais amplo
        o público. A própria Meta lembra que a qualidade da origem importa: uma lista dos melhores clientes tende a
        funcionar melhor do que todos os clientes misturados.
      </p>
      <p>
        Um cuidado: segundo a mesma página, públicos semelhantes são limitados ou indisponíveis para alguns anúncios de
        produtos financeiros, emprego e moradia.
      </p>

      <h2>Como eu monto o remarketing de uma pequena empresa?</h2>
      <ul>
        <li>
          <strong>Visitantes recentes do site</strong> com anúncio direto, convidando a chamar no WhatsApp ou finalizar
          a compra.
        </li>
        <li>
          <strong>Quem interagiu com o Instagram</strong> com prova social: depoimentos, antes e depois, avaliações.
        </li>
        <li>
          <strong>Exclusão de quem já comprou</strong>, para não gastar verba com cliente que acabou de fechar.
        </li>
        <li>
          <strong>Público semelhante dos melhores clientes</strong> em uma campanha separada, para buscar gente nova.
        </li>
      </ul>
      <p>
        Em um e-commerce de temperos que atendi pelo Meta Ads, foram R$ 2.674 investidos e R$ 8.530 em vendas, com 42
        compras. Separar quem já conhecia a loja de quem estava vendo a marca pela primeira vez fez parte dessa
        estrutura. Para começar, eu recomendo uma verba de R$ 20 a R$ 30 por dia. Se quiser que eu monte isso para você,
        conheça a <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "remarketing-publico-personalizado-meta-ads",
  title: "Remarketing no Meta Ads: como usar públicos personalizados e semelhantes",
  seoTitle: "Remarketing no Meta Ads com público personalizado",
  description:
    "Como fazer remarketing no Facebook e Instagram com públicos personalizados: tipos de público, como criar o de visitantes do site e como usar o público semelhante.",
  keyword: "remarketing meta ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 6,
  answer:
    "Remarketing no Meta Ads é anunciar de novo para quem já teve contato com a empresa, usando públicos personalizados: visitantes do site (via Pixel da Meta), lista de clientes, quem interagiu com o Instagram, a Página, vídeos ou formulários. Com um público de origem bom, como a lista dos melhores clientes, dá para criar um público semelhante e alcançar pessoas parecidas que ainda não conhecem a marca.",
  faq: [
    {
      question: "Preciso do pixel para fazer remarketing?",
      answer:
        "Para o público de visitantes do site, sim: a Meta pede que o Pixel da Meta esteja ativo. Já os públicos de Instagram, Página, vídeo e formulário usam o engajamento dentro das plataformas da Meta.",
    },
    {
      question: "O público do site pega quem visitou antes de eu criar?",
      answer:
        "Não. Segundo a Meta, o público do site começa a ser preenchido a partir do momento em que é criado.",
    },
    {
      question: "Quantos públicos personalizados posso ter?",
      answer: "Até 500 públicos personalizados por conta de anúncios, segundo a Central de Ajuda da Meta.",
    },
    {
      question: "Qual porcentagem usar no público semelhante?",
      answer:
        "Porcentagens menores são mais parecidas com a origem; maiores alcançam mais gente. A escolha depende da meta, e a qualidade do público de origem pesa tanto quanto a porcentagem.",
    },
  ],
  sources: [
    { title: "Sobre públicos personalizados", publisher: "Central de Ajuda da Meta para Empresas", url: CUSTOM_AUDIENCES },
    {
      title: "Como criar um público personalizado de site no Gerenciador de Anúncios da Meta",
      publisher: "Central de Ajuda da Meta para Empresas",
      url: WEBSITE_AUDIENCE,
    },
    { title: "Sobre os públicos semelhantes", publisher: "Central de Ajuda da Meta para Empresas", url: LOOKALIKE },
  ],
  cta: "trafego",
  related: ["pixel-do-meta-e-api-de-conversoes", "anuncio-clique-para-whatsapp-meta-ads"],
  Content,
};
