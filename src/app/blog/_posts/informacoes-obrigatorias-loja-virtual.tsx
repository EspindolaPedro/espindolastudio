import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const DECRETO = "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm";
const CDC = "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm";

function Content() {
  return (
    <>
      <p>
        Loja virtual no Brasil tem regra própria. O <Ext href={DECRETO}>Decreto 7.962/2013</Ext>, que regulamenta o
        Código de Defesa do Consumidor para o comércio eletrônico, diz quais informações precisam estar no site, como
        deve ser o atendimento e como tratar o arrependimento. Muita loja pequena descumpre sem saber, e isso pesa
        quando aparece uma reclamação. Neste guia eu resumo o que o decreto exige e transformo em uma lista para você
        conferir a sua loja.
      </p>

      <h2>Quais informações a loja virtual precisa mostrar?</h2>
      <p>
        O artigo 2º do decreto manda que o site mostre, em local de destaque e de fácil visualização:
      </p>
      <Table
        caption="Informações obrigatórias no site (Decreto 7.962/2013, art. 2º)"
        head={["O que mostrar", "Onde costuma ficar na loja"]}
        rows={[
          ["Nome empresarial e CNPJ (ou CPF, quando houver)", "Rodapé de todas as páginas"],
          ["Endereço físico e eletrônico e outros dados para contato", "Rodapé e página de contato"],
          ["Características essenciais do produto, incluindo riscos à saúde e à segurança", "Página do produto"],
          ["Preço com as despesas adicionais discriminadas, como entrega ou seguros", "Página do produto e carrinho"],
          ["Condições da oferta: formas de pagamento, disponibilidade, forma e prazo de entrega", "Página do produto e checkout"],
          ["Restrições da oferta, de forma clara e ostensiva", "Junto da oferta, não escondido em outra página"],
        ]}
      />
      <p>
        O <Ext href={CDC}>artigo 31 do Código de Defesa do Consumidor</Ext> completa: as informações sobre o produto
        precisam ser corretas, claras, precisas, ostensivas e em língua portuguesa, incluindo preço, garantia, prazo de
        validade e origem.
      </p>

      <h2>O que o decreto exige no atendimento?</h2>
      <p>O artigo 4º lista o que a loja precisa oferecer no processo de compra e depois dele:</p>
      <ul>
        <li>Um resumo do contrato antes da compra, destacando as cláusulas que limitam direitos.</li>
        <li>Ferramentas para o cliente identificar e corrigir erros antes de finalizar o pedido.</li>
        <li>Confirmação imediata de que o pedido foi recebido.</li>
        <li>O contrato disponível em um formato que o cliente possa guardar e reproduzir.</li>
        <li>Um canal de atendimento eletrônico para dúvidas, reclamações e cancelamento.</li>
        <li>Confirmação imediata do recebimento das solicitações do cliente, pelo mesmo meio que ele usou.</li>
        <li>Mecanismos de segurança no pagamento e no tratamento dos dados do cliente.</li>
      </ul>
      <Note title="Prazo de resposta">
        <p>
          O parágrafo único do artigo 4º diz que a resposta às demandas do cliente feitas no canal de atendimento deve
          ser enviada em até cinco dias. Ter um WhatsApp ou e-mail de atendimento e ninguém respondendo é um problema
          legal, não só de imagem.
        </p>
      </Note>

      <h2>E o direito de arrependimento?</h2>
      <p>
        O artigo 5º do decreto obriga a loja a informar, de forma clara, como o cliente exerce o arrependimento, e a
        aceitar o pedido pela mesma ferramenta usada na compra. A loja também precisa avisar imediatamente o banco ou a
        administradora do cartão para que a cobrança não seja lançada ou seja estornada. O prazo de 7 dias vem do artigo
        49 do CDC. Expliquei os detalhes no guia sobre{" "}
        <Link href="/blog/direito-de-arrependimento-loja-virtual">devolução e o prazo de 7 dias</Link>.
      </p>

      <h2>O que acontece se a loja não cumprir?</h2>
      <p>
        O artigo 7º do decreto diz que o descumprimento leva às sanções previstas no artigo 56 do Código de Defesa do
        Consumidor. Além disso, informação faltando no site gera desconfiança, e desconfiança derruba a conversão.
      </p>

      <h2>Checklist rápido para conferir a sua loja</h2>
      <ol>
        <li>Rodapé com razão social, CNPJ, endereço, e-mail e telefone ou WhatsApp.</li>
        <li>Frete calculado e mostrado antes do pagamento, separado do preço do produto.</li>
        <li>Prazo de entrega visível na página do produto ou no carrinho.</li>
        <li>Página de trocas e devoluções explicando como pedir o arrependimento.</li>
        <li>E-mail automático confirmando o pedido logo após a compra.</li>
        <li>Canal de atendimento com resposta em até cinco dias.</li>
        <li>Site com HTTPS e pagamento por plataforma segura.</li>
      </ol>
      <p>
        Nas lojas que a Espindola Studio entrega, como Uniformes Mundial e Rari Modas, esses itens fazem parte da
        estrutura desde o início. Se quiser uma loja virtual pronta para vender dentro das regras, conheça a{" "}
        <Link href="/loja-virtual">criação de loja virtual</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "informacoes-obrigatorias-loja-virtual",
  title: "Informações obrigatórias na loja virtual: o que o Decreto do e-commerce exige",
  seoTitle: "Informações obrigatórias na loja virtual (Decreto 7.962)",
  description:
    "Veja o que o Decreto 7.962/2013 exige de toda loja virtual: CNPJ e endereço no site, preço com frete, atendimento com resposta em 5 dias e arrependimento.",
  keyword: "informações obrigatórias loja virtual",
  category: "Loja virtual",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "Pelo Decreto 7.962/2013, a loja virtual precisa mostrar em local de destaque o nome empresarial e o CNPJ, endereço físico e eletrônico, as características do produto, o preço com despesas como frete discriminadas e as condições da oferta. Também precisa confirmar o pedido na hora, ter atendimento eletrônico com resposta em até cinco dias e explicar como exercer o arrependimento.",
  faq: [
    {
      question: "Loja virtual precisa mostrar o CNPJ no site?",
      answer:
        "Sim. O artigo 2º do Decreto 7.962/2013 exige o nome empresarial e o número de inscrição (CNPJ, ou CPF quando for o caso) em local de destaque e de fácil visualização.",
    },
    {
      question: "Qual o prazo para responder reclamações na loja virtual?",
      answer:
        "O parágrafo único do artigo 4º do decreto diz que a resposta às demandas do consumidor deve ser enviada em até cinco dias.",
    },
    {
      question: "O frete precisa aparecer separado do preço?",
      answer:
        "Sim. O decreto exige a discriminação, no preço, de despesas adicionais ou acessórias, como as de entrega ou seguros.",
    },
  ],
  sources: [
    { title: "Decreto nº 7.962, de 15 de março de 2013", publisher: "Planalto", url: DECRETO },
    { title: "Lei nº 8.078, de 11 de setembro de 1990 (Código de Defesa do Consumidor)", publisher: "Planalto", url: CDC },
  ],
  cta: "loja",
  related: ["direito-de-arrependimento-loja-virtual", "quanto-custa-loja-virtual"],
  Content,
};
