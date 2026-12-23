import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  ChartColumn,
  Check,
  Clock,
  CreditCard,
  Gauge,
  LayoutTemplate,
  Package,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tags,
  Truck,
  X,
} from "lucide-react";
import { Faq } from "../_components/Faq";
import { FinalCta } from "../_components/FinalCta";
import { FounderBio } from "../_components/FounderBio";
import { PinRow } from "../_components/PinRow";
import { RESULTS, Results } from "../_components/Results";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { Steps } from "../_components/Steps";
import { Testimonials } from "../_components/Testimonials";
import { Btn, delay, Title } from "../_components/ui";
import { PixIcon, ShopifyIcon, WooCommerceIcon } from "../_components/ui/brands";
import { whatsapp } from "../_lib/links";
import { lojaFaq, lojaProjects } from "./content";
import "./loja.css";

const FORM_PATH = "/formulario-ecommerce";

/* Dados de mercado: ABIACOM (antiga ABComm), divulgados em fev/2026 */
const marketStats = [
  { value: "R$ 235,5 bi", label: "vendidos pela internet no Brasil em 2025" },
  { value: "94,2 mi", label: "de brasileiros compraram online em 2025" },
  { value: "+15,3%", label: "de crescimento em um ano" },
];

const marketBars = [
  { year: "2024", value: 204.3, label: "R$ 204,3 bi" },
  { year: "2025", value: 235.5, label: "R$ 235,5 bi" },
  { year: "2026", value: 259.8, label: "R$ 259,8 bi", projection: true },
];

const benefits = [
  {
    title: "Aberta 24 horas",
    text: "Sua loja vende de madrugada, no fim de semana e no feriado, sem precisar de alguém respondendo cada cliente.",
    icon: Clock,
  },
  {
    title: "Venda para o Brasil todo",
    text: "Frete calculado na hora e entrega para qualquer cidade. Seu mercado deixa de ser só o seu bairro.",
    icon: Truck,
  },
  {
    title: "Pix, cartão e boleto",
    text: "Pagamento aprovado na hora, parcelamento no cartão e o dinheiro cai direto na sua conta.",
    icon: CreditCard,
  },
  {
    title: "Mais confiança",
    text: "Uma loja profissional, com domínio próprio, passa credibilidade e faz o cliente comprar sem medo.",
    icon: ShieldCheck,
  },
  {
    title: "Menos trabalho manual",
    text: "Estoque, pedidos, frete e notas organizados num painel só. Chega de anotar pedido no caderno ou no WhatsApp.",
    icon: Package,
  },
  {
    title: "Pronta para anúncios",
    text: "Pixel do Meta, Google Analytics e catálogo de produtos instalados para cada real em anúncio ser medido.",
    icon: ChartColumn,
  },
];

const channelLimits = [
  {
    title: "Só Instagram e WhatsApp",
    items: [
      "Cada venda depende de alguém responder",
      "Cliente desiste esperando o orçamento",
      "Não dá para medir as vendas dos anúncios",
    ],
  },
  {
    title: "Só marketplace",
    items: [
      "Comissão alta em cada venda",
      "Seu produto ao lado do concorrente",
      "O cliente é do marketplace, não seu",
    ],
  },
];

const ownStoreItems = [
  "Vende sozinha, 24 horas por dia",
  "Sem comissão sobre cada venda",
  "O cliente e os dados são seus",
  "Sua marca em destaque, sem concorrente do lado",
  "Cada venda dos anúncios medida",
  "Recompra com e-mail, WhatsApp e remarketing",
];

const buildSteps = [
  {
    title: "Diagnóstico e plataforma",
    text: "Entendo seus produtos, seu volume e seu orçamento para escolher entre WooCommerce, Shopify ou Nuvemshop.",
  },
  {
    title: "Design da loja",
    text: "Layout com a identidade da sua marca, pensado primeiro para o celular, onde acontece a maior parte das compras.",
  },
  {
    title: "Produtos, frete e pagamento",
    text: "Cadastro e organização do catálogo, cálculo de frete, Pix, cartão e as políticas da loja.",
  },
  {
    title: "Rastreamento e anúncios",
    text: "Pixel do Meta, Google Analytics, Search Console e catálogo de produtos prontos para vender com tráfego pago.",
  },
  {
    title: "Lançamento e treinamento",
    text: "Loja no ar com domínio próprio e um treinamento para você cadastrar produtos e acompanhar os pedidos.",
  },
];

const platforms = [
  {
    name: "WooCommerce",
    tag: "Loja própria",
    text: "Feita em WordPress, sem mensalidade de plataforma. Liberdade total de design e funcionalidades.",
    best: "Ideal para quem quer controle total e custo fixo baixo.",
    priceLabel: "hospedagem a partir de",
    price: "≈ R$ 30",
    unit: "/mês",
    alt: "ou cerca de R$ 120 por ano no plano anual",
    notes: ["Domínio .com.br: R$ 40 por ano", "Sem taxa da plataforma por venda", "Você paga só o meio de pagamento"],
  },
  {
    name: "Nuvemshop",
    tag: "Mais usada no Brasil",
    text: "Plataforma brasileira, simples de usar, com integrações prontas de frete e pagamento.",
    best: "Ideal para começar rápido e com investimento baixo.",
    priceLabel: "plano grátis ou a partir de",
    price: "R$ 69",
    unit: "/mês",
    notes: ["Hospedagem inclusa", "Sem taxa por venda usando o Nuvem Pago", "Domínio .com.br: R$ 40 por ano"],
    featured: true,
  },
  {
    name: "Shopify",
    tag: "Escala internacional",
    text: "Plataforma global, muito estável e com milhares de apps para crescer.",
    best: "Ideal para quem já vende bem e quer escalar.",
    priceLabel: "a partir de",
    price: "US$ 29",
    unit: "/mês",
    notes: ["Hospedagem inclusa", "Cobrança em dólar", "Taxa de 2% por venda no plano básico"],
  },
];


const growthPillars = [
  {
    title: "Loja rápida e fácil no celular",
    text: "Cada segundo a mais para carregar faz gente desistir. Uma loja leve segura o cliente até o fim da compra.",
  },
  {
    title: "Checkout sem atrito",
    text: "Poucos passos, Pix com desconto, parcelamento e frete claro. Menos carrinhos abandonados.",
  },
  {
    title: "Tráfego pago medido",
    text: "Com o rastreamento certo, os anúncios aprendem quem compra e o investimento vai para o que dá retorno.",
  },
  {
    title: "Recompra",
    text: "Quem já comprou volta com cupom, e-mail e remarketing. Vender de novo custa bem menos do que conquistar um cliente novo.",
  },
];

const conversionScenarios = [
  { rate: "1%", orders: 10, revenue: "R$ 1.500", width: 50 },
  { rate: "2%", orders: 20, revenue: "R$ 3.000", width: 100, featured: true },
];

const STEP_ICONS = [Search, LayoutTemplate, Tags, ChartColumn, Rocket];
const PLATFORM_ICONS: Record<string, typeof ShopifyIcon | undefined> = { WooCommerce: WooCommerceIcon, Shopify: ShopifyIcon };

export default function LojaVirtualPage() {
  return (
    <main className="page-shell lv">
      <SiteHeader
        links={[
          { label: "Benefícios", href: "#beneficios" },
          { label: "Como fazemos", href: "#como-fazemos" },
          { label: "Projetos", href: "#projetos" },
          { label: "Investimento", href: "#investimento" },
        ]}
        more={[
          { label: "Tráfego pago", href: "/trafego-pago" },
          { label: "Sites e sistemas", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
        cta={{ label: "Quero minha loja", href: FORM_PATH }}
      />

      {/* HERO */}
      <section className="lv-hero" id="conteudo">
        <div className="shell">
          <p className="kicker">Loja virtual</p>
          <h1 className="lv-hero__title">
            Sua loja vendendo <em>24 horas por dia</em> para o Brasil inteiro.
          </h1>
          <div className="lv-hero__row">
            <p className="lead">
              Criamos a sua loja virtual completa, do design ao primeiro pedido, já pronta para receber anúncios e
              transformar visitas em vendas todos os dias.
            </p>
            <div className="lv-hero__actions">
              <Btn href={FORM_PATH} ring>
                Quero minha loja virtual
              </Btn>
              <Btn href="#beneficios" variant="ghost">
                Ver como funciona
              </Btn>
            </div>
          </div>

          <div className="lv-hero__visual">
            <Image
              src="/projetos-realizados/uniformes-mundial-mockup.jpg"
              alt="Loja virtual da Fábrica de Uniformes Mundial, criada pela Espindola Studio, no notebook e no celular"
              width={1672}
              height={941}
              sizes="(max-width: 1240px) 100vw, 1200px"
              priority
            />
            <div className="lv-badge lv-badge--left" aria-hidden="true">
              <span>
                <PixIcon size={20} />
              </span>
              <p>
                <strong>Novo pedido</strong>
                <small>Pix aprovado · R$ 189,90 · exemplo</small>
              </p>
            </div>
            <div className="lv-badge lv-badge--right" aria-hidden="true">
              <span>
                <Clock size={20} />
              </span>
              <p>
                <strong>24h</strong>
                <small>loja aberta</small>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS + CHECKOUT */}
      <section id="beneficios" className="section">
        <div className="shell lv-benefits">
          <div className="lv-benefits__main">
            <div className="head">
              <p className="kicker">Benefícios</p>
              <Title text="*Por que ter uma* _loja virtual própria?_" />
              <p className="lead">
                O Instagram e o WhatsApp ajudam a vender, mas dependem de você estar online. A loja virtual trabalha
                sozinha, mostra tudo o que você vende e fecha a venda sem esperar ninguém responder.
              </p>
            </div>
            <ul className="lv-list">
              {benefits.map((item, i) => (
                <li key={item.title} data-reveal="" style={delay(i % 2)}>
                  <item.icon size={26} strokeWidth={1.75} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* simulação de checkout */}
          <figure className="lv-checkout" data-watch="">
            <div className="lv-checkout__phone" aria-hidden="true">
              <p className="lv-checkout__bar">
                <ShoppingBag size={18} /> Sua loja <b>2</b>
              </p>
              <div className="lv-checkout__item" style={delay(0)}>
                <i />
                <p>
                  Produto A<small>1 unidade</small>
                </p>
                <strong>R$ 89,90</strong>
              </div>
              <div className="lv-checkout__item" style={delay(1)}>
                <i />
                <p>
                  Produto B<small>1 unidade</small>
                </p>
                <strong>R$ 79,90</strong>
              </div>
              <p className="lv-checkout__line">
                <span>
                  <Truck size={16} /> Frete calculado na hora
                </span>
                <span>R$ 20,10</span>
              </p>
              <p className="lv-checkout__total">
                <span>Total</span>
                <strong>R$ 189,90</strong>
              </p>
              <p className="lv-checkout__pay">
                <span className="is-on">
                  <PixIcon size={16} /> Pix
                </span>
                <span>
                  <CreditCard size={16} /> Cartão
                </span>
              </p>
              <p className="lv-checkout__ok">
                <BadgeCheck size={22} /> Pagamento aprovado
              </p>
            </div>
            <figcaption>Simulação de um pedido, com valores de exemplo.</figcaption>
          </figure>
        </div>
      </section>

      {/* LOJA PRÓPRIA */}
      <section id="propria" className="section--tight">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">Loja própria</p>
            <Title text="*Vender só no Instagram ou no marketplace* _tem limite._" className="title--md" />
            <p className="lead">
              Redes sociais e marketplaces são ótimos canais, mas a loja própria é o único lugar onde a marca, o cliente
              e o lucro são inteiramente seus.
            </p>
          </div>
          <div className="lv-versus">
            <div className="lv-versus__others">
              {channelLimits.map((channel) => (
                <div key={channel.title} data-reveal="">
                  <h3>{channel.title}</h3>
                  <ul>
                    {channel.items.map((item) => (
                      <li key={item}>
                        <X size={18} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="lv-versus__own" data-reveal="zoom">
              <h3>
                Com loja própria, tudo trabalhando <em>a seu favor.</em>
              </h3>
              <ul>
                {ownStoreItems.map((item) => (
                  <li key={item}>
                    <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MERCADO */}
      <section id="mercado" className="section paper">
        <div className="shell">
          <div className="head">
            <p className="kicker">O mercado</p>
            <Title text="*O brasileiro já compra pela internet.* _E compra cada vez mais._" />
            <p className="lead">Enquanto muita loja ainda vende só no balcão ou no direct, o comércio online não para de crescer.</p>
          </div>
          <div className="lv-market">
            <ul className="lv-market__stats">
              {marketStats.map((item) => (
                <li key={item.label} data-reveal="">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <figure className="lv-chart">
              <figcaption>Faturamento do e-commerce no Brasil</figcaption>
              <div className="lv-chart__bars">
                {marketBars.map((bar, i) => (
                  <div key={bar.year} className={bar.projection ? "is-projection" : undefined}>
                    <span className="lv-chart__value">{bar.label}</span>
                    <div className="lv-chart__track">
                      <span data-reveal="bar" style={{ ...delay(i * 2), height: `${(bar.value / 260) * 100}%` }} />
                    </div>
                    <span className="lv-chart__year">
                      {bar.year}
                      {bar.projection && <small>projeção</small>}
                    </span>
                  </div>
                ))}
              </div>
              <p>Fonte: ABIACOM (antiga ABComm), dados de 2024 e 2025 e projeção para 2026.</p>
            </figure>
          </div>
        </div>
      </section>

      {/* COMO FAZEMOS */}
      <section id="como-fazemos" className="section">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">Como fazemos</p>
            <Title text="*Como nasce uma loja* _que vende._" />
            <p className="lead">Um processo claro, do primeiro papo até o primeiro pedido. Você acompanha cada etapa.</p>
          </div>
          <Steps phase="Etapa" items={buildSteps.map((item, i) => ({ ...item, icon: STEP_ICONS[i] }))} />
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" aria-labelledby="t-projetos">
        <PinRow
          head={
            <>
              <p className="kicker">Projetos</p>
              <Title id="t-projetos" text="*Lojas que já* _saíram do papel._" />
            </>
          }
        >
          {lojaProjects.map((item) => (
            <article key={item.title} className="work" data-card="">
              <div className="work__stage work__stage--shot">
                <Image
                  src={item.image}
                  alt={`Loja virtual ${item.title} no notebook e no celular`}
                  width={1672}
                  height={941}
                  sizes="(max-width: 700px) 86vw, 880px"
                />
              </div>
              <div className="work__info">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.segment}</p>
                </div>
              </div>
            </article>
          ))}
          <article className="work work--next" data-card="">
            <h3>
              A próxima pode ser <em>a sua.</em>
            </h3>
            <p>E-commerces de segmentos diferentes, todos pensados para vender no computador e no celular.</p>
            <Btn href={FORM_PATH}>Quero minha loja</Btn>
          </article>
        </PinRow>
      </section>

      {/* INVESTIMENTO */}
      <section id="investimento" className="section paper">
        <div className="shell">
          <div className="head">
            <p className="kicker">Investimento</p>
            <Title text="*Quanto custa ter* _uma loja virtual?_" />
            <p className="lead">
              São dois investimentos: a mão de obra para criar a loja e o custo mensal da plataforma ou da hospedagem.
              Transparência desde o início.
            </p>
          </div>

          <div className="lv-dev" data-reveal="">
            <div>
              <span className="lv-tag">01 · Mão de obra</span>
              <h3>Desenvolvimento da loja</h3>
              <p>
                Design, configuração, cadastro de produtos, frete, pagamentos e rastreamento dos anúncios. O valor é
                personalizado de acordo com o que a sua loja precisa: quantidade de produtos, plataforma e integrações.
              </p>
              <ul>
                {[
                  "Orçamento sob medida, sem pacote engessado",
                  "Enviado pelo WhatsApp depois do formulário",
                  "Você sabe o valor total antes de começar",
                ].map((note) => (
                  <li key={note}>
                    <Check size={17} aria-hidden="true" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lv-dev__price">
              <small>investimento</small>
              <strong>Sob medida</strong>
              <span>orçamento personalizado pelo WhatsApp</span>
              <Btn href={FORM_PATH}>Pedir orçamento</Btn>
            </div>
          </div>

          <div className="lv-platforms__head">
            <span className="lv-tag">02 · Plataforma ou hospedagem</span>
            <p>Custo mensal para manter a loja no ar. Eu te ajudo a escolher o que faz mais sentido para o seu momento.</p>
          </div>
          <div className="lv-platforms">
            {platforms.map((item, i) => {
              const Icon = PLATFORM_ICONS[item.name] ?? ShoppingBag;
              return (
                <article key={item.name} className={item.featured ? "is-featured" : undefined} data-reveal="" style={delay(i)}>
                  <p className="lv-platforms__tag">{item.tag}</p>
                  <h3>
                    <Icon size={item.name === "WooCommerce" ? 40 : 26} /> {item.name}
                  </h3>
                  <p>{item.text}</p>
                  <ul>
                    {item.notes.map((note) => (
                      <li key={note}>
                        <Check size={16} aria-hidden="true" />
                        {note}
                      </li>
                    ))}
                  </ul>
                  <div className="lv-platforms__price">
                    <small>{item.priceLabel}</small>
                    <p>
                      <strong>{item.price}</strong>
                      {item.unit}
                    </p>
                    {item.alt && <span>{item.alt}</span>}
                    <em>{item.best}</em>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="lv-footnote">Valores das plataformas consultados em dezembro de 2026 e que podem mudar.</p>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="section">
        <div className="shell">
          <div className="head">
            <p className="kicker">Resultados</p>
            <Title text="*Loja estruturada + tráfego pago* _= vendas._" />
            <p className="lead">Resultados reais de e-commerces de clientes com anúncios gerenciados por nós.</p>
          </div>
          <Results items={RESULTS.slice(0, 2)} />
        </div>
      </section>

      <Testimonials title="*Conversas* _com clientes._" keys={["produtos", "noAr", "gostei"]} />

      {/* COMO VENDER MAIS */}
      <section id="vender-mais" className="section">
        <div className="shell lv-grow">
          <div>
            <p className="kicker">Vender mais</p>
            <Title text="*Loja bem estruturada vende mais* _com o mesmo anúncio._" className="title--md" />
            <p className="lead lv-grow__lead">
              Não adianta levar gente para uma loja lenta, confusa ou que não passa confiança. Quando a estrutura é boa,
              cada visita vale mais e o mesmo investimento em anúncios rende muito mais vendas.
            </p>
            <ol className="lv-pillars">
              {growthPillars.map((item, i) => (
                <li key={item.title} data-reveal="">
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lv-sim">
            <p className="lv-sim__label">
              <Gauge size={18} aria-hidden="true" /> A conta que muda tudo
            </p>
            <p>
              <strong>1.000 visitas</strong> vindas de anúncios · ticket médio de <strong>R$ 150</strong>
            </p>
            {conversionScenarios.map((item, i) => (
              <div key={item.rate} className={`lv-sim__row${item.featured ? " is-featured" : ""}`}>
                <p>
                  <span>{item.featured ? "Loja bem estruturada" : "Loja comum"}</span>
                  <span>converte {item.rate}</span>
                </p>
                <div className="lv-sim__meter" aria-hidden="true">
                  <span data-reveal="meter" style={{ ...delay(i * 3), width: `${item.width}%` }} />
                </div>
                <p className="lv-sim__result">
                  <strong>{item.revenue}</strong>
                  <span>{item.orders} pedidos</span>
                </p>
              </div>
            ))}
            <p className="lv-sim__note">
              Mesma verba, mesmo público, mesmos produtos. Só a estrutura da loja dobrou o faturamento. Exemplo
              ilustrativo.
            </p>
          </div>
        </div>
      </section>

      <FinalCta
        id="formulario"
        kicker="Próximo passo"
        title="*Chegou a hora de tirar a sua* _loja virtual do papel._"
        text="Para lojas físicas e virtuais que querem vender mais pela internet, começando agora. Responda algumas perguntas rápidas e eu te mostro a plataforma e o caminho ideais para a sua loja."
        notes={["Leva menos de 1 minuto", "Para quem já tem loja física ou virtual", "Retorno pelo WhatsApp"]}
        action={
          <Btn href={FORM_PATH} icon={<ArrowRight size={20} />} ring>
            Quero minha loja virtual
          </Btn>
        }
      />

      <Faq title="*Dúvidas sobre a* _sua loja virtual._" items={lojaFaq} />

      <FounderBio
        id="sobre"
        kicker="Quem está por trás"
        title="*Prazer, eu sou o* _Pedro Espindola._"
        role="Desenvolvedor e gestor de tráfego"
        paragraphs={[
          "Trabalho com desenvolvimento e tráfego pago desde 2024 e sou formado em Análise e Desenvolvimento de Sistemas. Antes de abrir a Espindola Studio, prestei serviço para agências nacionais, atendendo projetos de clientes de vários segmentos.",
          "Essa combinação é o diferencial: eu construo a loja pensando em como ela vai vender. Do layout ao rastreamento dos anúncios, cada detalhe é feito para transformar visita em pedido.",
        ]}
        highlights={[
          "Lojas em WooCommerce, Shopify e Nuvemshop",
          "Formado em Análise e Desenvolvimento de Sistemas",
          "Gestor de tráfego para e-commerce",
          "Campo Grande, MS",
        ]}
        imageAlt="Pedro Espindola, desenvolvedor de lojas virtuais e fundador da Espindola Studio"
        cta={{ href: FORM_PATH, label: "Quero minha loja virtual" }}
      />

      <SiteFooter whatsappUrl={whatsapp("Olá, vim pela página de loja virtual.")} />
    </main>
  );
}
