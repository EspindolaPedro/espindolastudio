import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const RANKING = "https://support.google.com/business/answer/7091?hl=pt-BR";
const TIPS = "https://support.google.com/business/answer/3474122?hl=pt-BR";
const LINK_QR = "https://support.google.com/business/answer/16816815?hl=pt-BR";
const POLICY = "https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR";
const REPORT = "https://support.google.com/business/answer/4596773?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Quando alguém em Campo Grande procura “dentista perto de mim” ou “loja de roupas no centro”, as estrelas ao lado
        do nome da empresa pesam na escolha antes mesmo de o cliente abrir o site. Neste guia eu mostro como pedir
        avaliações no Google do jeito certo, como responder as negativas e o que é proibido pelas regras do Google, com
        base nas páginas oficiais de ajuda do Perfil da Empresa e do Google Maps.
      </p>

      <h2>Avaliações ajudam a aparecer mais no Google?</h2>
      <p>
        Sim. Na página <Ext href={RANKING}>Dicas para melhorar sua classificação local no Google</Ext>, o Google explica
        que os resultados locais se baseiam principalmente em relevância, distância e destaque, e que avaliações entram
        no destaque: quanto mais avaliações e classificações positivas a empresa tiver, melhor tende a ser a classificação
        local. A mesma página diz que não há como pagar por uma posição melhor.
      </p>
      <p>
        Ou seja, avaliação não é só vaidade. É um dos poucos fatores do ranking local que dependem diretamente do seu
        atendimento. Se você ainda está montando a presença digital, o post sobre{" "}
        <Link href="/blog/criacao-de-site-campo-grande">criação de site em Campo Grande</Link> mostra como o site e o
        Perfil da Empresa se ajudam.
      </p>

      <h2>Como pedir avaliações para os clientes?</h2>
      <p>
        O Google oferece um link e um QR code prontos. Pelo passo a passo da página{" "}
        <Ext href={LINK_QR}>Criar um link ou QR code para pedir avaliações</Ext>:
      </p>
      <ol>
        <li>acesse o seu Perfil da Empresa em business.google.com;</li>
        <li>selecione “Ler avaliações” e depois “Receber mais avaliações”;</li>
        <li>copie o link ou baixe o QR code (segundo o Google, o QR code só pode ser gerado no navegador do computador).</li>
      </ol>
      <p>Onde usar o link ou o QR code, de acordo com as sugestões da própria página e o que funciona no dia a dia:</p>
      <Table
        head={["Momento", "Como pedir"]}
        rows={[
          ["Logo depois do atendimento", "Mensagem curta no WhatsApp com o link"],
          ["Na entrega do pedido", "QR code impresso no comprovante ou na embalagem"],
          ["No balcão ou na recepção", "Placa com o QR code"],
          ["No pós-venda por e-mail", "Link no e-mail de agradecimento"],
        ]}
      />

      <h2>O que é proibido ao pedir avaliações?</h2>
      <p>
        Aqui está o ponto em que muita empresa erra sem saber. A política de{" "}
        <Ext href={POLICY}>conteúdo proibido e restrito do Google Maps</Ext> diz que as contribuições precisam refletir
        uma experiência real, e proíbe que comerciantes:
      </p>
      <ul>
        <li>
          <strong>ofereçam incentivo em troca de avaliação</strong>, como pagamento, desconto, brinde ou serviço grátis;
        </li>
        <li>
          <strong>ofereçam incentivo para remover uma avaliação negativa</strong>;
        </li>
        <li>
          <strong>peçam avaliações positivas de forma seletiva</strong>, ou seja, mandar o link só para quem gostou, ou
          desencorajar avaliações negativas;
        </li>
        <li>
          <strong>publiquem avaliações com conflito de interesse</strong>, como de familiares, sócios ou funcionários, ou
          avaliem concorrentes;
        </li>
        <li>
          <strong>pressionem funcionários</strong> a conseguir um número de avaliações ou um conteúdo específico.
        </li>
      </ul>
      <p>
        O que é permitido: pedir e incentivar que os clientes publiquem uma experiência genuína, sem oferecer nada em
        troca e sem tentar influenciar o conteúdo. Na prática, peça para todos os clientes, não só para os satisfeitos.
      </p>
      <Note title="“Sorteio para quem avaliar” também conta">
        <p>
          Promoções do tipo “avalie e concorra” ou “avalie e ganhe 10% de desconto” são incentivos. Segundo as{" "}
          <Ext href={TIPS}>dicas oficiais do Google</Ext>, oferecer incentivo em troca de avaliações é estritamente
          proibido.
        </p>
      </Note>

      <h2>Como responder avaliações negativas?</h2>
      <p>
        A página <Ext href={TIPS}>Dicas para receber mais avaliações</Ext> recomenda responder com gentileza e
        profissionalismo, e dá orientações específicas para as críticas:
      </p>
      <ul>
        <li>nunca compartilhe informações pessoais do cliente nem faça ataques pessoais;</li>
        <li>convide a pessoa a continuar a conversa por telefone ou e-mail;</li>
        <li>admita o erro quando for o caso, peça desculpas, e não assuma culpa pelo que está fora do seu controle;</li>
        <li>seja breve, assine com nome ou iniciais e responda em tempo hábil;</li>
        <li>não use a resposta para fazer propaganda ou oferecer promoções.</li>
      </ul>
      <p>
        Lembre que a resposta é lida pelos próximos clientes, não só por quem reclamou. Uma resposta calma e com solução
        costuma passar mais confiança do que um perfil só com cinco estrelas.
      </p>

      <h2>Dá para remover uma avaliação ruim?</h2>
      <p>
        Só se ela violar as políticas, como conteúdo falso, ofensivo ou de quem nunca foi cliente. A página{" "}
        <Ext href={REPORT}>Denunciar avaliações impróprias</Ext> é clara: não denuncie uma avaliação só porque discorda
        dela. O caminho é acessar o perfil, abrir “Ler avaliações”, clicar em “Denunciar” ao lado da avaliação e escolher
        o motivo. A análise pode levar vários dias, e, se o Google entender que não houve violação, existe uma contestação
        única por avaliação.
      </p>

      <h2>Avaliação substitui site e anúncio?</h2>
      <p>
        Não, elas se somam. As avaliações ajudam quem já encontrou você a decidir; o site explica o serviço e capta o
        contato; e os anúncios aceleram a chegada de novos clientes. Se quiser um site pronto para converter essa
        visita, fale com a Espindola Studio pela página de <Link href="/">criação de sites</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-conseguir-avaliacoes-no-google",
  title: "Como conseguir mais avaliações no Google sem desrespeitar as regras",
  seoTitle: "Como conseguir avaliações no Google para sua empresa",
  description:
    "Como pedir avaliações no Google com link e QR code, o que as políticas do Google Maps proíbem, como responder críticas e quando dá para remover uma avaliação.",
  keyword: "avaliações no Google",
  category: "Sites",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 6,
  answer:
    "Peça avaliações a todos os clientes, logo após o atendimento, usando o link ou o QR code gerado no Perfil da Empresa no Google. É proibido oferecer qualquer incentivo, pedir avaliação só para clientes satisfeitos ou usar avaliações de familiares e funcionários. Responda todas com educação, inclusive as negativas, porque avaliações contam para a classificação local.",
  faq: [
    {
      question: "Posso dar desconto para quem avaliar minha empresa no Google?",
      answer:
        "Não. A política do Google Maps proíbe oferecer pagamento, desconto, produto ou serviço grátis em troca de avaliações, e as dicas oficiais do Perfil da Empresa dizem que isso é estritamente proibido.",
    },
    {
      question: "Como gerar o link para pedir avaliações?",
      answer:
        "No Perfil da Empresa (business.google.com), selecione “Ler avaliações” e depois “Receber mais avaliações”. Ali você copia o link ou baixa o QR code, que só pode ser gerado pelo navegador do computador.",
    },
    {
      question: "Posso pedir avaliação só para os clientes que gostaram?",
      answer:
        "Não. A política de conteúdo do Google Maps proíbe pedir avaliações positivas de forma seletiva e desencorajar avaliações negativas. O pedido deve ir para todos os clientes.",
    },
    {
      question: "Avaliações melhoram a posição no Google Maps?",
      answer:
        "Sim. O Google informa que avaliações fazem parte do fator destaque, e que quanto mais avaliações e classificações positivas, melhor tende a ser a classificação local.",
    },
  ],
  sources: [
    { title: "Dicas para melhorar sua classificação local no Google", publisher: "Ajuda do Perfil da Empresa no Google", url: RANKING },
    { title: "Dicas para receber mais avaliações", publisher: "Ajuda do Perfil da Empresa no Google", url: TIPS },
    { title: "Criar um link ou QR code para pedir avaliações", publisher: "Ajuda do Perfil da Empresa no Google", url: LINK_QR },
    { title: "Conteúdo proibido e restrito", publisher: "Google Maps, Políticas de contribuição", url: POLICY },
    { title: "Denunciar avaliações impróprias no seu Perfil da Empresa", publisher: "Ajuda do Perfil da Empresa no Google", url: REPORT },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "google-ads-ou-meta-ads"],
  Content,
};
