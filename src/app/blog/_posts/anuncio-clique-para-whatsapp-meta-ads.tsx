import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const META_CTWA = "https://www.facebook.com/business/help/447934475640650";
const META_BOAS_PRATICAS = "https://www.facebook.com/business/help/269324800441478";

function Content() {
  return (
    <>
      <p>
        Para muita empresa local, o WhatsApp é onde a venda realmente acontece. Por isso, uma das campanhas mais pedidas
        no Meta Ads é o anúncio que, em vez de levar para um site, abre uma conversa direto no WhatsApp da empresa. Neste
        guia eu explico como esse anúncio funciona, o que precisa estar pronto antes de criar e os erros que mais vejo
        derrubarem o resultado.
      </p>

      <h2>O que é um anúncio de clique para o WhatsApp?</h2>
      <p>
        Segundo a <Ext href={META_CTWA}>Central de Ajuda da Meta para Empresas</Ext>, os anúncios de clique para o
        WhatsApp direcionam as pessoas diretamente para conversas com a sua empresa no WhatsApp. A pessoa vê o anúncio no
        Facebook ou no Instagram, toca no botão e já cai na conversa, sem formulário e sem site no meio.
      </p>
      <p>
        É uma boa escolha quando o seu cliente precisa tirar dúvidas antes de comprar: orçamento de serviço, consulta,
        produto com variação de tamanho ou cor, pedido de delivery. Quando a compra é simples e o cliente decide sozinho,
        mandar para a <Link href="/loja-virtual">loja virtual</Link> costuma dar menos trabalho para a sua equipe.
      </p>

      <h2>O que precisa estar pronto antes de criar o anúncio?</h2>
      <p>
        A <Ext href={META_CTWA}>Meta lista dois pré-requisitos</Ext>:
      </p>
      <ol>
        <li>
          <strong>Conta comercial no WhatsApp:</strong> pelo app WhatsApp Business ou pela integração com a API do
          WhatsApp Business.
        </li>
        <li>
          <strong>Conexão com o Facebook:</strong> o número do WhatsApp precisa estar conectado à Página do Facebook da
          empresa (e você precisa ser administrador da Página) ou ao portfólio empresarial.
        </li>
      </ol>
      <p>
        Segundo as <Ext href={META_BOAS_PRATICAS}>boas práticas da Meta</Ext>, ao conectar a conta do WhatsApp
        Business, o número passa a aparecer como opção de contato na Página do Facebook ou no perfil do Instagram
        conectado, e as informações da empresa são sincronizadas.
      </p>

      <h2>Qual objetivo de campanha escolher?</h2>
      <p>
        A <Ext href={META_CTWA}>Meta informa</Ext> que dá para usar o clique para o WhatsApp com os objetivos de
        reconhecimento, tráfego, engajamento, leads e vendas, e que as etapas de criação mudam conforme o objetivo. Nas{" "}
        <Ext href={META_BOAS_PRATICAS}>boas práticas</Ext>, a recomendação é escolher entre engajamento, leads ou
        vendas, conforme o resultado que você quer.
      </p>
      <Table
        head={["Objetivo", "Quando faz sentido", "O que observar"]}
        rows={[
          ["Engajamento", "Você quer volume de conversas para começar e entender o público", "Custo por conversa iniciada e quantas viram orçamento"],
          ["Leads", "Você quer contatos mais qualificados, como pedidos de orçamento", "Quantas conversas viram cliente de verdade"],
          ["Vendas", "Você já mede compras (por exemplo, com pixel e API de Conversões)", "Custo por compra e retorno sobre o investimento"],
        ]}
      />
      <p>
        Uma observação importante da <Ext href={META_BOAS_PRATICAS}>própria Meta</Ext>: deixar a campanha rodar por sete
        dias ou mais para ter resultados estáveis e considerar as variações da semana. Mudar tudo no segundo dia é uma
        das formas mais comuns de desperdiçar verba.
      </p>

      <h2>Como aumentar as conversas que viram venda?</h2>
      <p>
        O anúncio só traz a pessoa até a conversa. O que acontece depois é responsabilidade da empresa. As recomendações
        da <Ext href={META_BOAS_PRATICAS}>Meta</Ext> que mais fazem diferença, na minha experiência:
      </p>
      <ul>
        <li>
          <strong>Mensagem de saudação:</strong> configure a saudação do app WhatsApp Business para a pessoa sentir que
          tem alguém disponível.
        </li>
        <li>
          <strong>Anúncio que deixa claro que abre um chat:</strong> a Meta sugere textos como “envie uma mensagem para
          saber mais” e botões como “Enviar mensagem” ou “Conversar agora”.
        </li>
        <li>
          <strong>Teste de criativos:</strong> combine vídeos e imagens, com mensagem curta e alinhada ao objetivo.
        </li>
        <li>
          <strong>Catálogo e respostas rápidas:</strong> o app WhatsApp Business permite mostrar produtos e serviços em
          um catálogo e automatizar respostas, o que ajuda quando o volume cresce.
        </li>
      </ul>
      <Note title="O erro que eu mais vejo">
        <p>
          Anúncio bom, conversa sem resposta. Se ninguém responde em poucos minutos, o cliente pergunta para o
          concorrente. Antes de ligar a campanha, defina quem responde, em qual horário e com qual roteiro. Se o volume
          for alto, vale considerar um <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>{" "}
          para a primeira resposta.
        </p>
      </Note>

      <h2>Quanto investir para começar?</h2>
      <p>
        Para a maioria das pequenas empresas, eu recomendo começar com R$ 20 a R$ 30 por dia e manter por pelo menos uma
        semana, como a Meta sugere, antes de avaliar. O cálculo completo está no guia{" "}
        <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>. E, se ainda estiver
        em dúvida entre plataformas, veja <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads</Link>.
      </p>
      <p>
        Se preferir que alguém configure e acompanhe a campanha, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "anuncio-clique-para-whatsapp-meta-ads",
  title: "Anúncio de clique para o WhatsApp no Meta Ads: como funciona e como configurar",
  seoTitle: "Anúncio para WhatsApp no Meta Ads: guia completo",
  description:
    "Como funciona o anúncio de clique para o WhatsApp no Facebook e Instagram, o que a Meta exige antes de criar, qual objetivo escolher e como transformar conversa em venda.",
  keyword: "anúncio para WhatsApp no Meta Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "O anúncio de clique para o WhatsApp leva quem vê o anúncio no Facebook ou no Instagram direto para uma conversa com a sua empresa. Para criar, a Meta exige uma conta do WhatsApp Business conectada à Página do Facebook ou ao portfólio empresarial. Escolha o objetivo de engajamento, leads ou vendas e deixe a campanha rodar pelo menos sete dias antes de avaliar.",
  faq: [
    {
      question: "Preciso do WhatsApp Business para anunciar no WhatsApp?",
      answer:
        "Sim. A Meta pede uma conta comercial, pelo app WhatsApp Business ou pela API do WhatsApp Business, conectada à Página do Facebook ou ao portfólio empresarial.",
    },
    {
      question: "Qual o melhor objetivo para anúncio de WhatsApp?",
      answer:
        "Depende do que você quer medir. Engajamento traz volume de conversas, leads foca em contatos qualificados e vendas exige que você já registre compras. A Meta recomenda escolher entre esses três.",
    },
    {
      question: "Em quanto tempo dá para avaliar o resultado?",
      answer:
        "A Meta recomenda deixar campanhas de clique para mensagem rodarem por sete dias ou mais para obter resultados estáveis e considerar as variações da semana.",
    },
  ],
  sources: [
    { title: "Como criar anúncios de clique para o WhatsApp no Gerenciador de Anúncios", publisher: "Central de Ajuda da Meta para Empresas", url: META_CTWA },
    { title: "Boas práticas para anúncios de clique para mensagem", publisher: "Central de Ajuda da Meta para Empresas", url: META_BOAS_PRATICAS },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "atendimento-com-ia-no-whatsapp"],
  Content,
};
