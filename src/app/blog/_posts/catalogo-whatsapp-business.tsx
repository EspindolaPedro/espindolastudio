import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CRIAR = "https://faq.whatsapp.com/833697274483076";
const SOBRE = "https://faq.whatsapp.com/405903568419894";
const COLECOES = "https://faq.whatsapp.com/2929318000711140";
const LINK = "https://faq.whatsapp.com/487917009931629";
const CARRINHO = "https://faq.whatsapp.com/1475761576240237";
const POLITICA = "https://faq.whatsapp.com/933578044281252";
const CONECTADO = "https://faq.whatsapp.com/1057141349534704";

function Content() {
  return (
    <>
      <p>
        Mandar foto e preço um por um no WhatsApp toma tempo e confunde o cliente. O catálogo do WhatsApp Business
        resolve isso: ele mostra seus produtos ou serviços dentro do próprio aplicativo, com foto, preço e descrição, e o
        cliente pode montar um carrinho e mandar o pedido pela conversa. Neste guia eu explico como montar o catálogo, o
        que o WhatsApp exige e quando ele deixa de ser suficiente, com base na Central de Ajuda oficial.
      </p>

      <h2>Como criar o catálogo no WhatsApp Business?</h2>
      <p>
        Segundo a <Ext href={CRIAR}>Central de Ajuda do WhatsApp</Ext>, o passo a passo no app é este:
      </p>
      <ol>
        <li>Toque no ícone de três pontos e depois em “Catálogo”.</li>
        <li>Toque em “Adicionar item”.</li>
        <li>Adicione até 10 imagens do produto ou serviço.</li>
        <li>Escreva o nome do item.</li>
        <li>Informe o país de origem, que é obrigatório.</li>
        <li>Se quiser, preencha preço, preço promocional, descrição, link para o site e código do produto.</li>
        <li>Toque em “Adicionar ao catálogo”.</li>
      </ol>
      <p>
        A página <Ext href={SOBRE}>Sobre o catálogo</Ext> explica que cada item precisa de nome exclusivo, pelo menos
        uma imagem e o país de origem. O catálogo aparece no perfil comercial da empresa.
      </p>
      <Note title="Os itens passam por análise">
        <p>
          O WhatsApp informa que os itens só aparecem para os clientes depois de aprovados. Se um item for reprovado,
          aparece um ícone vermelho de exclamação, e você pode tocar em “Solicitar outra análise”.
        </p>
      </Note>

      <h2>Quais recursos ajudam a vender mais?</h2>
      <Table
        caption="Recursos do catálogo, segundo a Central de Ajuda do WhatsApp"
        head={["Recurso", "Para que serve", "Detalhe importante"]}
        rows={[
          [
            <Ext key="col" href={COLECOES}>Coleções</Ext>,
            "Agrupar itens por categoria, como “Promoções” ou “Masculino”",
            "Cada coleção é analisada pela equipe do WhatsApp, em menos de 24 horas",
          ],
          [
            <Ext key="link" href={LINK}>Link do catálogo</Ext>,
            "Divulgar o catálogo inteiro ou um produto no Instagram, no site ou em outras conversas",
            "O link é gerado sozinho e não pode ser personalizado; coleção não tem link próprio",
          ],
          [
            <Ext key="car" href={CARRINHO}>Carrinho</Ext>,
            "O cliente escolhe vários itens e manda o pedido em uma mensagem",
            "Liga e desliga em Catálogo, Configurações, “Adicionar ao carrinho”; mudanças podem levar até 24 horas",
          ],
          [
            <Ext key="con" href={CONECTADO}>Catálogo conectado</Ext>,
            "Usar o mesmo catálogo do Gerenciador de Comércio da Meta",
            "Conexão feita pelo app de celular, com uma Página do Facebook ligada ao catálogo",
          ],
        ]}
      />

      <h2>O que não pode ser vendido pelo catálogo?</h2>
      <p>
        O catálogo segue a Política Comercial do WhatsApp. Segundo a{" "}
        <Ext href={POLITICA}>página oficial sobre as políticas</Ext>, empresas que vendem itens proibidos não podem usar
        os recursos comerciais, como o catálogo. Entre os exemplos citados estão bebidas alcoólicas, armas e munições,
        medicamentos com e sem receita, suplementos e moedas reais, virtuais ou de jogos. Se o seu negócio vende algum
        desses itens, o catálogo não é o caminho.
      </p>

      <h2>Quando o catálogo do WhatsApp deixa de ser suficiente?</h2>
      <ul>
        <li>
          <strong>Quando o volume de pedidos cresce.</strong> O pedido chega como mensagem, e alguém precisa responder,
          cobrar e controlar o estoque à mão.
        </li>
        <li>
          <strong>Quando você quer receber online.</strong> Uma loja virtual aceita Pix e cartão e registra o pedido
          sozinha. Veja como funciona o <Link href="/blog/pix-na-loja-virtual">Pix na loja virtual</Link>.
        </li>
        <li>
          <strong>Quando quer aparecer no Google.</strong> O catálogo vive dentro do WhatsApp; a loja virtual pode
          aparecer nas buscas e no Google Shopping.
        </li>
      </ul>
      <p>
        Muitas empresas começam pelo catálogo e depois migram para uma loja que manda os pedidos para o WhatsApp. Se
        esse é o seu momento, conheça a <Link href="/loja-virtual">criação de loja virtual da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "catalogo-whatsapp-business",
  title: "Catálogo do WhatsApp Business: como montar e vender pelo carrinho",
  seoTitle: "Catálogo do WhatsApp Business: como criar e vender",
  description:
    "Passo a passo para criar o catálogo do WhatsApp Business, usar coleções, link e carrinho, o que é proibido vender e quando migrar para uma loja virtual.",
  keyword: "catálogo WhatsApp Business",
  category: "Loja virtual",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "No app WhatsApp Business, toque nos três pontos, em Catálogo e em Adicionar item, envie até 10 imagens, informe nome e país de origem e, se quiser, preço e descrição. Os itens só aparecem depois de aprovados pelo WhatsApp. Com o carrinho ativado, o cliente monta o pedido e envia direto pela conversa.",
  faq: [
    {
      question: "Dá para divulgar o catálogo no Instagram?",
      answer:
        "Sim. Em Catálogo, escolha o item, toque nos três pontos e em “Copiar link”. O link do produto ou do catálogo inteiro pode ser compartilhado nas redes sociais, mas não pode ser personalizado.",
    },
    {
      question: "Por que meu produto não aparece no catálogo?",
      answer:
        "Os itens só aparecem depois de aprovados pelo WhatsApp. Item em análise ou reprovado não é exibido. No item reprovado, dá para pedir outra análise.",
    },
    {
      question: "Posso vender suplementos ou bebidas pelo catálogo?",
      answer:
        "Não. A Política Comercial do WhatsApp proíbe, entre outros, bebidas alcoólicas, suplementos, medicamentos, armas e moedas nos recursos comerciais.",
    },
    {
      question: "Como o pedido do carrinho chega para a empresa?",
      answer: "O cliente envia o carrinho direto para a empresa como uma mensagem na conversa do WhatsApp.",
    },
  ],
  sources: [
    { title: "Como criar e gerenciar um catálogo", publisher: "WhatsApp Ajuda", url: CRIAR },
    { title: "Sobre o catálogo", publisher: "WhatsApp Ajuda", url: SOBRE },
    { title: "Como criar e gerenciar coleções no seu catálogo", publisher: "WhatsApp Ajuda", url: COLECOES },
    { title: "Como compartilhar o link do catálogo", publisher: "WhatsApp Ajuda", url: LINK },
    { title: "Como usar o carrinho no WhatsApp Business", publisher: "WhatsApp Ajuda", url: CARRINHO },
    { title: "Como seguir a Política de Mensagens e as Políticas Comerciais do WhatsApp", publisher: "WhatsApp Ajuda", url: POLITICA },
    { title: "Sobre catálogos conectados no WhatsApp Business", publisher: "WhatsApp Ajuda", url: CONECTADO },
  ],
  cta: "loja",
  related: ["mensagens-automaticas-whatsapp-business", "vender-pelo-instagram-etiquetas-de-produto"],
  Content,
};
