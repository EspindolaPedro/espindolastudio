import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const RFB_NFSE = "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/nota-fiscal-de-servico-nacional-ganha-novo-modelo-em-dezembro-com-regras-da-reforma-tributaria";
const PORTAL_NFSE = "https://www.gov.br/nfse";

function Content() {
  return (
    <>
      <p>
        Se a sua empresa presta serviço, a nota fiscal de serviço mudou de novo em dezembro. A NFS-e de padrão nacional
        passou a seguir um novo modelo, ajustado aos tributos da reforma tributária, e isso afeta diretamente o sistema
        que você usa para emitir notas. Neste guia eu explico o que mudou, segundo a Receita Federal, e o que conferir no
        seu sistema antes da virada do ano.
      </p>
      <Note title="Aviso importante">
        <p>
          Este texto explica o lado do sistema e da emissão. Para dúvidas sobre enquadramento, alíquotas e apuração de
          tributos, converse com o seu contador.
        </p>
      </Note>

      <h2>O que mudou na NFS-e em dezembro de 2026?</h2>
      <p>
        Segundo a <Ext href={RFB_NFSE}>Receita Federal, em notícia de 7 de dezembro de 2026</Ext>, a NFS-e de padrão
        nacional passou a seguir um novo modelo a partir de 7 de dezembro, ajustado às regras do IBS (Imposto sobre Bens
        e Serviços) e da CBS (Contribuição sobre Bens e Serviços), os novos tributos da reforma tributária do consumo.
      </p>
      <Table
        head={["Mudança", "O que a Receita informou"]}
        rows={[
          ["Novo modelo da nota", "A maior parte das mudanças vale desde 7 de dezembro de 2026"],
          ["Campos de IBS e CBS", "Até o fim de 2026, a nota sem essas informações não é rejeitada, mas a ausência já é tratada como desconformidade, sujeita a sanções"],
          ["Simples Nacional", "A parte voltada ao Simples entra em funcionamento pleno em janeiro de 2027"],
          ["Novas operações", "Campos próprios para locação de bens móveis e imóveis e para operações de condomínio"],
          ["Contador emitindo pelo cliente", "Desde 1º de novembro, com procuração eletrônica feita no Portal de Serviços da Receita"],
        ]}
      />

      <h2>Quem emite pelo emissor nacional precisa fazer alguma coisa?</h2>
      <p>
        Menos do que quem usa sistema próprio. A <Ext href={RFB_NFSE}>Receita</Ext> informa que a NFS-e pode ser emitida
        de graça pelo emissor nacional, no computador ou no celular, e que quem emite pelo portal nacional não precisa
        calcular o IBS e a CBS: no momento da emissão, o sistema consulta a Calculadora de Tributos da Receita Federal.
        A partir de janeiro de 2027, a Calculadora também fará o cálculo para empresas do Simples Nacional, bastando a
        nota enviar as informações básicas da operação.
      </p>

      <h2>E quem emite nota pelo próprio sistema (ERP)?</h2>
      <p>
        Aqui está o ponto de atenção. A <Ext href={RFB_NFSE}>Receita</Ext> orienta que as empresas que emitem por
        programa próprio confirmem com o fornecedor se ele está adaptado ao novo modelo. Isso vale para ERP, sistema de
        gestão, sistema de clínica, software de academia, plataforma de cursos ou qualquer sistema que gere a nota
        automaticamente.
      </p>
      <p>Perguntas que eu faria ao fornecedor do sistema esta semana:</p>
      <ol>
        <li>O sistema já emite no novo modelo da NFS-e nacional, em vigor desde 7 de dezembro?</li>
        <li>Os campos de IBS e CBS já são preenchidos? Quem calcula: o sistema ou a Calculadora da Receita?</li>
        <li>Como fica a emissão para empresas do Simples Nacional a partir de janeiro de 2027?</li>
        <li>Se eu tiver locação ou operação de condomínio, o sistema já tem os campos novos?</li>
        <li>Existe custo extra para essa atualização? Qual o prazo?</li>
      </ol>
      <p>
        Se o seu sistema foi feito sob medida, a responsabilidade pela atualização é de quem mantém o código. É uma boa
        hora para conferir se existe contrato de manutenção, porque leis e padrões fiscais vão continuar mudando durante
        a transição.
      </p>

      <h2>E se o município tiver sistema próprio de nota?</h2>
      <p>
        Segundo a <Ext href={RFB_NFSE}>Receita</Ext>, algumas prefeituras podem manter o próprio sistema, mas todos os
        documentos emitidos nele devem ser compartilhados com a base nacional. Desde janeiro de 2026, os municípios com
        emissor próprio são obrigados a compartilhar suas notas, e a notícia informa que 5.546 municípios estão ativos
        na plataforma. As regras, o calendário das próximas mudanças e as dúvidas frequentes ficam no{" "}
        <Ext href={PORTAL_NFSE}>Portal da NFS-e</Ext>.
      </p>

      <h2>Vale a pena usar o emissor nacional ou integrar ao sistema?</h2>
      <Table
        head={["Situação", "Caminho mais simples"]}
        rows={[
          ["Poucas notas por mês, emitidas à mão", "Emissor nacional gratuito, que já calcula IBS e CBS"],
          ["Muitas notas, geradas a partir de vendas ou agendamentos", "Sistema integrado, desde que o fornecedor confirme a adaptação"],
          ["Sistema sob medida sem manutenção ativa", "Contratar a atualização ou migrar a emissão para o emissor nacional"],
        ]}
      />
      <p>
        Integrar a emissão de notas a um sistema é exatamente o tipo de projeto em que um{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">sistema sob medida</Link> pode valer a pena, ou não.
        Se precisar de ajuda para avaliar o seu, fale com a <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "nfs-e-nacional-reforma-tributaria",
  title: "NFS-e nacional mudou em dezembro: o que conferir no sistema de notas da sua empresa",
  seoTitle: "NFS-e nacional 2026: o que muda no seu sistema de notas",
  description:
    "O novo modelo da NFS-e nacional, com IBS e CBS, vale desde 7/12/2026. Veja o que a Receita Federal informou e o que perguntar ao fornecedor do seu sistema de notas.",
  keyword: "NFS-e nacional",
  category: "Sistemas",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  readingMinutes: 6,
  answer:
    "Desde 7 de dezembro de 2026, a NFS-e de padrão nacional segue um novo modelo com os campos do IBS e da CBS. Segundo a Receita Federal, até o fim de 2026 a nota sem esses dados não é rejeitada, mas já é tratada como desconformidade. Quem emite pelo emissor nacional tem o cálculo feito pela Calculadora de Tributos; quem usa sistema próprio deve confirmar com o fornecedor se ele já está adaptado.",
  faq: [
    {
      question: "O que mudou na NFS-e em dezembro de 2026?",
      answer:
        "A NFS-e de padrão nacional passou a seguir um novo modelo em 7 de dezembro de 2026, com campos para IBS e CBS, para Simples Nacional, locações e operações de condomínio.",
    },
    {
      question: "A nota sem IBS e CBS é rejeitada?",
      answer:
        "Até o fim de 2026, não, segundo a Receita Federal. Mas a ausência desses dados já é tratada como desconformidade, sujeita a sanções.",
    },
    {
      question: "Preciso calcular IBS e CBS na nota de serviço?",
      answer:
        "Quem emite pelo emissor nacional não precisa: o sistema consulta a Calculadora de Tributos da Receita. Quem usa sistema próprio deve confirmar com o fornecedor como o cálculo é feito.",
    },
    {
      question: "O que muda para o Simples Nacional?",
      answer:
        "A parte do novo modelo voltada ao Simples Nacional entra em funcionamento pleno em janeiro de 2027, quando a Calculadora também passa a fazer o cálculo para essas empresas.",
    },
  ],
  sources: [
    {
      title: "Nota fiscal de serviço nacional ganha novo modelo em dezembro com regras da reforma tributária",
      publisher: "Receita Federal",
      url: RFB_NFSE,
      date: "07/12/2026",
    },
    { title: "Portal da NFS-e", publisher: "Governo Federal", url: PORTAL_NFSE },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "ia-nas-empresas-brasileiras"],
  Content,
};
