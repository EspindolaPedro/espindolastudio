import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PAISES = "https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country";
const CAMPANHAS = "https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads";
const ANUNCIOS = "https://help.openai.com/en/articles/20001212-creating-ads-in-ads-manager";
const POLITICA = "https://openai.com/policies/ad-policies/";
const USUARIOS = "https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt";
const COBRANCA = "https://help.openai.com/en/articles/20001216-billing-and-payments-for-chatgpt-ads";
const FAQ_ADS = "https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers";

function Content() {
  return (
    <>
      <p>
        O ChatGPT agora vende anúncio, e empresa brasileira já pode criar conta sozinha. Só que a plataforma é nova, tem regras
        próprias e recusa coisas que o Meta Ads aceita, como mandar o cliente direto para o Instagram ou para uma conversa.
      </p>

      <h2>Já dá para anunciar no ChatGPT no Brasil?</h2>
      <p>
        Sim. O Brasil está na <Ext href={PAISES}>lista de países com acesso direto</Ext> ao Ads Manager, o painel de anúncios da
        OpenAI. A empresa anunciante precisa estar sediada em um país da lista. O cadastro é feito em ads.openai.com.
      </p>
      <p>
        O serviço ainda está em <Ext href={FAQ_ADS}>fase beta</Ext>. A própria OpenAI diz que não tem referências de desempenho
        por setor. Desconfie de quem promete resultado.
      </p>

      <h2>Quanto custa anunciar no ChatGPT?</h2>
      <p>
        O <Ext href={CAMPANHAS}>orçamento diário mínimo padrão</Ext> para contas em reais é de R$ 40. O valor é uma média. Em um
        dia, o gasto pode chegar ao dobro, mas na semana não passa de sete vezes o orçamento.
      </p>
      <Table
        caption="O que esperar com o mínimo de R$ 40 por dia"
        head={["Período", "Gasto máximo"]}
        rows={[
          ["Um dia", "R$ 80"],
          ["Uma semana (domingo a sábado)", "R$ 280"],
        ]}
      />
      <p>Você escolhe um objetivo, e ele define a forma de cobrança:</p>
      <ul>
        <li>
          <strong>Visualizações:</strong> paga a cada mil exibições.
        </li>
        <li>
          <strong>Cliques:</strong> paga por clique válido.
        </li>
        <li>
          <strong>Conversões:</strong> o sistema busca quem tende a converter, mas a cobrança continua sendo por clique ou por
          exibição.
        </li>
      </ul>
      <p>
        O <Ext href={COBRANCA}>pagamento é no cartão, depois da veiculação</Ext>, quando a conta atinge um limite definido pela
        OpenAI ou no fim do mês.
      </p>

      <h2>Quem vê os anúncios?</h2>
      <p>
        Usuários dos planos <Ext href={USUARIOS}>Free e Go</Ext>. Quem assina Plus, Pro ou os planos para empresas não vê, e
        contas identificadas como de menores de 18 anos também não. A liberação é gradual. O anúncio aparece separado e
        identificado, e a OpenAI afirma que ele não influencia a resposta do ChatGPT.
      </p>
      <Note title="Anúncio e resposta são coisas diferentes">
        <p>
          Pagar não faz o ChatGPT recomendar a sua empresa. Para isso, o caminho é outro: veja{" "}
          <Link href="/blog/como-aparecer-no-chatgpt">como aparecer no ChatGPT</Link>.
        </p>
      </Note>

      <h2>O que não pode?</h2>
      <p>
        A <Ext href={POLITICA}>política de anúncios</Ext> é mais restrita que a de outras plataformas. Confira antes de criar a
        conta:
      </p>
      <Table
        head={["Situação", "Regra atual"]}
        rows={[
          ["Link para o Instagram", "Proibido, inclusive com redirecionamento"],
          ["Link direto para conversa ou grupo de mensagens", "Proibido. O site pode ter botão de contato por mensagem"],
          ["Saúde, serviços financeiros e jurídicos", "Só com aprovação prévia da OpenAI"],
          ["Vagas de emprego e imóveis específicos", "Proibido anunciar a vaga ou o imóvel"],
          ["Bebida alcoólica, cigarro, apostas e política", "Proibido"],
        ]}
      />
      <p>
        Na prática, quem só tem Instagram precisa de um site antes. A OpenAI pede uma{" "}
        <Ext href={ANUNCIOS}>página que identifique a empresa e o que ela oferece</Ext>, de preferência a do produto anunciado,
        e não a página inicial.
      </p>

      <h2>Dá para anunciar só na minha cidade?</h2>
      <p>
        Depende. A OpenAI informa que estados, cidades e códigos postais podem ser usados onde houver suporte, e que isso varia
        por país. Pesquise a sua cidade ao montar a campanha. Se ela não aparecer, um negócio local pagaria para ser visto longe
        demais. Contas novas também podem ficar limitadas ao próprio país no começo.
      </p>

      <h2>Vale a pena para uma empresa pequena?</h2>
      <p>Nossa opinião, com o que existe hoje:</p>
      <ul>
        <li>
          <strong>Faz sentido testar</strong> se você vende para o Brasil todo, já tem site com medição e já anuncia com
          resultado em outro lugar.
        </li>
        <li>
          <strong>Melhor esperar</strong> se a verba é a única que você tem. Comece por{" "}
          <Link href="/blog/google-ads-ou-meta-ads">Google Ads ou Meta Ads</Link>, que têm mais histórico.
        </li>
      </ul>
      <p>
        Se for testar, use objetivo de cliques, marque os links com{" "}
        <Link href="/blog/parametros-utm-nos-anuncios">parâmetros UTM</Link> e defina antes quanto aceita gastar para aprender.
        Precisa de ajuda para decidir onde colocar a verba? Conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-anunciar-no-chatgpt",
  title: "Como anunciar no ChatGPT no Brasil: quanto custa, regras e para quem vale a pena",
  seoTitle: "Como anunciar no ChatGPT no Brasil e quanto custa",
  description:
    "Empresas do Brasil já podem anunciar no ChatGPT. Veja o orçamento mínimo de R$ 40 por dia, quem vê os anúncios, o que é proibido e quando testar.",
  keyword: "como anunciar no ChatGPT",
  category: "Tráfego pago",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 5,
  answer:
    "Empresas brasileiras podem criar conta no Ads Manager da OpenAI e anunciar no ChatGPT, com orçamento diário mínimo padrão de R$ 40. Os anúncios aparecem para usuários dos planos Free e Go. É preciso ter um site, porque a política proíbe levar o anúncio para o Instagram ou direto para uma conversa.",
  faq: [
    {
      question: "Posso anunciar no ChatGPT e mandar para o WhatsApp?",
      answer:
        "Não direto. A política proíbe que o anúncio leve direto a conversas e grupos de mensagens. O anúncio deve abrir um site da empresa, que pode ter um botão de contato por mensagem.",
    },
    {
      question: "Pagar anúncio faz o ChatGPT indicar a minha empresa?",
      answer: "Não. A OpenAI afirma que os anúncios não influenciam as respostas e aparecem separados e identificados.",
    },
    {
      question: "Clínica ou advogado pode anunciar?",
      answer:
        "Só com aprovação prévia. A política da OpenAI permite saúde, serviços financeiros e jurídicos de forma limitada.",
    },
    {
      question: "Qual é o orçamento mínimo?",
      answer:
        "O mínimo padrão é de R$ 40 por dia para contas em reais, conforme consultado em 31/12/2026. A campanha pode exigir mais, dependendo do lance.",
    },
  ],
  sources: [
    { title: "Ads Manager availability by country", publisher: "OpenAI", url: PAISES },
    { title: "Creating campaigns for ChatGPT Ads", publisher: "OpenAI", url: CAMPANHAS },
    { title: "Creating ads in Ads Manager", publisher: "OpenAI", url: ANUNCIOS },
    { title: "Ad policies", publisher: "OpenAI", url: POLITICA, date: "21/12/2026" },
    { title: "Ads and privacy controls in ChatGPT", publisher: "OpenAI", url: USUARIOS },
    { title: "Billing and payments for ChatGPT Ads", publisher: "OpenAI", url: COBRANCA },
    { title: "ChatGPT Ads FAQ for advertisers", publisher: "OpenAI", url: FAQ_ADS },
  ],
  cta: "trafego",
  related: ["como-aparecer-no-chatgpt", "google-ads-ou-meta-ads", "quanto-investir-em-trafego-pago"],
  Content,
};
