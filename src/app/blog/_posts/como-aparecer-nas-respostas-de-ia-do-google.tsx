import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const AI_FEATURES = "https://developers.google.com/search/docs/appearance/ai-features?hl=pt-br";
const AI_SEARCH_BLOG = "https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search";

function Content() {
  return (
    <>
      <p>
        Cada vez mais gente recebe a resposta pronta no topo do Google, nas Visões gerais criadas por IA ou no Modo IA,
        antes mesmo de clicar em algum site. Por isso, muito dono de empresa começou a ouvir falar em “GEO” e “AEO” e a
        receber propostas de otimização especial para IA. Neste guia eu mostro o que o próprio Google diz sobre aparecer
        nessas respostas, sem mistério e sem promessa.
      </p>

      <h2>Precisa de alguma otimização especial para aparecer na IA do Google?</h2>
      <p>
        Não. O guia oficial do Google Search Central sobre{" "}
        <Ext href={AI_FEATURES}>otimização para os recursos de IA generativa da Pesquisa</Ext> diz que não é preciso
        criar arquivos ou marcações novas. Na lista do que não é necessário, o Google cita:
      </p>
      <Table
        caption="O que o Google diz que não precisa (guia de recursos de IA do Search Central)"
        head={["Prática vendida como “otimização para IA”", "O que diz o Google"]}
        rows={[
          ["Arquivo llms.txt e marcações “especiais”", "Não são necessários e a Pesquisa do Google não os usa"],
          ["Dados estruturados específicos para IA", "Não são obrigatórios e não existe marcação schema.org especial para isso"],
          ["Picotar o texto em blocos pequenos", "Não é exigido; não há tamanho ideal de página"],
          ["Escrever “para a IA” ou criar páginas para cada variação de pesquisa", "Desnecessário; conteúdo feito para manipular resultados viola a política de spam"],
          ["Buscar menções artificiais na internet", "Ajuda menos do que parece"],
        ]}
      />
      <p>
        O mesmo guia lembra que, para o Google, otimizar para a busca com IA continua sendo SEO, e recomenda avaliar com
        cuidado consultorias que vendem “AEO” ou “GEO” como algo à parte.
      </p>

      <h2>Quais são os requisitos técnicos para ser citado?</h2>
      <ul>
        <li>A página precisa estar indexada e qualificada para aparecer na Pesquisa com snippet.</li>
        <li>O conteúdo precisa ser rastreável: sem bloquear o Googlebot e com a página respondendo normalmente.</li>
        <li>O JavaScript não deve ser bloqueado e o site deve evitar conteúdo duplicado.</li>
      </ul>
      <Note title="Cumprir os requisitos não garante aparecer">
        <p>
          O Google deixa claro que atender aos requisitos não garante que o conteúdo seja rastreado, indexado ou exibido.
          É o mínimo para estar na disputa.
        </p>
      </Note>

      <h2>O que realmente ajuda, segundo o Google?</h2>
      <p>
        Juntando o guia e o post <Ext href={AI_SEARCH_BLOG}>“Top ways to ensure your content performs well in Google’s
        AI experiences on Search”</Ext>, as recomendações são as de sempre, só que agora pesam mais:
      </p>
      <ol>
        <li>
          <strong>Conteúdo útil, com ponto de vista próprio</strong>, preciso e atualizado, organizado em seções e
          títulos.
        </li>
        <li>
          <strong>Boa experiência na página</strong>: funcionar bem no celular, carregar rápido e deixar claro qual é o
          conteúdo principal. O guia de{" "}
          <Link href="/blog/velocidade-do-site-core-web-vitals">velocidade do site</Link> ajuda aqui.
        </li>
        <li>
          <strong>Dados estruturados coerentes</strong> com o que aparece na página, sem marcar o que o visitante não
          vê.
        </li>
        <li>
          <strong>Perfil da Empresa e Merchant Center atualizados</strong>, porque as respostas de IA podem mostrar
          negócios locais e produtos. Veja como no guia do{" "}
          <Link href="/blog/como-colocar-empresa-no-google-maps">Google Maps</Link> e no de{" "}
          <Link href="/blog/produtos-gratis-no-google-shopping">Google Shopping grátis</Link>.
        </li>
        <li>
          <strong>Imagens e vídeos de qualidade</strong> que apoiem o texto.
        </li>
      </ol>

      <h2>Como saber se o meu site aparece nas respostas de IA?</h2>
      <p>
        O guia do Google aponta o Search Console como ferramenta, citando um relatório de desempenho de IA generativa e
        o relatório de insights, além da análise do tráfego vindo da Pesquisa Google no seu sistema de estatísticas.
        Se ainda não tem o Search Console configurado, comece pelo guia de{" "}
        <Link href="/blog/google-search-console-para-empresas">Google Search Console para empresas</Link>.
      </p>

      <h2>O que eu faria na sua empresa?</h2>
      <p>
        Para uma pequena ou média empresa, o caminho é simples e não tem atalho: um site rápido, com páginas que
        respondem de verdade às dúvidas dos clientes (preço, prazo, como funciona, onde atende), um Perfil da Empresa
        completo e avaliações reais. É exatamente o que faço neste blog e nos sites que entrego. Se o seu site não
        responde a essas perguntas, conheça a <Link href="/">criação de sites da Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "como-aparecer-nas-respostas-de-ia-do-google",
  title: "Como aparecer nas respostas de IA do Google: o que o próprio Google recomenda",
  seoTitle: "Como aparecer nas Visões gerais de IA do Google",
  description:
    "O que o Google diz sobre aparecer nas Visões gerais criadas por IA e no Modo IA: requisitos técnicos, o que não precisa (llms.txt, GEO) e o que realmente ajuda.",
  keyword: "como aparecer nas respostas de IA do Google",
  category: "IA e automação",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  readingMinutes: 5,
  answer:
    "Segundo o Google Search Central, não existe otimização especial para aparecer nas Visões gerais criadas por IA e no Modo IA: não é preciso llms.txt, marcação nova nem escrever “para a IA”. A página precisa estar indexada e qualificada para snippet, e o que ajuda é o SEO de sempre: conteúdo útil e original, boa experiência na página, dados estruturados coerentes e Perfil da Empresa e Merchant Center atualizados.",
  faq: [
    {
      question: "Preciso criar um arquivo llms.txt no meu site?",
      answer: "Para o Google, não. O guia oficial diz que o llms.txt não é necessário e que a Pesquisa do Google não o usa.",
    },
    {
      question: "GEO e AEO são diferentes de SEO?",
      answer:
        "Para o Google, otimizar para a busca com IA continua sendo SEO. O guia recomenda avaliar com cuidado consultorias que vendem esses termos como serviço à parte.",
    },
    {
      question: "Como sei se o meu site aparece nas respostas de IA?",
      answer:
        "O Google aponta o Search Console, com relatórios de desempenho de IA generativa e de insights, além do tráfego vindo da Pesquisa no seu sistema de estatísticas.",
    },
  ],
  sources: [
    { title: "Optimizing your website for generative AI features on Google Search", publisher: "Google Search Central", url: AI_FEATURES },
    {
      title: "Top ways to ensure your content performs well in Google's AI experiences on Search",
      publisher: "Google Search Central Blog",
      url: AI_SEARCH_BLOG,
      date: "21/05/2025",
    },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "velocidade-do-site-core-web-vitals"],
  Content,
};
