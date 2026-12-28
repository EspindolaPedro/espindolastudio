import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FORMULARIO = "https://support.google.com/google-ads/answer/9423234?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        No Google Ads, a pessoa pode deixar nome e telefone sem sair do anúncio. Parece perfeito para quem não tem site ou
        tem um site lento. Mas o formulário de lead tem requisitos, e o contato que chega por ele esfria rápido se ninguém
        responder. Veja quando usar.
      </p>

      <h2>O que é o formulário de lead do Google Ads?</h2>
      <p>
        É um recurso que abre um formulário no próprio anúncio. Segundo a{" "}
        <Ext href={FORMULARIO}>Central de Ajuda do Google Ads</Ext>, ele pode ser usado em campanhas de pesquisa e
        Performance Max, e a pessoa envia dados como e-mail ou telefone para mostrar interesse no seu serviço.
      </p>

      <h2>O que é preciso para usar?</h2>
      <ul>
        <li>Conta com bom histórico de cumprimento das políticas do Google Ads.</li>
        <li>Negócio em categoria permitida. Categorias sensíveis ficam de fora.</li>
        <li>
          Link para uma <Link href="/blog/politica-de-privacidade-site-lgpd">política de privacidade</Link>, que aparece no
          fim do formulário.
        </li>
        <li>Estratégia de lances focada em conversões.</li>
        <li>A conversão de formulário de lead do Google incluída nas metas da campanha.</li>
      </ul>
      <Note title="Um formato tem exigência maior">
        <p>
          Para abrir o formulário direto no clique do título, na pesquisa, ou para usar em campanha de display, o Google pede
          mais: gasto acima de US$ 1.000 na conta, situação regular e{" "}
          <Link href="/blog/verificacao-do-anunciante-google-ads">verificação do anunciante</Link> concluída.
        </p>
      </Note>

      <h2>Formulário no anúncio ou página no site?</h2>
      <p>A comparação abaixo é uma análise nossa, para ajudar na decisão:</p>
      <Table
        caption="Quando cada opção costuma fazer mais sentido"
        head={["Situação", "Formulário de lead", "Página no site"]}
        rows={[
          ["Serviço simples, com orçamento rápido", "Boa opção para começar", "Também funciona"],
          ["Serviço caro ou que exige confiança", "Pouco espaço para explicar", "Melhor: mostra provas, fotos e dúvidas"],
          ["Site lento ou ruim no celular", "Evita perder a pessoa no carregamento", "Corrija o site antes"],
          ["Equipe que demora a responder", "Arriscado: o contato esfria", "O botão de WhatsApp pode ajudar"],
        ]}
      />

      <h2>Para onde vão os contatos?</h2>
      <p>Aqui mora o erro que mais custa caro: anunciar e esquecer de buscar os contatos. O Google oferece estes caminhos:</p>
      <ul>
        <li>
          <strong>E-mail:</strong> você recebe um aviso a cada contato. É o mais simples para empresa pequena.
        </li>
        <li>
          <strong>Planilha CSV:</strong> download manual, só com os contatos dos últimos 30 dias.
        </li>
        <li>
          <strong>Integração com CRM:</strong> por webhook, Zapier ou API do Google Ads.
        </li>
      </ul>
      <p>
        O Google Ads guarda os contatos por 60 dias. Depois disso, quem não salvou perdeu. Se você já tem um sistema de
        atendimento, vale ligar o webhook nele para o contato cair direto na fila da equipe.
      </p>

      <h2>Como receber contatos melhores?</h2>
      <ol>
        <li>Escreva no formulário o que você faz e a região que atende, para afastar quem não é cliente.</li>
        <li>Pergunte algo que ajude a qualificar, como o tipo de serviço ou o prazo.</li>
        <li>Avalie ligar a verificação por senha única, que o Google oferece para melhorar a qualidade.</li>
        <li>Combine com a equipe quem responde e em quanto tempo.</li>
        <li>Toda semana, anote quantos contatos viraram orçamento e quantos viraram venda.</li>
      </ol>
      <p>
        Sem esse último passo, você só sabe quanto custou o contato, e não se ele deu lucro. É esse acompanhamento que
        fazemos na <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "formulario-de-lead-google-ads",
  title: "Formulário de lead no Google Ads: como captar contatos sem depender do site",
  seoTitle: "Formulário de lead no Google Ads: como usar",
  description:
    "Veja como funciona o formulário de lead do Google Ads, os requisitos, onde os contatos ficam salvos e quando uma página no site é melhor.",
  keyword: "formulário de lead Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "O formulário de lead do Google Ads permite que a pessoa envie telefone ou e-mail dentro do próprio anúncio, em campanhas de pesquisa e Performance Max. É preciso ter política de privacidade, lances focados em conversão e boa situação na conta. O Google guarda os contatos por 60 dias, então ative o aviso por e-mail ou ligue o formulário ao seu sistema.",
  faq: [
    {
      question: "Dá para usar formulário de lead sem ter site?",
      answer:
        "O contato é enviado no próprio anúncio, mas você precisa informar o link de uma política de privacidade. Na prática, ter pelo menos uma página publicada no seu domínio ajuda.",
    },
    {
      question: "Por quanto tempo o Google guarda os contatos?",
      answer:
        "Por 60 dias, segundo a Central de Ajuda. O download em CSV traz só os últimos 30 dias, então salve com frequência.",
    },
    {
      question: "O formulário funciona em campanha de pesquisa?",
      answer:
        "Sim, em campanhas de pesquisa e Performance Max. A campanha precisa usar lances focados em conversões e incluir a conversão de formulário de lead do Google.",
    },
  ],
  sources: [{ title: "Sobre os recursos de formulário de lead", publisher: "Google Ads", url: FORMULARIO }],
  cta: "trafego",
  related: ["conversoes-otimizadas-google-ads", "sitelinks-e-recursos-google-ads", "recurso-de-ligacao-google-ads"],
  Content,
};
