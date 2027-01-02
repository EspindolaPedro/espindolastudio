import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const CFM = "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2336_2023.pdf";
const GOOGLE = "https://support.google.com/adspolicy/answer/143465?hl=pt-BR";

function Content() {
  return (
    <>
      <p>Médico pode anunciar. Pode até anunciar com o objetivo declarado de conseguir mais pacientes. O problema costuma estar no detalhe: falta o CRM na arte, sobra uma promessa no título, aparece um antes e depois sem contexto.</p>

      <h2>Clínica médica pode fazer tráfego pago?</h2>
      <p>Sim. A <Ext href={CFM}>Resolução CFM nº 2.336/2023</Ext> reconhece o direito do médico e do estabelecimento de comprar espaço em veículos de comunicação para publicidade. Ela também permite que as redes próprias sejam usadas para formar, manter ou ampliar a clientela, e cita sites, Instagram, Facebook, YouTube e WhatsApp, entre outros.</p>

      <h2>O que é obrigatório aparecer no anúncio?</h2>
      <ul>
        <li><strong>Anúncio do médico:</strong> nome, número do CRM e a palavra MÉDICO. Se divulgar especialidade registrada, também o número do RQE.</li>
        <li><strong>Anúncio da clínica:</strong> nome do estabelecimento com o número de cadastro ou registro no CRM, e nome do diretor técnico-médico com o CRM dele (e o RQE, quando exigível).</li>
        <li><strong>Perfil e site:</strong> os dados do médico precisam estar na página principal. Conteúdo temporário, como stories, segue as mesmas regras.</li>
      </ul>

      <h2>O que pode e o que não pode na publicidade médica?</h2>
      <Table
        caption="Resumo da Resolução CFM nº 2.336/2023 para quem vai anunciar"
        head={["Tema", "Pode", "Não pode"]}
        rows={[
          ["Preço", "Informar valor da consulta e formas de pagamento", "Oferecer serviço por consórcio e similares"],
          ["Promoção", "Anunciar abatimentos e descontos em campanhas", "Vincular a venda casada ou premiação"],
          ["Resultado", "Mostrar resultado comprovável, sem identificar o paciente", "Garantir, prometer ou insinuar bom resultado"],
          ["Equipamento", "Anunciar aparelho com as indicações aprovadas pela Anvisa", "Dizer que o aparelho dá uma capacidade privilegiada"],
          ["Títulos", "Divulgar especialidade com RQE", "Usar “melhor médico” ou “médico do ano” como propaganda"],
          ["Gratuidade", "Informar os valores com clareza", "Anunciar serviço médico gratuito no consultório particular"],
        ]}
      />

      <h2>Posso usar foto de antes e depois no anúncio?</h2>
      <p>A norma permite com finalidade educativa, e as condições são muitas: texto com indicações e possíveis complicações, conjunto de imagens que mostre também evoluções insatisfatórias, autorização e anonimato do paciente, e nenhuma edição ou melhoramento da imagem.</p>
      <p>Um anúncio de Instagram mal comporta tudo isso. Por isso, a nossa recomendação é deixar o antes e depois fora da peça paga e, se a clínica quiser usar, tratar o tema com espaço em uma página do site revisada pelo diretor técnico.</p>

      <h2>As plataformas também têm regras?</h2>
      <p>Têm, e elas se somam às do CFM. O Google, por exemplo, mantém uma <Ext href={GOOGLE}>lista de temas com segmentação restrita</Ext> na publicidade personalizada, e saúde está nela. Na prática, conte com a busca por palavra-chave e pela região, e não com a ideia de perseguir quem visitou a página de um tratamento.</p>

      <h2>Como montar uma campanha de clínica sem dor de cabeça?</h2>
      <ol>
        <li>Escolha um serviço e uma região. “Consulta de dermatologia em Campo Grande” funciona melhor do que “cuidamos de você”.</li>
        <li>Escreva o que a clínica faz, onde fica, como marcar e quanto custa a consulta, se quiser divulgar.</li>
        <li>Leve o clique para uma página com CRM, RQE, endereço e botão de agendamento.</li>
        <li>Peça a aprovação do diretor técnico antes de publicar. Nos estabelecimentos, é ele quem responde pela divulgação perante o CRM.</li>
        <li>Na dúvida, consulte a Codame, a comissão do CRM que orienta sobre publicidade médica.</li>
      </ol>
      <Note title="Dentista, psicólogo e fisioterapeuta">
        <p>Esta norma vale para médicos e estabelecimentos médicos. As outras profissões têm conselhos e regras próprias, que precisam ser consultadas antes da campanha.</p>
      </Note>
      <p>A agenda também precisa dar conta dos contatos. Veja <Link href="/blog/sistema-de-agendamento-online">o que um sistema de agendamento online precisa ter</Link> e conheça a <Link href="/trafego-pago">gestão de tráfego da Espindola Studio</Link>.</p>
    </>
  );
}

export const post: Post = {
  slug: "anuncio-para-clinica-medica-regras-cfm",
  title: "Anúncio para clínica médica: o que o CFM permite e o que pode dar problema",
  seoTitle: "Anúncio para clínica médica: regras do CFM",
  description:
    "Clínica pode anunciar, divulgar preço e fazer promoção, com limites. Veja os dados obrigatórios, o que é proibido e as regras do antes e depois.",
  keyword: "anúncio para clínica médica",
  category: "Tráfego pago",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  readingMinutes: 5,
  answer:
    "Clínicas e médicos podem anunciar no Google, no Instagram e em outros canais, inclusive para conquistar pacientes, segundo a Resolução CFM nº 2.336/2023. O anúncio precisa trazer os dados de identificação, como nome e CRM, e não pode prometer resultado. Preço de consulta e descontos são permitidos, sem venda casada nem premiação.",
  faq: [
    { question: "Médico pode divulgar o preço da consulta?", answer: "Sim. A resolução permite informar valores de consultas e meios e formas de pagamento." },
    { question: "Posso repostar o elogio de um paciente?", answer: "Pode, mas ao repostar o conteúdo passa a ser considerado seu. Depoimentos devem ser sóbrios, sem termos de superioridade nem indução a promessa de resultado." },
    { question: "Quem responde pelo anúncio irregular da clínica?", answer: "Perante o CRM, responde o diretor técnico-médico do estabelecimento. No caso do médico que divulga como pessoa física, responde ele mesmo." },
    { question: "Quem tem pós-graduação pode se anunciar como especialista?", answer: "Só é considerado especialista quem tem RQE. A pós-graduação cadastrada no CRM pode ser divulgada, seguida da expressão NÃO ESPECIALISTA em letras maiúsculas." },
  ],
  sources: [
    { title: "Resolução CFM nº 2.336/2023 (publicidade e propaganda médicas)", publisher: "Conselho Federal de Medicina", url: CFM },
    { title: "Segmentação restrita na publicidade personalizada", publisher: "Políticas do Google Ads", url: GOOGLE },
  ],
  cta: "trafego",
  related: ["segmentacao-por-local-google-ads", "sistema-de-agendamento-online", "google-ads-pausa-conta-sem-certificacao"],
  Content,
};
