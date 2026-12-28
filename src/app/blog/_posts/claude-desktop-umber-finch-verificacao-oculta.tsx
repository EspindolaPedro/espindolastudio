import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const OSMANI = "https://x.com/addyosmani/status/2137276318526148657";
const TOMS =
  "https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-disables-hidden-claude-desktop-device-inspection-test-following-spyware-accusations-umber-finch-component-could-tally-keypresses-check-open-ports-and-scan-hardware-to-detect-misuse";
const TECNOBLOG = "https://tecnoblog.net/noticias/claude-fazia-varreduras-secretas-no-pc-dos-usuarios/";

function Content() {
  return (
    <>
      <p>
        O aplicativo de computador do Claude, a IA da Anthropic, tinha um módulo que verificava dados da máquina sem avisar o
        usuário. O caso veio a público no fim de semana e a verificação foi desligada. Para quem usa IA na empresa, a pergunta
        útil é outra: você sabe o que está instalado nos computadores da equipe?
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Um desenvolvedor analisou o Claude Desktop para Windows e encontrou um componente chamado Umber Finch. Segundo o{" "}
        <Ext href={TECNOBLOG}>Tecnoblog</Ext>, em um teste sem internet ele fez 153 consultas ao sistema e gerou um relatório
        com 136 campos, com dados de hardware, rede e segurança.
      </p>
      <p>
        Em 27 de dezembro de 2026, o engenheiro Addy Osmani, da Anthropic, <Ext href={OSMANI}>confirmou no X</Ext> que era um
        teste em algumas contas para identificar “fazendas de contas” e revenda de acesso ao Claude. Ele afirmou que o módulo
        não lia as conversas e que o teste foi desligado.
      </p>
      <Table
        caption="O que se sabe e o que falta esclarecer"
        head={["Ponto", "Situação em 28/12/2026"]}
        rows={[
          ["O módulo existia?", "Sim, confirmado por um engenheiro da empresa"],
          ["Lia as conversas?", "Não, segundo esse engenheiro"],
          ["Registrava o que era digitado?", "Contava interações de teclado e mouse, sem registrar as teclas, segundo a análise"],
          ["Está ativo?", "O teste foi desligado, segundo o engenheiro"],
          ["Versões antigas ainda têm o componente?", "Sim, ele segue instalado em muitos computadores, segundo o Tom’s Hardware"],
          ["Quais dados foram enviados, e de quantas contas?", "Não foi informado"],
        ]}
      />
      <p>
        O <Ext href={TOMS}>Tom’s Hardware</Ext> informa que a Anthropic não publicou um comunicado oficial próprio sobre o
        módulo e que uma versão lançada em 28 de dezembro, a 19.39161.8, já não traz o componente.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        <strong>Não é motivo para pânico.</strong> Pelo que foi divulgado, não há indicação de que conversas ou arquivos de
        clientes tenham sido lidos. Mas a coleta não foi avisada, e isso é um problema de transparência que merece atenção,
        venha de qual empresa vier.
      </p>
      <p>
        <strong>Programa instalado enxerga mais do que site aberto no navegador.</strong> Um aplicativo de computador pode
        consultar informações da máquina que uma página comum não alcança. Isso vale para IA, para leitor de PDF e para
        qualquer programa gratuito que alguém da equipe baixou.
      </p>
      <p>
        <strong>A decisão de instalar precisa ser da empresa.</strong> Em negócio pequeno, cada um instala o que quer, na mesma
        máquina que guarda cadastro de clientes, certificado digital e acesso ao banco. É esse hábito que vale mudar.
      </p>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>Liste quais ferramentas de IA a equipe usa e em quais computadores estão instaladas.</li>
        <li>Quem usa o Claude Desktop deve atualizar o aplicativo e conferir a versão.</li>
        <li>Prefira a versão no navegador quando ninguém precisa dos recursos do aplicativo.</li>
        <li>Use contas da empresa, e nunca acesso revendido ou compartilhado.</li>
        <li>Evite instalar ferramentas novas no computador do financeiro.</li>
        <li>
          Defina por escrito quais dados podem ir para uma IA. Este guia ajuda:{" "}
          <Link href="/blog/chatgpt-na-empresa-dados-de-clientes-lgpd">IA na empresa e dados de clientes na LGPD</Link>.
        </li>
      </ol>
      <Note title="A história ainda pode mudar">
        <p>
          Este texto reflete o que estava público em 28 de dezembro de 2026. Se a Anthropic divulgar mais detalhes, o quadro
          pode ser diferente.
        </p>
      </Note>
      <p>
        Se quiser usar IA no atendimento ou nos processos com regras claras de acesso e de dados, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "claude-desktop-umber-finch-verificacao-oculta",
  title: "Claude Desktop verificava dados do computador sem avisar: o que a sua empresa deve fazer",
  seoTitle: "Claude Desktop e a verificação oculta no PC",
  description:
    "A Anthropic desligou um teste que verificava dados do computador no Claude Desktop sem avisar. Entenda o caso e o que conferir na sua empresa.",
  keyword: "Claude Desktop Umber Finch",
  category: "Notícias",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  readingMinutes: 4,
  answer:
    "Um módulo oculto do Claude Desktop, chamado Umber Finch, verificava dados de hardware, rede e segurança do computador sem avisar. Em 27 de dezembro de 2026, um engenheiro da Anthropic confirmou que era um teste contra revenda de contas, disse que ele não lia conversas e que foi desligado. Empresas devem atualizar o aplicativo e revisar quais ferramentas de IA estão instaladas.",
  faq: [
    {
      question: "O Claude leu as conversas ou os arquivos da minha empresa?",
      answer:
        "Segundo o engenheiro da Anthropic que confirmou o caso, o módulo não lia as conversas. A lista completa dos dados recebidos pela empresa não foi divulgada.",
    },
    {
      question: "Preciso desinstalar o Claude Desktop?",
      answer:
        "Não necessariamente. O teste foi desligado, segundo o engenheiro da empresa. Atualize o aplicativo e, se a equipe não usa os recursos do programa instalado, prefira a versão no navegador.",
    },
    {
      question: "Isso afeta quem usa o Claude pelo navegador?",
      answer:
        "O módulo relatado fazia parte do aplicativo instalado no computador, o Claude Desktop. As reportagens tratam desse aplicativo, e não do site.",
    },
  ],
  sources: [
    { title: "Publicação de Addy Osmani, engenheiro da Anthropic, no X (em inglês)", publisher: "X", url: OSMANI, date: "27/12/2026" },
    { title: "Anthropic disables hidden Claude Desktop device-inspection test (em inglês)", publisher: "Tom’s Hardware", url: TOMS },
    { title: "Claude fazia varreduras secretas no PC dos usuários", publisher: "Tecnoblog", url: TECNOBLOG, date: "28/12/2026" },
  ],
  cta: "site",
  related: ["chatgpt-na-empresa-dados-de-clientes-lgpd", "claude-opus-5-6-e-sonnet-5-6-plano-gratuito", "backup-para-empresas"],
  Content,
};
