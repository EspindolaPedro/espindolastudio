import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const ANPD_GUIDE = "https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";

function Content() {
  return (
    <>
      <p>
        Todo site que usa Pixel da Meta, Google Analytics ou tag de anúncios coleta dados dos visitantes por meio de
        cookies. A pergunta que recebo de donos de empresa é: “meu site precisa daquele aviso de cookies?”. A resposta
        curta é que depende do que o site coleta, e a Autoridade Nacional de Proteção de Dados (ANPD) tem um guia
        específico sobre isso. Neste post eu resumo o que o guia diz e como montar um banner de cookies que respeite a
        LGPD sem atrapalhar o seu marketing.
      </p>
      <Note title="Aviso">
        <p>
          Este texto é um resumo prático para donos de empresa, não uma orientação jurídica. Para a política de
          privacidade e casos específicos, consulte um advogado especializado em proteção de dados.
        </p>
      </Note>

      <h2>O que são cookies e por que a LGPD se importa com eles?</h2>
      <p>
        O <Ext href={ANPD_GUIDE}>Guia Orientativo Cookies e Proteção de Dados Pessoais</Ext>, publicado pela ANPD em
        outubro de 2022, explica que muitos cookies são essenciais, como os que lembram o idioma ou os itens do carrinho,
        mas outros servem para medir a audiência e exibir anúncios personalizados. Quando as informações coletadas
        identificam uma pessoa, direta ou indiretamente, elas são dados pessoais e o tratamento é regulado pela LGPD.
      </p>

      <h2>Quais tipos de cookies existem?</h2>
      <p>
        O guia classifica os cookies por quem os gerencia, pela necessidade, pela finalidade e pelo tempo de retenção. A
        divisão que mais importa para o dono do site é entre necessários e não necessários:
      </p>
      <Table
        head={["Tipo", "O que é (segundo a ANPD)", "Exemplos em um site comum"]}
        rows={[
          ["Necessários", "Usados para o site realizar funções básicas e operar corretamente", "Carrinho de compras, login, preferências de idioma"],
          ["Analíticos ou de desempenho", "Coletam dados sobre como os visitantes usam o site", "Google Analytics"],
          ["De publicidade", "Coletam informações para exibir anúncios e montar perfis de interesse", "Pixel da Meta, tags de remarketing"],
        ]}
      />

      <h2>Preciso de consentimento para todos os cookies?</h2>
      <p>
        Não. O guia da ANPD diz que o consentimento não é a base legal apropriada para cookies estritamente necessários,
        porque nesse caso o visitante não tem uma escolha real. Para esses, a ANPD indica que o legítimo interesse pode
        ser a base adequada, sempre analisando cada caso.
      </p>
      <p>
        Já para cookies não necessários, como os de publicidade e formação de perfis, o guia afirma que o consentimento é
        mais apropriado. E consentimento, pela <Ext href={LGPD}>LGPD</Ext>, precisa ser livre, informado e inequívoco,
        para finalidade determinada, e pode ser revogado a qualquer momento por procedimento gratuito e facilitado (art.
        8º, § 5º).
      </p>
      <p>
        Por isso o guia diz que não é recomendável usar banners com opções pré-selecionadas, nem considerar que o
        visitante consentiu só porque continuou navegando.
      </p>

      <h2>Como deve ser o banner de cookies?</h2>
      <p>O guia da ANPD lista boas práticas para os dois níveis do banner:</p>
      <ul>
        <li>
          <strong>Primeiro nível (o aviso que aparece ao entrar):</strong> botão para rejeitar todos os cookies não
          necessários, fácil de ver, e um link para o visitante exercer seus direitos, como revogar o consentimento.
        </li>
        <li>
          <strong>Segundo nível (as configurações):</strong> cookies agrupados por categoria, com descrição simples de
          cada finalidade, consentimento por finalidade e cookies baseados em consentimento desativados por padrão.
        </li>
        <li>
          <strong>Informação sobre o navegador:</strong> explicar como bloquear cookies pelas configurações do
          navegador.
        </li>
      </ul>
      <p>E lista o que evitar:</p>
      <Table
        head={["Prática desaconselhada pela ANPD", "O que fazer no lugar"]}
        rows={[
          ["Um único botão “Aceito” ou “Ciente”, sem opção de gerenciar", "Botões de aceitar, rejeitar e configurar"],
          ["Destacar só o botão de aceitar", "Dar o mesmo destaque aos botões de rejeitar e configurar"],
          ["Cookies não necessários ativados por padrão", "Deixar desativados até o visitante escolher"],
          ["Não oferecer configurações detalhadas", "Ter um segundo nível com as categorias"],
          ["Informações só em idioma estrangeiro", "Texto em português e simples"],
          ["Lista de cookies tão detalhada que cansa", "Agrupar por categoria, com explicação curta"],
        ]}
      />

      <h2>E o Pixel da Meta e o Google Analytics, como ficam?</h2>
      <p>
        Pela classificação do guia, cookies de publicidade e de medição de audiência são não necessários. Na prática,
        isso significa configurar o site para carregar essas ferramentas de acordo com a escolha do visitante no banner,
        e não antes dela. Se quiser entender o papel do Pixel nos anúncios, leia{" "}
        <Link href="/blog/pixel-do-meta-e-api-de-conversoes">Pixel do Meta e API de Conversões</Link>.
      </p>

      <h2>Qual o risco de ignorar a LGPD?</h2>
      <p>
        O art. 52 da <Ext href={LGPD}>LGPD</Ext> prevê sanções aplicáveis pela ANPD, que vão de advertência até multa
        simples de até 2% do faturamento da empresa, grupo ou conglomerado no Brasil no último exercício, excluídos os
        tributos, limitada a R$ 50 milhões por infração. A lei também exige processo com ampla defesa e critérios de
        gradação da pena. Além da multa, existe o risco de reputação: cliente desconfia de site que esconde o botão de
        recusar.
      </p>
      <p>
        O melhor momento para resolver isso é na criação do site, junto com a instalação das ferramentas de medição. Se o
        seu site precisa de ajuste, fale com a Espindola Studio pela página de{" "}
        <Link href="/">criação de sites</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "banner-de-cookies-lgpd",
  title: "Banner de cookies e LGPD: o que o site da sua empresa precisa ter",
  seoTitle: "Banner de cookies e LGPD: o que diz o guia da ANPD",
  description:
    "O que o guia da ANPD diz sobre cookies: quais precisam de consentimento, como deve ser o banner, o que evitar e o que muda para quem usa Pixel e Analytics.",
  keyword: "banner de cookies LGPD",
  category: "Sites",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 6,
  answer:
    "Segundo o guia de cookies da ANPD, cookies estritamente necessários não dependem de consentimento, mas cookies de publicidade e de perfil, como os do Pixel da Meta, devem ter consentimento livre e inequívoco. O banner precisa ter botão para rejeitar os cookies não necessários com o mesmo destaque do aceite, configurações por categoria e cookies opcionais desativados por padrão.",
  faq: [
    {
      question: "Todo site precisa de banner de cookies?",
      answer:
        "Se o site usa apenas cookies estritamente necessários, a ANPD entende que o consentimento não é a base legal adequada, mas a transparência continua obrigatória. Se usa cookies de publicidade ou análise, o guia indica coletar o consentimento, normalmente por meio do banner.",
    },
    {
      question: "Posso usar só um botão “Aceito” no aviso de cookies?",
      answer:
        "O guia da ANPD desaconselha um único botão sem opção de gerenciar quando a base legal é o consentimento. O recomendado é oferecer também a opção de rejeitar os cookies não necessários e de configurar por categoria.",
    },
    {
      question: "Continuar navegando no site vale como consentimento?",
      answer:
        "Não. O guia diz que não é recomendável presumir o consentimento pela continuidade da navegação nem usar opções pré-selecionadas, porque o consentimento precisa ser uma manifestação clara e positiva.",
    },
    {
      question: "Qual a multa da LGPD?",
      answer:
        "O art. 52 da LGPD prevê, entre outras sanções, multa simples de até 2% do faturamento no Brasil no último exercício, excluídos os tributos, limitada a R$ 50 milhões por infração.",
    },
  ],
  sources: [
    { title: "Guia Orientativo Cookies e Proteção de Dados Pessoais", publisher: "ANPD", url: ANPD_GUIDE, date: "10/2022" },
    { title: "Lei nº 13.709, de 14 de agosto de 2018 (LGPD)", publisher: "Planalto", url: LGPD },
  ],
  cta: "site",
  related: ["criacao-de-site-campo-grande", "pixel-do-meta-e-api-de-conversoes"],
  Content,
};
