import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PRICING = "https://developers.facebook.com/docs/whatsapp/pricing";
const RATES = "https://business.whatsapp.com/products/platform-pricing";

function Content() {
  return (
    <>
      <p>
        Quando a empresa cresce, o WhatsApp Business do celular começa a apertar: vários atendentes, integração com o
        sistema de pedidos, aviso automático de entrega, robô de atendimento. Tudo isso pede a API oficial do WhatsApp,
        a WhatsApp Business Platform. E a primeira pergunta é sempre a mesma: quanto custa? Neste guia eu explico como a
        Meta cobra hoje, o que é grátis e como estimar a sua conta.
      </p>

      <h2>Como a API oficial do WhatsApp é cobrada?</h2>
      <p>
        Segundo a <Ext href={PRICING}>documentação oficial de preços da Meta</Ext>, desde 1º de julho de 2025 a cobrança
        é por mensagem entregue (antes era por conversa). O preço depende de dois fatores: a categoria da mensagem e o
        país do número de quem recebe. Mensagens que o cliente manda para a empresa não são cobradas.
      </p>
      <Table
        caption="Categorias de mensagem na API oficial do WhatsApp"
        head={["Categoria", "Para que serve", "Como é cobrada"]}
        rows={[
          ["Marketing", "Ofertas, lançamentos, recuperação de carrinho", "Por mensagem entregue, em qualquer momento"],
          ["Utilidade", "Confirmação de pedido, aviso de entrega, lembrete", "Grátis dentro da janela de 24h; fora dela, paga"],
          ["Autenticação", "Códigos de verificação", "Por mensagem entregue"],
          ["Serviço", "Respostas livres dentro da janela de 24h", "1.000 grátis por mês por número; acima disso, paga"],
          ["Meta Business Agent", "Agente de IA da Meta respondendo pela empresa", "Por uso (tokens), sem franquia grátis"],
        ]}
      />

      <h2>O que é a janela de 24 horas?</h2>
      <p>
        A documentação explica que a janela de atendimento abre quando o cliente manda mensagem ou liga para a empresa, e
        cada nova mensagem dele reinicia o prazo de 24 horas. Dentro da janela, a empresa pode responder com texto livre,
        imagem e outros formatos. Fora dela, só pode enviar modelos de mensagem aprovados, e apenas para quem aceitou
        receber.
      </p>
      <p>
        Desde 1º de outubro de 2026, as mensagens de serviço voltaram a ser cobradas, mas cada número tem uma franquia de
        1.000 mensagens de serviço por mês, que não acumula. A Meta avisa que, sem forma de pagamento cadastrada, as
        mensagens de serviço acima da franquia não são entregues.
      </p>
      <Note title="Anúncio de clique para o WhatsApp dá desconto">
        <p>
          Quando o cliente chega por um{" "}
          <Link href="/blog/anuncio-clique-para-whatsapp-meta-ads">anúncio de clique para o WhatsApp</Link> no celular e
          a empresa responde dentro da janela, abre-se uma janela gratuita de até 7 dias em que marketing, utilidade,
          autenticação e serviço não são cobrados. Isso não vale para quem chega pelo WhatsApp do computador.
        </p>
      </Note>

      <h2>Quanto custa por mensagem no Brasil?</h2>
      <p>
        O Brasil tem tabela própria e, segundo a Meta, a cobrança em reais começou em 1º de julho de 2026 para contas
        novas, de forma gradual. Os valores por categoria ficam na{" "}
        <Ext href={RATES}>tabela oficial de preços da plataforma</Ext>, e a Meta só altera tarifas em 1º de janeiro, abril,
        julho ou outubro; há uma tabela nova prevista para 1º de janeiro de 2027. Por isso eu não coloco valores fixos
        aqui: consulte a tabela na data em que for fazer a conta.
      </p>

      <h2>Como estimar a conta da minha empresa?</h2>
      <ol>
        <li>Conte quantas mensagens de marketing você pretende mandar por mês (campanhas, recuperação de carrinho).</li>
        <li>Conte as mensagens de utilidade que saem fora da janela de 24h, como aviso de entrega dias depois da compra.</li>
        <li>Estime as respostas de atendimento: se passar de 1.000 por mês no mesmo número, o excedente é cobrado.</li>
        <li>Multiplique cada quantidade pela tarifa do Brasil da categoria na tabela oficial.</li>
        <li>Some o custo do sistema que vai usar a API (plataforma de atendimento, CRM ou sistema próprio).</li>
      </ol>

      <h2>Vale a pena sair do WhatsApp Business do celular?</h2>
      <p>
        Se uma pessoa dá conta do atendimento, o aplicativo gratuito com{" "}
        <Link href="/blog/mensagens-automaticas-whatsapp-business">mensagens automáticas</Link> e{" "}
        <Link href="/blog/catalogo-whatsapp-business">catálogo</Link> costuma bastar. A API passa a valer quando há vários
        atendentes, volume alto ou necessidade de integrar o WhatsApp ao sistema de pedidos, de agenda ou de
        estoque. Se esse é o seu momento, conheça os{" "}
        <Link href="/">sistemas sob medida da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "api-oficial-do-whatsapp-preco",
  title: "API oficial do WhatsApp: como a Meta cobra, o que é grátis e como calcular o custo",
  seoTitle: "API oficial do WhatsApp: preço e como é cobrada",
  description:
    "Como funciona o preço da API oficial do WhatsApp (WhatsApp Business Platform): cobrança por mensagem, categorias, janela de 24h, franquia grátis e como estimar.",
  keyword: "API oficial do WhatsApp preço",
  category: "Sistemas",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingMinutes: 6,
  answer:
    "A API oficial do WhatsApp cobra por mensagem entregue, conforme a categoria (marketing, utilidade, autenticação, serviço) e o país de quem recebe. Mensagens de utilidade dentro da janela de 24h são grátis, cada número tem 1.000 mensagens de serviço grátis por mês desde outubro de 2026, e quem chega por anúncio de clique para o WhatsApp no celular abre uma janela gratuita de até 7 dias.",
  faq: [
    {
      question: "A API do WhatsApp é gratuita?",
      answer:
        "Não totalmente. Mensagens recebidas não são cobradas e há gratuidades, como utilidade dentro da janela de 24h e 1.000 mensagens de serviço por mês, mas marketing e autenticação são pagas por mensagem entregue.",
    },
    {
      question: "A Meta cobra em reais?",
      answer:
        "Segundo a documentação da Meta, a cobrança em reais para o Brasil começou em 1º de julho de 2026, com acesso gradual para contas novas.",
    },
    {
      question: "Posso mandar mensagem para qualquer cliente pela API?",
      answer:
        "Não. Fora da janela de 24h só é possível enviar modelos aprovados, e apenas para pessoas que aceitaram receber mensagens da empresa.",
    },
    {
      question: "Preciso de um sistema para usar a API?",
      answer:
        "Sim. A API não tem tela própria de conversa: ela é usada por uma plataforma de atendimento, um CRM ou um sistema desenvolvido para a empresa.",
    },
  ],
  sources: [
    { title: "Pricing on the WhatsApp Business Platform", publisher: "Meta for Developers", url: PRICING },
  ],
  cta: "site",
  related: ["atendimento-com-ia-no-whatsapp", "anuncio-clique-para-whatsapp-meta-ads", "mensagens-automaticas-whatsapp-business"],
  Content,
};
