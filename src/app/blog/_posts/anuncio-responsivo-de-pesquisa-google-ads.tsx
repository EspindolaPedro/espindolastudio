import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const SOBRE = "https://support.google.com/google-ads/answer/7684791?hl=pt-BR";
const QUALIDADE = "https://support.google.com/google-ads/answer/9921843?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        O anúncio de texto do Google não é mais uma frase fixa. Você entrega vários títulos e descrições, e o sistema monta a
        combinação para cada pesquisa. Isso ajuda quem escreve boas opções e atrapalha quem repete a mesma ideia quinze
        vezes. Veja como preencher o anúncio responsivo de pesquisa com o que o seu cliente quer saber.
      </p>

      <h2>O que é o anúncio responsivo de pesquisa?</h2>
      <p>
        É o formato em que você cadastra até 15 títulos e 4 descrições, e o Google Ads testa combinações para descobrir quais
        funcionam melhor em cada pesquisa. Segundo a <Ext href={SOBRE}>documentação oficial</Ext>, o anúncio pode mostrar até
        três títulos na posição tradicional, e os textos podem aparecer em qualquer ordem.
      </p>
      <Table
        caption="Limites do anúncio responsivo de pesquisa"
        head={["Campo", "Quantidade máxima", "Tamanho máximo"]}
        rows={[
          ["Título", "15", "30 caracteres"],
          ["Descrição", "4", "90 caracteres"],
          ["Caminho (texto que aparece no endereço)", "Opcional", "15 caracteres por campo"],
        ]}
      />

      <h2>Como escrever os títulos sem se repetir?</h2>
      <p>
        O Google pede títulos diferentes entre si e com o texto das palavras-chave. Como a ordem muda, cada frase precisa
        fazer sentido sozinha. Um jeito prático é escrever dois ou três títulos para cada pergunta do cliente. O exemplo
        abaixo é de uma empresa fictícia de ar-condicionado:
      </p>
      <Table
        caption="Exemplo de títulos por assunto (até 30 caracteres)"
        head={["O que o cliente quer saber", "Exemplos de título"]}
        rows={[
          ["É o serviço que eu procuro?", "Instalação de Ar-Condicionado; Conserto de Split"],
          ["Atende a minha cidade?", "Atendimento em Campo Grande; Técnico Perto de Você"],
          ["Posso confiar?", "Serviço com Garantia; Técnicos Identificados"],
          ["Quanto custa?", "Orçamento sem Compromisso; Parcele no Cartão"],
          ["O que eu faço agora?", "Chame no WhatsApp; Agende sua Visita"],
        ]}
      />
      <p>
        Só escreva o que for verdade. Garantia, prazo e parcelamento no anúncio precisam existir na prática e aparecer
        também na página de destino.
      </p>

      <h2>Vale a pena fixar títulos?</h2>
      <p>
        Fixar é prender um texto em uma posição. O Google não recomenda para a maioria dos anunciantes, porque diminui as
        combinações possíveis. Use quando uma informação precisa aparecer sempre, como um aviso obrigatório. Nesse caso,
        fixe na posição 1 ou 2 do título ou na posição 1 da descrição, que são as que aparecem em todos os anúncios. E
        prefira fixar duas ou três opções diferentes na mesma posição.
      </p>

      <h2>O que é a “qualidade do anúncio” e ela importa?</h2>
      <p>
        É uma nota que vai de “Ruim” a “Excelente” e mostra se há variedade e relevância nos textos. O{" "}
        <Ext href={QUALIDADE}>Google informa</Ext> que ela não influencia diretamente se o anúncio pode ou não aparecer. A
        empresa também diz que quem passa de “Ruim” para “Excelente” tem, em média, 15% mais conversões. É uma média
        divulgada pelo próprio Google, e não uma promessa para a sua conta.
      </p>
      <Note title="Não confunda as duas notas">
        <p>
          A qualidade do anúncio avalia os textos. O{" "}
          <Link href="/blog/indice-de-qualidade-google-ads">Índice de Qualidade</Link> é outra métrica, ligada à
          palavra-chave.
        </p>
      </Note>

      <h2>Checklist antes de publicar</h2>
      <ul>
        <li>A palavra-chave aparece inteira em pelo menos um título.</li>
        <li>Nenhum título repete a mesma ideia com outras palavras.</li>
        <li>Há um título com a cidade e outro com a próxima ação.</li>
        <li>As quatro descrições estão preenchidas e fazem sentido sozinhas.</li>
        <li>
          Os <Link href="/blog/sitelinks-e-recursos-google-ads">sitelinks</Link> estão ativos. O Google sugere pelo menos
          seis.
        </li>
        <li>A página de destino confirma tudo o que o anúncio diz.</li>
      </ul>
      <p>
        Se preferir entregar essa parte para quem faz isso todos os dias, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "anuncio-responsivo-de-pesquisa-google-ads",
  title: "Anúncio responsivo de pesquisa no Google Ads: como escrever títulos e descrições que vendem",
  seoTitle: "Anúncio responsivo de pesquisa: como escrever",
  description:
    "Como escrever os 15 títulos e as 4 descrições do anúncio responsivo de pesquisa no Google Ads, com limites, exemplos por assunto e checklist.",
  keyword: "anúncio responsivo de pesquisa",
  category: "Tráfego pago",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "O anúncio responsivo de pesquisa aceita até 15 títulos de 30 caracteres e 4 descrições de 90 caracteres, e o Google Ads combina esses textos conforme a pesquisa. Para funcionar bem, escreva títulos diferentes entre si, que façam sentido sozinhos: serviço, cidade, confiança, preço e próxima ação.",
  faq: [
    {
      question: "Preciso preencher os 15 títulos?",
      answer:
        "Não é obrigatório, mas o Google recomenda fornecer a maior quantidade possível, desde que sejam títulos realmente diferentes. Repetir a mesma ideia não ajuda.",
    },
    {
      question: "Quantos caracteres cabem no título do Google Ads?",
      answer: "Até 30 caracteres por título e até 90 por descrição, segundo a Central de Ajuda do Google Ads.",
    },
    {
      question: "Devo fixar o nome da empresa no título 1?",
      answer:
        "Só se for indispensável. A fixação reduz as combinações e o Google não a recomenda para a maioria dos anunciantes.",
    },
    {
      question: "Quantos anúncios criar por grupo?",
      answer:
        "O Google recomenda pelo menos dois anúncios responsivos com qualidade “Boa” ou “Excelente” em cada grupo de anúncios.",
    },
  ],
  sources: [
    { title: "Sobre os anúncios responsivos de pesquisa", publisher: "Google Ads", url: SOBRE },
    { title: "Sobre a qualidade dos anúncios responsivos de pesquisa", publisher: "Google Ads", url: QUALIDADE },
  ],
  cta: "trafego",
  related: ["sitelinks-e-recursos-google-ads", "indice-de-qualidade-google-ads", "correspondencia-de-palavras-chave-google-ads"],
  Content,
};
