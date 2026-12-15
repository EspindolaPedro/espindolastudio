import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const WA_FAQ = "https://faq.whatsapp.com/5913398998672934/?locale=pt_BR";

function Content() {
  return (
    <>
      <p>
        Em boa parte das empresas que atendo, o WhatsApp é por onde o cliente chega. Por isso o botão de WhatsApp no
        site precisa funcionar de primeira, no celular e no computador. A boa notícia é que o link é gratuito e o
        formato oficial é simples. Neste guia eu mostro como montar o link certo, segundo a Central de Ajuda do WhatsApp,
        e os erros que mais vejo em sites de empresas.
      </p>

      <h2>Como funciona o link do WhatsApp (wa.me)?</h2>
      <p>
        O WhatsApp chama isso de “conversa em um clique”. Pela <Ext href={WA_FAQ}>Central de Ajuda do WhatsApp</Ext>, o
        recurso permite começar uma conversa com alguém sem ter o número salvo nos contatos, desde que a pessoa tenha
        conta ativa, e funciona no celular e no WhatsApp Web. O formato é:
      </p>
      <p>
        <code>https://wa.me/NUMERO</code>
      </p>
      <p>
        No lugar de NUMERO vai o telefone completo em formato internacional. A página do WhatsApp orienta a não usar
        zeros, parênteses nem traços. No exemplo marcado como certo, o número começa direto com o 55 do Brasil, sem o
        sinal de mais.
      </p>

      <h2>Como escrever o número de uma empresa de Campo Grande?</h2>
      <p>
        Junte o código do país (55), o DDD (67, no caso de Campo Grande e de Mato Grosso do Sul) e o número do celular,
        tudo sem espaços nem símbolos. Veja como fica com um número fictício:
      </p>
      <Table
        head={["Forma", "Exemplo (número fictício)", "Funciona?"]}
        rows={[
          ["Como aparece no cartão", "(67) 99999-0000", "Não, tem parênteses, espaço e traço"],
          ["Com zero do DDD", "https://wa.me/0679999990000", "Não, sem código do país e com zero"],
          ["Com sinal de mais", "https://wa.me/+5567999990000", "Evite: no exemplo oficial certo não há o +"],
          ["Formato internacional limpo", "https://wa.me/5567999990000", "Sim"],
        ]}
      />

      <h2>Dá para deixar uma mensagem pronta?</h2>
      <p>
        Dá, e eu recomendo. Segundo a <Ext href={WA_FAQ}>mesma página</Ext>, basta acrescentar o parâmetro{" "}
        <code>?text=</code> com a mensagem codificada para URL. Ela aparece automaticamente no campo de texto da
        conversa, e o cliente só precisa tocar em enviar. Na prática, cada espaço vira <code>%20</code>:
      </p>
      <p>
        <code>https://wa.me/5567999990000?text=Ol%C3%A1%2C%20vim%20pelo%20site</code>
      </p>
      <p>
        Esse link abre a conversa com “Olá, vim pelo site” já escrito. Acentos e vírgulas também precisam ser
        codificados, por isso o “á” virou <code>%C3%A1</code>. Qualquer ferramenta de “codificar URL” faz isso em
        segundos.
      </p>
      <Note title="Por que a mensagem pronta ajuda">
        <p>
          Além de tirar do cliente o trabalho de pensar no que escrever, a mensagem pronta mostra para você de onde
          veio o contato. Uso textos diferentes em cada página (“vim pela página de implantes”, “vim pelo anúncio”) e
          assim a equipe sabe na hora o que o cliente procura.
        </p>
      </Note>

      <h2>E aquele link que abre a lista de contatos?</h2>
      <p>
        É o link só com mensagem, sem número: <code>https://wa.me/?text=...</code>. Pela{" "}
        <Ext href={WA_FAQ}>Central de Ajuda</Ext>, ao clicar a pessoa vê a lista de contatos para escolher para quem
        mandar. Serve para um botão de “indique para um amigo”, mas não para o botão de atendimento do site.
      </p>

      <h2>Onde colocar o botão no site?</h2>
      <p>
        A página do WhatsApp recomenda deixar o botão em local visível e cita landing pages, páginas de contato e versões
        para celular do site. Ela também oferece um botão oficial “Conversar no WhatsApp”, em verde e branco e em três
        tamanhos, que deve ser usado sem modificações. Hoje esse botão oficial só existe em inglês, segundo a própria
        página. Na minha experiência, funciona bem:
      </p>
      <ul>
        <li>um botão fixo no canto da tela no celular, que acompanha a rolagem;</li>
        <li>um botão no topo da página e outro logo depois da explicação do serviço;</li>
        <li>o link do WhatsApp também no rodapé, junto com endereço e telefone;</li>
        <li>mensagens prontas diferentes por página, para saber a origem do contato.</li>
      </ul>

      <h2>Quais erros mais vejo nos sites?</h2>
      <ul>
        <li>número sem o 55 ou com o zero na frente do DDD, e o link abre um contato que não existe;</li>
        <li>link antigo apontando para um número que a empresa não usa mais;</li>
        <li>botão que só aparece no computador e deixa de fora quem visita pelo celular;</li>
        <li>mensagem pronta com acento sem codificar, que chega cortada ou com caracteres estranhos.</li>
      </ul>
      <p>
        Teste sempre o link no seu próprio celular depois de publicar. Se o seu site ainda não tem um caminho claro até
        o WhatsApp, veja como funciona a <Link href="/">criação de sites da Espindola Studio</Link>. E, se você também
        quer trazer clientes pagos direto para a conversa, leia o guia de{" "}
        <Link href="/blog/anuncio-clique-para-whatsapp-meta-ads">anúncio de clique para o WhatsApp</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "link-do-whatsapp-no-site",
  title: "Link do WhatsApp para o site: como criar o botão com mensagem pronta",
  seoTitle: "Link do WhatsApp para site (wa.me) com mensagem pronta",
  description:
    "Como criar o link oficial do WhatsApp (wa.me) para o botão do site, escrever o número no formato certo, deixar uma mensagem pronta e evitar os erros mais comuns.",
  keyword: "link do whatsapp para site",
  category: "Sites",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "O link oficial do WhatsApp é https://wa.me/ seguido do número em formato internacional, sem zeros, parênteses ou traços (por exemplo, 5567 mais o celular). Para deixar uma mensagem pronta, acrescente ?text= com o texto codificado para URL. O link é gratuito e funciona no celular e no WhatsApp Web.",
  faq: [
    {
      question: "O link do WhatsApp para o site é pago?",
      answer:
        "Não. O link wa.me é um recurso do próprio WhatsApp, chamado conversa em um clique, e qualquer pessoa ou empresa pode usar.",
    },
    {
      question: "Preciso colocar o + antes do 55?",
      answer:
        "Não. A Central de Ajuda do WhatsApp pede o número em formato internacional completo, sem zeros, parênteses ou traços, e o exemplo correto começa direto com o 55.",
    },
    {
      question: "Como colocar acento na mensagem pronta?",
      answer:
        "A mensagem precisa estar codificada para URL. O espaço vira %20 e letras com acento viram códigos como %C3%A1. Use uma ferramenta de codificar URL e teste o link no celular.",
    },
  ],
  sources: [
    {
      title: "Como usar o recurso de conversa em um clique",
      publisher: "Central de Ajuda do WhatsApp",
      url: WA_FAQ,
    },
  ],
  cta: "site",
  related: ["anuncio-clique-para-whatsapp-meta-ads", "criacao-de-site-campo-grande"],
  Content,
};
