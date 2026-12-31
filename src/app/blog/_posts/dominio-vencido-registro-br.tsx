import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const PAGAMENTO = "https://registro.br/ajuda/pagamento-de-dominio/";
const CONGELADO = "https://registro.br/ajuda/dominio-congelado/";
const LIBERACAO = "https://registro.br/dominio/processo-de-liberacao/";
const CONTRATO = "https://registro.br/dominio/contrato/";

function Content() {
  return (
    <>
      <p>
        O site saiu do ar, o e-mail parou e ninguém mexeu em nada. Antes de culpar a hospedagem, confira o domínio. Uma anuidade
        de R$ 40 esquecida derruba os dois ao mesmo tempo. Dá para resolver, desde que você aja rápido.
      </p>

      <h2>O que acontece quando o domínio .com.br vence?</h2>
      <p>
        Segundo o <Ext href={PAGAMENTO}>Registro.br</Ext>, o domínio não pago é congelado e, depois de um período, é liberado
        para novo registro. O <Ext href={CONTRATO}>contrato</Ext> também prevê o cancelamento por falta de
        pagamento. As páginas não informam quantos dias dura esse período, então não conte com uma folga.
      </p>
      <Table
        caption="As fases de um domínio não renovado"
        head={["Fase", "O que acontece", "O que fazer"]}
        rows={[
          ["30 dias antes de vencer", "O Registro.br envia o aviso por e-mail aos contatos do domínio", "Pagar e guardar o comprovante"],
          ["Congelado", "O endereço deixa de funcionar", "Pagar o quanto antes"],
          ["Cancelado", "O domínio vai para o processo de liberação", "Candidatar-se, como qualquer interessado"],
          ["Liberado", "Outra pessoa pode registrar", "Escolher outro nome ou tentar negociar"],
        ]}
      />

      <h2>Meu domínio está congelado. Como coloco o site de volta?</h2>
      <ol>
        <li>Pesquise o endereço no site do Registro.br e veja a situação e quem é o titular.</li>
        <li>Entre na conta com o usuário que é contato do domínio e pague por Pix, cartão ou boleto.</li>
        <li>
          Se for urgente, use a <Ext href={CONGELADO}>extensão de pagamento</Ext>. Ela publica o domínio de novo por um período
          curto enquanto você paga.
        </li>
        <li>Se o domínio é administrado por um provedor de serviços, cobre dele. Nesse caso, o pagamento é feito por lá.</li>
      </ol>
      <Note title="A extensão só vale uma vez">
        <p>
          O Registro.br avisa que ela só pode ser usada uma vez e em casos de emergência. Tenha o pagamento pronto antes de
          pedir.
        </p>
      </Note>

      <h2>Quanto custa renovar?</h2>
      <p>
        São R$ 40 por um ano. Pagar mais tempo sai mais barato e diminui o risco de esquecer: R$ 76 por dois anos, R$ 184 por
        cinco e R$ 364 por dez.
      </p>

      <h2>Perdi o domínio. Ainda dá para recuperar?</h2>
      <p>
        Talvez. O nome entra em um <Ext href={LIBERACAO}>processo de liberação</Ext>, com data marcada. Os próximos estão previstos para
        13/01/2027 e 10/02/2027, e a lista de domínios sai dois dias antes. Você se candidata, e o resultado depende de quantos
        interessados aparecerem:
      </p>
      <ul>
        <li>
          <strong>só você:</strong> o domínio é seu, se não houver pendência;
        </li>
        <li>
          <strong>dois ou mais:</strong> o nome fica retido até o próximo processo ou, em alguns casos, vai para uma disputa por
          ofertas;
        </li>
        <li>
          <strong>ninguém:</strong> volta a ficar livre para registro normal.
        </li>
      </ul>
      <p>
        Na disputa, a oferta mínima é de R$ 50 e vence a maior. Quem ganha e não paga em 15 dias fica seis meses fora de novos
        processos.
      </p>

      <h2>Não recebi nenhum aviso. Por quê?</h2>
      <p>
        O aviso vai para os contatos cadastrados no domínio. Se o cadastro está no e-mail de um ex-funcionário ou da agência que
        fez o site, a mensagem chegou para a pessoa errada. Há um caso ainda pior: o contato usa um e-mail do próprio domínio.
        Se ele congelar, a caixa para junto.
      </p>
      <p>
        O Registro.br também informa que não envia boleto por correio. Se chegou um papel cobrando o domínio, desconfie.
      </p>

      <h2>Como evitar que aconteça de novo?</h2>
      <ul>
        <li>Renove por mais de um ano.</li>
        <li>Cadastre um e-mail que não dependa do seu domínio.</li>
        <li>Coloque o vencimento na agenda de duas pessoas da empresa.</li>
        <li>
          Confira se o titular é a sua empresa. Se não for, veja{" "}
          <Link href="/blog/transferir-titularidade-dominio-com-br">como transferir a titularidade</Link>.
        </li>
      </ul>
      <p>
        Quer revisar domínio, e-mail e site de uma vez? A <Link href="/">Espindola Studio</Link> pode ajudar.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "dominio-vencido-registro-br",
  title: "Domínio vencido no Registro.br: o que acontece e como recuperar o site",
  seoTitle: "Domínio vencido: como recuperar no Registro.br",
  description:
    "Domínio .com.br congelado por falta de pagamento? Veja como pagar, usar a extensão de emergência e o que fazer se ele já foi para liberação.",
  keyword: "domínio vencido Registro.br",
  category: "Sites",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 4,
  answer:
    "Quando a anuidade do .com.br não é paga, o Registro.br congela o domínio e, depois de um período, libera o nome para novo registro. Para recuperar, pague a renovação na sua conta, a partir de R$ 40. Em emergência, a extensão de pagamento publica o domínio de novo por pouco tempo, mas só pode ser usada uma vez.",
  faq: [
    {
      question: "Vou ser cobrado na Justiça se não pagar o domínio?",
      answer:
        "Não. O Registro.br informa que não há cobrança judicial, mas quem está devendo pode ter limites para registrar novos domínios.",
    },
    {
      question: "Quanto tempo tenho antes de perder o domínio?",
      answer:
        "As páginas do Registro.br que consultamos falam em “um período”, sem dizer o número de dias. O mais seguro é pagar assim que notar o congelamento.",
    },
    {
      question: "Quem pode pagar a renovação?",
      answer:
        "Os contatos cadastrados no domínio podem pagar pelo sistema. Quem não é contato pode seguir o tutorial de emissão de cobrança do Registro.br.",
    },
  ],
  sources: [
    { title: "Pagamento de domínio", publisher: "Registro.br", url: PAGAMENTO },
    { title: "Domínio congelado", publisher: "Registro.br", url: CONGELADO },
    { title: "Processo de liberação", publisher: "Registro.br", url: LIBERACAO },
    { title: "Contrato para registro de domínio", publisher: "Registro.br", url: CONTRATO },
  ],
  cta: "site",
  related: ["como-registrar-dominio-com-br", "transferir-titularidade-dominio-com-br", "quanto-custa-manter-um-site"],
  Content,
};
