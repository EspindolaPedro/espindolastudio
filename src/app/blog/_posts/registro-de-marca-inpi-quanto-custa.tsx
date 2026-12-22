import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const TABELA =
  "https://www.gov.br/inpi/pt-br/servicos/custos-e-pagamento/NovaTabeladeRetribuiesINPI_MARCAS_Final_20_dez_25.pdf";
const GUIA = "https://www.gov.br/inpi/pt-br/servicos/marcas/guia-basico";
const LEI = "https://www.planalto.gov.br/ccivil_03/leis/l9279.htm";

function Content() {
  return (
    <>
      <p>
        Você escolheu o nome, comprou o domínio, fez o site e o Instagram. Meses depois chega uma notificação: outra empresa
        já tinha aquele nome registrado como marca. Refazer tudo custa muito mais do que checar antes. Este guia mostra quanto
        custa registrar uma marca no INPI e por que esse passo combina com a criação do site.
      </p>

      <h2>Ter o domínio ou o CNPJ já garante a marca?</h2>
      <p>
        Não. São registros diferentes. Pela <Ext href={LEI}>Lei nº 9.279/1996, artigo 129</Ext>, a propriedade da marca se
        adquire pelo registro válido, que garante ao titular o uso exclusivo em todo o território nacional. Quem concede esse
        registro é o INPI.
      </p>
      <Table
        caption="O que cada registro resolve"
        head={["Registro", "Onde se faz", "Para que serve"]}
        rows={[
          ["Domínio .com.br", "Registro.br", "Endereço do site na internet"],
          ["Nome da empresa e CNPJ", "Junta Comercial e Receita Federal", "Identificação da empresa"],
          ["Marca", "INPI", "Uso exclusivo do nome ou logotipo no seu ramo, em todo o Brasil"],
        ]}
      />

      <h2>Quanto custa registrar uma marca no INPI?</h2>
      <p>
        Estes são os valores da <Ext href={TABELA}>tabela oficial de marcas do INPI</Ext>. O preço é por classe, ou seja, por
        grupo de produtos ou serviços:
      </p>
      <Table
        caption="Taxas do INPI para marcas, por classe"
        head={["Serviço", "Valor cheio", "Valor com desconto"]}
        rows={[
          ["Pedido com especificação pré-aprovada", "R$ 880", "R$ 440"],
          ["Pedido com especificação de livre preenchimento", "R$ 1.720", "R$ 860"],
          ["Concessão e primeiros dez anos", "R$ 0", "R$ 0"],
          ["Renovação por mais dez anos, no prazo", "R$ 1.000", "R$ 500"],
        ]}
      />
      <p>
        O desconto de 50% vale, entre outros, para MEI, microempresas e empresas de pequeno porte. Pessoas físicas também podem
        ter direito, mas só se não participarem de empresa do ramo do item a ser registrado. Na especificação pré-aprovada,
        você escolhe os produtos ou serviços em uma lista pronta. Se o seu negócio cabe nela, é a opção mais barata.
      </p>
      <p>
        Podem surgir outras taxas no caminho. Responder a uma exigência, por exemplo, aparece na tabela por R$ 180, ou R$ 90 com
        desconto. Honorários de quem cuida do processo para você são cobrados à parte.
      </p>

      <h2>Como registrar a marca, passo a passo?</h2>
      <p>
        O <Ext href={GUIA}>guia básico do INPI</Ext> resume o caminho:
      </p>
      <ol>
        <li>
          <strong>Pesquise antes.</strong> Procure na base do INPI se já existe marca parecida para produtos ou serviços
          semelhantes. A lei proíbe registrar imitação que possa causar confusão com marca alheia.
        </li>
        <li>
          <strong>Cadastre-se e pague a GRU.</strong> O pagamento vem antes do pedido. Guarde o número da guia.
        </li>
        <li>
          <strong>Preencha o pedido no e-Marcas.</strong> Se a marca tem logotipo, você anexa a imagem.
        </li>
        <li>
          <strong>Acompanhe toda semana.</strong> As decisões saem na Revista da Propriedade Industrial, publicada às
          terças-feiras. Perder um prazo pode custar o pedido.
        </li>
        <li>
          <strong>Receba o certificado.</strong> Depois do deferimento, a concessão é automática e sem nova taxa.
        </li>
      </ol>
      <Note title="Cuidado com boletos falsos">
        <p>
          O INPI alerta que muitas pessoas tentam se passar pelo órgão. Se chegar uma cobrança por e-mail ou correio,
          confira no sistema oficial antes de pagar.
        </p>
      </Note>

      <h2>O que fazer primeiro: marca, domínio ou site?</h2>
      <p>Uma ordem que evita retrabalho:</p>
      <ol>
        <li>Pesquisar o nome na base do INPI, no Registro.br e nas redes sociais, no mesmo dia.</li>
        <li>
          Registrar o domínio, que é rápido e barato. Veja as regras no guia de{" "}
          <Link href="/blog/como-registrar-dominio-com-br">registro de domínio .com.br</Link>.
        </li>
        <li>Fazer o pedido da marca.</li>
        <li>Investir em identidade visual, site e anúncios.</li>
      </ol>
      <p>
        O registro dura dez anos e pode ser renovado por períodos iguais. Em casos com marca parecida já registrada, converse
        com um profissional de propriedade industrial antes de seguir. Com o nome definido, a{" "}
        <Link href="/">Espindola Studio</Link> cuida do site.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "registro-de-marca-inpi-quanto-custa",
  title: "Registro de marca no INPI: quanto custa e por que fazer antes de criar o site",
  seoTitle: "Quanto custa registrar uma marca no INPI",
  description:
    "Registrar marca no INPI custa a partir de R$ 440 por classe para MEI e pequena empresa. Veja a tabela oficial, o passo a passo e a ordem certa.",
  keyword: "quanto custa registrar uma marca",
  category: "Sites",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "Na tabela oficial do INPI, o pedido de registro de marca custa R$ 880 por classe com especificação pré-aprovada, ou R$ 440 para quem tem desconto, como MEI, microempresa e empresa de pequeno porte. Com especificação de livre preenchimento, são R$ 1.720, ou R$ 860 com desconto. A concessão não tem taxa extra e o registro vale por dez anos.",
  faq: [
    {
      question: "MEI paga menos para registrar marca?",
      answer:
        "Sim. O INPI dá 50% de desconto para MEI, microempresas e empresas de pequeno porte. O pedido com especificação pré-aprovada fica em R$ 440 por classe.",
    },
    {
      question: "Ter o domínio .com.br protege o nome da empresa?",
      answer:
        "Não como marca. O domínio garante o endereço na internet. O uso exclusivo do nome no seu ramo, em todo o país, vem do registro da marca no INPI.",
    },
    {
      question: "Por quanto tempo vale o registro de marca?",
      answer: "Dez anos contados da concessão, renováveis por períodos iguais e sucessivos, segundo a Lei nº 9.279/1996.",
    },
    {
      question: "Posso fazer o pedido sozinho?",
      answer:
        "O INPI oferece o pedido on-line pelo sistema e-Marcas, com guia e manual. Se já existir marca parecida com a sua, vale buscar orientação profissional.",
    },
  ],
  sources: [
    { title: "Tabela de retribuições dos serviços relativos a marcas", publisher: "INPI", url: TABELA },
    { title: "Guia básico de marcas", publisher: "INPI", url: GUIA },
    { title: "Lei nº 9.279, de 14 de maio de 1996", publisher: "Presidência da República", url: LEI },
  ],
  cta: "site",
  related: ["como-registrar-dominio-com-br", "criacao-de-site-campo-grande", "email-profissional-com-dominio"],
  Content,
};
