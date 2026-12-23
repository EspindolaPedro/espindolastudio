import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const BACKUP = "https://cartilha.cert.br/fasciculos/backup/fasciculo-backup.pdf";
const FASCICULOS = "https://cartilha.cert.br/fasciculos/";

function Content() {
  return (
    <>
      <p>
        “O sistema faz backup?” é uma pergunta que quase todo dono de empresa só faz depois do susto. O computador queimou,
        alguém apagou a planilha errada ou um vírus travou tudo. Neste guia eu junto as recomendações do CERT.br, o grupo que
        cuida de incidentes de segurança na internet brasileira, com o que perguntar ao fornecedor do seu sistema.
      </p>

      <h2>O que a empresa precisa copiar?</h2>
      <p>
        Comece pelo que faria a empresa parar amanhã. Não precisa ser tudo: o{" "}
        <Ext href={BACKUP}>fascículo de backup do CERT.br</Ext> recomenda selecionar os dados, porque isso reduz custo e deixa
        a cópia e a restauração mais rápidas.
      </p>
      <Table
        caption="O que costuma ser essencial em uma pequena empresa"
        head={["Dado", "Onde costuma estar", "Sugestão de frequência"]}
        rows={[
          ["Vendas, clientes e estoque", "Sistema de gestão", "Todo dia"],
          ["Notas fiscais e certificado digital", "Sistema, e-mail, contador", "Todo dia ou a cada emissão"],
          ["Site e loja virtual", "Hospedagem", "Todo dia na loja, toda semana no site"],
          ["Planilhas e contratos", "Computador ou nuvem", "Todo dia"],
          ["Conversas do WhatsApp", "Celular da empresa", "Todo dia, pelo backup do aplicativo"],
        ]}
      />
      <p>
        A frequência é sugestão minha. Para achar a sua, responda: quantas horas de trabalho eu aceito refazer? Se a resposta é
        “um dia”, o backup precisa ser diário.
      </p>

      <h2>Quantas cópias são necessárias?</h2>
      <p>
        Pelo menos duas, em locais diferentes, como uma na nuvem e outra em um disco externo. O CERT.br resume com a frase
        “quem tem 1 não tem nenhum”: se a única cópia falhar na hora de restaurar, acabou.
      </p>
      <Note title="Cuidado com o disco sempre ligado">
        <p>
          O ransomware, vírus que embaralha os arquivos, também pode apagar os backups. Por isso a orientação é não deixar o
          disco externo conectado o tempo todo. Conecte, copie, desconecte e guarde em lugar seguro.
        </p>
      </Note>

      <h2>Como montar uma rotina que funciona?</h2>
      <ol>
        <li>
          <strong>Automatize.</strong> Cópia que depende da memória de alguém falha.
        </li>
        <li>
          <strong>Proteja o acesso.</strong> Ative a verificação em duas etapas na conta de nuvem e use criptografia quando
          houver a opção.
        </li>
        <li>
          <strong>Faça uma cópia manual antes de mudanças.</strong> Atualização de sistema, troca de máquina e envio para
          conserto são os momentos de maior risco.
        </li>
        <li>
          <strong>Teste.</strong> De tempos em tempos, abra a cópia e restaure um arquivo. Backup nunca testado é só
          esperança.
        </li>
        <li>
          <strong>Mantenha tudo atualizado.</strong> Sistema e antivírus em dia fecham a porta para o ataque que apaga os
          dados.
        </li>
      </ol>
      <p>
        O site do CERT.br tem outros <Ext href={FASCICULOS}>fascículos gratuitos</Ext>, com material para treinar a equipe.
      </p>

      <h2>O que perguntar ao fornecedor do sistema?</h2>
      <ul>
        <li>De quanto em quanto tempo é feito o backup e por quantos dias ele fica guardado?</li>
        <li>As cópias ficam em um lugar separado do servidor principal?</li>
        <li>Quando foi o último teste de restauração?</li>
        <li>Se eu apagar algo sem querer, em quanto tempo vocês recuperam? Tem custo?</li>
        <li>Consigo baixar os meus dados sozinho, em planilha, quando quiser?</li>
        <li>Se eu cancelar, por quanto tempo os dados ficam disponíveis?</li>
      </ul>
      <p>
        Peça as respostas por escrito e, em sistema sob medida, coloque no contrato, junto com a definição de{" "}
        <Link href="/blog/de-quem-e-o-codigo-do-sistema-sob-medida">quem é o dono do código</Link>. E se dados de clientes já
        vazaram ou foram perdidos, veja{" "}
        <Link href="/blog/vazamento-de-dados-comunicar-anpd">quando comunicar a ANPD</Link>.
      </p>
      <p>
        Se a sua empresa ainda vive em planilhas soltas e quer um sistema com backup previsto desde o início, fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "backup-para-empresas",
  title: "Backup para empresas: o que copiar, com que frequência e o que perguntar ao fornecedor do sistema",
  seoTitle: "Backup para empresas: como fazer do jeito certo",
  description:
    "Como fazer backup na empresa: o que copiar, quantas cópias ter, como se proteger de ransomware e seis perguntas para o fornecedor do sistema.",
  keyword: "backup para empresas",
  category: "Sistemas",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  readingMinutes: 5,
  answer:
    "Uma empresa deve ter pelo menos duas cópias dos dados essenciais, em locais diferentes, como uma na nuvem e outra em disco externo, segundo a orientação do CERT.br. O backup precisa ser automático, protegido com verificação em duas etapas e testado de tempos em tempos.",
  faq: [
    {
      question: "Guardar na nuvem já é backup?",
      answer:
        "Ajuda, mas sozinha é uma cópia só. O CERT.br recomenda pelo menos duas cópias em locais diferentes, por exemplo, uma na nuvem e outra em pen drive ou disco externo.",
    },
    {
      question: "De quanto em quanto tempo fazer backup?",
      answer:
        "Depende de quanto trabalho você aceita refazer. O CERT.br cita cópias a cada hora, dia ou semana. Para vendas e clientes, o diário costuma ser o mínimo razoável.",
    },
    {
      question: "Backup protege contra ransomware?",
      answer:
        "Permite recuperar os dados, desde que o vírus não alcance a cópia. Por isso, não deixe o disco externo conectado o tempo todo e mantenha os sistemas atualizados.",
    },
  ],
  sources: [
    { title: "Fascículo Backup, Cartilha de Segurança para Internet", publisher: "CERT.br", url: BACKUP, date: "05/2023" },
    { title: "Fascículos da Cartilha de Segurança para Internet", publisher: "CERT.br", url: FASCICULOS },
  ],
  cta: "site",
  related: ["vazamento-de-dados-comunicar-anpd", "de-quem-e-o-codigo-do-sistema-sob-medida", "sistema-sob-medida-ou-software-pronto"],
  Content,
};
