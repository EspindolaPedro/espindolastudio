import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const FASE = "https://www.facebook.com/business/help/112167992830700?locale=pt_BR";
const EDICOES = "https://www.facebook.com/business/help/316478108955072?locale=pt_BR";
const LIMITADO = "https://www.facebook.com/business/help/269269737396981?locale=pt_BR";

function Content() {
  return (
    <>
      <p>
        Você publica o anúncio, o primeiro dia sai caro, troca a imagem, muda o público, mexe na verba e nada melhora. Pode
        ser que o problema seja justamente mexer demais. O Meta Ads precisa de um tempo para aprender, e cada mudança grande
        faz esse trabalho começar de novo.
      </p>

      <h2>O que é a fase de aprendizado do Meta Ads?</h2>
      <p>
        É o período em que o sistema testa para quem e como mostrar o seu conjunto de anúncios. A{" "}
        <Ext href={FASE}>Central de Ajuda da Meta</Ext> avisa que, nessa fase, o resultado oscila mais e o custo costuma ser
        maior. Na coluna “Veiculação” do Gerenciador de Anúncios, aparece o status “Aprendizado”.
      </p>

      <h2>Quanto tempo dura?</h2>
      <p>
        Não há um número fixo de dias. O conjunto costuma sair da fase depois de cerca de 50 resultados na semana seguinte à
        última edição significativa. Resultado é o que você escolheu otimizar: conversa, cadastro ou compra.
      </p>

      <h2>O que faz o aprendizado recomeçar?</h2>
      <Table
        caption="Edições no conjunto de anúncios, segundo a Meta"
        head={["Edição", "Reinicia o aprendizado?"]}
        rows={[
          ["Mudar o público (direcionamento)", "Sim"],
          ["Mudar texto, imagem ou vídeo do anúncio", "Sim"],
          ["Adicionar um anúncio novo ao conjunto", "Sim"],
          ["Mudar o evento de otimização ou a estratégia de lance", "Sim"],
          ["Pausar por sete dias ou mais", "Sim, quando você reativar"],
          ["Mudar o orçamento", "Depende do tamanho da mudança"],
        ]}
      />
      <p>
        Sobre o orçamento, a <Ext href={EDICOES}>própria Meta dá um exemplo</Ext>: passar de US$ 100 para US$ 101
        provavelmente não reinicia nada, mas pular de US$ 100 para US$ 1.000 pode reiniciar.
      </p>

      <h2>O que significa “Aprendizado limitado”?</h2>
      <p>
        É o aviso de que o conjunto dificilmente vai chegar aos cerca de 50 resultados na semana. A{" "}
        <Ext href={LIMITADO}>Meta diz que não é uma penalidade</Ext>. As causas comuns são público pequeno, verba baixa, muitos
        anúncios ao mesmo tempo ou um objetivo que acontece pouco.
      </p>

      <h2>Com pouca verba, dá para sair do aprendizado?</h2>
      <p>
        Faça a conta antes de se preocupar com o status. Com R$ 30 por dia, você investe R$ 210 por semana. Para ter 50
        resultados, cada um precisaria custar até R$ 4,20. Isso pode ser possível para conversas, mas é raro para vendas.
      </p>
      <p>
        Um exemplo nosso: em um e-commerce de temperos, foram R$ 2.674 investidos e 42 compras, cerca de R$ 64 por compra. A
        esse custo, 50 compras em uma semana pediriam perto de R$ 3.200. A campanha teve R$ 8.530 em vendas mesmo assim.
      </p>
      <Note title="O status não paga as contas">
        <p>
          Para empresa pequena, nossa leitura é: aprendizado limitado é um sinal para simplificar a campanha, não um motivo
          para desligar o que está dando lucro. Olhe primeiro o custo por venda.
        </p>
      </Note>

      <h2>O que fazer para ajudar o sistema?</h2>
      <ol>
        <li>Junte conjuntos parecidos, em vez de dividir uma verba pequena em vários.</li>
        <li>Suba menos anúncios por vez, mas bem diferentes entre si.</li>
        <li>Evite público apertado demais para a sua cidade.</li>
        <li>
          Se a venda é rara, teste otimizar para uma ação mais frequente. A Meta cita trocar compra por adição ao carrinho.
        </li>
        <li>Agrupe as mudanças em um dia só e espere antes de julgar o resultado.</li>
        <li>
          Para comparar ideias sem bagunçar a campanha, use o{" "}
          <Link href="/blog/teste-ab-meta-ads">teste A/B do Meta Ads</Link>.
        </li>
      </ol>
      <p>
        Ainda está definindo a verba? Veja <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego
        pago</Link>. Se prefere deixar a operação com a gente, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "fase-de-aprendizado-meta-ads",
  title: "Fase de aprendizado no Meta Ads: quanto dura e o que faz o anúncio começar do zero",
  seoTitle: "Fase de aprendizado no Meta Ads: quanto dura",
  description:
    "Entenda a fase de aprendizado do Meta Ads, os cerca de 50 resultados por semana, o que reinicia o processo e o que fazer com aprendizado limitado.",
  keyword: "fase de aprendizado Meta Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  readingMinutes: 4,
  answer:
    "A fase de aprendizado é o período em que o Meta Ads testa a melhor forma de mostrar o seu conjunto de anúncios. Ela costuma terminar após cerca de 50 resultados na semana seguinte à última edição significativa. Mudar público, criativo, evento de otimização ou lance faz o processo recomeçar, então evite mexer todo dia.",
  faq: [
    {
      question: "Posso mexer no anúncio durante a fase de aprendizado?",
      answer:
        "Pode, mas a Meta recomenda esperar. Edições significativas reiniciam o aprendizado e atrasam a otimização. Corrija erros graves e deixe os ajustes finos para depois.",
    },
    {
      question: "Aumentar o orçamento reinicia o aprendizado?",
      answer:
        "Depende do tamanho do aumento. Um ajuste pequeno provavelmente não reinicia, e um salto grande pode reiniciar, segundo a Meta.",
    },
    {
      question: "Aprendizado limitado é punição?",
      answer:
        "Não. É um aviso de que o conjunto não deve receber resultados suficientes com a configuração atual. Juntar conjuntos, ampliar o público ou rever a verba costuma ajudar.",
    },
  ],
  sources: [
    { title: "Sobre a fase de aprendizado para conjuntos de anúncios", publisher: "Meta", url: FASE },
    { title: "Sobre edições significativas e fase de aprendizado", publisher: "Meta", url: EDICOES },
    { title: "Sobre o aprendizado limitado", publisher: "Meta", url: LIMITADO },
  ],
  cta: "trafego",
  related: ["teste-ab-meta-ads", "quanto-investir-em-trafego-pago", "remarketing-publico-personalizado-meta-ads"],
  Content,
};
