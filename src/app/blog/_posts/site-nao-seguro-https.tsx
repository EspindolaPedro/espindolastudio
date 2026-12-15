import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CHROME_HELP = "https://support.google.com/chrome/answer/95617?hl=pt-BR";
const CHROME_2018 = "https://developers.google.com/search/blog/2018/07/marking-HTTP-as-not-secure?hl=pt-br";
const HTTPS_RANKING = "https://developers.google.com/search/blog/2014/08/https-as-ranking-signal?hl=pt-pt";

function Content() {
  return (
    <>
      <p>
        Se ao abrir o site da sua empresa o Chrome mostra “Não seguro” ao lado do endereço, o visitante também está
        vendo esse aviso, inclusive na hora de deixar o contato. Normalmente, a causa é o site não usar
        HTTPS. Neste guia eu explico o que o aviso significa, segundo o próprio Google, e o que fazer para
        resolver.
      </p>

      <h2>Por que o Chrome mostra “Não seguro” no meu site?</h2>
      <p>
        Pela <Ext href={CHROME_HELP}>Central de Ajuda do Google Chrome</Ext>, o aviso aparece quando o site não usa uma
        conexão particular. Nesse caso, alguém pode conseguir acessar e mudar as informações que o visitante envia ao
        site ou recebe dele. A própria página diz que, para resolver, o proprietário do site precisa proteger o endereço
        e os dados com HTTPS, e orienta o visitante a não inserir informações pessoais e, se possível, não usar o site.
      </p>
      <p>
        Isso vale para todas as páginas em HTTP desde 2018. No{" "}
        <Ext href={CHROME_2018}>anúncio feito no blog da Central da Pesquisa Google</Ext>, o Google informou que, a
        partir do Chrome 68, todas as páginas HTTP passaram a ser marcadas como “Não seguro”, e que no Chrome 70 o aviso
        ficaria vermelho quando o usuário digitasse dados em páginas HTTP. Ou seja: se o seu site tem formulário de
        contato e não usa HTTPS, o cliente vê o aviso em vermelho bem na hora de deixar o telefone.
      </p>

      <h2>Qual a diferença entre HTTP e HTTPS?</h2>
      <Table
        head={["", "HTTP", "HTTPS"]}
        rows={[
          ["Conexão", "Sem criptografia", "Criptografada com certificado"],
          ["Aviso no Chrome", "“Não seguro”", "Sem aviso de risco"],
          ["Dados do formulário", "Podem ser vistos ou alterados por terceiros na rede", "Protegidos no caminho até o site"],
          ["Pesquisa Google", "Sem o sinal de HTTPS", "Conta como um sinal leve de classificação"],
        ]}
      />
      <p>
        O texto de 2018 resume bem: em HTTP simples, qualquer pessoa na rede pode ver o que está sendo transmitido ou
        até modificar o conteúdo antes que chegue ao visitante. Com HTTPS, a conexão é criptografada, o que protege
        dados como senhas e cartão de crédito.
      </p>

      <h2>HTTPS ajuda o site a aparecer no Google?</h2>
      <p>
        Ajuda um pouco, mas não faz milagre. Em 2014, o Google anunciou no{" "}
        <Ext href={HTTPS_RANKING}>blog da Central da Pesquisa</Ext> que passaria a usar HTTPS como sinal de
        classificação. Na época, a empresa descreveu o sinal como leve, afetando menos de 1% das consultas globais e com
        peso menor do que outros sinais, como conteúdo de alta qualidade. O motivo principal para usar HTTPS é a
        confiança do visitante, não a posição no Google.
      </p>

      <h2>Como resolver o aviso no meu site?</h2>
      <ol>
        <li>
          <strong>Instale um certificado SSL/TLS.</strong> Pergunte à sua hospedagem se ela já inclui um
          certificado no plano. O próprio Google cita, no anúncio de 2018, os certificados gratuitos e automáticos do Let’s Encrypt.
        </li>
        <li>
          <strong>Redirecione o HTTP para o HTTPS.</strong> Quem digitar o endereço antigo precisa cair na versão
          segura automaticamente.
        </li>
        <li>
          <strong>Corrija links internos e imagens.</strong> Uma das dicas do Google em 2014 é usar URLs relativos para
          os recursos do mesmo domínio seguro, para não carregar arquivos em HTTP dentro de uma página HTTPS.
        </li>
        <li>
          <strong>Não bloqueie o site HTTPS no robots.txt</strong> e evite a tag noindex, outra recomendação do mesmo
          texto, para o Google continuar indexando as páginas.
        </li>
        <li>
          <strong>Confira no Search Console.</strong> Se a versão HTTPS ainda não estiver cadastrada, adicione. O guia
          do <Link href="/blog/google-search-console-para-empresas">Google Search Console para empresas</Link> mostra o
          passo a passo.
        </li>
      </ol>
      <Note title="Aviso vermelho de página inteira é outra coisa">
        <p>
          Se em vez do “Não seguro” aparecer uma tela vermelha inteira, a Central de Ajuda do Chrome explica que o site
          foi sinalizado como não seguro pelo recurso de Navegação segura. Aí o problema é mais sério, como suspeita de
          software nocivo, e precisa ser investigado antes de qualquer outra coisa.
        </p>
      </Note>

      <h2>Quanto custa deixar o site seguro?</h2>
      <p>
        Na maioria dos casos, o certificado em si não custa nada, como no caso do Let’s Encrypt citado pelo Google. O
        trabalho está em configurar o redirecionamento e corrigir os recursos que ainda carregam em HTTP. Em todos os
        sites que entrego, como os de clínicas e lojas, o HTTPS já vem ativo desde o primeiro dia.
      </p>
      <p>
        Se o seu site está com o aviso e você não sabe por onde começar, fale com a{" "}
        <Link href="/">Espindola Studio</Link>. E, se for revisar o site inteiro, aproveite para ver a{" "}
        <Link href="/blog/velocidade-do-site-core-web-vitals">velocidade e os Core Web Vitals</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "site-nao-seguro-https",
  title: "Site “Não seguro” no Chrome: o que significa e como resolver com HTTPS",
  seoTitle: "Site “Não seguro” no Chrome: como resolver com HTTPS",
  description:
    "Por que o Chrome mostra “Não seguro” no site da sua empresa, a diferença entre HTTP e HTTPS, se isso afeta o Google e o passo a passo para resolver.",
  keyword: "site não seguro chrome",
  category: "Sites",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "O Chrome mostra “Não seguro” quando o site usa HTTP, sem criptografia, e por isso os dados enviados podem ser vistos ou alterados por terceiros. Desde o Chrome 68, todas as páginas HTTP recebem o aviso. A solução é instalar um certificado SSL/TLS, muitas vezes gratuito, e redirecionar todo o site para HTTPS.",
  faq: [
    {
      question: "O aviso “Não seguro” quer dizer que o site tem vírus?",
      answer:
        "Não necessariamente. Segundo a Central de Ajuda do Chrome, ele indica que a conexão não é particular. A tela vermelha de página inteira, essa sim, indica que o site foi sinalizado pela Navegação segura.",
    },
    {
      question: "Certificado SSL é pago?",
      answer:
        "Existem opções gratuitas. O Google cita os certificados gratuitos e automáticos do Let’s Encrypt, e vale perguntar à sua hospedagem se o plano já inclui um.",
    },
    {
      question: "HTTPS melhora a posição no Google?",
      answer:
        "Um pouco. O Google usa HTTPS como sinal de classificação desde 2014, mas descreveu esse sinal como leve, com peso menor do que conteúdo de qualidade.",
    },
  ],
  sources: [
    { title: "Conferir se a conexão de um site é segura", publisher: "Ajuda do Google Chrome", url: CHROME_HELP },
    {
      title: "Atualização importante para a segurança do Chrome: sites HTTP marcados como “Não seguro”",
      publisher: "Google Search Central Blog",
      url: CHROME_2018,
      date: "26/07/2018",
    },
    { title: "HTTPS como um sinal de classificação", publisher: "Google Search Central Blog", url: HTTPS_RANKING, date: "07/08/2014" },
  ],
  cta: "site",
  related: ["velocidade-do-site-core-web-vitals", "google-search-console-para-empresas"],
  Content,
};
