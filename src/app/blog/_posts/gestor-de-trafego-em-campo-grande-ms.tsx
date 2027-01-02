import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TERCEIROS = "https://support.google.com/adspolicy/answer/6086450?hl=pt-BR";
const ACESSO = "https://support.google.com/google-ads/answer/9978556?hl=pt-BR";
const PARTNERS = "https://support.google.com/google-ads/answer/9702452?hl=pt-BR";
const EMPRESAS = "https://www.correiodamanha.com.br/nacional/centro-oeste/2026/10/330919-campo-grande-tem-1485-mil-empresas-ativas.html";
const POPULACAO = "https://correiodoestado.com.br/cidades/2026/08/28/campo-grande-chega-a-970-mil-habitantes-e-se-aproxima-de-1-milhao.html";

function Content() {
  return (
    <>
      <p>Vamos começar com transparência: a Espindola Studio é de Campo Grande e vende gestão de tráfego. Este guia serve para você avaliar qualquer profissional, inclusive a gente. As perguntas abaixo se apoiam nas regras que o próprio Google impõe a quem cuida da conta dos outros.</p>

      <h2>O que faz um gestor de tráfego?</h2>
      <p>Ele planeja, publica e acompanha os anúncios pagos da empresa no Google, no Instagram e no Facebook. O trabalho do dia a dia é decidir onde a verba rende mais, cortar o que não funciona e medir quantos contatos ou vendas chegaram. Ele não substitui um bom atendimento nem conserta uma oferta ruim.</p>

      <h2>Por que o anúncio local faz diferença em Campo Grande?</h2>
      <p>A disputa por atenção é grande. A cidade tinha <Ext href={EMPRESAS}>148,5 mil empresas ativas em setembro de 2026</Ext>, das quais 87,1 mil de serviços e 36,7 mil do comércio, segundo boletim da prefeitura. São <Ext href={POPULACAO}>970.843 habitantes, na estimativa do IBGE</Ext> para 2026.</p>
      <p>Para quem atende só na capital, mostrar anúncio para o estado inteiro é desperdício. Um bom gestor pergunta logo de início até onde a sua empresa entrega ou atende e <Link href="/blog/segmentacao-por-local-google-ads">configura a região da campanha</Link> a partir disso.</p>

      <h2>O que perguntar antes de contratar?</h2>
      <Table
        caption="Perguntas para levar à reunião"
        head={["Pergunta", "Boa resposta", "Sinal de alerta"]}
        rows={[
          ["A conta de anúncios fica no nome de quem?", "No da sua empresa, com você como administrador", "“A conta é nossa, mandamos o relatório”"],
          ["Quanto é verba e quanto é gestão?", "Dois valores separados e por escrito", "Um pacote só, sem dizer quanto vai para o Google"],
          ["O que vem no relatório?", "Custo, cliques, impressões e contatos ou vendas", "Só curtidas e alcance"],
          ["Que resultado vocês garantem?", "Método e metas de teste, sem garantia de posição", "“Primeiro lugar garantido no Google”"],
          ["Como saio do contrato?", "Prazo de aviso claro, e a conta continua sua", "Multa alta e perda do histórico"],
        ]}
      />

      <h2>O que o Google exige de quem gerencia a sua conta?</h2>
      <p>A <Ext href={TERCEIROS}>política de terceiros do Google</Ext> vale para agências e profissionais que gerenciam anúncios de clientes. Ela determina, entre outros pontos:</p>
      <ul>
        <li>avisar por escrito, antes da primeira compra, que existe taxa de gerenciamento;</li>
        <li>informar o valor exato cobrado pelo Google, sem misturar com a taxa de gestão;</li>
        <li>usar uma conta do Google Ads para cada anunciante;</li>
        <li>entregar o número de identificação da conta quando o cliente pedir;</li>
        <li>não garantir posição no topo nem fingir ligação com o Google.</li>
      </ul>
      <Note title="Seja administrador da sua própria conta">
        <p>No Google Ads, só o <Ext href={ACESSO}>nível de acesso de administrador</Ext> pode conceder acesso a outras pessoas e alterar níveis. Se você tem apenas acesso de leitura, não consegue trocar de gestor sem a ajuda de quem está saindo.</p>
      </Note>

      <h2>O selo Google Partner é indispensável?</h2>
      <p>Ajuda, mas não decide. Para ter o selo, a empresa precisa de <Ext href={PARTNERS}>pontuação de otimização mínima de 70%, US$ 10 mil em anúncios gerenciados em 90 dias e certificações na equipe</Ext>. Isso mostra volume e estudo. Não mostra se o profissional entende o seu negócio. Peça exemplos de contas parecidas com a sua.</p>

      <h2>Quanto custa um gestor de tráfego em Campo Grande?</h2>
      <p>Não encontramos uma pesquisa confiável de preços para a cidade, então falamos só do nosso. A <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link> parte de R$ 597 por mês, para empresas que faturam acima de R$ 10 mil mensais. A verba dos anúncios é à parte, e sugerimos começar com R$ 20 a R$ 30 por dia.</p>
      <p>Abaixo desse faturamento, costuma fazer mais sentido arrumar o <Link href="/blog/como-colocar-empresa-no-google-maps">perfil da empresa no Google Maps</Link> antes de pagar por gestão.</p>
    </>
  );
}

export const post: Post = {
  slug: "gestor-de-trafego-em-campo-grande-ms",
  title: "Gestor de tráfego em Campo Grande MS: como escolher e o que perguntar antes de contratar",
  seoTitle: "Gestor de tráfego em Campo Grande MS: como escolher",
  description:
    "Veja as perguntas para fazer antes de contratar um gestor de tráfego em Campo Grande, o que o Google exige dele e os sinais de alerta no contrato.",
  keyword: "gestor de tráfego Campo Grande MS",
  category: "Tráfego pago",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 5,
  answer:
    "Para escolher um gestor de tráfego em Campo Grande, confirme que a conta de anúncios ficará no nome da sua empresa, que a verba e a taxa de gestão serão informadas separadamente e que o relatório mostrará custo, cliques e contatos. Desconfie de quem garante o primeiro lugar no Google, prática que a política do Google proíbe.",
  faq: [
    { question: "O gestor de tráfego precisa ser da minha cidade?", answer: "Não é obrigatório, porque o trabalho é feito a distância. Conhecer Campo Grande ajuda a escolher bairros, horários e argumentos, mas método e transparência pesam mais." },
    { question: "Quem paga a verba dos anúncios?", answer: "A empresa anunciante. O mais transparente é cadastrar o pagamento na conta da própria empresa e pagar a gestão separadamente." },
    { question: "Posso trocar de gestor sem perder o histórico?", answer: "Sim, se a conta for da sua empresa e você for administrador. Basta remover o acesso antigo e convidar o novo profissional." },
  ],
  sources: [
    { title: "Política de terceiros do Google", publisher: "Políticas do Google Ads", url: TERCEIROS },
    { title: "Sobre os níveis de acesso na sua conta do Google Ads", publisher: "Ajuda do Google Ads", url: ACESSO },
    { title: "Como se tornar um parceiro do Google ou Partner Premier", publisher: "Ajuda do Google Ads", url: PARTNERS },
    { title: "Campo Grande tem 148,5 mil empresas ativas", publisher: "Correio da Manhã", url: EMPRESAS, date: "10/2026" },
    { title: "Campo Grande chega a 970 mil habitantes e se aproxima de 1 milhão", publisher: "Correio do Estado, com dados do IBGE", url: POPULACAO, date: "28/08/2026" },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "segmentacao-por-local-google-ads", "criacao-de-site-campo-grande"],
  Content,
};
