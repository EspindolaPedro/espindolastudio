import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ROBOS = "https://developers.openai.com/api/docs/bots";
const BUSCA = "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt";

function Content() {
  return (
    <>
      <p>
        Tem cliente que já não digita no Google: pergunta ao ChatGPT qual empresa contratar na cidade dele. Não existe botão
        para se cadastrar nem garantia de aparecer. Mas existe um erro técnico que tira o seu site da resposta, e ele é fácil
        de conferir.
      </p>

      <h2>Como o ChatGPT encontra uma empresa?</h2>
      <p>
        Quando a pergunta pede informação atual, o ChatGPT pesquisa na internet e pode citar os sites que usou. A{" "}
        <Ext href={BUSCA}>OpenAI explica</Ext> que considera o quanto a página responde à pergunta, se a informação é recente e
        o que a pessoa quer fazer. A busca funciona também no plano gratuito e até sem login, e pode levar em conta a
        localização aproximada de quem pergunta.
      </p>

      <h2>O meu site está bloqueando o ChatGPT?</h2>
      <p>
        Todo site pode ter um arquivo chamado robots.txt, que diz quais robôs podem entrar. A OpenAI usa robôs diferentes para
        funções diferentes, segundo a <Ext href={ROBOS}>documentação oficial</Ext>:
      </p>
      <Table
        caption="Principais robôs da OpenAI"
        head={["Robô", "Para que serve", "O que acontece se bloquear"]}
        rows={[
          [
            "OAI-SearchBot",
            "Mostrar sites na busca do ChatGPT",
            "O site não aparece nas respostas da busca, só pode surgir como link de navegação",
          ],
          ["GPTBot", "Coletar conteúdo que pode treinar os modelos", "O conteúdo não deve ser usado em treinamento"],
          ["ChatGPT-User", "Abrir uma página a pedido de um usuário", "As regras do robots.txt podem não se aplicar"],
        ]}
      />
      <p>
        As configurações são independentes. Você pode liberar a busca e bloquear o treinamento. Para conferir, digite no
        navegador o endereço do seu site seguido de <code>/robots.txt</code>. Se houver “OAI-SearchBot” com “Disallow: /”, o
        site está fora. Depois da correção, a OpenAI diz que o ajuste leva cerca de 24 horas.
      </p>
      <Note title="O bloqueio pode estar fora do arquivo">
        <p>
          A OpenAI recomenda também aceitar os acessos dos endereços IP que ela publica. Serviços de segurança e de hospedagem
          podem barrar robôs. Peça para quem cuida do site conferir.
        </p>
      </Note>

      <h2>O que colocar no site para ser uma boa resposta?</h2>
      <p>
        Aqui entra a nossa leitura prática: se a ferramenta procura a página que melhor responde, escreva páginas que
        respondem.
      </p>
      <ul>
        <li>Uma página por serviço, com nome claro, cidade atendida e como contratar.</li>
        <li>Perguntas reais dos clientes, com resposta direta logo na primeira frase.</li>
        <li>Preço, faixa de preço ou o que faz o valor mudar.</li>
        <li>Endereço, horário e telefone iguais aos do perfil no Google.</li>
        <li>Data de atualização e informações que não ficaram velhas.</li>
        <li>Conteúdo em texto, e não só dentro de imagens.</li>
      </ul>
      <p>
        Boa parte disso também ajuda a{" "}
        <Link href="/blog/como-aparecer-nas-respostas-de-ia-do-google">aparecer nas respostas de IA do Google</Link>.
      </p>

      <h2>Como saber se está funcionando?</h2>
      <ol>
        <li>Abra uma conversa nova e pergunte como um cliente: “qual empresa faz [serviço] em Campo Grande MS?”.</li>
        <li>Repita com outras palavras e em outro aparelho, porque a resposta varia.</li>
        <li>Veja as fontes citadas e o que essas páginas têm que a sua não tem.</li>
        <li>
          No <Link href="/blog/google-analytics-4-no-site">Google Analytics</Link>, procure visitas vindas do chatgpt.com.
        </li>
      </ol>
      <p>
        Desconfie de quem promete a primeira posição no ChatGPT. Se quiser um site preparado para o Google e para as buscas com
        IA, conheça o trabalho da <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-aparecer-no-chatgpt",
  title: "Como aparecer no ChatGPT: o que conferir no site da sua empresa",
  seoTitle: "Como aparecer no ChatGPT: guia para empresas",
  description:
    "Veja como o ChatGPT encontra empresas, qual robô não pode ser bloqueado no robots.txt e o que colocar no site para virar uma boa resposta.",
  keyword: "como aparecer no ChatGPT",
  category: "IA e automação",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 5,
  answer:
    "Para ter chance de aparecer no ChatGPT, o site precisa liberar o robô OAI-SearchBot no arquivo robots.txt e ter páginas que respondam claramente às perguntas dos clientes, com serviço, cidade e informações atualizadas. Sites que bloqueiam esse robô não aparecem nas respostas da busca. Não existe cadastro nem garantia de posição.",
  faq: [
    {
      question: "Preciso pagar para aparecer no ChatGPT?",
      answer:
        "Não para as respostas da busca, que usam páginas públicas da internet. A OpenAI também tem anúncios no ChatGPT, mas isso é outro assunto e não muda as regras do robô de busca.",
    },
    {
      question: "Posso aparecer na busca sem liberar meu conteúdo para treinamento?",
      answer:
        "Sim. A OpenAI informa que as configurações são independentes: dá para liberar o OAI-SearchBot e bloquear o GPTBot.",
    },
    {
      question: "Quanto tempo leva depois de corrigir o robots.txt?",
      answer:
        "A OpenAI fala em cerca de 24 horas para os sistemas de busca se ajustarem. Isso libera o acesso, mas não garante que o site seja citado.",
    },
  ],
  sources: [
    { title: "Overview of OpenAI Crawlers (em inglês)", publisher: "OpenAI", url: ROBOS },
    { title: "Searching the web with ChatGPT (em inglês)", publisher: "OpenAI", url: BUSCA },
  ],
  cta: "site",
  related: ["como-aparecer-nas-respostas-de-ia-do-google", "dados-estruturados-empresa-local", "meu-site-nao-aparece-no-google"],
  Content,
};
