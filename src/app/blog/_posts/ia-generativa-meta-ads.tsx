import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const META_TEXT = "https://www.facebook.com/business/help/497610041230617?locale=pt_BR";
const META_DEV = "https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/generative-ai-features";
const META_TERMS = "https://www.facebook.com/legal/terms/ad_creative_generative_ai_terms";

function Content() {
  return (
    <>
      <p>
        Quem cria anúncio no Gerenciador de Anúncios da Meta já deve ter visto as sugestões de texto prontas aparecendo
        embaixo do campo de texto principal. Isso é a IA generativa da Meta trabalhando no seu anúncio. Ela pode
        economizar tempo, mas também pode colocar no ar uma frase que você não escreveria. Neste guia eu explico quais
        recursos existem, segundo a documentação da Meta, e como uso no dia a dia sem perder o controle.
      </p>

      <h2>Quais recursos de IA generativa existem nos anúncios da Meta?</h2>
      <p>
        Segundo a <Ext href={META_TEXT}>Central de Ajuda da Meta para Empresas</Ext>, os Termos de IA generativa do
        criativo do anúncio, lançados em 6 de maio de 2024, valem para geração de texto, aprimoramentos de texto,
        geração de plano de fundo e expansão de imagens. A{" "}
        <Ext href={META_DEV}>documentação para desenvolvedores</Ext> descreve os três principais assim:
      </p>
      <Table
        head={["Recurso", "O que faz", "Onde ajuda"]}
        rows={[
          ["Geração de texto", "Cria variações do texto principal e do título com base no seu texto, em anúncios anteriores ou no conteúdo da Página", "Testar outras formas de dizer a mesma oferta"],
          ["Expansão de imagem", "Expande a imagem automaticamente para caber em mais posicionamentos", "Usar a mesma foto no feed e nos stories"],
          ["Geração de plano de fundo", "Cria fundos diferentes para a imagem do produto", "Variar o visual de fotos de produto"],
        ]}
      />

      <h2>Como funciona a geração de texto?</h2>
      <p>
        Pela <Ext href={META_TEXT}>Central de Ajuda</Ext>, o recurso gera até cinco variações de texto principal e de
        título a partir do que você escreveu. Alguns pontos que a Meta destaca:
      </p>
      <ul>
        <li>funciona com texto principal em inglês, português e espanhol, mas ainda não está em todas as regiões;</li>
        <li>é preciso ter cinco ou mais palavras no texto principal para gerar variações (o título é opcional);</li>
        <li>as variações são opcionais e podem ser desativadas a qualquer momento;</li>
        <li>
          no Gerenciador há a opção “Personalizar variações para personas”, que escreve versões pensadas para tipos
          diferentes de cliente;
        </li>
        <li>dá para usar no Gerenciador de Anúncios, ao turbinar posts na Página do Facebook (no computador) e no Meta Business Suite.</li>
      </ul>
      <p>
        Um detalhe importante: a Meta diz que mostra as variações quando prevê que isso pode melhorar o desempenho. Ou
        seja, cada pessoa pode ver uma versão diferente do seu anúncio.
      </p>

      <h2>O criativo Advantage+ vem ligado?</h2>
      <p>
        Ao turbinar um post pela Página do Facebook ou pelo Meta Business Suite, sim. A{" "}
        <Ext href={META_TEXT}>Central de Ajuda</Ext> informa que o criativo Advantage+ é ativado por padrão nesses
        fluxos, e que você pode desativá-lo se não quiser que a Meta mostre automaticamente variações do criativo. Muita
        gente turbina post pelo celular ou pela Página sem perceber esse detalhe.
      </p>

      <h2>Quem é responsável pelo que a IA escreve?</h2>
      <p>
        O anunciante. A <Ext href={META_DEV}>documentação da Meta</Ext> diz que o anunciante é responsável por revisar
        os criativos gerados por IA antes de publicar, e que a Meta não dá garantia sobre a exatidão das sugestões de
        texto, dos fundos gerados ou das imagens expandidas. Além disso, os{" "}
        <Ext href={META_TERMS}>Termos de IA generativa do criativo do anúncio</Ext> se aplicam a quem usa esses
        recursos.
      </p>
      <Note title="Setores com restrição">
        <p>
          Segundo a Meta, alguns setores podem não ter acesso imediato a todos os recursos de IA generativa, como
          serviços financeiros, saúde e farmacêuticos, anúncios de moradia, emprego ou serviços financeiros, e anúncios sobre temas
          sociais, eleições ou política. Clínicas e consultórios devem redobrar a atenção ao que a IA sugere.
        </p>
      </Note>

      <h2>Como usar sem colocar a marca em risco?</h2>
      <ol>
        <li>
          <strong>Escreva um bom texto original.</strong> A IA trabalha a partir dele. Texto fraco gera variação fraca.
        </li>
        <li>
          <strong>Leia cada variação antes de marcar.</strong> Corte as que prometem algo que você não oferece, como
          prazo, desconto ou resultado.
        </li>
        <li>
          <strong>Não deixe informação essencial só na descrição.</strong> A própria Meta recomenda que a descrição traga
          apenas informações não essenciais, porque o texto pode variar.
        </li>
        <li>
          <strong>Revise imagens expandidas e fundos gerados</strong> no celular, onde detalhes estranhos aparecem mais.
        </li>
        <li>
          <strong>Compare com e sem IA.</strong> Rode um período com as variações e confira no Gerenciador se o custo por
          resultado melhorou de verdade.
        </li>
      </ol>
      <p>
        Na minha rotina, a IA é ótima para sugerir ângulos que eu não tinha pensado, mas a palavra final é sempre de uma
        pessoa. Se quiser ajuda para testar criativos com método, conheça a{" "}
        <Link href="/trafego-pago">gestão de tráfego pago da Espindola Studio</Link>. E, para ver o que mais a IA pode
        fazer na sua empresa, leia{" "}
        <Link href="/blog/ia-nas-empresas-brasileiras">como as empresas brasileiras estão usando IA</Link>.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "ia-generativa-meta-ads",
  title: "IA generativa no Meta Ads: como usar as variações de texto e imagem sem perder o controle",
  seoTitle: "IA generativa no Meta Ads: textos e imagens com IA",
  description:
    "Quais recursos de IA generativa a Meta oferece nos anúncios (geração de texto, expansão de imagem e plano de fundo), como funcionam e os cuidados antes de publicar.",
  keyword: "ia generativa meta ads",
  category: "IA e automação",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  readingMinutes: 5,
  answer:
    "A Meta oferece no Gerenciador de Anúncios recursos de IA generativa como geração de texto (até cinco variações de texto principal e título, inclusive em português), expansão de imagem e geração de plano de fundo. As variações são opcionais, mas a Meta deixa claro que o anunciante é responsável por revisar tudo o que a IA cria antes de publicar.",
  faq: [
    {
      question: "A geração de texto da Meta funciona em português?",
      answer:
        "Sim. Segundo a Central de Ajuda da Meta, as variações de texto estão disponíveis quando o texto principal está em inglês, português ou espanhol, mas a liberação é gradual e não chegou a todas as regiões.",
    },
    {
      question: "Posso desligar as variações criadas por IA?",
      answer:
        "Sim. As variações de texto são opcionais e podem ser desativadas a qualquer momento, e o criativo Advantage+ pode ser desligado ao turbinar um post.",
    },
    {
      question: "Se a IA escrever algo errado, de quem é a responsabilidade?",
      answer:
        "Do anunciante. A documentação da Meta diz que o anunciante deve revisar os criativos gerados por IA antes de publicar e que a Meta não garante a exatidão das sugestões.",
    },
  ],
  sources: [
    {
      title: "Como criar um anúncio com a geração de texto no Gerenciador de Anúncios da Meta",
      publisher: "Central de Ajuda da Meta para Empresas",
      url: META_TEXT,
    },
    { title: "Get Started with the Generative AI Features on Marketing API", publisher: "Meta for Developers", url: META_DEV },
    { title: "Ad Creative Generative AI Terms", publisher: "Meta", url: META_TERMS },
  ],
  cta: "trafego",
  related: ["ia-nas-empresas-brasileiras", "anuncio-clique-para-whatsapp-meta-ads"],
  Content,
};
