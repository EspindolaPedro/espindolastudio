"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, easeOut } from "framer-motion";
import { RevealButton, ArrowUpRightIcon } from "../_components/RevealButton";
import { AnimatedTitle } from "../_components/AnimatedTitle";
import { FounderBio } from "../_components/FounderBio";
import { Faq } from "../_components/Faq";
import { lojaFaq, lojaProjects } from "./content";
import "../trafego-pago/trafego.css";
import "./loja.css";

const FORM_PATH = "/formulario-ecommerce";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: easeOut },
};

const stagger = (index: number, step = 0.06) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, delay: index * step, ease: easeOut },
});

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
    icon: <ClockIcon />,
  },
  {
    title: "Venda para o Brasil todo",
    text: "Frete calculado na hora e entrega para qualquer cidade. Seu mercado deixa de ser só o seu bairro.",
    icon: <MapIcon />,
  },
  {
    title: "Pix, cartão e boleto",
    text: "Pagamento aprovado na hora, parcelamento no cartão e o dinheiro cai direto na sua conta.",
    icon: <CardIcon />,
  },
  {
    title: "Mais confiança",
    text: "Uma loja profissional, com domínio próprio, passa credibilidade e faz o cliente comprar sem medo.",
    icon: <ShieldIcon />,
  },
  {
    title: "Menos trabalho manual",
    text: "Estoque, pedidos, frete e notas organizados num painel só. Chega de anotar pedido no caderno ou no WhatsApp.",
    icon: <BoxIcon />,
  },
  {
    title: "Pronta para anúncios",
    text: "Pixel do Meta, Google Analytics e catálogo de produtos instalados para cada real em anúncio ser medido.",
    icon: <ChartIcon />,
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


const results = [
  {
    platform: "Google Ads",
    segment: "E-commerce de camisas personalizadas",
    highlight: "5x",
    highlightLabel: "o valor investido voltou em vendas",
    metrics: [
      ["Investido", "€ 3,04 mil"],
      ["Em vendas", "€ 15,1 mil"],
      ["Conversões", "88"],
      ["Custo por conversão", "€ 34,52"],
    ],
    proofLabel: "Print do Google Ads",
    image: {
      src: "/resultados/google-ads-resumo.jpg",
      width: 1080,
      height: 160,
      alt: "Resumo do Google Ads: custo por conversão de 34,52 euros, custo de 3,04 mil euros, 88 conversões e 15,1 mil em valor de conversão",
    },
  },
  {
    platform: "Meta Ads",
    segment: "E-commerce de temperos",
    highlight: "3,19x",
    highlightLabel: "cada R$ 1 investido virou R$ 3,19 em vendas",
    metrics: [
      ["Investido", "R$ 2.674"],
      ["Em vendas", "R$ 8.530"],
      ["Compras", "42"],
      ["Custo por compra", "R$ 63,67"],
    ],
    proofLabel: "Print do Gerenciador de Anúncios",
    image: {
      src: "/resultados/meta-ads-compras.png",
      width: 1120,
      height: 188,
      alt: "Gerenciador do Meta: R$ 2.674,25 investidos, 42 compras, R$ 63,67 por compra, retorno de 3,19 e R$ 8.530,49 em vendas",
    },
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

export default function LojaVirtualPage() {
  return (
    <main className="page-shell tp lv">
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
            <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
          </Link>
          <nav className="nav-links" aria-label="Navegação da página">
            <Link href="#beneficios">Benefícios</Link>
            <Link href="#como-fazemos">Como fazemos</Link>
            <Link href="#projetos">Projetos</Link>
            <Link href="#investimento">Investimento</Link>
          </nav>
          <Link href={FORM_PATH} className="button button--small tp-header-cta">
            Quero minha loja
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="hero tp-hero lv-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="shell">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="section-kicker section-kicker--small">Loja virtual</span>
            <AnimatedTitle as="h1" title="Sua loja vendendo 24 horas por dia para" accent="o Brasil inteiro." delay={0.25} />
            <p className="hero__lead">
              Criamos a sua loja virtual completa, do design ao primeiro pedido, já pronta para receber anúncios e
              transformar visitas em vendas todos os dias.
            </p>
            <div className="hero__actions">
              <RevealButton href={FORM_PATH} label="Quero minha loja virtual" icon={<ArrowUpRightIcon />} className="wa-btn--accent" />
              <Link href="#beneficios" className="button button--ghost">
                Ver como funciona
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="lv-hero__visual"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: easeOut }}
          >
            <Image
              src="/projetos-realizados/uniformes-mundial-mockup.jpg"
              alt="Loja virtual da Fábrica de Uniformes Mundial, criada pela Espindola Studio, no notebook e no celular"
              width={1672}
              height={941}
              sizes="(max-width: 820px) 92vw, 1040px"
              priority
            />
            <div className="lv-hero__badge lv-hero__badge--left">
              <span className="lv-hero__badge-dot" aria-hidden="true" />
              <span>
                <strong>Novo pedido</strong>
                <small>Pix aprovado · R$ 189,90</small>
              </span>
            </div>
            <div className="lv-hero__badge lv-hero__badge--right">
              <strong>24h</strong>
              <small>loja aberta</small>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="beneficios" className="section">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Benefícios</span>
            <AnimatedTitle title="Por que ter uma" accent="loja virtual própria?" />
            <p>
              O Instagram e o WhatsApp ajudam a vender, mas dependem de você estar online. A loja virtual trabalha
              sozinha, mostra tudo o que você vende e fecha a venda sem esperar ninguém responder.
            </p>
          </motion.div>

          <div className="tp-benefits">
            {benefits.map((item, index) => (
              <motion.article key={item.title} className="tp-card" {...stagger(index)}>
                <div className="tp-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* DADOS DO MERCADO */}
      <section id="mercado" className="tp-invest-section">
        <div className="shell">
          <div className="light-panel lv-market">
            <motion.div className="tp-heading tp-heading--dark" {...reveal}>
              <span className="section-kicker section-kicker--dark">O mercado</span>
              <AnimatedTitle title="O brasileiro já compra pela internet." accent="E compra cada vez mais." />
              <p>Enquanto muita loja ainda vende só no balcão ou no direct, o comércio online não para de crescer.</p>
            </motion.div>

            <div className="lv-market__grid">
              <div className="lv-market__stats">
                {marketStats.map((item, index) => (
                  <motion.div key={item.label} className="lv-market__stat" {...stagger(index, 0.1)}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </motion.div>
                ))}
              </div>

              <motion.figure className="lv-chart" {...reveal}>
                <figcaption>Faturamento do e-commerce no Brasil</figcaption>
                <div className="lv-chart__bars">
                  {marketBars.map((bar, index) => (
                    <div key={bar.year} className={`lv-chart__col ${bar.projection ? "is-projection" : ""}`}>
                      <span className="lv-chart__value">{bar.label}</span>
                      <div className="lv-chart__track">
                        <motion.span
                          className="lv-chart__bar"
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 0.8, delay: 0.15 + index * 0.18, ease: easeOut }}
                          style={{ height: `${(bar.value / 260) * 100}%` }}
                        />
                      </div>
                      <span className="lv-chart__year">
                        {bar.year}
                        {bar.projection && <small>projeção</small>}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="lv-chart__source">
                  Fonte: ABIACOM (antiga ABComm), dados de 2024 e 2025 e projeção para 2026.
                </p>
              </motion.figure>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARATIVO */}
      <section id="comparativo" className="section">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Loja própria</span>
            <AnimatedTitle title="Vender só no Instagram ou no marketplace" accent="tem limite." />
            <p>
              Redes sociais e marketplaces são ótimos canais, mas a loja própria é o único lugar onde a marca, o cliente
              e o lucro são inteiramente seus.
            </p>
          </motion.div>

          <div className="lv-versus">
            {channelLimits.map((channel, index) => (
              <motion.article key={channel.title} className="lv-versus__card" {...stagger(index, 0.08)}>
                <span className="lv-versus__tag">{channel.title}</span>
                <ul className="lv-versus__list">
                  {channel.items.map((item) => (
                    <li key={item}>
                      <XIcon />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}

            <motion.article className="lv-versus__card lv-versus__card--own" {...stagger(2, 0.08)}>
              <span className="lv-versus__tag">Com loja própria</span>
              <h3>
                Tudo trabalhando <em>a seu favor.</em>
              </h3>
              <ul className="lv-versus__list">
                {ownStoreItems.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      {/* COMO FAZEMOS */}
      <section id="como-fazemos" className="section tp-how">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Como fazemos</span>
            <AnimatedTitle title="Como nasce uma loja" accent="que vende." />
            <p>Um processo claro, do primeiro papo até o primeiro pedido. Você acompanha cada etapa.</p>
          </motion.div>

          <ol className="lv-steps">
            {buildSteps.map((item, index) => (
              <motion.li key={item.title} className="tp-step" {...stagger(index, 0.08)}>
                <span className="tp-step__number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* INVESTIMENTO */}
      <section id="investimento" className="tp-invest-section">
        <div className="shell">
          <div className="light-panel tp-invest">
            <motion.div className="tp-heading tp-heading--dark" {...reveal}>
              <span className="section-kicker section-kicker--dark">Investimento</span>
              <AnimatedTitle title="Quanto custa ter" accent="uma loja virtual?" />
              <p>
                São dois investimentos: a mão de obra para criar a loja e o custo mensal da plataforma ou da hospedagem.
                Transparência desde o início.
              </p>
            </motion.div>

            {/* 01 · Mão de obra */}
            <motion.article className="tp-invest-card tp-invest-card--featured lv-dev-card" {...reveal}>
              <div className="lv-dev-card__copy">
                <span className="tp-invest-card__tag">01 · Mão de obra</span>
                <h3>Desenvolvimento da loja</h3>
                <p>
                  Design, configuração, cadastro de produtos, frete, pagamentos e rastreamento dos anúncios. O valor é
                  personalizado de acordo com o que a sua loja precisa: quantidade de produtos, plataforma e
                  integrações.
                </p>
                <ul className="lv-invest__notes">
                  <li>Orçamento sob medida, sem pacote engessado</li>
                  <li>Enviado pelo WhatsApp depois do formulário</li>
                  <li>Você sabe o valor total antes de começar</li>
                </ul>
              </div>
              <div className="lv-dev-card__price">
                <span className="tp-invest-card__label">investimento</span>
                <span className="tp-invest-card__value">
                  <strong>Sob medida</strong>
                </span>
                <span className="lv-invest__alt">orçamento personalizado pelo WhatsApp</span>
                <RevealButton
                  href={FORM_PATH}
                  label="Pedir orçamento"
                  icon={<ArrowUpRightIcon />}
                  className="wa-btn--accent lv-dev-card__button"
                />
              </div>
            </motion.article>

            {/* 02 · Plataforma ou hospedagem */}
            <motion.div className="lv-invest__subhead" {...reveal}>
              <span className="tp-invest-card__tag">02 · Plataforma ou hospedagem</span>
              <p>Custo mensal para manter a loja no ar. Eu te ajudo a escolher o que faz mais sentido para o seu momento.</p>
            </motion.div>

            <div className="tp-invest__grid lv-invest__grid">
              {platforms.map((item, index) => (
                <motion.article
                  key={item.name}
                  className={`tp-invest-card ${item.featured ? "tp-invest-card--featured" : ""}`}
                  {...stagger(index, 0.08)}
                >
                  <span className="tp-invest-card__tag">{item.tag}</span>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                  <ul className="lv-invest__notes">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                  <div className="tp-invest-card__price">
                    <span className="tp-invest-card__label">{item.priceLabel}</span>
                    <span className="tp-invest-card__value">
                      <strong>{item.price}</strong>
                      <small>{item.unit}</small>
                    </span>
                    {"alt" in item && item.alt && <span className="lv-invest__alt">{item.alt}</span>}
                    <span className="lv-invest__best">{item.best}</span>
                  </div>
                </motion.article>
              ))}
            </div>

            <p className="lv-invest__footnote">
              Valores das plataformas consultados em dezembro de 2026 e que podem mudar.
            </p>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="section">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Projetos</span>
            <AnimatedTitle title="Lojas que já" accent="saíram do papel." />
            <p>Alguns e-commerces que desenvolvemos, de segmentos diferentes, todos pensados para vender no computador e no celular.</p>
          </motion.div>

          <div className="lv-projects">
            {lojaProjects.map((item, index) => (
              <motion.figure key={item.title} className="lv-project" {...stagger(index, 0.08)}>
                <div className="lv-project__shot">
                  <Image
                    src={item.image}
                    alt={`Loja virtual ${item.title} no notebook e no celular`}
                    width={1672}
                    height={941}
                    sizes="(max-width: 820px) 92vw, 540px"
                  />
                </div>
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.segment}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="section tp-proofs">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Resultados</span>
            <AnimatedTitle title="Loja estruturada + tráfego pago" accent="= vendas." />
            <p>Resultados reais de e-commerces de clientes com anúncios gerenciados por nós.</p>
          </motion.div>

          <div className="tp-proofs__grid">
            {results.map((item, index) => (
              <motion.article key={item.image.src} className="tp-proof" {...stagger(index, 0.08)}>
                <div className="tp-proof__top">
                  <span className="tp-proof__platform">{item.platform}</span>
                  <span className="tp-proof__verified">Resultado real</span>
                </div>
                <span className="tp-proof__segment">{item.segment}</span>
                <p className="tp-proof__highlight">
                  <strong>{item.highlight}</strong>
                  <span>{item.highlightLabel}</span>
                </p>
                <dl className="tp-proof__metrics">
                  {item.metrics.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <figure className="tp-proof__shot">
                  <figcaption>{item.proofLabel}</figcaption>
                  <div className="tp-proof__shot-frame">
                    <Image
                      src={item.image.src}
                      width={item.image.width}
                      height={item.image.height}
                      alt={item.image.alt}
                      sizes="(max-width: 820px) 92vw, 560px"
                    />
                  </div>
                </figure>
              </motion.article>
            ))}
          </div>

          <p className="tp-proofs__disclaimer">
            Resultados de clientes reais. Os números variam de acordo com o negócio, a oferta e o investimento.
          </p>
        </div>
      </section>

      {/* COMO VENDER MAIS */}
      <section id="vender-mais" className="section tp-brand">
        <div className="shell tp-brand__grid">
          <motion.div className="tp-brand__copy" {...reveal}>
            <span className="section-kicker">Vender mais</span>
            <AnimatedTitle title="Loja bem estruturada vende mais" accent="com o mesmo anúncio." />
            <p>
              Não adianta levar gente para uma loja lenta, confusa ou que não passa confiança. Quando a estrutura é
              boa, cada visita vale mais e o mesmo investimento em anúncios rende muito mais vendas.
            </p>
            <ol className="lv-pillars">
              {growthPillars.map((item, index) => (
                <li key={item.title}>
                  <span className="lv-pillars__number">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div className="tp-brand__visual lv-sim" {...reveal}>
            <span className="tp-brand__visual-label">A conta que muda tudo</span>
            <p className="lv-sim__base">
              <strong>1.000 visitas</strong> vindas de anúncios · ticket médio de <strong>R$ 150</strong>
            </p>
            <div className="lv-sim__rows">
              {conversionScenarios.map((item, index) => (
                <div key={item.rate} className={`lv-sim__row ${item.featured ? "is-featured" : ""}`}>
                  <div className="lv-sim__top">
                    <span>{item.featured ? "Loja bem estruturada" : "Loja comum"}</span>
                    <span>converte {item.rate}</span>
                  </div>
                  <div className="tp-brand__meter" aria-hidden="true">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.width}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.2 + index * 0.3, ease: easeOut }}
                    />
                  </div>
                  <div className="lv-sim__result">
                    <strong>{item.revenue}</strong>
                    <span>{item.orders} pedidos</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="tp-brand__note">
              Mesma verba, mesmo público, mesmos produtos. Só a estrutura da loja dobrou o faturamento. Exemplo
              ilustrativo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA PARA O FORMULÁRIO */}
      <section id="formulario" className="section tp-cta-section">
        <div className="shell">
          <motion.div className="tp-cta" {...reveal}>
            <span className="section-kicker">Próximo passo</span>
            <AnimatedTitle title="Chegou a hora de tirar a sua" accent="loja virtual do papel." />
            <p>
              Para lojas físicas e virtuais que querem vender mais pela internet, começando agora. Responda algumas
              perguntas rápidas e eu te mostro a plataforma e o caminho ideais para a sua loja.
            </p>
            <RevealButton href={FORM_PATH} label="Quero minha loja virtual" icon={<ArrowUpRightIcon />} className="wa-btn--accent tp-cta__button" />
            <ul className="tp-cta__list">
              <li>Leva menos de 1 minuto</li>
              <li>Para quem já tem loja física ou virtual</li>
              <li>Retorno pelo WhatsApp</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <Faq title="Dúvidas sobre a" accent="sua loja virtual." items={lojaFaq} />

      {/* QUEM ESTÁ POR TRÁS */}
      <FounderBio
        id="sobre"
        kicker="Quem está por trás"
        title="Prazer, eu sou o"
        accent="Pedro Espindola."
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

      <footer className="tp-footer">
        <div className="shell">
          <div className="tp-footer__top">
            <div className="tp-footer__brand">
              <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
                <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
              </Link>
              <p>Lojas virtuais, sites, sistemas e tráfego pago para empresas que querem vender mais.</p>
            </div>

            <nav className="tp-footer__links" aria-label="Links do rodapé">
              <span className="tp-footer__links-title">Links</span>
              <Link href={FORM_PATH}>Quero minha loja</Link>
              <Link href="/trafego-pago">Tráfego pago</Link>
              <Link href="/">Sites e sistemas</Link>
              <a
                href="https://wa.me/5567991593756?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20loja%20virtual."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a href="https://www.instagram.com/eupedroespindola/" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </nav>
          </div>

          <div className="tp-footer__bottom">
            <span>© {new Date().getFullYear()} Espindola Studio · Campo Grande, MS</span>
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7.4" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function ClockIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18M7 15h4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg {...iconProps}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 5-6" />
    </svg>
  );
}
