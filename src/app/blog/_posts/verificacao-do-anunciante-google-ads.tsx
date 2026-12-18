import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const VERIFICACAO = "https://support.google.com/adspolicy/answer/9703665?hl=pt-BR";
const PRAZOS = "https://support.google.com/adspolicy/answer/15588490?hl=pt-BR";
const TAREFAS = "https://support.google.com/adspolicy/answer/15577076?hl=pt-BR";
const DOCUMENTOS_BR = "https://support.google.com/adspolicy/answer/9872280?hl=pt-BR";
const TRANSPARENCIA = "https://adstransparency.google.com/";

function Content() {
  return (
    <>
      <p>
        Um dia aparece um aviso na conta do Google Ads pedindo para “concluir a verificação do anunciante” até uma data.
        Muita gente ignora, e a conta para de rodar justamente no mês de mais vendas. Neste guia eu explico o que é essa
        verificação, quais documentos o Google aceita no Brasil e o que acontece se o prazo passar.
      </p>

      <h2>O que é a verificação do anunciante no Google Ads?</h2>
      <p>
        É um processo em que o Google confirma quem está pagando pelos anúncios. Segundo a{" "}
        <Ext href={VERIFICACAO}>página oficial de verificação do anunciante</Ext>, você pode ter que concluir uma ou mais
        tarefas, e o Google Ads avisa na conta ou por e-mail quando isso for necessário e qual é o prazo. O Google cita
        motivos como a iniciativa de transparência, comportamento de anúncio considerado suspeito, anúncios em certos
        setores (como serviços financeiros) e anúncios em pesquisas de marca.
      </p>
      <p>
        Depois da verificação, o nome e a localização do anunciante aparecem nas informações do anúncio e na{" "}
        <Ext href={TRANSPARENCIA}>Central de Transparência de Anúncios</Ext>, onde qualquer pessoa pode consultar.
      </p>

      <h2>Quais documentos o Google pede no Brasil?</h2>
      <p>
        Depende do tipo da conta, que fica no perfil para pagamentos (Faturamento, Configurações). A{" "}
        <Ext href={DOCUMENTOS_BR}>página de requisitos de documentos para o Brasil</Ext> separa assim:
      </p>
      <Table
        caption="Documentos aceitos na verificação do anunciante no Brasil"
        head={["Tipo de conta", "O que pode ser pedido"]}
        rows={[
          [
            "Organização (empresa)",
            "Registro da empresa, como extrato do CNPJ, licença comercial ou certificado de MEI, e às vezes um documento oficial com foto de um representante autorizado",
          ],
          ["Pessoa física", "Documento oficial com foto: passaporte, RG, CNH, carteira de trabalho ou RNE"],
          ["Comprovante extra (alguns casos)", "Conta de consumo ou extrato bancário emitido nos últimos 60 dias. Boleto não é aceito"],
        ]}
      />
      <p>
        O Google também lista o que não aceita para pessoa física, como a versão azul do CPF, carteira de estudante e
        carteiras profissionais digitais. Os documentos precisam estar válidos, não podem ser fotocópia nem captura de
        tela, e o nome precisa ser o mesmo do perfil para pagamentos.
      </p>
      <Note title="Um erro comum">
        <p>
          A conta foi criada no CPF do dono e o perfil de pagamento está com o nome fantasia da empresa, ou o contrário.
          Quando o nome do documento não bate com o do perfil para pagamentos, a verificação trava. Confira isso antes de
          enviar qualquer arquivo.
        </p>
      </Note>

      <h2>Como fazer a verificação passo a passo?</h2>
      <ol>
        <li>
          Entre na conta com um usuário <strong>administrador</strong>. Segundo a{" "}
          <Ext href={TAREFAS}>página de tarefas da verificação</Ext>, só administradores podem concluir as tarefas.
        </li>
        <li>
          Vá em <strong>Administrador, Política, Conta</strong> e clique em <strong>Iniciar tarefa</strong>. O Google
          informa que a antiga seção “Verificação do anunciante” agora se chama “Conta”.
        </li>
        <li>
          Para pessoa física, o Google pode pedir dados pessoais, documento com foto, confirmação de telefone por código,
          CPF ou CNPJ e um vídeo de selfie de um administrador do perfil de pagamento.
        </li>
        <li>
          Para empresas, informe o número D-U-N-S, se tiver (é opcional), e envie os documentos. Depois de três
          tentativas sem sucesso com o D-U-N-S, o caminho é mandar os documentos.
        </li>
        <li>Acompanhe o status na página da conta, que pode levar até 5 dias úteis para atualizar.</li>
      </ol>

      <h2>O que acontece se eu não verificar no prazo?</h2>
      <p>
        A <Ext href={PRAZOS}>página de prazos da verificação</Ext> é direta: se a verificação não for feita até a data
        limite, a conta é pausada, e o prazo não pode ser prorrogado. A análise de cada tarefa pode levar até 5 dias úteis
        e, em casos raros, até 30 dias. Com a conta pausada, os anúncios só voltam depois que a verificação for concluída.
      </p>
      <p>
        Por isso eu recomendo começar no mesmo dia do aviso. Se a sua conta ainda não recebeu o pedido, o Google permite
        verificar por conta própria, e isso libera recursos como nome e logotipo nos anúncios de pesquisa.
      </p>
      <p>
        Se você quer alguém cuidando da conta, dos avisos de política e das campanhas, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>. Para entender os próximos passos da
        conta, veja também o guia de{" "}
        <Link href="/blog/estrategias-de-lances-google-ads">estratégias de lances no Google Ads</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "verificacao-do-anunciante-google-ads",
  title: "Verificação do anunciante no Google Ads: documentos, prazo e como não ter a conta pausada",
  seoTitle: "Verificação do anunciante Google Ads: como fazer",
  description:
    "Recebeu o aviso de verificação do anunciante no Google Ads? Veja os documentos aceitos no Brasil, o passo a passo e o que acontece se o prazo passar.",
  keyword: "verificação do anunciante Google Ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  readingMinutes: 5,
  answer:
    "A verificação do anunciante é o processo em que o Google confirma quem paga pelos anúncios, com documentos como extrato do CNPJ ou RG e CNH do responsável. Segundo o Google, se ela não for concluída até a data limite, a conta é pausada e o prazo não pode ser prorrogado. A análise leva até 5 dias úteis e, em casos raros, até 30 dias.",
  faq: [
    {
      question: "O prazo da verificação do anunciante pode ser prorrogado?",
      answer: "Não. Segundo o Google, se a verificação não for feita até o prazo final, a conta é pausada.",
    },
    {
      question: "Quanto tempo demora a análise?",
      answer: "O Google informa que a análise de cada tarefa pode levar até 5 dias úteis e, em casos raros, até 30 dias.",
    },
    {
      question: "Quem pode fazer a verificação?",
      answer: "Apenas um administrador da conta do Google Ads pode concluir as tarefas de verificação.",
    },
    {
      question: "O CPF azul serve como documento?",
      answer:
        "Não. A página de requisitos para o Brasil lista a versão azul do CPF entre os documentos não aceitos para pessoa física.",
    },
  ],
  sources: [
    { title: "Verificação do anunciante", publisher: "Google Ads", url: VERIFICACAO },
    { title: "Cronogramas para a verificação do anunciante", publisher: "Google Ads", url: PRAZOS },
    { title: "Verificação do anunciante: tarefas obrigatórias na verificação", publisher: "Google Ads", url: TAREFAS },
    { title: "Requisitos de documentos para verificação do anunciante: Brasil", publisher: "Google Ads", url: DOCUMENTOS_BR },
  ],
  cta: "trafego",
  related: ["estrategias-de-lances-google-ads", "google-ads-ou-meta-ads"],
  Content,
};
