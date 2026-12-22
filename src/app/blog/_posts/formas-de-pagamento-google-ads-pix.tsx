import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FORMAS = "https://support.google.com/google-ads/answer/2375433?hl=pt-BR";
const CONFIG = "https://support.google.com/google-ads/answer/2375432?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Antes de o primeiro anúncio aparecer, o Google pergunta como você vai pagar. É aí que muita gente trava: aceita Pix?
        Tem boleto? Vai cobrar todo dia no cartão? Este guia responde com base na Central de Ajuda do Google Ads e ajuda a
        escolher a opção que combina com o caixa da sua empresa.
      </p>

      <h2>Quais formas de pagamento o Google Ads aceita no Brasil?</h2>
      <p>
        A disponibilidade varia por país, moeda e configuração da conta. Na{" "}
        <Ext href={FORMAS}>página oficial de formas de pagamento</Ext>, o que interessa para o anunciante brasileiro é:
      </p>
      <Table
        caption="Formas de pagamento do Google Ads para contas no Brasil"
        head={["Forma", "Como funciona"]}
        rows={[
          ["Pix", "Só em contas pré-pagas, com endereço de faturamento no Brasil e moeda em real"],
          [
            "Cartão de crédito",
            "Vale no pós-pago e no pré-pago. Cartão pré-pago não é aceito no pós-pago",
          ],
          ["Cartão de débito", "Bandeiras Visa, Mastercard ou China UnionPay"],
          ["Boleto", "Temporariamente indisponível para novas contas. A mudança não afeta contas com faturamento mensal"],
        ]}
      />
      <p>
        A mesma página informa que quem já paga com cartão, Pix ou Mercado Pago também não consegue usar boleto. O Google
        avisa ainda que algumas formas podem ficar indisponíveis por um tempo enquanto ele verifica a conta.
      </p>

      <h2>Qual a diferença entre pré-pagamento e pós-pagamento?</h2>
      <p>
        Essa é a escolha mais importante, porque define quando o dinheiro sai. Segundo a{" "}
        <Ext href={CONFIG}>explicação do Google sobre configurações de pagamento</Ext>, os nomes antigos eram pagamento
        manual e pagamento automático.
      </p>
      <Table
        caption="Pré-pagamento e pós-pagamento no Google Ads"
        head={["", "Pré-pagamento", "Pós-pagamento"]}
        rows={[
          ["Quando você paga", "Antes de o anúncio aparecer", "Depois, de forma automática"],
          [
            "O que acontece se o dinheiro acaba",
            "Os anúncios param até você adicionar fundos",
            "Os anúncios seguem, desde que a cobrança seja aprovada",
          ],
          ["Quando vem a cobrança", "Quando você decide adicionar fundos", "No dia 1º do mês ou ao atingir o limite mínimo de pagamento"],
          ["Combina com", "Quem quer teto rígido e controle no caixa", "Quem não pode deixar a campanha parar"],
        ]}
      />
      <p>
        No pré-pago, o Google envia um e-mail quando o saldo está baixo, com verba para cerca de uma semana, e outro quando
        ele acaba.
      </p>

      <h2>Por que o Google cobra várias vezes no mesmo mês?</h2>
      <p>
        No pós-pago existe um limite mínimo de pagamento. Quando os custos chegam nele, a cobrança acontece na hora, sem
        esperar o fim do mês, e o limite sobe. No exemplo do próprio Google, uma conta começa em US$ 50, passa para US$ 200,
        depois US$ 350 e US$ 500. Os valores mudam conforme a conta, o país e a moeda.
      </p>
      <p>
        Por isso, contas novas costumam mostrar várias cobranças pequenas no cartão. Não é erro nem gasto extra: é o mesmo
        custo, dividido. O limite atual aparece em Faturamento, na página Resumo.
      </p>
      <Note title="Cobrança não é orçamento">
        <p>
          O limite de pagamento decide quando o Google cobra. Quem decide quanto a campanha gasta é o orçamento diário. Veja
          como definir esse valor no guia sobre{" "}
          <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>.
        </p>
      </Note>

      <h2>Como pagar o Google Ads com Pix?</h2>
      <ol>
        <li>Na conta do Google Ads, abra o menu Faturamento e entre em Resumo.</li>
        <li>Clique em Adicionar fundos.</li>
        <li>Escolha Pix como forma de pagamento.</li>
        <li>Informe o valor e clique em Efetuar pagamento.</li>
        <li>Leia o QR code no app do banco ou copie o código exibido.</li>
      </ol>
      <p>
        Se o Pix não aparece, confira se a conta está no pré-pago. Em Configurações, dentro de Faturamento, a seção “Como
        você fará o pagamento” mostra o botão de troca para quem atende aos requisitos. Só usuários com o nível de acesso
        certo conseguem mudar.
      </p>

      <h2>Como evitar que a campanha pare por falha no pagamento?</h2>
      <ul>
        <li>No pós-pago, cadastre um cartão alternativo. O Google cobra nele se o principal for recusado.</li>
        <li>No pré-pago, defina um dia fixo da semana para conferir o saldo.</li>
        <li>Use um cartão da empresa, com limite compatível com a verba do mês.</li>
        <li>
          Mantenha a conta de anúncios e o perfil de pagamento no nome da sua empresa, mesmo que uma agência cuide das
          campanhas. Assim o histórico fica com você.
        </li>
      </ul>
      <p>
        Vale lembrar que a verba de anúncio é paga direto ao Google e é separada do serviço de gestão. Na Espindola Studio, a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago</Link> começa em R$ 597 por mês, para empresas que faturam acima de
        R$ 10 mil mensais.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "formas-de-pagamento-google-ads-pix",
  title: "Formas de pagamento do Google Ads: dá para pagar com Pix, boleto ou só cartão?",
  seoTitle: "Como pagar o Google Ads: Pix, cartão e boleto",
  description:
    "Quais formas de pagamento o Google Ads aceita no Brasil, como pagar com Pix, a diferença entre pré-pago e pós-pago e por que há várias cobranças.",
  keyword: "formas de pagamento Google Ads Pix",
  category: "Tráfego pago",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 4,
  answer:
    "O Google Ads aceita Pix no Brasil, mas só em contas pré-pagas, com endereço de faturamento no país e moeda em real. Cartões de crédito e de débito valem no pré-pago e no pós-pago. O boleto está temporariamente indisponível para novas contas, segundo a Central de Ajuda do Google.",
  faq: [
    {
      question: "Google Ads aceita boleto?",
      answer:
        "A Central de Ajuda informa que o boleto está temporariamente indisponível para novas contas no Brasil. A mudança não se aplica a contas com faturamento mensal.",
    },
    {
      question: "Posso trocar do pós-pago para o pré-pago?",
      answer:
        "Sim, nos países em que o pré-pago está disponível e se a conta atender aos requisitos. A troca fica em Faturamento, Configurações, na seção “Como você fará o pagamento”.",
    },
    {
      question: "Por que o Google cobrou antes do fim do mês?",
      answer:
        "Porque a conta atingiu o limite mínimo de pagamento. No pós-pago, a cobrança acontece ao atingir esse limite ou no primeiro dia do mês, o que vier antes.",
    },
    {
      question: "O que acontece quando o saldo pré-pago acaba?",
      answer: "Os anúncios param de aparecer até você adicionar fundos. O Google envia e-mail quando o saldo está baixo e quando acaba.",
    },
  ],
  sources: [
    { title: "Sobre as formas de pagamento do Google Ads", publisher: "Google Ads", url: FORMAS },
    { title: "Sobre as configurações de pagamento no Google Ads", publisher: "Google Ads", url: CONFIG },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "verificacao-do-anunciante-google-ads", "google-ads-ou-meta-ads"],
  Content,
};
