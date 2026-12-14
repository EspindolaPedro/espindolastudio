import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const WA_RECURSOS = "https://whatsappbusiness.com/pt-br/products/business-app-features/";
const WA_AGENT = "https://whatsappbusiness.com/pt-br/products/business-app-ai-agent/";

function Content() {
  return (
    <>
      <p>
        Antes de pensar em chatbot ou em inteligência artificial, existe uma automação que quase toda pequena empresa
        pode ligar hoje, no próprio celular: as mensagens automáticas do app WhatsApp Business. Elas resolvem
        o problema do cliente que manda mensagem às 22h e fica sem resposta até o dia seguinte. Neste guia eu mostro
        quais são, para que serve cada uma e como escrever as mensagens.
      </p>

      <h2>Quais automações o app WhatsApp Business tem?</h2>
      <p>
        Segundo a página oficial de <Ext href={WA_RECURSOS}>recursos do app WhatsApp Business</Ext>, estas são as
        ferramentas que ajudam a automatizar e organizar o atendimento:
      </p>
      <Table
        head={["Recurso", "O que faz, segundo o WhatsApp", "Melhor uso"]}
        rows={[
          ["Mensagem de saudação", "Envia automaticamente uma mensagem de boas-vindas para novos clientes que iniciam uma conversa", "Apresentar a empresa e dizer o que o cliente deve mandar"],
          ["Mensagem de ausência", "Responde automaticamente mensagens recebidas fora do horário de atendimento e informa quando você volta", "Noites, fins de semana e feriados"],
          ["Respostas rápidas", "Atalhos para as mensagens que você envia com frequência", "Preços, endereço, formas de pagamento, prazo de entrega"],
          ["Etiquetas", "Organizam e filtram conversas importantes", "Separar “novo orçamento”, “aguardando pagamento”, “cliente fechado”"],
          ["Catálogo", "Vitrine de produtos e serviços que pode ser compartilhada no WhatsApp, Facebook e Instagram", "Mandar o link em vez de várias fotos soltas"],
        ]}
      />
      <p>
        A mesma página informa que o perfil comercial pode mostrar o horário de atendimento e o site da empresa. Vale
        preencher, porque é a primeira coisa que o cliente vê quando abre o seu contato.
      </p>

      <h2>Como escrever uma boa mensagem de saudação?</h2>
      <p>A saudação funciona melhor quando já adianta o próximo passo. Um modelo simples:</p>
      <Note title="Exemplo de saudação">
        <p>
          Olá! Aqui é da [Nome da empresa]. Para agilizar, me conte: qual serviço você procura e em qual bairro está? Se
          preferir, veja nosso catálogo aqui no perfil. Respondemos de segunda a sexta, das 8h às 18h.
        </p>
      </Note>
      <p>
        Repare que ela pede as informações que você precisaria perguntar de qualquer jeito. Quando a pessoa da equipe
        abre a conversa, metade do trabalho já está feito.
      </p>

      <h2>E a mensagem de ausência?</h2>
      <p>
        O erro mais comum é escrever só “estamos fora do horário”. A mensagem de ausência deve dizer quando o cliente
        vai ser atendido e o que ele pode fazer enquanto isso:
      </p>
      <Note title="Exemplo de ausência">
        <p>
          Oi! Nosso atendimento agora está fechado e volta amanhã às 8h. Deixe sua dúvida aqui que respondemos por ordem
          de chegada. Se for pedido, você também pode comprar direto pelo site: [link].
        </p>
      </Note>

      <h2>Quais respostas rápidas toda empresa deveria ter?</h2>
      <ul>
        <li>Endereço com link do Google Maps e horário de funcionamento.</li>
        <li>Formas de pagamento, incluindo a chave Pix da empresa.</li>
        <li>Tabela de preços ou faixa de valores dos serviços mais pedidos.</li>
        <li>Prazo de entrega ou de execução.</li>
        <li>Política de troca e devolução, se você vende produto.</li>
        <li>Pedido de avaliação no Google depois do atendimento.</li>
      </ul>
      <p>
        Sobre o último item, o guia de{" "}
        <Link href="/blog/como-conseguir-avaliacoes-no-google">como conseguir avaliações no Google</Link> explica o que
        pode e o que não pode fazer.
      </p>

      <h2>E a IA da Meta no WhatsApp Business?</h2>
      <p>
        A Meta também tem o <Ext href={WA_AGENT}>Meta Business Agent</Ext>, um agente de IA que, segundo a página
        oficial, responde clientes 24 horas por dia, aprende com a Página do Facebook, com conversas anteriores e com o
        site, e tem a opção de transferir para um humano. A página informa que ele está disponível para empresas
        qualificadas em mercados selecionados, e que alguns recursos podem não estar disponíveis para todas. Por isso,
        confira no menu Ferramentas do seu app se a opção já aparece para você.
      </p>
      <p>
        Na minha visão, a ordem certa é: primeiro organizar saudação, ausência, respostas rápidas e etiquetas. Só
        depois pensar em IA. Se o volume de mensagens já passou do que a equipe consegue responder, aí vale ler o guia
        de <Link href="/blog/atendimento-com-ia-no-whatsapp">atendimento com IA no WhatsApp</Link>, que compara o app e
        a API. E, se quiser ajuda para automatizar o atendimento da sua empresa, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "mensagens-automaticas-whatsapp-business",
  title: "Mensagens automáticas no WhatsApp Business: saudação, ausência e respostas rápidas",
  seoTitle: "Mensagem automática no WhatsApp Business: guia com modelos",
  description:
    "Como usar a mensagem de saudação, a mensagem de ausência, as respostas rápidas e as etiquetas do app WhatsApp Business, com modelos prontos para a sua empresa.",
  keyword: "mensagem automática WhatsApp Business",
  category: "IA e automação",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  readingMinutes: 5,
  answer:
    "O próprio app WhatsApp Business tem automações prontas: a mensagem de saudação, enviada a novos clientes que iniciam conversa; a mensagem de ausência, que responde fora do horário de atendimento; e as respostas rápidas, atalhos para mensagens frequentes. Com etiquetas e catálogo, elas já organizam o atendimento de uma pequena empresa antes de qualquer chatbot.",
  faq: [
    {
      question: "Preciso de chatbot para ter mensagem automática no WhatsApp?",
      answer:
        "Não. A saudação, a ausência e as respostas rápidas são recursos do próprio app WhatsApp Business, configurados no celular. Chatbot e integrações com sistemas dependem da API.",
    },
    {
      question: "Qual a diferença entre saudação e ausência?",
      answer:
        "A saudação é enviada a novos clientes que iniciam uma conversa. A ausência responde mensagens recebidas fora do horário de atendimento e avisa quando a empresa volta.",
    },
    {
      question: "O WhatsApp Business tem IA para responder clientes?",
      answer:
        "A Meta oferece o Meta Business Agent, um agente de IA que responde clientes e pode transferir para um humano. Segundo a Meta, ele está disponível para empresas qualificadas em mercados selecionados.",
    },
  ],
  sources: [
    { title: "Recursos do app WhatsApp Business", publisher: "WhatsApp Business (Meta)", url: WA_RECURSOS },
    { title: "Meta Business Agent no WhatsApp", publisher: "WhatsApp Business (Meta)", url: WA_AGENT },
  ],
  cta: "site",
  related: ["atendimento-com-ia-no-whatsapp", "anuncio-clique-para-whatsapp-meta-ads"],
  Content,
};
