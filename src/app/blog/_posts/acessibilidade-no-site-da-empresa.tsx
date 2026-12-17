import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LBI = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm";
const WCAG = "https://www.w3.org/WAI/standards-guidelines/wcag/";

function Content() {
  return (
    <>
      <p>
        Pouca gente sabe, mas o site de uma empresa brasileira precisa ser acessível para pessoas com deficiência. Isso
        está na Lei Brasileira de Inclusão. Além da obrigação legal, um site acessível costuma ser mais fácil de usar
        para todo mundo, inclusive no celular e para quem tem pouca familiaridade com internet. Neste guia eu explico o
        que a lei diz, qual padrão seguir e o que conferir no seu site.
      </p>

      <h2>A lei obriga o site da minha empresa a ser acessível?</h2>
      <p>
        Sim. O artigo 63 da <Ext href={LBI}>Lei 13.146/2015, a Lei Brasileira de Inclusão</Ext>, torna obrigatória a
        acessibilidade nos sites mantidos por empresas com sede ou representação comercial no Brasil, e também por órgãos
        de governo, para garantir que a pessoa com deficiência tenha acesso às informações. A lei pede que isso siga as
        melhores práticas e diretrizes de acessibilidade adotadas internacionalmente. O parágrafo 1º do mesmo artigo diz
        que os sites devem ter o símbolo de acessibilidade em destaque.
      </p>
      <Note title="Não é só para empresa grande">
        <p>
          O texto da lei fala em empresas com sede ou representação no país, sem separar por tamanho. Uma clínica, uma
          loja ou um escritório em Campo Grande entram na regra.
        </p>
      </Note>

      <h2>Qual padrão de acessibilidade seguir?</h2>
      <p>
        A referência internacional é o WCAG (Diretrizes de Acessibilidade para Conteúdo Web), publicado pelo W3C. Segundo
        a <Ext href={WCAG}>página oficial do WCAG</Ext>, a versão mais recente é a 2.2, publicada em 5 de outubro de 2023
        e atualizada em 12 de dezembro de 2024. As diretrizes se apoiam em quatro princípios: perceptível, operável,
        compreensível e robusto. Os critérios têm três níveis de conformidade: A, AA e AAA.
      </p>
      <Table
        caption="Os quatro princípios do WCAG explicados na prática"
        head={["Princípio", "O que significa no site da empresa"]}
        rows={[
          ["Perceptível", "Imagens com texto alternativo, contraste bom entre texto e fundo, vídeos com legenda"],
          ["Operável", "Dá para navegar só com o teclado, botões grandes o bastante para tocar no celular"],
          ["Compreensível", "Linguagem simples, formulários com rótulos claros e mensagens de erro que explicam o problema"],
          ["Robusto", "Código bem estruturado, que leitores de tela conseguem interpretar"],
        ]}
      />
      <p>
        Para o site de uma empresa, eu recomendo mirar no nível AA, que cobre os problemas que mais atrapalham
        sem exigir mudanças que só fazem sentido em sites muito específicos.
      </p>

      <h2>O que conferir no site da empresa?</h2>
      <ol>
        <li>
          <strong>Texto alternativo nas imagens.</strong> A foto do produto ou do consultório precisa de uma descrição
          para quem usa leitor de tela.
        </li>
        <li>
          <strong>Contraste.</strong> Texto cinza claro em fundo branco é bonito no layout e difícil de ler na rua, no sol.
        </li>
        <li>
          <strong>Navegação pelo teclado.</strong> Aperte Tab várias vezes e veja se dá para chegar no botão do WhatsApp
          e no formulário, enxergando onde está o foco.
        </li>
        <li>
          <strong>Formulários com rótulo.</strong> Cada campo precisa dizer o que pedir, não só um texto de exemplo que
          some quando a pessoa começa a digitar.
        </li>
        <li>
          <strong>Tamanho de botão e de fonte.</strong> Ajuda quem tem baixa visão e também melhora a experiência no
          celular. Junto com a{" "}
          <Link href="/blog/velocidade-do-site-core-web-vitals">velocidade do site</Link>, isso pesa na conversão.
        </li>
        <li>
          <strong>Símbolo de acessibilidade</strong> em destaque, como pede o parágrafo 1º do artigo 63.
        </li>
      </ol>

      <h2>Plugin de acessibilidade resolve?</h2>
      <p>
        Botões que aumentam a fonte ou trocam o contraste ajudam em alguns casos, mas não consertam um site mal
        construído. Se a imagem não tem descrição e o formulário não funciona pelo teclado, o plugin não muda isso. O
        caminho mais seguro é pensar na acessibilidade desde a criação do site.
      </p>
      <p>
        Na <Link href="/">criação de sites da Espindola Studio</Link>, eu construo o site com contraste, textos
        alternativos e navegação pelo teclado desde o início. Se o seu site precisa de ajustes, fale comigo.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "acessibilidade-no-site-da-empresa",
  title: "Acessibilidade no site da empresa: o que a Lei Brasileira de Inclusão exige",
  seoTitle: "Site acessível: o que a lei exige das empresas",
  description:
    "O artigo 63 da Lei Brasileira de Inclusão obriga sites de empresas a serem acessíveis. Veja o que diz a lei, o padrão WCAG e um checklist para o seu site.",
  keyword: "acessibilidade em sites lei",
  category: "Sites",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 5,
  answer:
    "Sim, a lei obriga. O artigo 63 da Lei Brasileira de Inclusão (Lei 13.146/2015) torna obrigatória a acessibilidade nos sites de empresas com sede ou representação comercial no Brasil, seguindo as diretrizes adotadas internacionalmente, e pede o símbolo de acessibilidade em destaque. A referência internacional é o WCAG, do W3C, hoje na versão 2.2.",
  faq: [
    {
      question: "Pequena empresa também precisa ter site acessível?",
      answer:
        "O artigo 63 da Lei 13.146/2015 fala em sites mantidos por empresas com sede ou representação comercial no país, sem separar por tamanho de empresa.",
    },
    {
      question: "O que é WCAG?",
      answer:
        "São as Diretrizes de Acessibilidade para Conteúdo Web, do W3C. A versão mais recente é a 2.2, com quatro princípios (perceptível, operável, compreensível e robusto) e três níveis de conformidade: A, AA e AAA.",
    },
    {
      question: "Um plugin de acessibilidade deixa o site dentro da lei?",
      answer:
        "Sozinho, dificilmente. Ele não cria texto alternativo nas imagens nem conserta formulários que não funcionam pelo teclado. A acessibilidade precisa estar na construção do site.",
    },
  ],
  sources: [
    { title: "Lei nº 13.146/2015 (Lei Brasileira de Inclusão)", publisher: "Planalto", url: LBI },
    { title: "WCAG 2 Overview", publisher: "W3C Web Accessibility Initiative", url: WCAG, date: "atualizado em 17/09/2026" },
  ],
  cta: "site",
  related: ["velocidade-do-site-core-web-vitals", "criacao-de-site-campo-grande"],
  Content,
};
