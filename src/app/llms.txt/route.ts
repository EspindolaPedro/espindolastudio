import { SITE_URL } from "../_lib/site";
import { getPosts, postUrl } from "../blog/_lib/posts";

// Arquivo /llms.txt: resumo do site em Markdown para assistentes de IA (proposta llmstxt.org).
// Gerado a partir da lista de posts, então se atualiza sozinho a cada post novo.
export const dynamic = "force-static";

export function GET() {
  const posts = getPosts();

  const body = `# Espindola Studio

> Agência de tráfego pago e criação de sites em Campo Grande, Mato Grosso do Sul (Brasil), fundada por Pedro Espindola. Cria sites, lojas virtuais (WooCommerce, Shopify e Nuvemshop), sistemas sob medida e automações com IA, e faz gestão de tráfego pago no Meta Ads (Instagram e Facebook) e no Google Ads. Atende empresas de Campo Grande e de todo o Brasil, com processo 100% online.

- Fundador: Pedro Espindola, desenvolvedor e gestor de tráfego, formado em Análise e Desenvolvimento de Sistemas. Instagram: https://www.instagram.com/eupedroespindola
- Contato: WhatsApp +55 67 99159-3756 · studioespindola@gmail.com
- Gestão de tráfego pago: planos a partir de R$ 597 por mês, com a verba de anúncios paga à parte, direto às plataformas. Indicada para empresas que faturam acima de R$ 10 mil por mês.

## Serviços

- [Gestão de tráfego pago em Campo Grande MS](${SITE_URL}/trafego-pago): campanhas no Meta Ads e no Google Ads com análise diária e relatórios.
- [Criação de loja virtual](${SITE_URL}/loja-virtual): lojas em WooCommerce, Shopify ou Nuvemshop, entregues com Pixel do Meta, Google Analytics e catálogo configurados.
- [Sites, sistemas e automações com IA](${SITE_URL}/): sites profissionais, landing pages, sistemas sob medida, agentes de IA e integrações.

## Blog

${posts.map((post) => `- [${post.title}](${postUrl(post.slug)}): ${post.answer}`).join("\n")}

## Opcional

- [Política de privacidade](${SITE_URL}/politica-de-privacidade)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
