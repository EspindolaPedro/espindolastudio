import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ESPECIAL = "https://support.google.com/business/answer/6303076?hl=pt-BR";
const EDITAR = "https://support.google.com/business/answer/3039617?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Na semana do Ano Novo, muita gente abre o Google para ver se a loja está aberta. Se o seu perfil diz “aberto” e a porta
        está fechada, você perde a viagem do cliente e, às vezes, ganha uma avaliação ruim. O ajuste leva poucos minutos e não
        mexe no seu horário normal.
      </p>

      <h2>O que é o horário de funcionamento especial?</h2>
      <p>
        É um horário que vale só para as datas que você escolher, como feriados, eventos e recessos curtos. Depois delas, volta
        a valer o horário de sempre. Segundo a <Ext href={ESPECIAL}>ajuda do Perfil da Empresa</Ext>, ele serve para mudanças
        temporárias ou para quem vai fechar por até seis dias seguidos.
      </p>

      <h2>Como colocar o horário de feriado no Google?</h2>
      <ol>
        <li>Entre na Conta do Google que administra o perfil da empresa.</li>
        <li>Acesse o Perfil da Empresa, escolha editar as informações comerciais e abra a parte de horário.</li>
        <li>Ao lado de “Horário de funcionamento especial”, toque em editar.</li>
        <li>Confirme uma data sugerida ou adicione a sua.</li>
        <li>Se for fechar, deixe marcada a caixa “Fechada”. Se for abrir, desmarque e informe o horário.</li>
        <li>Salve e pesquise o nome da empresa para conferir.</li>
      </ol>

      <h2>Horário especial ou “temporariamente fechada”?</h2>
      <Table
        caption="Qual opção usar em cada caso"
        head={["Situação", "O que usar"]}
        rows={[
          ["Fechar em um feriado", "Horário especial, marcado como fechada"],
          ["Abrir só meio período na véspera", "Horário especial, com o novo horário"],
          ["Recesso de até seis dias seguidos", "Horário especial em cada data"],
          ["Férias coletivas de sete dias ou mais", "Marcar como temporariamente fechada"],
          ["Entrega em horário diferente do balcão", "“Mais horários de funcionamento”"],
        ]}
      />
      <Note title="Detalhe que faz o horário não aparecer">
        <p>
          Para o horário especial ser exibido, o perfil precisa estar como aberto com horário normal. Se a empresa estiver
          marcada como temporariamente fechada, ele não aparece.
        </p>
      </Note>

      <h2>Vou abrir normalmente. Preciso mexer?</h2>
      <p>
        O Google recomenda confirmar o horário nos feriados oficiais mesmo quando nada muda. Assim o cliente vê que a
        informação foi conferida. Para quem abre quando os concorrentes fecham, isso é uma vantagem simples de mostrar.
      </p>

      <h2>Onde mais avisar?</h2>
      <p>Aproveite e deixe tudo com a mesma informação:</p>
      <ul>
        <li>
          Na <Link href="/blog/mensagens-automaticas-whatsapp-business">mensagem de ausência do WhatsApp Business</Link>, com a
          data de retorno.
        </li>
        <li>No rodapé e na página de contato do site.</li>
        <li>Nos destaques do Instagram.</li>
        <li>
          Nos anúncios: se ninguém vai responder, ajuste a{" "}
          <Link href="/blog/programacao-de-anuncios-google-ads">programação dos anúncios</Link> para não pagar por contato
          perdido.
        </li>
      </ul>
      <p>
        Outros dados do perfil, como telefone, área atendida e categoria, podem ser revistos na mesma hora. O Google explica
        cada campo na página sobre <Ext href={EDITAR}>como editar o Perfil da Empresa</Ext>. E, se o site ainda mostra o
        horário de dois anos atrás, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "horario-de-feriado-no-google-perfil-da-empresa",
  title: "Horário de feriado no Google: como avisar que a empresa abre ou fecha no Ano Novo",
  seoTitle: "Horário de feriado no Google: como atualizar",
  description:
    "Passo a passo para colocar o horário especial de feriado no Perfil da Empresa no Google e saber quando marcar como temporariamente fechada.",
  keyword: "horário de feriado no Google",
  category: "Sites",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "Para avisar o horário de feriado no Google, acesse o Perfil da Empresa, edite o horário e adicione um “horário de funcionamento especial” para a data, marcando como fechada ou informando o novo horário. Ele vale só para as datas escolhidas e não altera o horário normal. Se a empresa for fechar por sete dias seguidos ou mais, marque como temporariamente fechada.",
  faq: [
    {
      question: "O horário especial apaga o meu horário normal?",
      answer: "Não. Ele vale apenas para as datas escolhidas. Nos outros dias, continua o horário de sempre.",
    },
    {
      question: "Posso programar os feriados com antecedência?",
      answer:
        "Sim. Você pode adicionar as datas antes e o horário especial só aparece para os clientes nos dias indicados.",
    },
    {
      question: "Minha empresa vai fechar por duas semanas. O que faço?",
      answer:
        "Para sete dias seguidos ou mais, o Google orienta marcar a empresa como temporariamente fechada. Na volta, lembre de marcar como reaberta.",
    },
  ],
  sources: [
    { title: "Como definir um horário de funcionamento especial", publisher: "Google", url: ESPECIAL },
    { title: "Editar o Perfil da Empresa", publisher: "Google", url: EDITAR },
  ],
  cta: "site",
  related: ["como-colocar-empresa-no-google-maps", "como-conseguir-avaliacoes-no-google", "mensagens-automaticas-whatsapp-business"],
  Content,
};
