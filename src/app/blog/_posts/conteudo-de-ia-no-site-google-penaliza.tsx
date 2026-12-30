import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const GUIA = "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=pt-br";
const SPAM = "https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br";
const UTIL = "https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br";
const BLOG = "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        O ChatGPT escreve a página de serviços em segundos. A dúvida vem logo depois: o Google vai descobrir e derrubar o meu
        site? O Google já respondeu a isso por escrito, e a resposta é menos assustadora do que parece, com um alerta
        importante para quem publica em volume.
      </p>

      <h2>O Google penaliza texto feito com IA?</h2>
      <p>
        Não pelo simples fato de ter usado IA. No <Ext href={BLOG}>blog oficial da Pesquisa</Ext>, o Google diz que olha a
        qualidade do conteúdo, e não a forma como foi produzido. O uso adequado de IA não vai contra as diretrizes. Também não
        dá vantagem: texto de IA não ganha posição por ser de IA.
      </p>
      <p>
        O problema é outro. A <Ext href={SPAM}>política de spam</Ext> proíbe o “abuso de conteúdo em escala”: gerar muitas
        páginas com o objetivo principal de manipular a classificação, sem ajudar quem lê. Vale para IA e para gente.
      </p>

      <h2>O que pode e o que é arriscado?</h2>
      <Table
        caption="Exemplos para o site de uma empresa. A leitura é nossa, com base nas regras do Google"
        head={["Uso", "Situação"]}
        rows={[
          ["Pedir à IA uma estrutura e escrever com os seus dados", "Tranquilo"],
          ["Usar a IA para revisar ortografia e clareza", "Tranquilo"],
          ["Publicar o texto da IA depois de conferir e completar", "Tranquilo, se ficar útil e correto"],
          ["Publicar sem ler", "Arriscado. A IA pode inventar fatos"],
          ["Criar 50 páginas iguais trocando só o nome do bairro", "Muito arriscado"],
          ["Reescrever textos de concorrentes com IA", "Muito arriscado"],
        ]}
      />

      <h2>Por que o texto precisa de revisão?</h2>
      <p>
        O próprio <Ext href={GUIA}>guia do Google sobre IA generativa</Ext> lembra que esses modelos preveem palavras
        prováveis, e não consultam fatos. Por isso pede checagem manual antes de publicar, incluindo a descrição da página e o
        texto alternativo das imagens.
      </p>
      <p>
        No site da sua empresa, o erro sai caro: um prazo que você não cumpre, um serviço que não oferece, uma garantia que não
        existe. O cliente vai cobrar o que leu.
      </p>

      <h2>Como usar IA e ter um texto melhor que o do concorrente?</h2>
      <ol>
        <li>
          <strong>Comece pelo que só você sabe.</strong> Liste as perguntas que os clientes fazem no WhatsApp, os erros que
          você vê no serviço e como funciona o atendimento.
        </li>
        <li>
          <strong>Entregue isso à IA.</strong> Peça para organizar, e não para inventar.
        </li>
        <li>
          <strong>Corte o genérico.</strong> Se a frase serve para qualquer empresa do ramo, ela não ajuda a escolher a sua.
        </li>
        <li>
          <strong>Confira cada número, prazo e promessa.</strong>
        </li>
        <li>
          <strong>Acrescente prova real:</strong> fotos do seu trabalho, cidade atendida, nome de quem responde.
        </li>
        <li>
          <strong>Leia em voz alta.</strong> Se você não falaria assim com um cliente, reescreva.
        </li>
      </ol>
      <Note title="Um teste rápido do Google">
        <p>
          O <Ext href={UTIL}>guia de conteúdo útil</Ext> sugere perguntas simples. O texto mostra experiência de verdade? Quem
          lê sai com a dúvida resolvida? Ou só resume o que os outros já disseram?
        </p>
      </Note>

      <h2>Preciso avisar que usei IA?</h2>
      <p>
        O Google sugere considerar essa informação quando ela fizer sentido para o leitor. Para lojas, há regra própria no
        Merchant Center: imagens geradas com IA precisam de metadados específicos, e títulos e descrições gerados com IA devem
        ser identificados. Explicamos no guia de <Link href="/blog/foto-de-produto-com-ia">foto de produto com IA</Link>.
      </p>

      <h2>Meu site já tem muito texto de IA. O que fazer?</h2>
      <p>
        Não apague tudo no susto. Abra o{" "}
        <Link href="/blog/google-search-console-para-empresas">Search Console</Link>, veja quais páginas recebem visitas e
        comece melhorando essas. Junte as páginas repetidas e tire do ar as que não ajudam ninguém. Se a queda foi recente,
        leia também sobre a{" "}
        <Link href="/blog/site-caiu-no-google-atualizacao-dezembro-2026">atualização de dezembro</Link>.
      </p>
      <p>
        Quer um site com texto que fala do seu negócio de verdade? Veja como trabalha a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "conteudo-de-ia-no-site-google-penaliza",
  title: "Texto feito com IA no site: o Google penaliza? O que pode e o que é arriscado",
  seoTitle: "Texto de IA no site: o Google penaliza?",
  description:
    "O Google não proíbe texto feito com IA, mas pune páginas em massa sem valor. Veja o que pode, o que é arriscado e como revisar antes de publicar.",
  keyword: "Google penaliza texto de IA",
  category: "Sites",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  readingMinutes: 5,
  answer:
    "O Google não penaliza um texto só por ter sido feito com IA. O que as regras proíbem é gerar muitas páginas sem valor para manipular a busca, com IA ou sem ela. Para usar com segurança, parta de informações reais da sua empresa, confira cada fato e publique apenas o que ajuda o cliente.",
  faq: [
    {
      question: "O Google consegue saber se o texto é de IA?",
      answer:
        "O Google diz ter sistemas, como o SpamBrain, que analisam padrões para achar spam, seja qual for a forma de produção. O foco declarado é a qualidade, e não a ferramenta usada.",
    },
    {
      question: "Texto de IA aparece melhor no Google?",
      answer: "Não. Segundo o Google, usar IA não dá vantagem especial. O conteúdo vai bem se for útil e original.",
    },
    {
      question: "Existe um número ideal de palavras?",
      answer: "Não. O guia de conteúdo útil do Google afirma que não há contagem de palavras preferida.",
    },
    {
      question: "Posso criar uma página para cada cidade que atendo?",
      answer:
        "Pode, se cada uma tiver informação própria e útil, como endereço, equipe ou trabalhos feitos ali. Páginas iguais que só trocam o nome da cidade são arriscadas.",
    },
  ],
  sources: [
    { title: "Orientações sobre como usar conteúdo de IA generativa no seu site", publisher: "Google", url: GUIA, date: "11/12/2026" },
    { title: "Políticas de spam da Pesquisa Google na Web", publisher: "Google", url: SPAM },
    { title: "Como criar conteúdo útil, confiável e que prioriza as pessoas", publisher: "Google", url: UTIL },
    { title: "Orientações da Pesquisa Google sobre conteúdo gerado com IA", publisher: "Google", url: BLOG, date: "08/02/2023" },
  ],
  cta: "site",
  related: ["como-escrever-prompt-para-empresa", "meu-site-nao-aparece-no-google", "como-aparecer-nas-respostas-de-ia-do-google"],
  Content,
};
