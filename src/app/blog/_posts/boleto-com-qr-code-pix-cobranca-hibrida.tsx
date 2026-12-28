import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const BCB = "https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=587";

function Content() {
  return (
    <>
      <p>
        Quem cobra por boleto conhece o problema: o cliente quer pagar no Pix, pede a chave, manda o comprovante e alguém
        precisa dar baixa na mão. A partir de 1º de fevereiro de 2027 entra em vigor a regra do Banco Central para juntar os
        dois na mesma cobrança. Veja o que muda e o que perguntar ao seu banco.
      </p>

      <h2>O que é a cobrança híbrida?</h2>
      <p>
        É a cobrança que pode ser paga pelo boleto ou pelo Pix. Ela foi instituída pela{" "}
        <Ext href={BCB}>Resolução BCB nº 587</Ext>, de 18 de setembro de 2026, que alterou o regulamento do Pix. O cliente
        escolhe como pagar e a empresa emite uma cobrança só.
      </p>

      <h2>O que diz a regra?</h2>
      <Table
        caption="Cobrança híbrida em resumo, segundo a Resolução BCB nº 587"
        head={["Ponto", "O que está na norma"]}
        rows={[
          ["Início", "1º de fevereiro de 2027"],
          ["É obrigatório?", "Não. A oferta é facultativa para a instituição de quem recebe"],
          ["Quem emite", "A mesma instituição precisa cuidar do Pix e do boleto"],
          ["Tipo de Pix", "Somente Pix Cobrança com vencimento"],
          ["Tipo de boleto", "Boleto de cobrança comum e, com restrições, o boleto dinâmico"],
          ["Pagou pelo boleto", "A instituição deve cancelar o Pix correspondente"],
        ]}
      />
      <Note title="Cuidado com a informação errada">
        <p>
          Há textos na internet dizendo que todo boleto terá QR Code obrigatório em fevereiro. A resolução diz o contrário: a
          oferta é facultativa. Boleto sem QR Code continua normal.
        </p>
      </Note>

      <h2>O que isso muda no caixa da empresa?</h2>
      <ul>
        <li>
          <strong>Menos cobrança em dobro:</strong> a norma obriga a instituição a manter as informações consistentes para
          prevenir pagamentos indevidos ou duplicados.
        </li>
        <li>
          <strong>Menos baixa manual:</strong> o ganho aparece se o seu sistema receber o aviso de pagamento dos dois meios e
          marcar o mesmo título como pago.
        </li>
        <li>
          <strong>Menos Pix solto:</strong> o cliente paga pela cobrança, com valor e vencimento certos, em vez de mandar
          comprovante por mensagem.
        </li>
      </ul>

      <h2>O que perguntar ao banco ou à plataforma de cobrança?</h2>
      <ol>
        <li>Vocês vão oferecer a cobrança híbrida? A partir de quando?</li>
        <li>Qual é a tarifa quando o cliente paga por Pix e quando paga por boleto?</li>
        <li>Em quanto tempo o dinheiro cai em cada caso?</li>
        <li>O que acontece se o cliente pagar duas vezes?</li>
        <li>Multa, juros e desconto funcionam igual nos dois meios?</li>
        <li>Existe API ou webhook para avisar o meu sistema do pagamento?</li>
      </ol>

      <h2>O meu sistema precisa mudar?</h2>
      <p>
        Se você emite pelo aplicativo do banco, provavelmente é só esperar a opção aparecer. Se a cobrança sai de um sistema
        próprio ou de um ERP, fale com o fornecedor em janeiro: ele precisa mostrar o QR Code no documento, tratar o aviso dos
        dois meios e evitar que um título pago continue em aberto.
      </p>
      <p>
        Para mensalidade e assinatura, compare também com o{" "}
        <Link href="/blog/pix-automatico-para-empresas">Pix Automático</Link>, em que o cliente autoriza uma vez e as próximas
        cobranças são debitadas. E, se a baixa de pagamentos ainda depende de planilha, a{" "}
        <Link href="/">Espindola Studio</Link> desenvolve sistemas sob medida que podem se integrar à cobrança.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "boleto-com-qr-code-pix-cobranca-hibrida",
  title: "Boleto com QR Code Pix: o que muda na cobrança da empresa em fevereiro de 2027",
  seoTitle: "Boleto com QR Code Pix: o que muda em 2027",
  description:
    "A cobrança híbrida, com boleto e Pix juntos, entra em vigor em 1º de fevereiro de 2027. Veja a regra do BC e o que perguntar ao seu banco.",
  keyword: "boleto com QR Code Pix",
  category: "Sistemas",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "A partir de 1º de fevereiro de 2027, entra em vigor a regra do Banco Central para a cobrança híbrida, que pode ser paga por boleto ou por Pix. A oferta é facultativa: cada instituição decide se oferece, e boleto sem QR Code continua normal. Se o cliente pagar pelo boleto, a instituição deve cancelar o Pix correspondente.",
  faq: [
    {
      question: "Todo boleto terá QR Code Pix a partir de fevereiro de 2027?",
      answer:
        "Não. A Resolução BCB nº 587 diz que a oferta da cobrança híbrida é facultativa para a instituição de quem recebe.",
    },
    {
      question: "O que acontece se o cliente pagar pelo boleto?",
      answer:
        "A instituição de quem recebe deve cancelar o Pix ligado àquela cobrança. A norma também exige cuidados para prevenir pagamento em duplicidade.",
    },
    {
      question: "Posso emitir o boleto em um banco e o Pix em outro?",
      answer:
        "Na cobrança híbrida, não. A norma determina que a instituição do Pix de quem recebe seja a mesma que emite o boleto.",
    },
  ],
  sources: [
    { title: "Resolução BCB nº 587, de 18 de setembro de 2026", publisher: "Banco Central do Brasil", url: BCB, date: "18/09/2026" },
  ],
  cta: "site",
  related: ["pix-automatico-para-empresas", "pix-na-loja-virtual", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
