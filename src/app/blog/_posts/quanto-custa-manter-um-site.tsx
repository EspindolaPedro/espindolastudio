import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const REGISTRO = "https://registro.br/ajuda/pagamento-de-dominio/";
const HOSTINGER = "https://www.hostinger.com/br/hospedagem-de-sites";
const LOCAWEB = "https://www.locaweb.com.br/hospedagem-de-sites-com-dominio-gratis/";
const WORKSPACE = "https://workspace.google.com/pricing?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        O orçamento do site diz quanto custa fazer. A pergunta que costuma ficar sem resposta é quanto custa deixar no ar depois.
        A boa notícia: para um site simples de empresa, a parte obrigatória é pequena. A surpresa costuma vir na renovação.
      </p>

      <h2>O que é obrigatório pagar para manter um site?</h2>
      <Table
        caption="Preços consultados nas páginas oficiais em 31/12/2026"
        head={["Item", "Precisa?", "Exemplo de preço"]}
        rows={[
          [
            "Domínio .com.br",
            "Sim",
            <>
              <Ext href={REGISTRO}>R$ 40 por ano</Ext>, direto no Registro.br
            </>,
          ],
          [
            "Hospedagem",
            "Sim",
            <>
              Plano de entrada da <Ext href={HOSTINGER}>Hostinger</Ext>: R$ 5,99 por mês na promoção, R$ 23,99 na renovação
            </>,
          ],
          [
            "E-mail com o seu domínio",
            "Opcional",
            <>
              <Ext href={WORKSPACE}>Google Workspace</Ext> a partir de R$ 20 por usuário por mês
            </>,
          ],
          ["Manutenção e ajustes", "Depende do site", "Combinado com quem desenvolveu"],
          ["Ferramentas pagas e plugins", "Depende do site", "Variam conforme o recurso"],
        ]}
      />

      <h2>Quanto dá por mês, na prática?</h2>
      <p>Um exemplo com domínio, hospedagem de entrada já no preço de renovação e um e-mail:</p>
      <ul>
        <li>domínio: R$ 40 ÷ 12 = R$ 3,33;</li>
        <li>hospedagem: R$ 23,99;</li>
        <li>um e-mail profissional: R$ 20,00.</li>
      </ul>
      <p>
        <strong>Total: R$ 47,32 por mês.</strong> Sem o e-mail, R$ 27,32. É só uma referência, sem manutenção. Um site com muito
        acesso, área de cliente ou loja virtual precisa de estrutura diferente. Para loja, veja{" "}
        <Link href="/blog/quanto-custa-loja-virtual">quanto custa uma loja virtual</Link>.
      </p>

      <h2>Por que a hospedagem fica mais cara depois?</h2>
      <p>
        Porque o preço do anúncio costuma valer só para a primeira contratação, em um prazo longo. No plano de entrada da
        Hostinger, os R$ 5,99 por mês exigem pagar R$ 287,52 por 48 meses, e a renovação automática sai por R$ 23,99 mensais, cobrada pelo mesmo
        período. Ou seja, o valor por mês é baixo, mas o pagamento vem de uma vez ou parcelado no cartão. Na{" "}
        <Ext href={LOCAWEB}>Locaweb</Ext>, o plano inicial aparece de R$ 27,90 por R$ 5,90 por mês, também em valor promocional.
      </p>
      <Note title="Antes de contratar">
        <p>
          Procure três informações: por quantos meses o preço vale, quanto é cobrado de uma vez e qual é o valor da renovação.
          Compare os planos pela renovação, não pela promoção.
        </p>
      </Note>

      <h2>Preciso pagar manutenção todo mês?</h2>
      <p>Depende de como o site foi feito:</p>
      <ul>
        <li>
          <strong>Site com painel e plugins:</strong> precisa de atualização frequente. Um plugin abandonado é uma porta aberta.
          Aqui a manutenção faz sentido.
        </li>
        <li>
          <strong>Site em código, sem painel:</strong> tem menos peças para atualizar. Muitas empresas pagam só quando querem
          mudar algo.
        </li>
        <li>
          <strong>Site com sistema, pagamento ou cadastro:</strong> precisa de acompanhamento e de{" "}
          <Link href="/blog/backup-para-empresas">backup</Link>.
        </li>
      </ul>
      <p>
        Se já paga uma mensalidade, peça a lista do que está incluído. “Manutenção” pode significar atualização, backup e
        suporte, ou apenas a hospedagem revendida.
      </p>

      <h2>O que acontece se eu parar de pagar?</h2>
      <p>
        Sem hospedagem, o site sai do ar. Sem o domínio, o endereço para de funcionar, o e-mail ligado a ele também, e outra
        pessoa pode acabar registrando o nome. Veja{" "}
        <Link href="/blog/dominio-vencido-registro-br">o que fazer com um domínio vencido</Link>.
      </p>

      <h2>Como não ter surpresa?</h2>
      <ol>
        <li>Deixe o domínio no CPF ou CNPJ da sua empresa, nunca no nome do desenvolvedor.</li>
        <li>Anote as datas de renovação do domínio e da hospedagem em uma agenda da empresa.</li>
        <li>Peça os custos fixos por escrito junto com o orçamento do site.</li>
        <li>Guarde os acessos do domínio, da hospedagem e do painel.</li>
      </ol>
      <p>
        Quer um site com os custos claros desde o início? Fale com a <Link href="/">Espindola Studio</Link>, de Campo Grande
        (MS).
      </p>
    </>
  );
}

export const post: Post = {
  slug: "quanto-custa-manter-um-site",
  title: "Quanto custa manter um site por mês? Domínio, hospedagem, e-mail e manutenção",
  seoTitle: "Quanto custa manter um site por mês",
  description:
    "Veja os custos fixos de um site de empresa: domínio, hospedagem, e-mail e manutenção, com preços oficiais e o cuidado com o valor da renovação.",
  keyword: "quanto custa manter um site",
  category: "Sites",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 5,
  answer:
    "Manter um site simples de empresa pode custar cerca de R$ 27 por mês, somando o domínio .com.br (R$ 40 por ano) e uma hospedagem de entrada no preço de renovação (R$ 23,99 por mês, no exemplo consultado). Com um e-mail profissional, o total fica perto de R$ 47. Manutenção, loja virtual e sistemas são cobrados à parte.",
  faq: [
    {
      question: "Existe site sem mensalidade?",
      answer:
        "Dá para ter um site sem mensalidade de manutenção, mas o domínio e, em geral, a hospedagem têm custo recorrente, mesmo quando são pagos uma vez por ano.",
    },
    {
      question: "Domínio grátis na hospedagem vale a pena?",
      answer:
        "Pode valer, desde que o domínio fique registrado no seu CPF ou CNPJ. Confira também quanto custa a renovação depois do período grátis.",
    },
    {
      question: "O e-mail profissional é obrigatório?",
      answer: "Não. O site funciona sem ele. É um custo por usuário, então comece só com as contas necessárias.",
    },
  ],
  sources: [
    { title: "Pagamento de domínio", publisher: "Registro.br", url: REGISTRO },
    { title: "Hospedagem de sites", publisher: "Hostinger", url: HOSTINGER },
    { title: "Hospedagem de sites com domínio grátis", publisher: "Locaweb", url: LOCAWEB },
    { title: "Planos e preços", publisher: "Google Workspace", url: WORKSPACE },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "dominio-vencido-registro-br", "email-profissional-com-dominio"],
  Content,
};
