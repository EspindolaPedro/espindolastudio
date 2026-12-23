/** Textos da home nas duas línguas. *palavra* = destaque; _palavra_ = serifa itálica roxa. */

type Translation = { segment: string; label: string; metrics: string[][]; proof: string };

const pt = {
  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Arquitetura", href: "#arquitetura" },
    { label: "Processo", href: "#processo" },
    { label: "Tráfego pago", href: "/trafego-pago" },
    { label: "Loja virtual", href: "/loja-virtual" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: "Solicitar projeto",
  languageLabel: "Selecionar idioma",
  hero: {
    kicker: "Tecnologia e tráfego pago · Campo Grande, MS",
    title: "*Sites e anúncios* para sua empresa _vender mais._",
    lead: "Te ajudo na sua operação com desenvolvimento de sites, automação, sistemas e tráfego pago para negócios que precisam de uma base mais eficiente e profissional.",
    cta: "Solicitar um projeto",
    secondary: "Ver projetos",
    chipA: "retorno em anúncios de um cliente",
    chipB: "alunos na academia de um cliente",
  },
  stripLabel: "Serviços",
  strip: [
    "Sites",
    "Landing pages",
    "Lojas virtuais",
    "Sistemas",
    "Automação",
    "Agentes de IA",
    "Tráfego pago",
    "Integrações e APIs",
  ],
  projects: {
    kicker: "Projetos reais",
    title: "Você não precisa *imaginar* _o resultado._",
    hintPin: "Continue rolando",
    hintSwipe: "Arraste para o lado",
    open: "Abrir o site",
    live: [
      "Trancista. Clima de cinema, fotos reais e agendamento no WhatsApp.",
      "Academia. Tipografia pesada e horários que o aluno entende na hora.",
      "Energia solar. Simulador de economia e fotos das obras.",
    ],
    storeAlt: "Loja virtual",
    stores: [
      "Loja virtual de uniformes escolares",
      "Loja virtual de temperos e condimentos",
      "Loja virtual de moda feminina",
      "Loja virtual de joias e semijoias",
    ],
    nextTitle: "O próximo pode ser _o seu._",
    nextText: "Me conte o que a sua empresa precisa. Eu respondo com os próximos passos.",
    more: "E mais projetos",
  },
  results: {
    kicker: "Resultados",
    title: "Anúncios com *resultado* _medido._",
    text: "Números de campanhas de clientes, com o print de onde cada um saiu.",
    cta: "Conhecer a gestão de tráfego",
    disclaimer:
      "Resultados de clientes reais. Os números variam de acordo com o negócio, a oferta e o investimento.",
    items: null as Translation[] | null,
  },
  chats: {
    kicker: "Depoimentos",
    title: "O que os clientes _respondem._",
    text: "Prints de conversas reais no WhatsApp, com nomes e dados borrados. Toque para ampliar.",
  },
  services: {
    kicker: "O que eu construo",
    title: "Projetos digitais para vender, operar e _escalar com estrutura._",
    text: "Cada entrega combina design, tecnologia e performance para resolver um ponto real da operação: presença, venda, gestão ou atendimento.",
    more: "Saber mais",
    items: [
      {
        title: "Sites e landing pages",
        text: "Páginas institucionais e comerciais com hierarquia clara, carregamento rápido e narrativa pensada para transformar visitantes em oportunidades.",
        image: "/servicos/landingpages-e-sites.png",
        href: "",
      },
      {
        title: "E-commerce",
        text: "Lojas virtuais estruturadas para vender com mais confiança, do catálogo à experiência de compra e aos pontos de conversão.",
        image: "/servicos/ecommerce.png",
        href: "/loja-virtual",
      },
      {
        title: "Sistemas e apps",
        text: "Ferramentas sob medida para organizar operações, centralizar dados e reduzir tarefas manuais que travam o crescimento.",
        image: "/servicos/sistemas-e-apps.png",
        href: "",
      },
      {
        title: "Automação",
        text: "Fluxos de atendimento, integrações e agentes inteligentes conectando canais, equipes e processos com mais continuidade.",
        image: "/servicos/automacao-atendimento.png",
        href: "",
      },
    ],
  },
  manifesto: {
    kicker: "Automação com estrutura",
    phrase: "Somos _arquitetos_ _de_ _soluções._",
    statements: [
      {
        title: "Construímos o motor invisível da sua operação.",
        text: "Sites, automações, tráfego pago e agentes de IA desenhados para dar mais velocidade, clareza e continuidade ao seu processo comercial.",
      },
      {
        title: "Web Design & Branding",
        text: "Estruturas visuais mais sólidas para comunicar valor, sustentar autoridade e transformar acessos em oportunidades reais.",
      },
    ],
    pillars: [
      ["Tecnologia", "base digital pensada para operar melhor"],
      ["IA", "atendimento e fluxos com mais agilidade"],
      ["Integração", "ferramentas conectadas sem retrabalho"],
      ["Performance", "estratégias de marketing para te ajudar a vender mais"],
    ],
  },
  architecture: {
    kicker: "Arquitetura do sistema",
    title: "A evolução acontece quando a estrutura _para de brigar com a operação._",
    text: "O projeto precisa ligar diagnóstico, implementação e melhoria contínua. Essa é a lógica por trás de cada entrega.",
    phase: "Fase",
    items: [
      {
        title: "Diagnóstico real",
        text: "Leitura do momento do negócio, gargalos, ferramentas e pontos de atrito na operação.",
      },
      {
        title: "Mapa de solução",
        text: "Definição da arquitetura ideal entre site, automação, integrações, IA e tráfego pago.",
      },
      {
        title: "Implementação estratégica",
        text: "Execução com foco em experiência, performance e conexão entre as partes do projeto.",
      },
      {
        title: "Ajuste contínuo",
        text: "Refinamento técnico e operacional para a estrutura continuar fazendo sentido no crescimento.",
      },
    ],
  },
  evolution: {
    intro: "A evolução é",
    title: "inevitável.",
    text: "O que muda é se o seu negócio cresce com estrutura ou improviso.",
  },
  gains: {
    kicker: "O que os clientes obtêm",
    title: "Uma base mais inteligente para _operar, vender e crescer._",
    text: "Quando tecnologia, atendimento e aquisição passam a trabalhar juntos, o negócio ganha mais clareza, continuidade e consistência operacional.",
    items: [
      {
        title: "Mais previsibilidade operacional",
        text: "Atendimento, processos e aquisição passam a funcionar sobre uma base mais organizada, com menos ruído e menos retrabalho.",
      },
      {
        title: "Integrações e automações",
        text: "CRM, agenda, APIs, formulários e fluxos internos conectados para reduzir fricção e dar continuidade ao processo comercial.",
      },
      {
        title: "Sites e páginas",
        text: "Presença digital com mais clareza de proposta, melhor leitura de valor e uma experiência mais consistente para o usuário.",
      },
      {
        title: "Tráfego com estrutura",
        text: "Campanhas deixam de apontar para uma operação desconectada e passam a trabalhar sobre uma estrutura preparada para converter.",
      },
    ],
  },
  about: {
    kicker: "Quem está por trás",
    title: "Prazer, eu sou o _Pedro Espindola._",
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
    title: "Se a operação precisa de mais clareza, _o próximo passo é conversar._",
    text: "O ponto de partida é entender o contexto, os gargalos e o que precisa ser conectado para o negócio operar melhor.",
    button: "Chamar no WhatsApp",
    notes: ["Sites, automações, IA e tráfego pago", "Campo Grande, MS"],
  },
  footer: {
    text: "Estrutura digital para negócios que precisam vender com mais clareza, conectar processos e operar com menos fricção.",
    pages: "Páginas",
    contact: "Contato",
    privacy: "Política de privacidade",
    home: "Sites e sistemas",
    traffic: "Tráfego pago",
    store: "Loja virtual",
  },
};

const en: typeof pt = {
  nav: [
    { label: "Services", href: "#servicos" },
    { label: "Architecture", href: "#arquitetura" },
    { label: "Process", href: "#processo" },
    { label: "Paid traffic", href: "/trafego-pago" },
    { label: "Online store", href: "/loja-virtual" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "#contato" },
  ],
  headerCta: "Request project",
  languageLabel: "Select language",
  hero: {
    kicker: "Technology and paid traffic · Campo Grande, Brazil",
    title: "*Websites and ads* that help your company _sell more._",
    lead: "I help your operation with website development, automation, systems and paid traffic for businesses that need a more efficient and professional foundation.",
    cta: "Request a project",
    secondary: "See projects",
    chipA: "return on a client's ad spend",
    chipB: "students at a client's gym",
  },
  stripLabel: "Services",
  strip: [
    "Websites",
    "Landing pages",
    "Online stores",
    "Systems",
    "Automation",
    "AI agents",
    "Paid traffic",
    "Integrations and APIs",
  ],
  projects: {
    kicker: "Real projects",
    title: "You do not have to *imagine* _the outcome._",
    hintPin: "Keep scrolling",
    hintSwipe: "Swipe sideways",
    open: "Open website",
    live: [
      "Hair braiding studio. Cinematic mood, real photos and WhatsApp booking.",
      "Gym. Heavy typography and class times that are clear at a glance.",
      "Solar energy. Savings simulator and photos of real installations.",
    ],
    storeAlt: "Online store",
    stores: [
      "School uniform online store",
      "Spices and seasonings online store",
      "Women's fashion online store",
      "Jewelry online store",
    ],
    nextTitle: "The next one can be _yours._",
    nextText: "Tell me what your company needs. I reply with the next steps.",
    more: "More projects",
  },
  results: {
    kicker: "Results",
    title: "Ads with *measured* _results._",
    text: "Numbers from client campaigns, each with the screenshot it came from (in Portuguese).",
    cta: "See paid traffic management (PT)",
    disclaimer: "Real client results. Numbers vary with the business, the offer and the budget.",
    items: [
      {
        segment: "Custom shirts e-commerce",
        label: "the money invested came back in sales",
        metrics: [
          ["Spent", "€3.04k"],
          ["Sales", "€15.1k"],
          ["Conversions", "88"],
          ["Cost per conversion", "€34.52"],
        ],
        proof: "Google Ads screenshot",
      },
      {
        segment: "Spices e-commerce",
        label: "every R$1 invested became R$3.19 in sales",
        metrics: [
          ["Spent", "R$2,674"],
          ["Sales", "R$8,530"],
          ["Purchases", "42"],
          ["Cost per purchase", "R$63.67"],
        ],
        proof: "Ads Manager screenshot",
      },
      {
        segment: "Digital product",
        label: "sales of a low-ticket digital product, at R$12.71 each",
        metrics: [
          ["Sales", "R$865"],
          ["Average ticket", "R$22.77"],
          ["Cost per purchase", "R$12.71"],
          ["Return", "1.79x"],
        ],
        proof: "Ads Manager screenshot",
      },
      {
        segment: "Gym",
        label: "students enrolled at a client's gym, now aiming for 200",
        metrics: [],
        proof: "Client's WhatsApp message",
      },
    ],
  },
  chats: {
    kicker: "Testimonials",
    title: "What clients _reply._",
    text: "Real WhatsApp conversations (in Portuguese), with names and details blurred. Tap to enlarge.",
  },
  services: {
    kicker: "What I build",
    title: "Digital projects to sell, operate and _scale with structure._",
    text: "Each delivery combines design, technology and performance to solve a real point in the operation: presence, sales, management or support.",
    more: "Learn more",
    items: [
      {
        title: "Websites and landing pages",
        text: "Institutional and commercial pages with clear hierarchy, fast loading and a narrative designed to turn visitors into opportunities.",
        image: "/servicos/landingpages-e-sites.png",
        href: "",
      },
      {
        title: "E-commerce",
        text: "Online stores structured to sell with more trust, from catalog to checkout experience and conversion points.",
        image: "/servicos/ecommerce.png",
        href: "/loja-virtual",
      },
      {
        title: "Systems and apps",
        text: "Custom tools to organize operations, centralize data and reduce manual tasks that slow down growth.",
        image: "/servicos/sistemas-e-apps.png",
        href: "",
      },
      {
        title: "Automation",
        text: "Support flows, integrations and intelligent agents connecting channels, teams and processes with more continuity.",
        image: "/servicos/automacao-atendimento.png",
        href: "",
      },
    ],
  },
  manifesto: {
    kicker: "Automation with structure",
    phrase: "We are _solution_ _architects._",
    statements: [
      {
        title: "We build the invisible engine behind your operation.",
        text: "Websites, automations, paid media and AI agents designed to bring more speed, clarity and continuity to your commercial process.",
      },
      {
        title: "Web Design & Branding",
        text: "Stronger visual systems to communicate value, build authority and turn visits into real business opportunities.",
      },
    ],
    pillars: [
      ["Technology", "a digital base designed to operate better"],
      ["AI", "faster support and smarter workflows"],
      ["Integration", "connected tools without repeated work"],
      ["Performance", "marketing strategies built to help you sell more"],
    ],
  },
  architecture: {
    kicker: "System architecture",
    title: "Evolution happens when the structure _stops fighting the operation._",
    text: "The project needs to connect diagnosis, implementation and continuous improvement. That is the logic behind every delivery.",
    phase: "Phase",
    items: [
      {
        title: "Real diagnosis",
        text: "A clear reading of the business moment, bottlenecks, tools and points of friction in the operation.",
      },
      {
        title: "Solution map",
        text: "Definition of the ideal architecture across website, automation, integrations, AI and paid traffic.",
      },
      {
        title: "Strategic implementation",
        text: "Execution focused on experience, performance and connection between every part of the project.",
      },
      {
        title: "Continuous adjustment",
        text: "Technical and operational refinement so the structure keeps making sense as the business grows.",
      },
    ],
  },
  evolution: {
    intro: "Evolution is",
    title: "inevitable.",
    text: "What changes is whether your business grows with structure or improvisation.",
  },
  gains: {
    kicker: "What clients get",
    title: "A smarter base to _operate, sell and grow._",
    text: "When technology, support and acquisition start working together, the business gains more clarity, continuity and operational consistency.",
    items: [
      {
        title: "More operational predictability",
        text: "Support, processes and acquisition start running on a more organized base, with less noise and less rework.",
      },
      {
        title: "Integrations and automations",
        text: "CRM, scheduling, APIs, forms and internal workflows connected to reduce friction and keep the sales process moving.",
      },
      {
        title: "Websites and pages",
        text: "A clearer digital presence, stronger value perception and a more consistent experience for users.",
      },
      {
        title: "Structured traffic",
        text: "Campaigns stop pointing to a disconnected operation and start working over a structure prepared to convert.",
      },
    ],
  },
  about: {
    kicker: "The person behind it",
    title: "Nice to meet you, I'm _Pedro Espindola._",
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
    title: "If the operation needs more clarity, _the next step is to talk._",
    text: "The starting point is understanding the context, bottlenecks and what needs to be connected so the business can operate better.",
    button: "Chat on WhatsApp",
    notes: ["Websites, automations, AI and paid traffic", "Campo Grande, Brazil"],
  },
  footer: {
    text: "Digital structure for businesses that need to sell with more clarity, connect processes and operate with less friction.",
    pages: "Pages",
    contact: "Contact",
    privacy: "Privacy policy (PT)",
    home: "Websites and systems",
    traffic: "Paid traffic",
    store: "Online store",
  },
};

export const HOME_COPY = { pt, en };
