import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const AVISO = "https://support.google.com/adspolicy/answer/19018884?hl=pt-BR";
const SAUDE = "https://support.google.com/adspolicy/answer/176031?hl=pt-BR";
const JOGOS = "https://support.google.com/adspolicy/answer/15132179?hl=pt-BR";
const FINANCEIRO = "https://support.google.com/adspolicy/answer/12390454?hl=pt-BR";
const POLITICAS = "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR";
const SEJ = "https://www.searchenginejournal.com/google-ads-expands-account-pausing-certification/603175/";

function Content() {
  return (
    <>
      <p>
        Até agora, o anúncio que precisava de certificação e não tinha costumava ser um problema daquele anúncio. A partir de
        janeiro, pode virar um problema da conta inteira. E apagar o anúncio depois da pausa não resolve.
      </p>

      <h2>O que aconteceu?</h2>
      <p>
        Em 30 de dezembro de 2026, o Google publicou uma <Ext href={AVISO}>atualização da política de pausa de contas</Ext>.
        Contas que veiculam anúncios de conteúdo restrito sem a certificação exigida serão pausadas. Antes, essa pausa valia
        apenas para jogos de azar on-line. Agora vale para todas as políticas de conteúdo e recursos restritos que pedem
        certificação ou verificação.
      </p>
      <ul>
        <li>
          <strong>Prazo:</strong> remover os anúncios afetados ou pedir a certificação antes de 30 de janeiro de 2027.
        </li>
        <li>
          <strong>Início:</strong> janeiro de 2027, com aplicação gradual nas semanas seguintes.
        </li>
        <li>
          <strong>Como sair da pausa:</strong> só com a certificação aprovada. O Google avisa que excluir ou editar os anúncios
          não reativa a conta.
        </li>
      </ul>
      <p>
        O título da página do Google cita “janeiro de 2026”, mas o texto e a data de publicação deixam claro que se trata de
        2027. O <Ext href={SEJ}>Search Engine Journal</Ext> também noticiou a mudança e observou que o Google não informou
        quanto tempo leva a análise.
      </p>

      <h2>O que isso muda para a sua empresa?</h2>
      <p>
        Para a maioria das empresas, como loja de roupa, oficina, restaurante ou escola, a tendência é não mudar nada. A
        atenção é para quem trabalha com temas que o Google trata como restritos.
      </p>
      <Table
        caption="Exemplos de setores que devem conferir a regra no Brasil"
        head={["Setor", "O que o Google pede"]}
        rows={[
          [
            "Farmácia on-line",
            <>
              Registro na Anvisa, nada de medicamento controlado no anúncio, na página ou nas palavras-chave, e{" "}
              <Ext href={SAUDE}>certificação do Google</Ext>
            </>,
          ],
          [
            "Apostas e jogos de azar",
            <>
              Autorização dos órgãos brasileiros e <Ext href={JOGOS}>certificação do Google</Ext>
            </>,
          ],
          [
            "Serviços financeiros",
            <>
              <Ext href={FINANCEIRO}>Verificação própria</Ext>, exigida no Brasil desde janeiro de 2023
            </>,
          ],
          [
            "Conteúdo protegido por direitos autorais",
            <>
              Permissão legal de uso e <Ext href={POLITICAS}>certificação</Ext>
            </>,
          ],
        ]}
      />
      <p>
        O risco maior está na empresa que vende várias coisas na mesma conta. Imagine uma farmácia que anuncia perfumaria,
        entrega e medicamentos. Um único grupo de anúncios irregular pode parar também a campanha de perfumaria, que não tem
        nada de errado. Essa leitura é nossa, a partir do texto do Google, que fala em pausar a conta, e não só o anúncio.
      </p>
      <Note title="Não confunda com a verificação do anunciante">
        <p>
          Confirmar a identidade da empresa é outro processo, válido para qualquer setor. Veja{" "}
          <Link href="/blog/verificacao-do-anunciante-google-ads">como funciona a verificação do anunciante</Link>.
        </p>
      </Note>

      <h2>O que fazer agora?</h2>
      <ol>
        <li>Liste tudo o que a sua conta anuncia, inclusive campanhas antigas que continuam ativas.</li>
        <li>Procure no Gerenciador de políticas do Google Ads anúncios reprovados ou com qualificação limitada.</li>
        <li>
          Compare os produtos com a <Ext href={POLITICAS}>lista de conteúdos restritos</Ext> do Google.
        </li>
        <li>Se um item exige certificação, faça o pedido já. Separar licenças e documentos pode levar dias.</li>
        <li>Se não vale a pena certificar, retire o anúncio antes de 30 de janeiro, e não depois da pausa.</li>
        <li>Se uma agência cuida da conta, peça por escrito a confirmação de que isso foi conferido.</li>
      </ol>
      <p>
        Quer uma segunda opinião sobre a sua conta? A{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link> inclui o cuidado com as políticas das
        plataformas.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "google-ads-pausa-conta-sem-certificacao",
  title: "Google Ads vai pausar contas que anunciam conteúdo restrito sem certificação: prazo é 30 de janeiro",
  seoTitle: "Google Ads vai pausar contas sem certificação",
  description:
    "O Google ampliou a pausa de contas para anúncios restritos sem certificação. Veja quem deve se preocupar no Brasil e o que fazer até 30/01/2027.",
  keyword: "conta pausada Google Ads certificação",
  category: "Notícias",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  readingMinutes: 4,
  answer:
    "O Google anunciou em 30 de dezembro de 2026 que vai pausar contas do Google Ads com anúncios de conteúdo restrito sem a certificação exigida. A regra, que antes valia só para jogos de azar on-line, começa em janeiro de 2027. Quem é afetado precisa remover os anúncios ou pedir a certificação antes de 30 de janeiro, porque apagar o anúncio depois da pausa não reativa a conta.",
  faq: [
    {
      question: "Minha loja de roupas pode ter a conta pausada por essa regra?",
      answer:
        "É improvável, porque a regra trata de conteúdo restrito que exige certificação ou verificação. Mesmo assim, vale conferir se algum produto da conta entra na lista de restritos do Google.",
    },
    {
      question: "Se eu apagar o anúncio, a conta volta?",
      answer:
        "Não, segundo o Google. Depois da pausa, é preciso pedir e receber a certificação. Remover o anúncio só evita o problema se for feito antes.",
    },
    {
      question: "Quanto tempo demora a certificação?",
      answer: "O aviso do Google não informa prazo de análise. Por isso, é melhor não deixar o pedido para o fim de janeiro.",
    },
  ],
  sources: [
    { title: "Atualização sobre a pausa de contas do Google Ads", publisher: "Google", url: AVISO, date: "30/12/2026" },
    { title: "Saúde e medicamentos", publisher: "Google", url: SAUDE },
    { title: "Jogos de azar", publisher: "Google", url: JOGOS },
    { title: "Verificação de serviços financeiros: reguladores e datas de vigência", publisher: "Google", url: FINANCEIRO },
    { title: "Políticas do Google Ads", publisher: "Google", url: POLITICAS },
    {
      title: "Google Ads Expands Account Pauses For Missing Certification",
      publisher: "Search Engine Journal",
      url: SEJ,
      date: "30/12/2026",
    },
  ],
  cta: "trafego",
  related: ["verificacao-do-anunciante-google-ads", "anuncio-nao-aparece-no-google-ads", "palavras-chave-negativas-google-ads"],
  Content,
};
