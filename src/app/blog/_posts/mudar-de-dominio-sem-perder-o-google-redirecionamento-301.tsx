import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const MUDANCA = "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=pt-br";
const REDIR = "https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=pt-br";

function Content() {
  return (
    <>
      <p>
        Trocar de domínio ou refazer o site é um dos momentos em que uma empresa mais perde visitas do Google sem perceber. O
        site novo fica bonito, mas os endereços antigos passam a dar erro, e tudo o que o Google conhecia some. Dá para evitar
        isso com planejamento. Este guia resume o que a documentação do Google recomenda, em linguagem de dono de empresa.
      </p>

      <h2>Trocar de site faz perder posição no Google?</h2>
      <p>
        Pode haver oscilação. A <Ext href={MUDANCA}>documentação do Google sobre mudança de site</Ext> diz que qualquer
        alteração significativa pode causar flutuação temporária enquanto as páginas são rastreadas e indexadas de novo. Em um
        site de médio porte, a maior parte das páginas costuma ser transferida em algumas semanas. Sites maiores levam mais
        tempo.
      </p>
      <p>
        A boa notícia é que o redirecionamento permanente não faz o site perder o PageRank, que é o crédito dos links que
        apontam para as suas páginas. Quem apaga o site antigo e não redireciona nada é que joga esse crédito fora.
      </p>

      <h2>O que é redirecionamento 301?</h2>
      <p>
        É um aviso automático no servidor que diz: esta página mudou de vez para este outro endereço. O visitante nem percebe
        e o Google entende que deve mostrar o endereço novo. A <Ext href={REDIR}>página do Google sobre redirecionamentos</Ext>{" "}
        separa dois tipos:
      </p>
      <Table
        caption="Redirecionamento permanente e temporário"
        head={["Tipo", "Códigos comuns", "O que aparece na Pesquisa Google", "Quando usar"]}
        rows={[
          ["Permanente", "301 e 308", "O endereço novo", "Troca de domínio, site refeito, página que mudou de lugar"],
          ["Temporário", "302, 303 e 307", "O endereço de origem", "Situação passageira, como uma manutenção"],
        ]}
      />
      <p>
        Um erro comum é usar o temporário em uma mudança definitiva. O site funciona, mas o Google não recebe o sinal de que o
        endereço novo é o principal.
      </p>

      <h2>Como mudar de domínio ou de site sem perder o Google?</h2>
      <ol>
        <li>
          <strong>Liste os endereços atuais.</strong> Comece pelas páginas mais visitadas, pelas que estão no sitemap e pelas
          que recebem links de outros sites. Inclua imagens e PDFs.
        </li>
        <li>
          <strong>Faça uma tabela de correspondência.</strong> De um lado, o endereço antigo. Do outro, a página nova
          equivalente.
        </li>
        <li>
          <strong>Confira se o site novo está liberado para o Google.</strong> É comum bloquear a indexação durante o
          desenvolvimento e esquecer de desbloquear na hora de publicar.
        </li>
        <li>
          <strong>Ative os redirecionamentos 301</strong> página por página, no servidor.
        </li>
        <li>
          <strong>Use a ferramenta Alteração de endereço no Search Console</strong> quando trocar de domínio. Ela não é
          necessária para passar de HTTP para HTTPS nem para mudar páginas dentro do mesmo domínio.
        </li>
        <li>
          <strong>Envie o sitemap novo</strong> no{" "}
          <Link href="/blog/google-search-console-para-empresas">Google Search Console</Link>.
        </li>
        <li>
          <strong>Atualize os links que você controla:</strong> Perfil da Empresa no Google, Instagram, assinatura de e-mail e
          principalmente os anúncios.
        </li>
      </ol>
      <Note title="Não mande tudo para a página inicial">
        <p>
          Redirecionar muitos endereços antigos para a home parece prático, mas o Google avisa que isso confunde o visitante e
          pode ser tratado como erro de página não encontrada. Se não existe página equivalente, é melhor deixar o erro 404
          correto.
        </p>
      </Note>

      <h2>Por quanto tempo manter o domínio antigo?</h2>
      <p>
        O Google recomenda manter os redirecionamentos pelo maior tempo possível, em geral pelo menos um ano, e considerar
        deixá-los para sempre por causa dos visitantes. Na prática, isso significa continuar pagando a renovação do domínio
        antigo. Se ele vencer, os redirecionamentos param e outra pessoa pode registrar o nome. Veja como funciona a renovação
        no guia sobre <Link href="/blog/como-registrar-dominio-com-br">registro de domínio .com.br</Link>.
      </p>

      <h2>Posso trocar o domínio, o layout e o sistema de uma vez?</h2>
      <p>
        Poder, pode, mas o Google sugere uma mudança por vez: primeiro o domínio, depois o layout. Assim, se algo cair, fica
        claro o motivo. Ele também recomenda escolher um período de menor movimento. Uma loja que vende muito em dezembro, por
        exemplo, ganha pouco mudando de endereço às vésperas do Natal.
      </p>
      <p>
        Se você vai refazer o site, pergunte ao fornecedor, antes de fechar, como ele vai tratar os endereços antigos. Se quiser
        conversar sobre o seu caso, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "mudar-de-dominio-sem-perder-o-google-redirecionamento-301",
  title: "Como mudar de domínio ou refazer o site sem perder o Google: redirecionamento 301",
  seoTitle: "Mudar de domínio sem perder o Google: guia do 301",
  description:
    "Vai trocar de domínio ou refazer o site? Veja o passo a passo do Google com redirecionamento 301, Search Console e quanto tempo manter o antigo.",
  keyword: "mudar de domínio sem perder SEO",
  category: "Sites",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  readingMinutes: 5,
  answer:
    "Para mudar de domínio sem perder o Google, crie um redirecionamento permanente (301) de cada página antiga para a equivalente nova, use a ferramenta Alteração de endereço no Search Console e envie o sitemap novo. O Google recomenda manter os redirecionamentos por pelo menos um ano e avisa que pode haver oscilação temporária nas posições.",
  faq: [
    {
      question: "Redirecionamento 301 faz perder força no Google?",
      answer: "Segundo a documentação do Google, o 301 e outros redirecionamentos permanentes não causam perda de PageRank.",
    },
    {
      question: "Quanto tempo o Google leva para reconhecer o domínio novo?",
      answer:
        "Depende do tamanho do site e do servidor. Como regra geral, o Google cita algumas semanas para a maioria das páginas de um site de médio porte.",
    },
    {
      question: "Posso cancelar o domínio antigo depois da mudança?",
      answer:
        "Não é recomendado logo de início. O Google orienta manter os redirecionamentos pelo maior tempo possível, em geral pelo menos um ano, e isso exige manter o domínio antigo ativo.",
    },
  ],
  sources: [
    { title: "Como mover um site", publisher: "Central da Pesquisa Google", url: MUDANCA },
    { title: "Redirecionamentos e Pesquisa Google", publisher: "Central da Pesquisa Google", url: REDIR },
  ],
  cta: "site",
  related: ["google-search-console-para-empresas", "como-registrar-dominio-com-br", "site-nao-seguro-https"],
  Content,
};
