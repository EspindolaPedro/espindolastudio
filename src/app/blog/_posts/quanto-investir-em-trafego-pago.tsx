import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GOOGLE_BUDGET = "https://support.google.com/google-ads/answer/2375423?hl=pt-BR";
const META_BUDGET = "https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/budgets";

function Content() {
  return (
    <>
      <p>
        Essa é a pergunta que eu mais ouço de donos de empresa antes de começar a anunciar. E a resposta honesta é que não
        existe um valor mágico: o quanto investir depende de quanto vale um cliente para você e de quantos clientes você
        quer por mês. Neste guia eu mostro a conta que uso com os clientes da Espindola Studio, como o Google e a Meta
        tratam o orçamento e o que muda quando a verba é baixa demais.
      </p>

      <h2>Verba de anúncio e gestão de tráfego são a mesma coisa?</h2>
      <p>
        Não. Quem contrata tráfego pago tem dois custos separados, e confundir os dois é a origem de muita frustração:
      </p>
      <Table
        head={["Custo", "Para quem vai", "O que paga"]}
        rows={[
          ["Verba de anúncios", "Direto para a Meta ou o Google", "A exibição dos anúncios (cliques, visualizações, mensagens)"],
          ["Gestão de tráfego", "Para o gestor ou a agência", "Estratégia, criação e configuração das campanhas, análise e otimização"],
        ]}
      />
      <p>
        Na Espindola Studio, por exemplo, os planos de <Link href="/trafego-pago">gestão de tráfego pago</Link> começam
        em R$ 597 por mês, e a verba de anúncios é paga à parte, no cartão ou no Pix, direto para as plataformas. Assim
        você sempre vê quanto foi investido em mídia.
      </p>

      <h2>Como calcular quanto investir em anúncios?</h2>
      <p>
        O ponto de partida não é o orçamento que sobra no mês, e sim quanto você pode pagar para conquistar um cliente
        sem perder dinheiro. Faça esta conta com os números do seu negócio:
      </p>
      <ol>
        <li>
          <strong>Lucro por venda.</strong> Quanto sobra de uma venda média depois do custo do produto ou serviço.
        </li>
        <li>
          <strong>Custo máximo por cliente.</strong> A parte desse lucro que você aceita investir para conquistar um
          cliente novo. Se o cliente volta a comprar, você pode considerar o lucro de mais de uma compra.
        </li>
        <li>
          <strong>Taxa de fechamento.</strong> De cada 10 pessoas que chamam no WhatsApp ou preenchem o formulário,
          quantas compram? Se você não sabe, comece a anotar hoje.
        </li>
        <li>
          <strong>Meta de clientes.</strong> Quantos clientes novos por mês você quer (e consegue atender).
        </li>
      </ol>
      <p>
        Com isso, a verba mensal é aproximadamente: <strong>clientes desejados × custo máximo por cliente</strong>. E o
        custo por contato que você pode aceitar é: <strong>custo máximo por cliente × taxa de fechamento</strong>.
      </p>
      <Note title="Exemplo ilustrativo (números fictícios)">
        <p>
          Uma clínica tem lucro de R$ 300 por paciente novo e aceita investir até R$ 100 para conquistá-lo. Ela fecha 2
          de cada 10 contatos (20%). Então pode pagar até R$ 20 por contato no WhatsApp (R$ 100 × 20%). Para 15 pacientes
          novos no mês, a verba fica em torno de R$ 1.500 (15 × R$ 100).
        </p>
      </Note>
      <p>
        Repare que a conta mostra duas alavancas além da verba: melhorar o atendimento (fechar mais contatos) e
        aumentar o lucro por cliente. Muitas vezes, uma resposta mais rápida no WhatsApp rende mais do que dobrar o
        investimento em anúncios.
      </p>

      <h2>Qual é o valor mínimo para começar?</h2>
      <p>
        As plataformas aceitam orçamentos bem baixos, mas aceitar não significa funcionar. Na minha experiência, com
        poucos reais por dia a campanha gera tão poucos contatos que fica impossível saber o que está dando certo, e o
        dono desiste antes de ter dados.
      </p>
      <p>
        Para a maioria das empresas locais que atendo, a recomendação para começar é de{" "}
        <strong>R$ 20 a R$ 30 por dia</strong> em uma plataforma, o que dá cerca de R$ 600 a R$ 900 por mês. É a faixa
        em que a campanha já traz volume suficiente para tomar decisões nas primeiras semanas. Negócios com ticket alto
        ou concorrência forte (como serviços jurídicos ou imóveis) costumam precisar de mais.
      </p>
      <p>
        Um erro comum é dividir uma verba pequena em muitas campanhas ao mesmo tempo. É melhor concentrar o dinheiro em
        uma campanha bem feita, provar que ela traz clientes e só depois expandir.
      </p>

      <h2>Como funciona o orçamento no Google Ads?</h2>
      <p>
        No Google Ads você define um orçamento diário médio, e o gasto varia de um dia para o outro. Segundo a{" "}
        <Ext href={GOOGLE_BUDGET}>Central de Ajuda do Google Ads</Ext>, em um dia a campanha pode gastar até duas vezes o
        orçamento diário médio, mas no fim do mês o gasto fica abaixo de 30,4 vezes esse valor (30,4 é a média de dias de
        um mês).
      </p>
      <Table
        caption="Limites do Google Ads para alguns orçamentos diários"
        head={["Orçamento diário médio", "Máximo em um único dia", "Máximo no mês"]}
        rows={[
          ["R$ 20", "R$ 40", "R$ 608"],
          ["R$ 30", "R$ 60", "R$ 912"],
          ["R$ 50", "R$ 100", "R$ 1.520"],
        ]}
      />
      <p>
        Ou seja: se você viu um dia com gasto maior que o previsto, não é erro. O que importa é o total do mês.
      </p>

      <h2>E no Meta Ads (Instagram e Facebook)?</h2>
      <p>
        No Meta Ads você escolhe entre orçamento diário e orçamento total da campanha. Aqui também o gasto não é
        exatamente igual todo dia: a{" "}
        <Ext href={META_BUDGET}>documentação da Meta sobre orçamentos</Ext> explica que, em dias com melhores
        oportunidades, pode ser gasto um pouco mais do que o orçamento diário. Para saber a regra exata que vale para a
        sua conta, confira o aviso que aparece ao lado do campo de orçamento no Gerenciador de Anúncios.
      </p>
      <p>
        Na prática, para quem está começando, o orçamento diário é mais fácil de controlar: você sabe quanto vai investir
        no mês e pode aumentar aos poucos conforme os resultados aparecem.
      </p>

      <h2>Quanto retorno dá para esperar?</h2>
      <p>
        Depende do produto, da oferta, do site e do atendimento, por isso desconfie de quem promete um número antes de
        conhecer o seu negócio. Para dar uma referência real, estes são dois resultados de campanhas que gerenciei, com
        os números tirados dos painéis das plataformas:
      </p>
      <Table
        head={["Campanha", "Investido", "Vendas geradas", "Resultado"]}
        rows={[
          ["Meta Ads · e-commerce de temperos", "R$ 2.674", "R$ 8.530 em 42 compras", "R$ 3,19 em vendas para cada R$ 1"],
          ["Google Ads · e-commerce de camisas personalizadas", "€ 3,04 mil", "€ 15,1 mil em 88 conversões", "cerca de 5 vezes o investimento"],
        ]}
      />
      <p>
        Os prints desses resultados estão na página de{" "}
        <Link href="/trafego-pago">gestão de tráfego pago</Link>. Eles mostram o que é possível com uma loja bem
        estruturada e rastreamento correto, não uma garantia para todo negócio.
      </p>

      <h2>Quando ainda não vale a pena investir em tráfego pago?</h2>
      <ul>
        <li>
          <strong>Quando ninguém consegue responder os contatos rápido.</strong> Anúncio traz gente interessada; se a
          resposta demora horas, o dinheiro vai embora.
        </li>
        <li>
          <strong>Quando o site ou a loja não está pronto.</strong> Página lenta, sem preço ou sem botão de contato
          desperdiça cliques. Se esse é o seu caso, comece pela{" "}
          <Link href="/loja-virtual">loja virtual</Link> ou por um <Link href="/">site profissional</Link>.
        </li>
        <li>
          <strong>Quando a margem não paga o custo por cliente.</strong> Se a conta da seção acima não fecha, o
          problema é a oferta ou o preço, não a verba.
        </li>
        <li>
          <strong>Quando não há como medir.</strong> Sem Pixel do Meta, conversões do Google Ads ou pelo menos o
          registro de onde veio cada contato, você não sabe se o anúncio deu lucro.
        </li>
      </ul>
      <p>
        Por isso, hoje a gestão da Espindola Studio é indicada para empresas que já faturam acima de R$ 10 mil por mês: a
        partir daí, em geral, o negócio tem estrutura para atender os contatos e escalar com segurança.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "quanto-investir-em-trafego-pago",
  title: "Quanto investir em tráfego pago por mês? Como calcular a verba da sua empresa",
  seoTitle: "Quanto investir em tráfego pago por mês? Guia 2026",
  description:
    "Como calcular a verba de anúncios no Meta Ads e no Google Ads a partir do seu lucro por cliente, o valor mínimo para começar e como as plataformas gastam o orçamento.",
  keyword: "quanto investir em tráfego pago",
  category: "Tráfego pago",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  readingMinutes: 7,
  answer:
    "Não existe valor fixo: a verba ideal é o número de clientes que você quer por mês multiplicado pelo quanto pode pagar por cliente sem perder dinheiro. Para empresas locais começando, recomendo de R$ 20 a R$ 30 por dia (cerca de R$ 600 a R$ 900 por mês) em uma plataforma, pagos direto à Meta ou ao Google, separados do valor da gestão.",
  faq: [
    {
      question: "Quanto investir em tráfego pago para começar?",
      answer:
        "Para empresas locais, a recomendação da Espindola Studio é começar com R$ 20 a R$ 30 por dia em uma plataforma, cerca de R$ 600 a R$ 900 por mês. Negócios de ticket alto ou mercados muito concorridos costumam precisar de mais.",
    },
    {
      question: "A verba de anúncios está incluída no valor da gestão?",
      answer:
        "Não. A verba é paga direto para a Meta ou para o Google, e a gestão é o serviço do gestor de tráfego. Na Espindola Studio, a gestão começa em R$ 597 por mês e a verba é à parte.",
    },
    {
      question: "O Google Ads pode gastar mais do que o orçamento diário?",
      answer:
        "Sim. Segundo a Central de Ajuda do Google Ads, em um dia a campanha pode gastar até duas vezes o orçamento diário médio, mas no mês o gasto fica abaixo de 30,4 vezes esse valor.",
    },
    {
      question: "Em quanto tempo o tráfego pago dá resultado?",
      answer:
        "Os primeiros contatos costumam chegar nos primeiros dias, mas é preciso algumas semanas de dados para saber o custo real por cliente e otimizar. O resultado depende também da oferta, do site e da velocidade do atendimento.",
    },
  ],
  sources: [
    {
      title: "Custos diários acima do orçamento diário médio",
      publisher: "Google Ads, Central de Ajuda",
      url: GOOGLE_BUDGET,
    },
    {
      title: "Budgets (Marketing API)",
      publisher: "Meta for Developers",
      url: META_BUDGET,
    },
  ],
  cta: "trafego",
  related: ["google-ads-ou-meta-ads", "quanto-custa-loja-virtual"],
  Content,
};
