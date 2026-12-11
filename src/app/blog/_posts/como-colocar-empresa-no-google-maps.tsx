import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GBP_ADD = "https://support.google.com/business/answer/2911778?hl=pt-BR";
const GBP_VERIFY = "https://support.google.com/business/answer/7107242?hl=pt-BR";
const GBP_RANKING = "https://support.google.com/business/answer/7091?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Quando alguém em Campo Grande pesquisa “dentista perto de mim” ou “oficina no Tiradentes”, o Google mostra um
        mapa com algumas empresas antes de qualquer site. Quem aparece ali recebe ligação, rota e mensagem sem pagar por
        clique. Neste guia eu explico como colocar a sua empresa no Google Maps com o Perfil da Empresa no Google, como
        funciona a verificação e o que o próprio Google diz que influencia a posição no mapa.
      </p>

      <h2>Quanto custa colocar a empresa no Google Maps?</h2>
      <p>
        Nada. Segundo a <Ext href={GBP_ADD}>Ajuda do Perfil da Empresa no Google</Ext>, você pode adicionar ou
        reivindicar a sua empresa sem custo. E o Google é claro em outro ponto: na{" "}
        <Ext href={GBP_RANKING}>página sobre classificação local</Ext>, afirma que não há como solicitar ou pagar por
        uma posição melhor nos resultados locais. Desconfie de quem vende “primeiro lugar garantido no Maps”.
      </p>

      <h2>Como cadastrar a empresa no Google?</h2>
      <p>O caminho depende de a empresa já aparecer ou não no mapa:</p>
      <Table
        head={["Situação", "O que fazer, segundo o Google"]}
        rows={[
          ["A empresa ainda não aparece no Maps", "Acesse business.google.com/add, siga o passo de adicionar a empresa ao Google e escolha uma forma de verificação"],
          ["A empresa já aparece, mas ninguém gerencia", "Encontre a empresa no Google Maps, use a opção de reivindicar a empresa, siga para o gerenciamento e escolha uma forma de verificação"],
        ]}
      />
      <p>
        A <Ext href={GBP_ADD}>Ajuda do Google</Ext> lembra que só empresas qualificadas para ter um Perfil da Empresa
        podem adicionar ou reivindicar um local. Por isso, confira as regras de qualificação antes de começar.
      </p>

      <h2>Como funciona a verificação?</h2>
      <p>
        Verificar é o que permite editar as informações da empresa no Google, como nome e horário. Segundo a{" "}
        <Ext href={GBP_VERIFY}>página de verificação</Ext>:
      </p>
      <ul>
        <li>
          As formas de verificação são definidas automaticamente pelo Google e não podem ser trocadas. Dependem do tipo
          de empresa, das informações públicas, da região e do horário.
        </li>
        <li>As opções citadas incluem telefone ou SMS, e-mail, chamada de vídeo ao vivo e cartão-postal.</li>
        <li>
          Se for por cartão-postal, a maioria dos códigos chega em até 14 dias e eles expiram depois de 30 dias. Enquanto
          espera, não altere nome, endereço ou categoria e não peça um novo código.
        </li>
        <li>Depois de concluída, a análise pode levar até 5 dias úteis.</li>
      </ul>

      <h2>O que faz a empresa aparecer mais no mapa?</h2>
      <p>
        O Google explica, na <Ext href={GBP_RANKING}>página de dicas de classificação local</Ext>, que os resultados
        locais se baseiam principalmente em três fatores:
      </p>
      <Table
        head={["Fator", "O que significa", "O que você controla"]}
        rows={[
          ["Relevância", "O quanto o perfil corresponde ao que a pessoa pesquisou", "Categoria certa, descrição e serviços bem preenchidos"],
          ["Distância", "A distância entre a empresa e quem está pesquisando", "Pouco: o endereço precisa ser o real"],
          ["Destaque", "O quanto a empresa é conhecida, incluindo links de outros sites e avaliações", "Avaliações, respostas, presença em outros sites e um site próprio"],
        ]}
      />
      <p>As dicas listadas pelo próprio Google são:</p>
      <ol>
        <li>verificar a empresa;</li>
        <li>
          manter as informações atualizadas: endereço completo, horários (inclusive especiais, como feriados), categoria
          e atributos. Segundo o Google, empresas com informações completas e precisas têm mais chance de aparecer;
        </li>
        <li>responder às avaliações;</li>
        <li>adicionar fotos e vídeos.</li>
      </ol>
      <Note title="Dica de quem faz isso todo dia">
        <p>
          Avaliação é o ponto em que a maioria das empresas para. Se quiser aumentar o número de avaliações sem
          desrespeitar as regras, leia{" "}
          <Link href="/blog/como-conseguir-avaliacoes-no-google">como conseguir mais avaliações no Google</Link>.
        </p>
      </Note>

      <h2>Preciso de site se já tenho o perfil no Google?</h2>
      <p>
        O perfil ajuda a ser encontrado, mas é limitado para convencer. O Google cita os links de outros sites como parte
        do destaque, e um site próprio permite mostrar serviços, preços, fotos de trabalhos e depoimentos com calma. Veja
        o que um site precisa ter em{" "}
        <Link href="/blog/criacao-de-site-campo-grande">criação de site em Campo Grande MS</Link> ou fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-colocar-empresa-no-google-maps",
  title: "Como colocar a sua empresa no Google Maps (e aparecer mais no mapa)",
  seoTitle: "Como colocar a empresa no Google Maps: passo a passo",
  description:
    "Passo a passo para cadastrar ou reivindicar a empresa no Google Maps com o Perfil da Empresa, como funciona a verificação e o que o Google diz que melhora a posição no mapa.",
  keyword: "como colocar empresa no Google Maps",
  category: "Sites",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "Para colocar a empresa no Google Maps, crie ou reivindique o Perfil da Empresa no Google, que é gratuito, e conclua a verificação indicada pelo Google. A posição no mapa depende principalmente de relevância, distância e destaque, e o Google afirma que não é possível pagar por uma classificação local melhor.",
  faq: [
    {
      question: "É pago colocar a empresa no Google Maps?",
      answer: "Não. O Google informa que é possível adicionar ou reivindicar a empresa sem custo, e que não dá para pagar por uma posição melhor nos resultados locais.",
    },
    {
      question: "Quanto tempo demora a verificação do Google Meu Negócio?",
      answer:
        "Depende do método. Por cartão-postal, a maioria dos códigos chega em até 14 dias. Depois de concluída a verificação, a análise pode levar até 5 dias úteis.",
    },
    {
      question: "Por que minha empresa não aparece no Google Maps?",
      answer:
        "Pode faltar verificação, informação incompleta ou categoria errada. O Google usa relevância, distância e destaque para montar os resultados locais.",
    },
    {
      question: "Posso escolher como verificar minha empresa?",
      answer: "Não. Segundo o Google, os métodos de verificação são definidos automaticamente e dependem do tipo de empresa, da região e de outras informações.",
    },
  ],
  sources: [
    { title: "Adicionar ou reivindicar o Perfil da Empresa no Google", publisher: "Ajuda do Perfil da Empresa no Google", url: GBP_ADD },
    { title: "Verificar a empresa no Google", publisher: "Ajuda do Perfil da Empresa no Google", url: GBP_VERIFY },
    { title: "Dicas para melhorar a classificação local no Google", publisher: "Ajuda do Perfil da Empresa no Google", url: GBP_RANKING },
  ],
  cta: "site",
  related: ["como-conseguir-avaliacoes-no-google", "criacao-de-site-campo-grande"],
  Content,
};
