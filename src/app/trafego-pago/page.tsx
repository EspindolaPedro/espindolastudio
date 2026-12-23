import Image from "next/image";
import {
  ChartLine,
  Check,
  FileText,
  Globe,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Faq } from "../_components/Faq";
import { HeroBackdrop } from "../_components/HeroBackdrop";
import { FinalCta } from "../_components/FinalCta";
import { FounderBio } from "../_components/FounderBio";
import { Results } from "../_components/Results";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import { Btn, delay, Title } from "../_components/ui";
import { GoogleIcon, MetaIcon } from "../_components/ui/brands";
import { whatsapp } from "../_lib/links";
import { trafegoFaq } from "./content";
import "./trafego.css";

const DAILY_BUDGET = "R$ 20 a 30";

const benefits = [
  {
    title: "Clientes lucrativos",
    text: "Campanhas pensadas para atrair quem compra, não só curtidas e cliques que não viram venda.",
    icon: Target,
  },
  {
    title: "Análise diária",
    text: "Acompanho suas campanhas todos os dias e ajusto verba, público e criativos com base em dados.",
    icon: ChartLine,
  },
  {
    title: "Relatórios claros",
    text: "Você sabe exatamente quanto investiu, quantos contatos chegaram e quanto custou cada um.",
    icon: FileText,
  },
  {
    title: "Público certo",
    text: "Segmentação por região, interesses e comportamento para falar com quem tem perfil de cliente.",
    icon: Users,
  },
  {
    title: "Criativos que convertem",
    text: "Orientação de anúncios, copy e ofertas para chamar atenção e gerar ação.",
    icon: Sparkles,
  },
  {
    title: "Meta & Google Ads",
    text: "Instagram, Facebook e Google trabalhando juntos para sua marca aparecer onde o cliente está.",
    icon: Globe,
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

const CAMPAIGNS = [
  {
    platform: "Meta Ads",
    segment: "E-commerce de temperos",
    Icon: MetaIcon,
    spent: { value: 2674, prefix: "R$ ", suffix: "", decimals: 0 },
    sales: { value: 8530, prefix: "R$ ", suffix: "", decimals: 0 },
    back: { value: 3.19, decimals: 2 },
  },
  {
    platform: "Google Ads",
    segment: "Camisas personalizadas",
    Icon: GoogleIcon,
    spent: { value: 3.04, prefix: "€ ", suffix: " mil", decimals: 2 },
    sales: { value: 15.1, prefix: "€ ", suffix: " mil", decimals: 1 },
    back: { value: 5, decimals: 0 },
  },
];

const PRINTS = [
  { src: "/resultados/meta-ads-compras.png", width: 1120, height: 188, alt: "Painel do Meta Ads com investimento, compras e vendas" },
  { src: "/resultados/google-ads-resumo.jpg", width: 1080, height: 160, alt: "Resumo do Google Ads com custo, conversões e valor de conversão" },
  { src: "/resultados/meta-ads-ticket-baixo.png", width: 707, height: 167, alt: "Gerenciador de Anúncios com vendas de um infoproduto" },
];

type Amount = (typeof CAMPAIGNS)[number]["spent"];

/** Número que sobe na entrada da página; sem JavaScript já vem pronto. */
function Money({ value, prefix, suffix, decimals }: Amount) {
  const text = value.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <b data-count={value} data-count-now="" data-decimals={decimals} data-prefix={prefix} data-suffix={suffix}>
      {prefix}
      {text}
      {suffix}
    </b>
  );
}

/** Do investido ao vendido: a altura de cada ponta é proporcional ao valor. */
function Slope({ id, ratio }: { id: string; ratio: number }) {
  const from = 180 - 156 * ratio;
  const line = `M8 ${from} L392 24`;
  return (
    <svg className="cmd__chart" viewBox="0 0 400 190" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[24, 76, 128, 180].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} className="cmd__rule" />
      ))}
      <path className="cmd__area" d={`${line} L392 180 L8 180 Z`} fill={`url(#${id}-fill)`} />
      <path className="cmd__line" d={line} pathLength={1} />
    </svg>
  );
}

export default function TrafegoPagoPage() {
  return (
    <main className="page-shell tp">
      <SiteHeader
        links={[
          { label: "Benefícios", href: "#beneficios" },
          { label: "Como funciona", href: "#como-funciona" },
          { label: "Resultados", href: "#resultados" },
          { label: "Investimento", href: "#investimento" },
        ]}
        more={[
          { label: "Loja virtual", href: "/loja-virtual" },
          { label: "Sites e sistemas", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
        cta={{ label: "Quero vender mais", href: "/formulario" }}
      />

      {/* HERO: título largo em cima, painel das campanhas embaixo */}
      <section className="tp-hero" id="conteudo">
        <HeroBackdrop tone="cool" />
        <div className="shell tp-hero__copy">
          <p className="kicker">Tráfego pago · Meta &amp; Google</p>
          <h1 className="tp-hero__title">
            <span>Venda o dobro</span> <span>em 30 dias</span> <span>usando apenas</span> <em>anúncios online.</em>
          </h1>
          <p className="lead">
            Estratégia, campanhas e análise diária para sua empresa atrair clientes lucrativos todos os dias, sem
            depender de indicação ou sorte.
          </p>
          <div className="tp-hero__actions">
            <Btn href="/formulario" ring>
              Entrar em contato
            </Btn>
            <Btn href="#beneficios" variant="ghost">
              Como funciona
            </Btn>
          </div>
        </div>

        <div className="shell">
          <div className="cmd">
            <div className="cmd__prints">
              {PRINTS.map((print) => (
                <Image key={print.src} {...print} alt={print.alt} sizes="(max-width: 800px) 90vw, 420px" />
              ))}
            </div>
            <div className="cmd__panel">
              <div className="cmd__bar">
                <span>
                  <TrendingUp size={18} aria-hidden="true" /> Painel de campanhas
                </span>
                <span className="cmd__seals">
                  <i>
                    <MetaIcon size={15} /> Meta Ads
                  </i>
                  <i>
                    <GoogleIcon size={15} /> Google Ads
                  </i>
                </span>
              </div>
              <div className="cmd__grid">
                {CAMPAIGNS.map(({ platform, segment, Icon, spent, sales, back }, i) => (
                  <article key={segment}>
                    <p className="cmd__source">
                      <Icon size={16} /> {platform} · {segment}
                    </p>
                    <p className="cmd__back">
                      <strong data-count={back.value} data-count-now="" data-decimals={back.decimals} data-suffix="x">
                        {back.value.toLocaleString("pt-BR")}x
                      </strong>
                      o valor investido
                    </p>
                    <Slope id={`slope-${i}`} ratio={spent.value / sales.value} />
                    <dl>
                      <div>
                        <dt>Investido</dt>
                        <dd>
                          <Money {...spent} />
                        </dd>
                      </div>
                      <div>
                        <dt>Em vendas</dt>
                        <dd>
                          <Money {...sales} />
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="beneficios" className="section paper">
        <div className="shell">
          <div className="head">
            <p className="kicker">Benefícios</p>
            <Title text="*Anúncios que geram* _alcance, seguidores e vendas._" />
            <p className="lead">
              Mais gente te conhecendo, mais engajamento no perfil e, principalmente, mais clientes. Cada real investido
              trabalha para o crescimento da sua empresa.
            </p>
          </div>
          <ul className="tp-benefits">
            {benefits.map((item, i) => (
              <li key={item.title} data-tilt="" data-reveal="" style={delay(i % 3)}>
                <span aria-hidden="true">
                  <item.icon size={24} strokeWidth={1.75} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="section">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">Como funciona</p>
            <Title text="*Como funciona o* _tráfego pago?_" />
            <p className="lead">
              Tráfego pago é pagar para o Instagram, Facebook e Google mostrarem a sua empresa para as pessoas certas. Em
              vez de esperar o cliente te achar, você vai até ele.
            </p>
          </div>
          <ol className="funnel">
            {steps.map((item, i) => (
              <li key={item.title} data-reveal="zoom" style={delay(i)}>
                <span>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RECONHECIMENTO DE MARCA */}
      <section id="marca" className="section paper">
        <div className="shell brand">
          <div>
            <p className="kicker">Reconhecimento de marca</p>
            <Title text="*Tornar a sua marca* _conhecida._" />
            <p className="lead brand__lead">
              Dificilmente as pessoas compram no primeiro contato. Antes de chamar no WhatsApp, o cliente precisa lembrar
              que você existe e confiar no seu nome.
            </p>
            <p className="lead brand__lead">
              Por isso, parte da estratégia é fazer sua empresa aparecer com frequência para as pessoas da sua região.
              Assim, quando surgir a necessidade, a primeira marca que vem à cabeça é a sua, e não a do concorrente.
            </p>
            <h3 className="brand__fit">Faz sentido para você se:</h3>
            <ul className="brand__list">
              {awarenessFit.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="stages">
            <p className="stages__label">Na cabeça do seu cliente</p>
            <ol>
              {awarenessStages.map((stage, i) => (
                <li key={stage.moment} data-reveal="" style={delay(i)}>
                  <small>{stage.moment}</small>
                  <p>{stage.thought}</p>
                  <div aria-hidden="true">
                    <span data-reveal="meter" style={{ width: `${stage.level}%` }} />
                  </div>
                </li>
              ))}
            </ol>
            <p className="stages__note">
              Quanto mais vezes a pessoa vê sua marca, mais ela confia. Quem já confia pergunta menos e fecha mais rápido.
            </p>
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="section--tight">
        <div className="shell">
          <div className="head">
            <p className="kicker">Resultados</p>
            <Title text="*Resultados que nossos* _clientes tiveram._" />
          </div>
          <Results />
        </div>
      </section>

      {/* INVESTIMENTO */}
      <section id="investimento" className="section paper">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">Investimento</p>
            <Title text="*Para anunciar, existem* _dois tipos de investimento._" />
            <p className="lead">Transparência desde o início: você sabe exatamente para onde vai cada real.</p>
          </div>
          <div className="invest">
            <article data-tilt="" data-reveal="">
              <p className="invest__tag">01 · Verba</p>
              <h3>Verba de anúncios</h3>
              <p>
                É o valor pago diretamente ao Meta (Instagram/Facebook) ou Google para exibir seus anúncios. Esse dinheiro
                vai para a plataforma, não para mim.
              </p>
              <div className="invest__price">
                <small>entre</small>
                <p>
                  <strong>{DAILY_BUDGET}</strong>/dia
                </p>
              </div>
            </article>
            <article data-reveal="" style={delay(1)} className="is-featured">
              <p className="invest__tag">02 · Mão de obra</p>
              <h3>Gestão das campanhas</h3>
              <p>
                Estratégia, criação e configuração das campanhas, análise diária, otimizações e relatórios. É o trabalho
                que transforma verba em vendas.
              </p>
              <div className="invest__price">
                <small>planos a partir de</small>
                <p>
                  <strong>R$ 597</strong>/mês
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <FinalCta
        id="formulario"
        kicker="Próximo passo"
        title="*Chegou a hora de alavancar o faturamento da sua empresa com* _anúncios online!_"
        text="Responda algumas perguntas rápidas. Com elas eu entendo o momento do seu negócio e te mostro o caminho mais rápido para vender mais."
        notes={["Leva menos de 2 minutos", "Para empresas que faturam acima de R$ 10 mil/mês", "Retorno pelo WhatsApp"]}
        action={
          <Btn href="/formulario" ring>
            Entrar em contato
          </Btn>
        }
      />

      <Faq title="*Dúvidas sobre* _tráfego pago._" items={trafegoFaq} />

      <FounderBio
        id="sobre"
        kicker="Quem está por trás"
        title="*Prazer, eu sou o* _Pedro Espindola._"
        role="Gestor de tráfego e desenvolvedor"
        paragraphs={[
          "Trabalho como desenvolvedor e gestor de tráfego desde 2024 e sou formado em Análise e Desenvolvimento de Sistemas. Antes de abrir a Espindola Studio, prestei serviço para agências nacionais, cuidando das campanhas de clientes de vários segmentos.",
          "Hoje sou especializado em tráfego pago para negócios locais e e-commerce. Acompanho cada campanha de perto, da estratégia ao relatório, e uso a experiência com tecnologia para medir tudo com precisão e investir onde dá resultado.",
        ]}
        highlights={[
          "Gestor de tráfego desde 2024",
          "Formado em Análise e Desenvolvimento de Sistemas",
          "Negócios locais e e-commerce",
        ]}
        imageAlt="Pedro Espindola, gestor de tráfego e fundador da Espindola Studio"
        cta={{ href: "/formulario", label: "Entrar em contato" }}
      />

      <SiteFooter whatsappUrl={whatsapp("Olá, vim pela página de tráfego pago.")} />
    </main>
  );
}
