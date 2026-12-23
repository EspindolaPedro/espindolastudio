"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Cpu,
  Map as MapIcon,
  Plug,
  RefreshCw,
  Search,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { SITES, type SiteSlug } from "./_components/Devices";
import { LoopVideo } from "./_components/LoopVideo";
import { HeroBackdrop } from "./_components/HeroBackdrop";
import { FinalCta } from "./_components/FinalCta";
import { FounderBio } from "./_components/FounderBio";
import { PinRow } from "./_components/PinRow";
import { RESULTS, Results } from "./_components/Results";
import { SiteFooter } from "./_components/SiteFooter";
import { Testimonials } from "./_components/Testimonials";
import { SiteHeader, type Locale } from "./_components/SiteHeader";
import { Steps } from "./_components/Steps";
import { Btn, delay, Emphasis, Title } from "./_components/ui";
import { WHATSAPP_BUDGET } from "./_lib/links";
import { HOME_COPY } from "./home-copy";
import "./home.css";

const ARCH_ICONS = [Search, MapIcon, Wrench, RefreshCw];
const PILLAR_ICONS = [Cpu, Activity, Plug, TrendingUp];

const LIVE: { slug: SiteSlug; tone: string }[] = [
  { slug: "trancas", tone: "#9aa3b2" },
  { slug: "academia", tone: "#ffc400" },
  { slug: "solar", tone: "#ffd12e" },
];

const STORES = [
  { image: "/projetos-realizados/uniformes-mundial-mockup.jpg", name: "Uniformes Mundial", tone: "#19c463" },
  { image: "/projetos-realizados/filadelfia-mockup.jpg", name: "Filadélfia", tone: "#e2432f" },
  { image: "/projetos-realizados/rarimodas-mockup.jpg", name: "Rari Modas", tone: "#b59a7a" },
  { image: "/projetos-realizados/excellence-mockup.jpg", name: "Excellence", tone: "#d9b36c" },
];

const MORE = [
  ["menuagora.webp", "Menu Agora"],
  ["gymturbo.png", "Gym Turbo"],
  ["elvist-tatto.png", "Elvist Tattoo Studio"],
  ["kfstudio.png", "KF Studio"],
  ["kitsalgados.png", "Kits Salgados"],
  ["infg.png", "INFG"],
  ["site-imobiliaria.png", "Imobiliária"],
  ["vitoriahumana.png", "Vitória Humana"],
  ["Site institucional.png", "Institucional"],
  ["ecomm-goldenlife.png", "Golden Life"],
] as const;

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const copy = HOME_COPY[locale];

  useEffect(() => {
    const stored = window.localStorage.getItem("espindola-locale");
    if (stored === "pt" || stored === "en") setLocale(stored);
    else if (window.navigator.language.toLowerCase().startsWith("en")) setLocale("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const changeLocale = (next: Locale) => {
    window.localStorage.setItem("espindola-locale", next);
    setLocale(next);
  };

  const results = RESULTS.map((item, i) => {
    const t = copy.results.items?.[i];
    return t
      ? { ...item, segment: t.segment, highlightLabel: t.label, metrics: t.metrics, proofLabel: t.proof }
      : item;
  }) as unknown as typeof RESULTS;

  return (
    <main className="page-shell home" id="top">
      <SiteHeader
        links={copy.nav}
        cta={{ label: copy.headerCta, href: "#contato" }}
        language={{ locale, onChange: changeLocale, label: copy.languageLabel }}
      />

      {/* HERO: título largo em cima, palco com os sites em vídeo embaixo */}
      <section className="hero" id="conteudo">
        <HeroBackdrop tone="warm" />
        <div className="shell hero__copy">
          <p className="kicker">{copy.hero.kicker}</p>
          <h1 className="hero__title">
            <Emphasis text={copy.hero.title} />
          </h1>
          <p className="lead">{copy.hero.lead}</p>
          <div className="hero__actions">
            <Btn href={WHATSAPP_BUDGET} variant="whats" ring>
              {copy.hero.cta}
            </Btn>
            <Btn href="#projetos" variant="ghost" icon={<ArrowDown size={20} />}>
              {copy.hero.secondary}
            </Btn>
          </div>
        </div>

        <div className="shell">
          <div className="hero__stage" data-progress="stage">
            <div className="hero__set">
              <div className="notebook">
                <div className="notebook__lid">
                  <div className="screen screen--desktop">
                    <LoopVideo
                      name="solar-desk"
                      alt="Site Apollum Energia Solar"
                      width={960}
                      height={600}
                      sizes="(max-width: 700px) 92vw, 920px"
                      priority
                    />
                  </div>
                </div>
                <div className="notebook__base" aria-hidden="true" />
              </div>
              {[
                ["academia-cel", "Site Power Fitness no celular", "left"],
                ["trancas-cel", "Site Estúdio DNA Afro no celular", "right"],
              ].map(([name, alt, side]) => (
                <div key={name} className={`phone hero__phone hero__phone--${side}`}>
                  <div className="screen screen--mobile">
                    <LoopVideo name={name} alt={alt} width={390} height={844} sizes="(max-width: 700px) 24vw, 220px" />
                  </div>
                </div>
              ))}
              <a className="chip chip--a" href="#resultados">
                <strong>3,19x</strong>
                <span>{copy.hero.chipA}</span>
              </a>
              <a className="chip chip--b" href="#resultados">
                <strong>187</strong>
                <span>{copy.hero.chipB}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="strip" data-watch="" aria-label={copy.stripLabel}>
        <div className="strip__track">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1}>
              {copy.strip.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* VITRINE */}
      <section id="projetos" className="showcase" aria-labelledby="t-projetos">
        <PinRow
          hintPin={copy.projects.hintPin}
          hintSwipe={copy.projects.hintSwipe}
          head={
            <>
              <p className="kicker">{copy.projects.kicker}</p>
              <Title id="t-projetos" text={copy.projects.title} />
            </>
          }
        >
          {LIVE.map(({ slug, tone }, i) => (
            <article key={slug} className="work" data-card="" style={{ ["--tone" as string]: tone }}>
              <div className="work__stage">
                <div className="notebook">
                  <div className="notebook__lid">
                    <div className="screen screen--desktop">
                      <LoopVideo
                        name={`${slug}-desk`}
                        alt={`Site ${SITES[slug].name} no computador`}
                        width={960}
                        height={600}
                        sizes="(max-width: 700px) 76vw, 740px"
                      />
                    </div>
                  </div>
                  <div className="notebook__base" aria-hidden="true" />
                </div>
                <div className="phone">
                  <div className="screen screen--mobile">
                    <LoopVideo
                      name={`${slug}-cel`}
                      alt={`Site ${SITES[slug].name} no celular`}
                      width={390}
                      height={844}
                      sizes="(max-width: 700px) 22vw, 160px"
                    />
                  </div>
                </div>
              </div>
              <div className="work__info">
                <div>
                  <h3>{SITES[slug].name}</h3>
                  <p>{copy.projects.live[i]}</p>
                </div>
                <a className="link" href={`https://${SITES[slug].url}`} target="_blank" rel="noopener noreferrer">
                  {copy.projects.open} <ArrowRight size={16} style={{ rotate: "-45deg" }} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
          {STORES.map((store, i) => (
            <article key={store.name} className="work" data-card="" style={{ ["--tone" as string]: store.tone }}>
              <div className="work__stage work__stage--shot">
                <Image
                  src={store.image}
                  alt={`${copy.projects.storeAlt} ${store.name}`}
                  width={1672}
                  height={941}
                  sizes="(max-width: 700px) 86vw, 880px"
                />
              </div>
              <div className="work__info">
                <div>
                  <h3>{store.name}</h3>
                  <p>{copy.projects.stores[i]}</p>
                </div>
              </div>
            </article>
          ))}
          <article className="work work--next" data-card="">
            <h3>
              <Emphasis text={copy.projects.nextTitle} />
            </h3>
            <p>{copy.projects.nextText}</p>
            <Btn href={WHATSAPP_BUDGET} variant="whats">
              {copy.hero.cta}
            </Btn>
          </article>
        </PinRow>

        <div className="more" data-watch="">
          <p className="more__label">{copy.projects.more}</p>
          <div className="more__window">
            <div className="more__track">
              {[0, 1].map((n) => (
                <ul key={n} aria-hidden={n === 1}>
                  {MORE.map(([file, name]) => (
                    <li key={file}>
                      <Image src={`/projetos-realizados/${file}`} alt={name} width={350} height={944} sizes="220px" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className="section">
        <div className="shell">
          <div className="head">
            <p className="kicker">{copy.results.kicker}</p>
            <Title text={copy.results.title} />
          </div>
          <Results items={results} />
          <div className="home__more-link">
            <Btn href="/trafego-pago" variant="ghost">
              {copy.results.cta}
            </Btn>
          </div>
        </div>
      </section>

      <Testimonials {...copy.chats} />

      {/* SERVIÇOS */}
      <section id="servicos" className="section paper">
        <div className="shell">
          <div className="head">
            <p className="kicker">{copy.services.kicker}</p>
            <Title text={copy.services.title} />
            <p className="lead">{copy.services.text}</p>
          </div>
          <div className="bento">
            {copy.services.items.map((item, i) => (
              <article key={item.image} className="bento__card" data-tilt="" data-reveal="" style={delay(i % 2)}>
                <div className="bento__media" data-reveal="mask">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={1536}
                    height={1024}
                    sizes="(max-width: 900px) 90vw, 680px"
                  />
                </div>
                <div className="bento__text">
                  <span>0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.href && (
                    <Btn href={item.href} variant="violet" small>
                      {copy.services.more}
                    </Btn>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="section manifesto">
        <div className="shell">
          <p className="kicker">{copy.manifesto.kicker}</p>
          <h2
            className="manifesto__phrase"
            data-progress="words"
            style={{ ["--n" as string]: copy.manifesto.phrase.split(" ").length }}
          >
            {copy.manifesto.phrase.split(" ").map((word, i) => (
              <span key={`${locale}-${i}`} className="w" style={{ ["--i" as string]: i }}>
                <Emphasis text={word} />{" "}
              </span>
            ))}
          </h2>
          <div className="manifesto__cols">
            {copy.manifesto.statements.map((s) => (
              <div key={s.title} data-reveal="">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <ul className="pillars">
            {copy.manifesto.pillars.map(([value, label], i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <li key={value} data-reveal="" style={delay(i)}>
                  <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                  <strong>{value}</strong>
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ARQUITETURA */}
      <section id="arquitetura" className="section arch paper">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">{copy.architecture.kicker}</p>
            <Title text={copy.architecture.title} />
            <p className="lead">{copy.architecture.text}</p>
          </div>
          <Steps
            phase={copy.architecture.phase}
            items={copy.architecture.items.map((item, i) => ({ ...item, icon: ARCH_ICONS[i] }))}
          />
          <p className="evolution" data-reveal="">
            <span>{copy.evolution.intro}</span> <em>{copy.evolution.title}</em>
            <small>{copy.evolution.text}</small>
          </p>
        </div>
      </section>

      {/* O QUE O CLIENTE OBTÉM */}
      <section id="processo" className="section">
        <div className="shell">
          <div className="head head--center">
            <p className="kicker">{copy.gains.kicker}</p>
            <Title text={copy.gains.title} />
            <p className="lead">{copy.gains.text}</p>
          </div>
          <ol className="gains">
            {copy.gains.items.map((item, i) => (
              <li key={i} data-reveal="">
                <span>0{i + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FounderBio id="sobre" {...copy.about} />

      <FinalCta
        id="contato"
        kicker={copy.contact.kicker}
        title={copy.contact.title}
        text={copy.contact.text}
        notes={copy.contact.notes}
        action={
          <Btn href={WHATSAPP_BUDGET} variant="whats" ring>
            {copy.contact.button}
          </Btn>
        }
      />

      <SiteFooter copy={copy.footer} />
    </main>
  );
}
