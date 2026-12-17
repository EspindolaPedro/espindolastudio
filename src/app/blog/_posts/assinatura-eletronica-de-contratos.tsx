import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const LEI_14063 = "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm";
const MP_2200 = "https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm";
const GOVBR = "https://www.gov.br/governodigital/pt-br/identidade/assinatura-eletronica";
const GOVBR_SAIBA = "https://www.gov.br/governodigital/pt-br/identidade/assinatura-eletronica/saiba-mais-sobre-a-assinatura-eletronica";

function Content() {
  return (
    <>
      <p>
        Imprimir contrato, assinar, escanear e mandar de volta atrasa a venda e às vezes faz o cliente desistir. A
        assinatura eletrônica resolve isso, e pode até ficar dentro do sistema da empresa, com o contrato gerado e
        assinado no mesmo fluxo. Mas ela tem validade? Qual tipo usar? Neste guia eu explico o que diz a lei brasileira e
        como colocar a assinatura eletrônica no dia a dia da sua empresa.
      </p>

      <h2>Assinatura eletrônica tem validade jurídica?</h2>
      <p>
        Tem. A base é a <Ext href={MP_2200}>Medida Provisória 2.200-2/2001</Ext>. O artigo 10, parágrafo 1º, diz que
        documentos eletrônicos assinados com certificado da ICP-Brasil presumem-se verdadeiros em relação aos
        signatários. O parágrafo 2º completa: a MP não impede o uso de outros meios de comprovar autoria e integridade,
        inclusive certificados que não são da ICP-Brasil, desde que admitidos pelas partes como válidos ou aceitos pela
        pessoa a quem o documento for apresentado.
      </p>
      <Note title="O que isso quer dizer na prática">
        <p>
          Entre empresas e clientes, uma assinatura eletrônica por plataforma (sem certificado digital) é válida quando as
          partes aceitam esse meio. Por isso, vale deixar no próprio contrato uma cláusula dizendo que as partes admitem a
          assinatura eletrônica. Em contratos de alto valor ou com risco de disputa, consulte o seu advogado sobre o tipo
          mais adequado.
        </p>
      </Note>

      <h2>Quais são os tipos de assinatura eletrônica?</h2>
      <p>
        A <Ext href={LEI_14063}>Lei 14.063/2020</Ext> classifica as assinaturas em três níveis. Atenção: essa lei trata
        das interações com órgãos públicos, e o próprio texto exclui da regra a interação entre pessoas e empresas
        privadas. Mesmo assim, a classificação virou referência no mercado.
      </p>
      <Table
        caption="Tipos de assinatura eletrônica (Lei 14.063/2020, art. 4º)"
        head={["Tipo", "Como a lei define", "Exemplo"]}
        rows={[
          ["Simples", "Permite identificar o signatário e associa dados dele ao documento", "Aceite com e-mail e código enviado por SMS"],
          [
            "Avançada",
            "Usa certificado fora da ICP-Brasil ou outro meio de comprovar autoria e integridade, aceito pelas partes, ligada ao signatário de forma única",
            "Assinatura gov.br com conta prata ou ouro",
          ],
          ["Qualificada", "Usa certificado digital da ICP-Brasil; é a de maior confiabilidade", "e-CPF ou e-CNPJ"],
        ]}
      />

      <h2>Posso usar a assinatura gov.br na minha empresa?</h2>
      <p>
        A <Ext href={GOVBR}>página oficial do gov.br</Ext> diz que a assinatura eletrônica permite assinar documentos
        digitais com a conta gov.br, com a mesma validade de um documento com assinatura física, conforme o Decreto
        10.543/2020. É preciso ter conta nível prata ou ouro, e o arquivo pode ser DOC, DOCX, ODT, JPG, PNG ou PDF de até
        100 MB. A página <Ext href={GOVBR_SAIBA}>Saiba mais</Ext> classifica a assinatura gov.br como avançada e lembra
        que, fora das interações com o poder público, vale a MP 2.200-2.
      </p>
      <p>
        Para uma empresa pequena, o gov.br é uma boa saída quando o cliente já tem conta prata ou ouro. Para volume maior,
        uma plataforma de assinatura integrada ao sistema economiza tempo.
      </p>

      <h2>Como colocar a assinatura eletrônica no sistema da empresa?</h2>
      <ol>
        <li>
          <strong>Gerar o contrato automaticamente</strong> com os dados do cliente que já estão no cadastro, sem digitar
          de novo.
        </li>
        <li>
          <strong>Enviar para assinatura</strong> por e-mail ou WhatsApp com um link, usando uma plataforma de assinatura
          ligada ao sistema.
        </li>
        <li>
          <strong>Receber o aviso de assinado</strong> e mudar o status do cliente sozinho, liberando o serviço ou a
          cobrança.
        </li>
        <li>
          <strong>Guardar o documento assinado</strong> junto do cadastro, com o registro de data e hora.
        </li>
      </ol>
      <p>
        Esse fluxo combina bem com cobrança recorrente, como mostrei no guia sobre{" "}
        <Link href="/blog/pix-automatico-para-empresas">Pix Automático</Link>, e com sistemas de academia ou de
        serviços, como o Gym Turbo que desenvolvi. Se você está pensando em ter um sistema próprio, veja{" "}
        <Link href="/blog/sistema-sob-medida-ou-software-pronto">quando vale um sistema sob medida</Link> ou fale com a{" "}
        <Link href="/">Espindola Studio</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "assinatura-eletronica-de-contratos",
  title: "Assinatura eletrônica de contratos: tem validade? Tipos e como usar na empresa",
  seoTitle: "Assinatura eletrônica de contratos: validade e tipos",
  description:
    "O que diz a lei sobre assinatura eletrônica de contratos, a diferença entre simples, avançada e qualificada, a assinatura gov.br e como integrar ao sistema.",
  keyword: "assinatura eletrônica de contratos",
  category: "Sistemas",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  readingMinutes: 6,
  answer:
    "Sim, tem validade. A MP 2.200-2/2001 dá presunção de veracidade às assinaturas com certificado ICP-Brasil e aceita outros meios eletrônicos quando as partes os admitem como válidos. A Lei 14.063/2020 classifica as assinaturas em simples, avançada e qualificada, e a assinatura gov.br, para contas prata ou ouro, é considerada avançada.",
  faq: [
    {
      question: "Contrato assinado por plataforma online vale sem certificado digital?",
      answer:
        "Sim, quando as partes admitem esse meio como válido ou ele é aceito por quem recebe o documento, como prevê o artigo 10, parágrafo 2º, da MP 2.200-2/2001. Uma cláusula no contrato aceitando a assinatura eletrônica ajuda.",
    },
    {
      question: "Qual a diferença entre assinatura eletrônica e certificado digital?",
      answer:
        "Assinatura eletrônica é o gênero. A assinatura com certificado digital da ICP-Brasil é o tipo qualificado, o de maior confiabilidade segundo a Lei 14.063/2020.",
    },
    {
      question: "Que conta gov.br eu preciso para assinar documentos?",
      answer: "Segundo o gov.br, é preciso ter conta nível prata ou ouro.",
    },
  ],
  sources: [
    { title: "Medida Provisória nº 2.200-2/2001", publisher: "Planalto", url: MP_2200 },
    { title: "Lei nº 14.063/2020", publisher: "Planalto", url: LEI_14063 },
    { title: "Assinatura eletrônica", publisher: "gov.br", url: GOVBR, date: "consultado em 17/12/2026" },
    { title: "Saiba mais sobre a assinatura eletrônica", publisher: "gov.br", url: GOVBR_SAIBA, date: "consultado em 17/12/2026" },
  ],
  cta: "site",
  related: ["sistema-sob-medida-ou-software-pronto", "pix-automatico-para-empresas"],
  Content,
};
