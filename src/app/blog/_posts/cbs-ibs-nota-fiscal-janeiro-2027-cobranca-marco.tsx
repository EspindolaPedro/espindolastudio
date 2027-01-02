import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const COMUNICADO = "https://www.cgibs.gov.br/comite-gestor-do-ibs-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria";
const CRONOGRAMA = "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma";
const CGSN = "https://www.in.gov.br/web/dou/-/resolucao-cgsn-n-200-de-28-de-dezembro-de-2026-753087811";
const B247 = "https://www.brasil247.com/economia/cobranca-de-cbs-e-ibs-comeca-em-1o-de-marco-de-2027-veja-o-que-muda/";

function Content() {
  return (
    <>
      <p>Virou o ano e a nota fiscal de muita empresa já mudou, mesmo sem imposto novo para pagar. Se você ouviu que a reforma tributária “foi adiada” e parou de se preocupar, vale ler com calma: o que ficou para março é a cobrança. O preenchimento da nota não esperou.</p>

      <h2>O que aconteceu?</h2>
      <p>Desde 1º de janeiro de 2027, as empresas obrigadas a destacar a CBS e o IBS na nota precisam informar as alíquotas reais: 10,4% de CBS e 0,1% de IBS, com as reduções previstas para cada caso. A orientação está no <Ext href={COMUNICADO}>comunicado conjunto da Receita Federal e do Comitê Gestor do IBS</Ext>.</p>
      <p>A cobrança, que começaria na mesma data, passou para 1º de março. A mudança veio de um acordo entre a União, o Comitê Gestor e as confederações dos setores econômicos, homologado pelo relator no Supremo Tribunal Federal. Ele já produz efeito, mas ainda depende da confirmação do Plenário.</p>
      <p>No dia 31 de dezembro, a Receita publicou também uma cartilha com orientações sobre a nota fiscal, <Ext href={B247}>segundo o Brasil 247</Ext>.</p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>Depende do regime tributário. Este é o resumo do período entre 1º de janeiro e 28 de fevereiro:</p>
      <Table
        caption="Nota fiscal em janeiro e fevereiro de 2027, conforme o comunicado conjunto e a Resolução CGSN nº 200"
        head={["Situação da empresa", "O que vai na nota", "O que se paga"]}
        rows={[
          ["Simples Nacional, sem opção pelo regime regular", "Sem obrigação de destacar CBS e IBS", "As regras do Simples que valiam em 31/12/2026"],
          ["Simples Nacional, com opção pelo regime regular", "Confirme com o contador: a dispensa de destaque não cobre este grupo", "Sem CBS e IBS até 28/02"],
          ["Fora do Simples", "CBS de 10,4% e IBS de 0,1%, conforme o cronograma", "PIS/Cofins e demais tributos atuais, sem CBS e IBS"],
        ]}
      />
      <p>Na nossa leitura, o maior risco para a pequena empresa não está no imposto, e sim no sistema. Uma loja virtual que emite nota sozinha depende de três peças conversando: a plataforma, o emissor e o cadastro de produtos. Se uma delas ficou com a alíquota de teste de 2026, o erro se repete em todo pedido até alguém notar.</p>
      <p>A boa notícia é que há uma folga. O comunicado diz que não haverá responsabilização por erros nesse período, inclusive na alíquota, para quem cumprir os requisitos do Programa de Conformidade. Essa proteção tem condição, então não dá para tratar como dispensa.</p>
      <Note title="Cuidado com o preço">
        <p>Destacar 10,4% na nota de janeiro não quer dizer somar 10,4% ao preço. Nesses dois meses o destaque é um teste, sem recolhimento. Antes de mexer na tabela de preços para março, faça a conta com o contador, porque outros tributos saem de cena na mesma data.</p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li><strong>Pergunte ao contador em qual linha da tabela você está.</strong> No Simples, peça a resposta por escrito.</li>
        <li><strong>Abra uma nota emitida em janeiro</strong> e veja se a CBS e o IBS aparecem, caso a sua empresa seja obrigada.</li>
        <li><strong>Cobre do fornecedor do sistema</strong> a data em que a atualização para março estará pronta e testada.</li>
        <li><strong>Consulte o <Ext href={CRONOGRAMA}>cronograma da Receita</Ext></strong>, porque alguns documentos só passam a ser obrigatórios em 15 de fevereiro ou 1º de março.</li>
        <li><strong>Reserve fevereiro para testar.</strong> A Receita mantém um ambiente para simular documentos e recomenda que as empresas o usem.</li>
      </ol>
      <p>Presta serviço? Veja também <Link href="/blog/nfs-e-nacional-reforma-tributaria">o que conferir na NFS-e nacional</Link>. E se a sua <Link href="/loja-virtual">loja virtual</Link> emite nota por integração, a Espindola Studio pode ajudar a revisar esse caminho junto com o seu contador.</p>
    </>
  );
}

export const post: Post = {
  slug: "cbs-ibs-nota-fiscal-janeiro-2027-cobranca-marco",
  title: "Nota fiscal já traz CBS de 10,4% desde 1º de janeiro, mas a cobrança só começa em março",
  seoTitle: "CBS na nota fiscal em janeiro de 2027: o que muda",
  description:
    "Empresas obrigadas informam CBS de 10,4% e IBS de 0,1% na nota desde 1º de janeiro. A cobrança ficou para 1º de março. Veja o que conferir.",
  keyword: "CBS na nota fiscal janeiro 2027",
  category: "Notícias",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 4,
  answer:
    "Desde 1º de janeiro de 2027, as empresas obrigadas a destacar os novos tributos precisam informar na nota a CBS de 10,4% e o IBS de 0,1%. Até 28 de fevereiro o destaque é um teste, sem pagamento, e a cobrança começa em 1º de março. Quem está no Simples Nacional e não optou pelo regime regular não precisa destacar os dois até lá.",
  faq: [
    { question: "Preciso pagar CBS e IBS em janeiro?", answer: "Não. Segundo a Receita Federal e o Comitê Gestor do IBS, não há incidência nem recolhimento desses tributos até 28 de fevereiro de 2027. PIS/Cofins, IPI e IOF-Seguros continuam como estavam." },
    { question: "Sou do Simples Nacional. Muda alguma coisa agora?", answer: "Se a empresa não optou pelo regime regular da CBS e do IBS, não há obrigação de destacar os dois na nota até 28 de fevereiro, e a tributação segue a regra que valia em 31 de dezembro de 2026." },
    { question: "E se a minha nota sair com a alíquota errada?", answer: "O comunicado afirma que não haverá responsabilização por erros no período de transição, desde que a empresa cumpra os requisitos do Programa de Conformidade. Corrija assim que perceber e confirme os requisitos com o contador." },
    { question: "A data de março pode mudar de novo?", answer: "O comunicado chama a data de definitiva e improrrogável. O acordo, porém, ainda precisa ser confirmado pelo Plenário do STF. Prepare a empresa para 1º de março." },
  ],
  sources: [
    { title: "Comunicado conjunto sobre o adiamento da Reforma Tributária", publisher: "Comitê Gestor do IBS e Receita Federal", url: COMUNICADO },
    { title: "Cronograma dos documentos fiscais eletrônicos", publisher: "Receita Federal", url: CRONOGRAMA },
    { title: "Resolução CGSN nº 200, de 28 de dezembro de 2026", publisher: "Diário Oficial da União", url: CGSN },
    { title: "Cobrança de CBS e IBS começa em 1º de março de 2027; veja o que muda", publisher: "Brasil 247", url: B247 },
  ],
  cta: "loja",
  related: ["nfs-e-nacional-reforma-tributaria", "mei-pode-ter-loja-virtual", "boleto-com-qr-code-pix-cobranca-hibrida"],
  Content,
};
