"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, easeOut } from "framer-motion";
import { MobileMenu } from "./_components/MobileMenu";
import { ProjectsCarousel } from "./_components/ProjectsCarousel";
import { WhatsAppButton } from "./_components/WhatsAppButton";
import { AnimatedTitle } from "./_components/AnimatedTitle";
import { FounderBio } from "./_components/FounderBio";

const navItems = [
  { label: "Serviços", href: "#servicos" },
  { label: "Arquitetura", href: "#arquitetura" },
  { label: "Processo", href: "#processo" },
  { label: "Tráfego pago", href: "/trafego-pago" },
  { label: "Loja virtual", href: "/loja-virtual" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "#contato" },
];

const serviceCards = [
  {
    title: "Construímos o motor invisível da sua operação.",
    text: "Sites, automações, tráfego pago e agentes de IA desenhados para dar mais velocidade, clareza e continuidade ao seu processo comercial.",
  },
  {
    title: "Web Design & Branding",
    text: "Estruturas visuais mais sólidas para comunicar valor, sustentar autoridade e transformar acessos em oportunidades reais.",
  },
];

const metrics = [
  { value: "Tecnologia", label: "base digital pensada para operar melhor" },
  { value: "IA", label: "atendimento e fluxos com mais agilidade" },
  { value: "Integração", label: "ferramentas conectadas sem retrabalho" },
  { value: "Performance", label: "Estratégias de marketing para te ajudar a vender mais" },

];

const architecture = [
  {
    title: "Diagnóstico Real",
    text: "Leitura do momento do negócio, gargalos, ferramentas e pontos de atrito na operação.",
    icon: <PulseIcon />,
  },
  {
    title: "Mapa de Solução",
    text: "Definição da arquitetura ideal entre site, automação, integrações, IA e tráfego pago.",
    icon: <GridIcon />,
  },
  {
    title: "Implementação Estratégica",
    text: "Execução com foco em experiência, performance e conexão entre as partes do projeto.",
    icon: <SparkIcon />,
  },
  {
    title: "Ajuste Contínuo",
    text: "Refinamento técnico e operacional para a estrutura continuar fazendo sentido no crescimento.",
    icon: <CheckIcon />,
  },
];

const processCards = [
  {
    title: "Mais previsibilidade operacional",
    text: "Atendimento, processos e aquisição passam a funcionar sobre uma base mais organizada, com menos ruído e menos retrabalho.",
    icon: <ChartIcon />,
  },
  {
    title: "Integrações e automações",
    text: "CRM, agenda, APIs, formulários e fluxos internos conectados para reduzir fricção e dar continuidade ao processo comercial.",
    icon: <PlugIcon />,
  },
  {
    title: "Sites e páginas",
    text: "Presença digital com mais clareza de proposta, melhor leitura de valor e uma experiência mais consistente para o usuário.",
    icon: <BrowserIcon />,
  },
  {
    title: "Tráfego com estrutura",
    text: "Campanhas deixam de apontar para uma operação desconectada e passam a trabalhar sobre uma estrutura preparada para converter.",
    icon: <ArrowFlowIcon />,
  },
];

const galleryCards = [
  { image: "/projetos-realizados/ecomm-uniformes-mundial.webp", title: "E-commerce Uniformes Mundial" },
  { image: "/projetos-realizados/menuagora.webp", title: "Menu Agora - Gestão de Cardápios" },
  { image: "/projetos-realizados/ecomm-goldenlife.png", title: "E-commerce Golden Life" },
  { image: "/projetos-realizados/ecomm-rarimodas.png", title: "E-commerce Rari Modas" },
  { image: "/projetos-realizados/gymturbo.png", title: "Gym Turbo - Academia Digital" },
  { image: "/projetos-realizados/elvist-tatto.png", title: "Elvist Tattoo Studio" },
  { image: "/projetos-realizados/kfstudio.png", title: "KF Studio - Criações" },
  { image: "/projetos-realizados/kitsalgados.png", title: "Kits Salgados - E-commerce" },
  { image: "/projetos-realizados/infg.png", title: "INFG - Empresa Tech" },
  { image: "/projetos-realizados/site-imobiliaria.png", title: "Site Imobiliária" },
  { image: "/projetos-realizados/vitoriahumana.png", title: "Vitória Humana" },
  { image: "/projetos-realizados/Site institucional.png", title: "Site Institucional Profissional" },
];

const serviceShowcaseCards = [
  {
    title: "Sites e landing pages",
    text: "Páginas institucionais e comerciais com hierarquia clara, carregamento rápido e narrativa pensada para transformar visitantes em oportunidades.",
    image: "/servicos/landingpages-e-sites.png",
  },
  {
    title: "E-commerce",
    text: "Lojas virtuais estruturadas para vender com mais confiança, do catálogo à experiência de compra e aos pontos de conversão.",
    image: "/servicos/ecommerce.png",
  },
  {
    title: "Sistemas e apps",
    text: "Ferramentas sob medida para organizar operações, centralizar dados e reduzir tarefas manuais que travam o crescimento.",
    image: "/servicos/sistemas-e-apps.png",
  },
  {
    title: "Automação",
    text: "Fluxos de atendimento, integrações e agentes inteligentes conectando canais, equipes e processos com mais continuidade.",
    image: "/servicos/automacao-atendimento.png",
  },
];

const whatsappBudgetUrl =
  "https://wa.me/+5567991593756?text=Ol%C3%A1%2C%20venho%20do%20site%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

type Locale = "pt" | "en";

const pageCopy = {
  pt: {
    navItems,
    serviceCards,
    metrics,
    architecture,
    processCards,
    galleryCards,
    serviceShowcaseCards,
    header: {
      navAria: "Navegação principal",
      cta: "Solicitar projeto",
      menuAria: "Abrir menu",
      languageAria: "Selecionar idioma",
    },
    hero: {
      kicker: "Tecnologia e tráfego pago",
      title: "Soluções tecnológicas para empresas que querem vender, automatizar e crescer",
      highlight: " com mais inteligência.",
      lead: "Te ajudo na sua operação com desenvolvimento de sites, automação, sistemas e tráfego pago para negócios que precisam de uma base mais eficiente e profissional.",
      cta: "Solicitar um projeto",
      secondary: "Ver projetos",
    },
    projects: {
      kicker: "Projetos Reais",
      title: "Você não precisa",
      accent: "imaginar o resultado.",
      aria: "Projetos realizados",
    },
    showcase: {
      kicker: "O que eu construo",
      title: "Projetos digitais para vender, operar e",
      accent: "escalar com estrutura.",
      text: "Cada entrega combina design, tecnologia e performance para resolver um ponto real da operação: presença, venda, gestão ou atendimento.",
    },
    manifesto: {
      kicker: "Automação com estrutura",
      title: "Somos",
      accent: "arquitetos de soluções.",
    },
    architectureIntro: {
      kicker: "Arquitetura do Sistema",
      title: "A evolução acontece quando a estrutura",
      accent: "para de brigar com a operação.",
      text: "O projeto precisa ligar diagnóstico, implementação e melhoria contínua. Essa é a lógica por trás de cada entrega.",
      phase: "Fase",
    },
    evolution: {
      intro: "A evolução é",
      title: "inevitável.",
      text: "O que muda é se o seu negócio cresce com estrutura ou improviso.",
    },
    process: {
      kicker: "O que os clientes obtêm",
      title: "Uma base mais inteligente para",
      accent: "operar, vender e crescer.",
      text: "Quando tecnologia, atendimento e aquisição passam a trabalhar juntos, o negócio ganha mais clareza, continuidade e consistência operacional.",
    },
    about: {
      kicker: "Quem está por trás",
      title: "Prazer, eu sou o",
      accent: "Pedro Espindola.",
      role: "Desenvolvedor e fundador",
      paragraphs: [
        "Trabalho com desenvolvimento desde 2024 e sou formado em Análise e Desenvolvimento de Sistemas. Antes de abrir a Espindola Studio, prestei serviço para agências nacionais, atendendo projetos de clientes de vários segmentos.",
        "Hoje desenvolvo sistemas, sites e automações sob medida para empresas que querem organizar a operação e crescer com tecnologia. E, como também sou gestor de tráfego, cada projeto já nasce pensado para gerar resultado.",
      ],
      highlights: [
        "Desenvolvedor desde 2024",
        "Formado em Análise e Desenvolvimento de Sistemas",
        "Sistemas, sites e automações",
        "Campo Grande, MS",
      ],
      imageAlt: "Pedro Espindola, desenvolvedor e fundador da Espindola Studio",
    },
    contact: {
      kicker: "Contato",
      title: "Se a operação precisa de mais clareza,",
      accent: "o próximo passo é conversar.",
      text: "O ponto de partida é entender o contexto, os gargalos e o que precisa ser conectado para o negócio operar melhor.",
      label: "Iniciar conversa",
      meta: "Sites, automações, IA e Tráfego Pago",
    },
    footer: {
      text: "Estrutura digital para negócios que precisam vender com mais clareza, conectar processos e operar com menos fricção.",
      navAria: "Navegação do rodapé",
      bottom: "Sites, automações, tráfego pago e IA aplicada ao comercial",
      privacy: "Política de privacidade",
    },
  },
  en: {
    navItems: [
      { label: "Services", href: "#servicos" },
      { label: "Architecture", href: "#arquitetura" },
      { label: "Process", href: "#processo" },
      { label: "Paid traffic", href: "/trafego-pago" },
      { label: "Online store", href: "/loja-virtual" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "#contato" },
    ],
    serviceCards: [
      {
        title: "We build the invisible engine behind your operation.",
        text: "Websites, automations, paid media and AI agents designed to bring more speed, clarity and continuity to your commercial process.",
      },
      {
        title: "Web Design & Branding",
        text: "Stronger visual systems to communicate value, build authority and turn visits into real business opportunities.",
      },
    ],
    metrics: [
      { value: "Technology", label: "a digital base designed to operate better" },
      { value: "AI", label: "faster support and smarter workflows" },
      { value: "Integration", label: "connected tools without repeated work" },
      { value: "Performance", label: "marketing strategies built to help you sell more" },
    ],
    architecture: [
      {
        title: "Real Diagnosis",
        text: "A clear reading of the business moment, bottlenecks, tools and points of friction in the operation.",
        icon: <PulseIcon />,
      },
      {
        title: "Solution Map",
        text: "Definition of the ideal architecture across website, automation, integrations, AI and paid traffic.",
        icon: <GridIcon />,
      },
      {
        title: "Strategic Implementation",
        text: "Execution focused on experience, performance and connection between every part of the project.",
        icon: <SparkIcon />,
      },
      {
        title: "Continuous Adjustment",
        text: "Technical and operational refinement so the structure keeps making sense as the business grows.",
        icon: <CheckIcon />,
      },
    ],
    processCards: [
      {
        title: "More operational predictability",
        text: "Support, processes and acquisition start running on a more organized base, with less noise and less rework.",
        icon: <ChartIcon />,
      },
      {
        title: "Integrations and automations",
        text: "CRM, scheduling, APIs, forms and internal workflows connected to reduce friction and keep the sales process moving.",
        icon: <PlugIcon />,
      },
      {
        title: "Websites and pages",
        text: "A clearer digital presence, stronger value perception and a more consistent experience for users.",
        icon: <BrowserIcon />,
      },
      {
        title: "Structured traffic",
        text: "Campaigns stop pointing to a disconnected operation and start working over a structure prepared to convert.",
        icon: <ArrowFlowIcon />,
      },
    ],
    galleryCards: [
      { image: "/projetos-realizados/ecomm-uniformes-mundial.webp", title: "Uniformes Mundial E-commerce" },
      { image: "/projetos-realizados/menuagora.webp", title: "Menu Agora - Menu Management" },
      { image: "/projetos-realizados/ecomm-goldenlife.png", title: "Golden Life E-commerce" },
      { image: "/projetos-realizados/ecomm-rarimodas.png", title: "Rari Modas E-commerce" },
      { image: "/projetos-realizados/gymturbo.png", title: "Gym Turbo - Digital Gym" },
      { image: "/projetos-realizados/elvist-tatto.png", title: "Elvist Tattoo Studio" },
      { image: "/projetos-realizados/kfstudio.png", title: "KF Studio - Creative Studio" },
      { image: "/projetos-realizados/kitsalgados.png", title: "Kits Salgados - E-commerce" },
      { image: "/projetos-realizados/infg.png", title: "INFG - Tech Company" },
      { image: "/projetos-realizados/site-imobiliaria.png", title: "Real Estate Website" },
      { image: "/projetos-realizados/vitoriahumana.png", title: "Vitória Humana" },
      { image: "/projetos-realizados/Site institucional.png", title: "Professional Institutional Website" },
    ],
    serviceShowcaseCards: [
      {
        title: "Websites and landing pages",
        text: "Institutional and commercial pages with clear hierarchy, fast loading and a narrative designed to turn visitors into opportunities.",
        image: "/servicos/landingpages-e-sites.png",
      },
      {
        title: "E-commerce",
        text: "Online stores structured to sell with more trust, from catalog to checkout experience and conversion points.",
        image: "/servicos/ecommerce.png",
      },
      {
        title: "Systems and apps",
        text: "Custom tools to organize operations, centralize data and reduce manual tasks that slow down growth.",
        image: "/servicos/sistemas-e-apps.png",
      },
      {
        title: "Automation",
        text: "Support flows, integrations and intelligent agents connecting channels, teams and processes with more continuity.",
        image: "/servicos/automacao-atendimento.png",
      },
    ],
    header: {
      navAria: "Primary navigation",
      cta: "Request project",
      menuAria: "Open menu",
      languageAria: "Select language",
    },
    hero: {
      kicker: "Technology and paid traffic",
      title: "Technology solutions for companies that want to sell, automate and grow",
      highlight: " with more intelligence.",
      lead: "I help your operation with website development, automation, systems and paid traffic for businesses that need a more efficient and professional foundation.",
      cta: "Request a project",
      secondary: "See projects",
    },
    projects: {
      kicker: "Real Projects",
      title: "You do not have to",
      accent: "imagine the outcome.",
      aria: "Completed projects",
    },
    showcase: {
      kicker: "What I build",
      title: "Digital projects to sell, operate and",
      accent: "scale with structure.",
      text: "Each delivery combines design, technology and performance to solve a real point in the operation: presence, sales, management or support.",
    },
    manifesto: {
      kicker: "Automation with structure",
      title: "We are",
      accent: "solution architects.",
    },
    architectureIntro: {
      kicker: "System Architecture",
      title: "Evolution happens when the structure",
      accent: "stops fighting the operation.",
      text: "The project needs to connect diagnosis, implementation and continuous improvement. That is the logic behind every delivery.",
      phase: "Phase",
    },
    evolution: {
      intro: "Evolution is",
      title: "inevitable.",
      text: "What changes is whether your business grows with structure or improvisation.",
    },
    process: {
      kicker: "What clients get",
      title: "A smarter base to",
      accent: "operate, sell and grow.",
      text: "When technology, support and acquisition start working together, the business gains more clarity, continuity and operational consistency.",
    },
    about: {
      kicker: "The person behind it",
      title: "Nice to meet you, I'm",
      accent: "Pedro Espindola.",
      role: "Developer and founder",
      paragraphs: [
        "I have been working in software development since 2024 and hold a degree in Systems Analysis and Development. Before founding Espindola Studio, I worked as a contractor for agencies across Brazil, delivering projects for clients in many industries.",
        "Today I build custom systems, websites and automations for companies that want to organize their operation and grow with technology. And since I also manage paid traffic, every project is designed from day one to deliver results.",
      ],
      highlights: [
        "Developer since 2024",
        "Degree in Systems Analysis and Development",
        "Systems, websites and automations",
        "Campo Grande, Brazil",
      ],
      imageAlt: "Pedro Espindola, developer and founder of Espindola Studio",
    },
    contact: {
      kicker: "Contact",
      title: "If the operation needs more clarity,",
      accent: "the next step is to talk.",
      text: "The starting point is understanding the context, bottlenecks and what needs to be connected so the business can operate better.",
      label: "Start conversation",
      meta: "Websites, automations, AI and Paid Traffic",
    },
    footer: {
      text: "Digital structure for businesses that need to sell with more clarity, connect processes and operate with less friction.",
      navAria: "Footer navigation",
      bottom: "Websites, automations, paid traffic and AI applied to sales",
      privacy: "Privacy policy (PT)",
    },
  },
} as const;

const fadeUp = {
  initial: { opacity: 1, y: 0 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: easeOut },
};

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const architectureRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: architectureRef,
    offset: ["start 0.8", "end 0.25"],
  });
  const timelineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Painel escuro sobe por cima do texto "A evolução é inevitável"
  const processRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start end", "start start"],
  });
  const evolutionScale = useTransform(processProgress, [0, 1], [1, 0.9]);
  const evolutionOpacity = useTransform(processProgress, [0.2, 1], [1, 0.15]);
  const copy = pageCopy[locale];

  useEffect(() => {
    const storedLocale = window.localStorage.getItem("espindola-locale");

    if (storedLocale === "pt" || storedLocale === "en") {
      setLocale(storedLocale);
      return;
    }

    if (window.navigator.language.toLowerCase().startsWith("en")) {
      setLocale("en");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("espindola-locale", locale);
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link href="#top" className="brand-mark" aria-label="Espindola Studio">
            <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
          </Link>

          <nav className="nav-links" aria-label={copy.header.navAria}>
            {copy.navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <div className="language-toggle" aria-label={copy.header.languageAria}>
              {(["pt", "en"] as Locale[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={item === locale ? "is-active" : ""}
                  onClick={() => setLocale(item)}
                  aria-pressed={item === locale}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>

            <Link href="#contato" className="button button--small">
              {copy.header.cta}
            </Link>
          </div>
          <MobileMenu
            navItems={copy.navItems}
            ctaLabel={copy.header.cta}
            menuAriaLabel={copy.header.menuAria}
            languageAriaLabel={copy.header.languageAria}
            locale={locale}
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <section id="top" className="hero hero--home">
        <div className="hero__glow" aria-hidden="true" />

        <div className="shell">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="section-kicker section-kicker--small">{copy.hero.kicker}</span>
            <AnimatedTitle as="h1" title={copy.hero.title} accent={copy.hero.highlight} />

            <p className="hero__lead">{copy.hero.lead}</p>

            <div className="hero__actions">
              <WhatsAppButton href={whatsappBudgetUrl} label={copy.hero.cta} />
              <Link href="#projetos" className="button button--ghost">
                {copy.hero.secondary}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projetos" className="section projects-section">
        <div className="shell gallery-section gallery-section--standard">
          <motion.div className="gallery-section__heading" {...fadeUp}>
            <span className="section-kicker">{copy.projects.kicker}</span>
            <AnimatedTitle title={copy.projects.title} accent={copy.projects.accent} />
          </motion.div>

          <ProjectsCarousel items={copy.galleryCards} ariaLabel={copy.projects.aria} />
        </div>
      </section>

      <section id="servicos" className="section service-showcase-section">
        <div className="shell service-showcase">
          <motion.div
            className="service-showcase__heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <span className="section-kicker">{copy.showcase.kicker}</span>
            <AnimatedTitle title={copy.showcase.title} accent={copy.showcase.accent} />
            <p>{copy.showcase.text}</p>
          </motion.div>

          <div className="service-showcase__grid">
            {copy.serviceShowcaseCards.map((item, index) => (
              <motion.article
                key={item.title}
                className="service-showcase-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: easeOut }}
              >
                <div className="service-showcase-card__media">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                  />
                </div>
                <div className="service-showcase-card__content">
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell manifesto-block">
          <motion.div className="manifesto-block__heading" {...fadeUp}>
            <span className="section-kicker">{copy.manifesto.kicker}</span>
            <AnimatedTitle title={copy.manifesto.title} accent={copy.manifesto.accent} />
          </motion.div>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell service-statements">
          <div className="service-statements__divider" />
          {copy.serviceCards.map((card, index) => (
            <motion.div
              key={card.title}
              className="service-statement"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="service-statement__index">0{index + 1}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell metrics-row">
          {copy.metrics.map((item, index) => (
            <motion.article
              key={item.label}
              className="metric-box"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="arquitetura" ref={architectureRef} className="section architecture-section">
        <div className="shell architecture-layout">
          <motion.div className="architecture-intro architecture-intro--centered" {...fadeUp}>
            <span className="section-kicker">{copy.architectureIntro.kicker}</span>
            <AnimatedTitle title={copy.architectureIntro.title} accent={copy.architectureIntro.accent} />
            <p>{copy.architectureIntro.text}</p>
          </motion.div>

          <div className="architecture-timeline">
            <motion.div
              className="architecture-timeline__progress"
              style={{ scaleY: timelineScaleY }}
            />
            {copy.architecture.map((item, index) => (
              <motion.article
                key={item.title}
                className={`timeline-step ${index % 2 === 0 ? "timeline-step--left" : "timeline-step--right"}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="timeline-step__content">
                  <div className="timeline-step__icon">{item.icon}</div>
                  <span className="timeline-step__phase">{`${copy.architectureIntro.phase} 0${index + 1}`}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
                <motion.span
                  className="timeline-step__node"
                  initial={{ scale: 0.9, opacity: 0.55 }}
                  whileInView={{ scale: 1.15, opacity: 1 }}
                  viewport={{ once: true, amount: 0.55 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <div className="evolution-stack">
      <section className="section evolution-banner">
        <motion.div className="shell" style={{ scale: evolutionScale, opacity: evolutionOpacity }}>
          <motion.div className="evolution-banner__content" {...fadeUp}>
            <p>{copy.evolution.intro}</p>
            <AnimatedTitle title={copy.evolution.title} />
            <span>{copy.evolution.text}</span>
          </motion.div>
        </motion.div>
      </section>

      <section id="processo" ref={processRef} className="light-panel-section">
        <div className="shell light-panel">
          <div className="light-panel__header">
            <div className="light-panel__heading">
              <span className="section-kicker section-kicker--dark">{copy.process.kicker}</span>
              <AnimatedTitle title={copy.process.title} accent={copy.process.accent} />
            </div>

            <p className="light-panel__intro">
              {copy.process.text}
            </p>
          </div>

          <div className="light-panel__grid">
            {copy.processCards.map((item, index) => (
              <motion.article
                key={item.title}
                className={`light-card ${index === 0 ? "light-card--featured" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="light-card__icon">{item.icon}</div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      </div>

      <FounderBio
        id="sobre"
        kicker={copy.about.kicker}
        title={copy.about.title}
        accent={copy.about.accent}
        role={copy.about.role}
        paragraphs={copy.about.paragraphs}
        highlights={copy.about.highlights}
        imageAlt={copy.about.imageAlt}
      />

      <section id="contato" className="section contact-section">
        <div className="shell contact-block">
          <motion.article className="contact-block__lead" {...fadeUp}>
            <span className="section-kicker">{copy.contact.kicker}</span>
            <AnimatedTitle title={copy.contact.title} accent={copy.contact.accent} />
            <p className="contact-block__text">
              {copy.contact.text}
            </p>
          </motion.article>

          <motion.aside className="contact-actions" {...fadeUp}>
            <p className="contact-actions__label">{copy.contact.label}</p>
            <WhatsAppButton href={whatsappBudgetUrl} label="Chamar no WhatsApp" className="wa-btn--block" />
            <address className="contact-actions__meta">
              <span>Campo Grande, MS</span>
              <span>{copy.contact.meta}</span>
            </address>
          </motion.aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <section className="site-footer__top">
            <article className="site-footer__brand">
              <Link href="#top" className="brand-mark" aria-label="Espindola Studio">
                <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
              </Link>
              <p>
                {copy.footer.text}
              </p>
            </article>

            <nav className="footer-column" aria-label={copy.footer.navAria}>
              {copy.navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <address className="footer-column ">

              <div className="footer-contact-group flex flex-column">
               

                <div className="footer-divider" />
                <Link
                  href="https://www.instagram.com/eupedroespindola/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-contact-link footer-contact-link--instagram"
                >
                  <svg className="footer-instagram-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                  <span>Instagram</span>
                </Link>
              </div>
              <p>Campo Grande, MS</p>
            </address>
          </section>

          <div className="site-footer__bottom">
            <span>Espindola Studio</span>
            <span>{copy.footer.bottom}</span>
            <Link href="/politica-de-privacidade">{copy.footer.privacy}</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function PulseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 12h4l2.2-4 3.6 8 2.4-4H21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m12 2 2.3 6.2L20.5 10l-6.2 2.3L12 18.5l-2.3-6.2L3.5 10l6.2-1.8L12 2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <rect x="14" y="14" width="6" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m5 12.5 4.2 4.2L19 7.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 20v-8M3 8V3M11 20v-5M11 12V3M19 20v-3M19 14V3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlugIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9v6M18 9v6M10 3v4M14 3v4M4 15h16v3c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2v-3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrowserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="18" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M2 9h20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ArrowFlowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h14M17 9l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
