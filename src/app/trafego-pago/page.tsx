"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, easeOut } from "framer-motion";
import { RevealButton, ArrowUpRightIcon } from "../_components/RevealButton";
import { AnimatedTitle } from "../_components/AnimatedTitle";
import { FounderBio } from "../_components/FounderBio";
import { Faq } from "../_components/Faq";
import { trafegoFaq } from "./content";
import "./trafego.css";

const DAILY_BUDGET = "R$ 20 a 30";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: easeOut },
};

const benefits = [
  {
    title: "Clientes lucrativos",
    text: "Campanhas pensadas para atrair quem compra, não só curtidas e cliques que não viram venda.",
    icon: <TargetIcon />,
  },
  {
    title: "Análise diária",
    text: "Acompanho suas campanhas todos os dias e ajusto verba, público e criativos com base em dados.",
    icon: <ChartIcon />,
  },
  {
    title: "Relatórios claros",
    text: "Você sabe exatamente quanto investiu, quantos contatos chegaram e quanto custou cada um.",
    icon: <ReportIcon />,
  },
  {
    title: "Público certo",
    text: "Segmentação por região, interesses e comportamento para falar com quem tem perfil de cliente.",
    icon: <UsersIcon />,
  },
  {
    title: "Criativos que convertem",
    text: "Orientação de anúncios, copy e ofertas para chamar atenção e gerar ação.",
    icon: <SparkIcon />,
  },
  {
    title: "Meta & Google Ads",
    text: "Instagram, Facebook e Google trabalhando juntos para sua marca aparecer onde o cliente está.",
    icon: <GlobeIcon />,
  },
];

const steps = [
  {
    title: "Tornar a sua marca conhecida",
    text: "Os anúncios colocam sua empresa na frente de milhares de pessoas da sua região que ainda não te conhecem.",
  },
  {
    title: "Atrair pessoas interessadas",
    text: "Com a segmentação certa, quem chega até você já tem interesse no que você vende. O contato é mais quente.",
  },
  {
    title: "Transformar em vendas",
    text: "Direcionamos esse público para WhatsApp, site ou loja, medimos tudo e escalamos o que dá resultado.",
  },
];

const awarenessStages = [
  {
    moment: "1ª vez que vê",
    thought: "“Quem é essa empresa?”",
    level: 22,
  },
  {
    moment: "Viu de novo",
    thought: "“Já vi esse nome em algum lugar.”",
    level: 58,
  },
  {
    moment: "Vê toda semana",
    thought: "“Quando eu precisar, vou chamar eles.”",
    level: 100,
  },
];

const awarenessFit = [
  "Você atende uma cidade ou região e quer ser a empresa mais lembrada dela",
  "Seus concorrentes aparecem mais que você, mesmo sendo piores",
  "Você quer vender sem depender só de indicação ou de promoção",
  "Você topa investir de forma constante, não só uma semana",
];

type Result = {
  platform: string;
  segment?: string;
  highlight: string;
  highlightLabel: string;
  metrics: [string, string][];
  quote?: string;
  proofLabel: string;
  image: { src: string; width: number; height: number; alt: string };
};

const results: Result[] = [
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
  {
    platform: "Meta Ads",
    segment: "Infoproduto",
    highlight: "38 vendas",
    highlightLabel: "de um infoproduto de ticket baixo, a R$ 12,71 cada",
    metrics: [
      ["Em vendas", "R$ 865"],
      ["Ticket médio", "R$ 22,77"],
      ["Custo por compra", "R$ 12,71"],
      ["Retorno", "1,79x"],
    ],
    proofLabel: "Print do Gerenciador de Anúncios",
    image: {
      src: "/resultados/meta-ads-ticket-baixo.png",
      width: 707,
      height: 167,
      alt: "Gerenciador do Meta: 38 compras, retorno de 1,79, R$ 12,71 por compra e R$ 865,13 em vendas",
    },
  },
  {
    platform: "Academia",
    highlight: "187 alunos",
    highlightLabel: "matriculados na academia de um cliente, que já mira os 200",
    metrics: [],
    quote: "“Estamos com 187 alunos. Temos que bater a meta dos 200 esse mês.”",
    proofLabel: "Mensagem do cliente no WhatsApp",
    image: {
      src: "/resultados/academia-whatsapp.png",
      width: 439,
      height: 98,
      alt: "Mensagem do cliente no WhatsApp: estamos com 187 alunos, temos que bater a meta dos 200 esse mês",
    },
  },
];

export default function TrafegoPagoPage() {
  return (
    <main className="page-shell tp">
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
            <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
          </Link>
          <nav className="nav-links" aria-label="Navegação da página">
            <Link href="#beneficios">Benefícios</Link>
            <Link href="#como-funciona">Como funciona</Link>
            <Link href="#resultados">Resultados</Link>
            <Link href="#investimento">Investimento</Link>
          </nav>
          <Link href="/formulario" className="button button--small tp-header-cta">
            Quero vender mais
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="hero tp-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="shell">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="section-kicker section-kicker--small">Tráfego pago · Meta &amp; Google</span>
            <AnimatedTitle as="h1" title="Venda o dobro em 30 dias usando apenas" accent="anúncios online." delay={0.25} />
            <p className="hero__lead">
              Estratégia, campanhas e análise diária para sua empresa atrair clientes lucrativos todos os dias,
              sem depender de indicação ou sorte.
            </p>
            <div className="hero__actions">
              <RevealButton
                href="/formulario"
                label="Quero alavancar meu faturamento"
                icon={<ArrowUpRightIcon />}
                className="wa-btn--accent"
              />
              <Link href="#beneficios" className="button button--ghost">
                Como funciona
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="beneficios" className="section">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Benefícios</span>
            <AnimatedTitle title="Anúncios que geram" accent="alcance, seguidores e vendas." />
            <p>
              Mais gente te conhecendo, mais engajamento no perfil e, principalmente, mais clientes. Cada real investido
              trabalha para o crescimento da sua empresa.
            </p>
          </motion.div>

          <div className="tp-benefits">
            {benefits.map((item, index) => (
              <motion.article
                key={item.title}
                className="tp-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: easeOut }}
              >
                <div className="tp-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="section tp-how">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Como funciona</span>
            <AnimatedTitle title="Como funciona o" accent="tráfego pago?" />
            <p>
              Tráfego pago é pagar para o Instagram, Facebook e Google mostrarem a sua empresa para as pessoas certas.
              Em vez de esperar o cliente te achar, você vai até ele.
            </p>
          </motion.div>

          <div className="tp-steps">
            {steps.map((item, index) => (
              <motion.article
                key={item.title}
                className="tp-step"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1, ease: easeOut }}
              >
                <span className="tp-step__number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* RECONHECIMENTO DE MARCA */}
      <section id="marca" className="section tp-brand">
        <div className="shell tp-brand__grid">
          <motion.div className="tp-brand__copy" {...reveal}>
            <span className="section-kicker">Reconhecimento de marca</span>
            <AnimatedTitle title="Tornar a sua marca" accent="conhecida." />
            <p>
              Dificilmente as pessoas compram no primeiro contato. Antes de chamar no WhatsApp, o cliente precisa lembrar que você existe
              e confiar no seu nome.
            </p>
            <p>
              Por isso, parte da estratégia é fazer sua empresa aparecer com frequência para as pessoas da sua região.
              Assim, quando surgir a necessidade, a primeira marca que vem à cabeça é a sua, e não a do concorrente.
            </p>

            <div className="tp-brand__fit">
              <h3>Faz sentido para você se:</h3>
              <ul className="tp-cta__list tp-brand__list">
                {awarenessFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div className="tp-brand__visual" {...reveal} aria-label="Como o cliente passa a enxergar sua marca">
            <span className="tp-brand__visual-label">Na cabeça do seu cliente</span>
            <ol className="tp-brand__stages">
              {awarenessStages.map((stage, index) => (
                <li key={stage.moment} className="tp-brand__stage">
                  <div className="tp-brand__stage-top">
                    <span className="tp-brand__moment">{stage.moment}</span>
                    <span className="tp-brand__step">0{index + 1}</span>
                  </div>
                  <p className="tp-brand__thought">{stage.thought}</p>
                  <div className="tp-brand__meter" aria-hidden="true">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stage.level}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.2 + index * 0.25, ease: easeOut }}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <p className="tp-brand__note">
              Quanto mais vezes a pessoa vê sua marca, mais ela confia. Quem já confia pergunta menos e fecha mais rápido.
            </p>
          </motion.div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="section tp-proofs">
        <div className="shell">
          <motion.div className="tp-heading" {...reveal}>
            <span className="section-kicker">Resultados</span>
            <AnimatedTitle title="Resultados que nossos" accent="clientes tiveram." />
            <p>Alguns resultados de nossos clientes.</p>
          </motion.div>

          <div className="tp-proofs__grid">
            {results.map((item, index) => (
              <motion.article
                key={item.image.src}
                className="tp-proof"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: easeOut }}
              >
                <div className="tp-proof__top">
                  <span className="tp-proof__platform">{item.platform}</span>
                  <span className="tp-proof__verified">Resultado real</span>
                </div>
                {item.segment && <span className="tp-proof__segment">{item.segment}</span>}
                <p className="tp-proof__highlight">
                  <strong>{item.highlight}</strong>
                  <span>{item.highlightLabel}</span>
                </p>

                {item.metrics.length > 0 && (
                  <dl className="tp-proof__metrics">
                    {item.metrics.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {item.quote && <blockquote className="tp-proof__quote">{item.quote}</blockquote>}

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

      {/* INVESTIMENTO */}
      <section id="investimento" className="tp-invest-section">
        <div className="shell">
          <div className="light-panel tp-invest">
            <motion.div className="tp-heading tp-heading--dark" {...reveal}>
              <span className="section-kicker section-kicker--dark">Investimento</span>
              <AnimatedTitle title="Para anunciar, existem" accent="dois tipos de investimento." />
              <p>Transparência desde o início: você sabe exatamente para onde vai cada real.</p>
            </motion.div>

            <div className="tp-invest__grid">
              <motion.article className="tp-invest-card" {...reveal}>
                <span className="tp-invest-card__tag">01 · Verba</span>
                <h3>Verba de anúncios</h3>
                <p>
                  É o valor pago diretamente ao Meta (Instagram/Facebook) ou Google para exibir seus anúncios. Esse
                  dinheiro vai para a plataforma, não para mim.
                </p>
                <div className="tp-invest-card__price">
                  <span className="tp-invest-card__label">entre</span>
                  <span className="tp-invest-card__value">
                    <strong>{DAILY_BUDGET}</strong>
                    <small>/dia</small>
                  </span>
                </div>
              </motion.article>

              <motion.article className="tp-invest-card tp-invest-card--featured" {...reveal}>
                <span className="tp-invest-card__tag">02 · Mão de obra</span>
                <h3>Gestão das campanhas</h3>
                <p>
                  Estratégia, criação e configuração das campanhas, análise diária, otimizações e relatórios. É o
                  trabalho que transforma verba em vendas.
                </p>
                <div className="tp-invest-card__price">
                  <span className="tp-invest-card__label">planos a partir de</span>
                  <span className="tp-invest-card__value">
                    <strong>R$ 597</strong>
                    <small>/mês</small>
                  </span>
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* CTA PARA O FORMULÁRIO */}
      <section id="formulario" className="section tp-cta-section">
        <div className="shell">
          <motion.div className="tp-cta" {...reveal}>
            <span className="section-kicker">Próximo passo</span>
            <AnimatedTitle title="Chegou a hora de alavancar o faturamento da sua empresa com" accent="anúncios online!" />
            <p>
              Responda algumas perguntas rápidas. Com elas eu entendo o momento do seu negócio e te mostro o caminho
              mais rápido para vender mais.
            </p>
            <RevealButton
              href="/formulario"
              label="Quero alavancar meu faturamento"
              icon={<ArrowUpRightIcon />}
              className="wa-btn--accent tp-cta__button"
            />
            <ul className="tp-cta__list">
              <li>Leva menos de 2 minutos</li>
              <li>Para empresas que faturam acima de R$ 10 mil/mês</li>
              <li>Retorno pelo WhatsApp</li>
            </ul>
          </motion.div>
        </div>
      </section>


      {/* PERGUNTAS FREQUENTES */}
      <Faq title="Dúvidas sobre" accent="tráfego pago." items={trafegoFaq} />

      {/* QUEM ESTÁ POR TRÁS */}
      <FounderBio
        id="sobre"
        kicker="Quem está por trás"
        title="Prazer, eu sou o"
        accent="Pedro Espindola."
        role="Gestor de tráfego e desenvolvedor"
        paragraphs={[
          "Trabalho como desenvolvedor e gestor de tráfego desde 2024 e sou formado em Análise e Desenvolvimento de Sistemas. Antes de abrir a Espindola Studio, prestei serviço para agências nacionais, cuidando das campanhas de clientes de vários segmentos.",
          "Hoje sou especializado em tráfego pago para negócios locais e e-commerce. Acompanho cada campanha de perto, da estratégia ao relatório, e uso a experiência com tecnologia para medir tudo com precisão e investir onde dá resultado.",
        ]}
        highlights={[
          "Gestor de tráfego desde 2024",
          "Formado em Análise e Desenvolvimento de Sistemas",
          "Negócios locais e e-commerce",
          "Campo Grande, MS",
        ]}
        imageAlt="Pedro Espindola, gestor de tráfego e fundador da Espindola Studio"
        cta={{ href: "/formulario", label: "Quero alavancar meu faturamento" }}
      />

      <footer className="tp-footer">
        <div className="shell">
          <div className="tp-footer__top">
            <div className="tp-footer__brand">
              <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
                <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
              </Link>
              <p>Tráfego pago, sites e automações para empresas que querem vender mais.</p>
            </div>

            <nav className="tp-footer__links" aria-label="Links do rodapé">
              <span className="tp-footer__links-title">Links</span>
              <Link href="/formulario">Quero vender mais</Link>
              <Link href="/">Sites e sistemas</Link>
              <a
                href="https://wa.me/5567991593756?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20tr%C3%A1fego%20pago."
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

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function TargetIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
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

function ReportIcon() {
  return (
    <svg {...iconProps}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .6 3.2 2.4 3.6 5.2" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg {...iconProps}>
      <path d="m12 2 2.3 6.2L20.5 10l-6.2 2.3L12 18.5l-2.3-6.2L3.5 10l6.2-1.8L12 2Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

