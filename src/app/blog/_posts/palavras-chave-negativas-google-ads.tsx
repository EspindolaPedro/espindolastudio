import Link from "next/link";
import { Ext, Note, Table } from "../_components/blocks";
import type { Post } from "../_lib/types";

const NEGATIVE = "https://support.google.com/google-ads/answer/2453972?hl=pt-BR";
const MATCH = "https://support.google.com/google-ads/answer/7478529?hl=pt-BR";
const SEARCH_TERMS = "https://support.google.com/google-ads/answer/2472708?hl=pt-BR";

function Content() {
  return (
    <>
      <p>
        Uma das formas mais comuns de desperdiçar verba no Google Ads é pagar clique de quem nunca ia comprar: a pessoa
        que procura “vaga de emprego” na sua área, “curso grátis” do seu serviço ou um produto parecido que você não
        vende. As palavras-chave negativas existem para isso. Neste guia eu mostro como elas funcionam, segundo a Central
        de Ajuda do Google Ads, e a rotina que uso para encontrá-las.
      </p>

      <h2>O que são palavras-chave negativas?</h2>
      <p>
        Pela <Ext href={NEGATIVE}>Central de Ajuda do Google Ads</Ext>, palavras-chave negativas servem para excluir
        termos das campanhas e concentrar os anúncios nas pesquisas que importam para o seu cliente. O exemplo do próprio
        Google é o de uma ótica, que pode negativar pesquisas como “lentes de aumento” e “lentes para câmeras”, porque
        são termos parecidos com o que ela vende, mas de quem procura outra coisa.
      </p>
      <p>Alguns exemplos que aparecem com frequência em empresas locais:</p>
      <Table
        head={["Negócio", "Negativas comuns", "Por quê"]}
        rows={[
          ["Clínica ou consultório", "vaga, emprego, curso, faculdade", "Quem procura trabalhar ou estudar na área, não ser atendido"],
          ["Loja de roupas", "molde, costura, atacado (se você só vende no varejo)", "Procura de quem faz ou revende, não de quem compra"],
          ["Prestador de serviço", "grátis, como fazer, sozinho", "Pessoas querendo resolver por conta própria"],
          ["Qualquer negócio local", "nomes de outras cidades que você não atende", "Cliques de quem está longe demais"],
        ]}
      />

      <h2>Como funcionam os tipos de correspondência negativa?</h2>
      <p>
        As negativas têm três tipos de correspondência, e a <Ext href={MATCH}>página sobre correspondência</Ext> avisa
        que elas se comportam de forma diferente das palavras-chave positivas. O Google usa o exemplo “tênis de corrida”:
      </p>
      <Table
        caption="Negativa: tênis de corrida (exemplos da Central de Ajuda do Google Ads)"
        head={["Tipo", "O anúncio não aparece quando a pesquisa...", "Ainda pode aparecer para"]}
        rows={[
          ["Ampla", "tem todos os termos, mesmo em outra ordem", "“tênis azul”, que não tem todos os termos"],
          ["Frase", "tem os termos na mesma ordem, mesmo com palavras a mais", "“corrida tênis”, com a ordem trocada"],
          ["Exata", "é exatamente igual, na mesma ordem e sem palavras extras", "“tênis de corrida azul”, que tem uma palavra a mais"],
        ]}
      />

      <h2>A negativa bloqueia plural e sinônimo sozinha?</h2>
      <p>
        Não, e esse é o erro mais comum. Segundo a <Ext href={NEGATIVE}>Central de Ajuda</Ext>, as palavras-chave
        negativas não fazem correspondência com variantes aproximadas. Excluir “flores” não bloqueia “flor vermelha”.
        Para excluir sinônimos, singular e plural, é preciso adicionar cada versão. Outros detalhes da mesma página:
      </p>
      <ul>
        <li>letras maiúsculas e erros de ortografia são considerados automaticamente;</li>
        <li>acentos contam como termos diferentes: “cafe” e “café” são negativas distintas;</li>
        <li>alguns símbolos geram erro e o operador “site:” é removido das negativas;</li>
        <li>
          em campanhas de vídeo e display, o limite é de 1.000 palavras-chave negativas no nível da conta.
        </li>
      </ul>

      <h2>Onde encontrar as palavras que estão desperdiçando dinheiro?</h2>
      <p>
        No <Ext href={SEARCH_TERMS}>Relatório de termos de pesquisa</Ext>. O Google explica a diferença: palavra-chave é
        o que você cadastra na campanha; termo de pesquisa é o que a pessoa realmente digitou. O relatório mostra quais
        pesquisas acionaram seus anúncios e como foi o desempenho de cada uma. Para abrir, vá em Campanhas, depois em
        Insights e relatórios e em Termos de pesquisa.
      </p>
      <p>
        Um detalhe importante da página: termos com pouco volume podem ser omitidos do relatório por privacidade. Por
        isso, além do relatório, vale começar a campanha já com uma lista de negativas óbvias para o seu negócio.
      </p>

      <h2>Qual rotina usar para manter as negativas em dia?</h2>
      <ol>
        <li>
          <strong>Antes de lançar:</strong> monte uma lista inicial com termos de emprego, curso, grátis e cidades que
          você não atende.
        </li>
        <li>
          <strong>Nas primeiras semanas:</strong> abra o relatório de termos de pesquisa com frequência, porque é quando
          aparecem as surpresas.
        </li>
        <li>
          <strong>Depois de estabilizar:</strong> revise com uma frequência regular e negative os termos que gastam sem
          gerar contato.
        </li>
        <li>
          <strong>Use listas:</strong> a <Ext href={NEGATIVE}>Central de Ajuda</Ext> explica que uma lista criada no
          nível da conta é aplicada automaticamente às campanhas de pesquisa e Shopping qualificadas.
        </li>
      </ol>
      <Note title="Cuidado com o excesso">
        <p>
          O próprio Google alerta que, se você usar palavras-chave negativas em excesso, os anúncios podem alcançar menos
          clientes. Negativar uma palavra genérica demais (como “preço”) pode cortar justamente quem estava pronto para
          comprar. Na dúvida, prefira a correspondência de frase ou exata na negativa.
        </p>
      </Note>

      <h2>Vale a pena fazer isso sozinho?</h2>
      <p>
        Dá para fazer, e todo dono de empresa que anuncia deveria abrir o relatório de termos de pesquisa pelo menos uma
        vez. Mas é um trabalho contínuo, que faz parte da otimização de qualquer campanha de pesquisa. Para dar uma
        referência real, na campanha de Google Ads que gerenciei para um e-commerce de camisas personalizadas foram
        € 3,04 mil investidos e € 15,1 mil em vendas em 88 conversões. Se quiser entender quanto investir antes de começar, leia{" "}
        <Link href="/blog/quanto-investir-em-trafego-pago">quanto investir em tráfego pago</Link>, ou veja como funciona
        a <Link href="/trafego-pago">gestão de tráfego pago</Link> da Espindola Studio.
      </p>
    </>
  );
}

export const post: Post = {
  slug: "palavras-chave-negativas-google-ads",
  title: "Palavras-chave negativas no Google Ads: como parar de pagar por cliques errados",
  seoTitle: "Palavras-chave negativas no Google Ads: guia prático",
  description:
    "Como funcionam as palavras-chave negativas no Google Ads, os tipos de correspondência, por que plural e sinônimo não são bloqueados sozinhos e onde encontrar os termos que desperdiçam verba.",
  keyword: "palavras-chave negativas google ads",
  category: "Tráfego pago",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingMinutes: 6,
  answer:
    "Palavras-chave negativas impedem que seu anúncio apareça para pesquisas que não trazem clientes, como “vaga”, “curso” ou “grátis”. Elas não bloqueiam plural, sinônimos nem variações sozinhas: cada versão precisa ser adicionada. A melhor fonte para encontrá-las é o Relatório de termos de pesquisa do Google Ads, revisado com frequência e sem exagero, porque negativas demais reduzem o alcance.",
  faq: [
    {
      question: "Palavra-chave negativa bloqueia o plural?",
      answer:
        "Não. Segundo a Central de Ajuda do Google Ads, negativas não fazem correspondência com variantes aproximadas. Para excluir singular, plural e sinônimos, adicione cada versão.",
    },
    {
      question: "Qual a diferença entre termo de pesquisa e palavra-chave?",
      answer:
        "Palavra-chave é o que o anunciante cadastra na campanha. Termo de pesquisa é o que a pessoa digitou no Google e que acionou o anúncio. É no relatório de termos de pesquisa que aparecem as buscas que merecem ser negativadas.",
    },
    {
      question: "Posso usar a mesma lista de negativas em várias campanhas?",
      answer:
        "Sim. Você pode criar listas de palavras-chave negativas e, no nível da conta, a lista é aplicada automaticamente às campanhas de pesquisa e Shopping qualificadas.",
    },
    {
      question: "Negativar muitas palavras pode atrapalhar?",
      answer:
        "Pode. O próprio Google alerta que negativas em excesso fazem os anúncios alcançarem menos clientes. Negative só o que comprovadamente não traz contato ou venda.",
    },
  ],
  sources: [
    { title: "Sobre as palavras-chave negativas", publisher: "Google Ads, Central de Ajuda", url: NEGATIVE },
    { title: "Sobre as opções de correspondência de palavra-chave", publisher: "Google Ads, Central de Ajuda", url: MATCH },
    { title: "Sobre o Relatório de termos de pesquisa", publisher: "Google Ads, Central de Ajuda", url: SEARCH_TERMS },
  ],
  cta: "trafego",
  related: ["quanto-investir-em-trafego-pago", "google-ads-ou-meta-ads"],
  Content,
};
