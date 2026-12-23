import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const MJ =
  "https://www.gov.br/mj/pt-br/assuntos/noticias/senacon-determina-retirada-de-2-4-mil-anuncios-de-produtos-com-indicios-de-irregularidades-em-sete-plataformas";
const TECNOBLOG =
  "https://tecnoblog.net/noticias/amazon-meli-shopee-e-mais-lojas-tem-48-horas-para-derrubar-anuncios/";

function Content() {
  return (
    <>
      <p>
        Na semana do Natal, o governo federal mandou sete plataformas de comércio eletrônico tirarem do ar 2.486 anúncios.
        A ordem é para as plataformas, mas quem vende nelas também sente o efeito: um anúncio pode cair e os dados do
        vendedor ficam guardados. Veja o que foi decidido e o que conferir na sua loja.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Em 22 de dezembro de 2026, a Secretaria Nacional do Consumidor (Senacon) determinou, em caráter cautelar, a
        retirada de anúncios de produtos com indícios de irregularidades, segundo o{" "}
        <Ext href={MJ}>comunicado do Ministério da Justiça</Ext>. Os pontos principais:
      </p>
      <ul>
        <li>
          <strong>Prazo:</strong> 48 horas, contadas a partir do recebimento da intimação por cada plataforma.
        </li>
        <li>
          <strong>Multa:</strong> R$ 100 mil por dia para a plataforma que descumprir.
        </li>
        <li>
          <strong>Recurso:</strong> as empresas têm 10 dias para recorrer, sem suspensão automática da ordem.
        </li>
        <li>
          <strong>Registros:</strong> as plataformas precisam preservar os anúncios e os dados cadastrais e de vendas dos
          vendedores, que podem ser pedidos pelas autoridades.
        </li>
      </ul>
      <Table
        caption="Quem apontou os 2.486 anúncios, segundo o Ministério da Justiça"
        head={["Órgão", "Anúncios apontados"]}
        rows={[
          ["Ministério da Agricultura e Pecuária (MAPA)", "1.331"],
          ["Anvisa", "572"],
          ["Anatel", "548"],
          ["Secom", "35"],
        ]}
      />
      <p>
        A lista inclui equipamentos de telecomunicações não homologados, suplementos sem regularização sanitária,
        dispositivos médicos, produtos infantis, azeites, bebidas, pescados e sementes. O comunicado oficial não cita o
        nome das plataformas. O <Ext href={TECNOBLOG}>Tecnoblog</Ext> menciona Mercado Livre, Shopee, Amazon, Alibaba e
        AliExpress.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        <strong>Se você vende produto regular, a ordem não atinge os seus anúncios.</strong> Ela trata de uma lista
        específica de links. Ainda assim, a decisão recomenda que as plataformas criem filtros preventivos e monitorem
        republicações. Na minha leitura, isso pode significar mais pedidos de documento e mais anúncios barrados na
        entrada, inclusive de quem está certo e só preencheu mal o cadastro.
      </p>
      <p>
        <strong>Se você revende, a origem do produto virou assunto seu.</strong> Muita loja pequena compra de
        distribuidor e nunca pede o número de registro ou de homologação. Quando o anúncio cai, é o vendedor que fica com o
        estoque parado.
      </p>
      <p>
        <strong>Depender de um canal só continua arriscado.</strong> Quem vende apenas em marketplace pode perder a
        vitrine de um dia para o outro. Uma loja própria não livra ninguém de cumprir a lei, mas mantém o contato com os
        clientes e o histórico de vendas nas suas mãos.
      </p>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>Liste os produtos que dependem de órgão regulador: eletrônicos com rádio, suplementos, alimentos, saúde.</li>
        <li>Peça ao fornecedor a nota fiscal e o número de homologação ou registro de cada um, e guarde tudo.</li>
        <li>Coloque esses números na descrição do anúncio e na ficha do produto da sua loja.</li>
        <li>Pause por conta própria o que você não conseguir comprovar, antes que a plataforma faça isso.</li>
        <li>
          Confira se a sua loja mostra as{" "}
          <Link href="/blog/informacoes-obrigatorias-loja-virtual">informações obrigatórias do e-commerce</Link>.
        </li>
      </ol>
      <Note title="Na dúvida sobre um produto">
        <p>
          Este texto é informativo. Para saber se um item específico precisa de registro, consulte o órgão responsável ou um
          advogado antes de anunciar.
        </p>
      </Note>
      <p>
        Se você quer ter um canal de venda próprio ao lado do marketplace, veja como funciona a{" "}
        <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "senacon-retirada-de-anuncios-marketplaces",
  title: "Senacon manda marketplaces tirarem do ar 2.486 anúncios: o que muda para quem vende online",
  seoTitle: "Senacon e marketplaces: 2.486 anúncios fora do ar",
  description:
    "A Senacon deu 48 horas para sete plataformas retirarem 2.486 anúncios com indícios de irregularidade. Veja o que conferir se você vende online.",
  keyword: "Senacon anúncios marketplaces",
  category: "Notícias",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 4,
  answer:
    "Em 22 de dezembro de 2026, a Senacon determinou que sete plataformas de comércio eletrônico retirem 2.486 anúncios de produtos com indícios de irregularidades. O prazo é de 48 horas a partir da intimação, com multa de R$ 100 mil por dia para a plataforma que descumprir. Quem vende online deve conferir registro, homologação e nota de origem dos produtos.",
  faq: [
    {
      question: "A multa de R$ 100 mil é para o vendedor?",
      answer:
        "Não. Segundo o Ministério da Justiça, a multa diária é para a plataforma que descumprir a ordem. Os dados dos vendedores, porém, devem ser preservados e podem ser pedidos pelas autoridades.",
    },
    {
      question: "Quais produtos estão na lista?",
      answer:
        "Equipamentos de telecomunicações não homologados, suplementos sem regularização sanitária, dispositivos médicos, produtos infantis, azeites, bebidas, pescados e sementes, entre outros.",
    },
    {
      question: "Meu anúncio regular pode ser derrubado?",
      answer:
        "A ordem vale para uma lista específica de links. Mas a decisão recomenda filtros preventivos às plataformas, então vale deixar documentos e números de registro prontos para comprovar que o produto é regular.",
    },
  ],
  sources: [
    {
      title: "Senacon determina retirada de 2,4 mil anúncios de produtos com indícios de irregularidades em sete plataformas",
      publisher: "Ministério da Justiça e Segurança Pública",
      url: MJ,
      date: "22/12/2026",
    },
    {
      title: "Amazon, Meli, Shopee e mais lojas têm 48 horas para derrubar anúncios",
      publisher: "Tecnoblog",
      url: TECNOBLOG,
      date: "23/12/2026",
    },
  ],
  cta: "loja",
  related: ["informacoes-obrigatorias-loja-virtual", "conta-suspensa-merchant-center", "garantia-legal-produto-com-defeito-loja-virtual"],
  Content,
};
