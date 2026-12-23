"use client";

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import "./respondi.css";
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  LETTERS,
  KeyboardKeeper,
  WelcomeEnter,
  formatPhone,
  handOffFocus,
  pushDataLayer,
  useVisibleViewport,
} from "../_components/form/shared";
import { clarityEvent, claritySet, clarityUpgrade } from "../_lib/clarity";
import { trackPixelCustom } from "../_lib/pixel";

const WHATSAPP_NUMBER = "5567991593756";
// Faixa de faturamento que não atendemos no tráfego pago
const MIN_REVENUE_OPTION = "Até R$ 10 mil";

type Answers = {
  nome: string;
  telefone: string;
  instagram: string;
  sobre: string;
  faturamento: string;
};

type Key = keyof Answers;

type Question = {
  key: Key;
  type: "text" | "tel" | "textarea" | "choice";
  title: (a: Answers) => React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  options?: string[];
  validate: (value: string) => string | null;
};

const firstName = (a: Answers) => a.nome.trim().split(" ")[0] || "";

const questions: Question[] = [
  {
    key: "nome",
    type: "text",
    title: () => "Para começar, qual é o seu nome?",
    placeholder: "Digite seu nome aqui...",
    validate: (v) => (v.trim().length > 1 ? null : "Por favor, preencha seu nome."),
  },
  {
    key: "telefone",
    type: "tel",
    title: (a) => (
      <>
        Prazer, <em>{firstName(a)}</em>! Qual o seu WhatsApp?
      </>
    ),
    description: "É por lá que eu vou te enviar a análise do seu negócio.",
    placeholder: "(67) 99999-9999",
    validate: (v) => (v.replace(/\D/g, "").length >= 10 ? null : "Informe um número com DDD."),
  },
  {
    key: "instagram",
    type: "text",
    title: () => "Qual é o @ do Instagram da sua empresa?",
    placeholder: "@suaempresa",
    validate: (v) => (v.trim().replace("@", "").length > 1 ? null : "Informe o @ do Instagram."),
  },
  {
    key: "sobre",
    type: "textarea",
    title: () => "Conte sobre a sua empresa: qual é o nicho e em que momento ela está hoje?",
    placeholder: "Ex.: Loja de roupas femininas, vendo pelo Instagram há 2 anos e quero atrair mais clientes...",
    validate: (v) => (v.trim().length >= 10 ? null : "Conte um pouco mais (mínimo de 10 caracteres)."),
  },
  {
    key: "faturamento",
    type: "choice",
    title: (a) => (
      <>
        Última pergunta, <em>{firstName(a)}</em>! Qual é o faturamento mensal da sua empresa hoje?
      </>
    ),
    options: ["Até R$ 10 mil", "De R$ 10 a 30 mil", "De R$ 30 a 100 mil", "Acima de R$ 100 mil"],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
];

const emptyAnswers: Answers = {
  nome: "",
  telefone: "",
  instagram: "",
  sobre: "",
  faturamento: "",
};


type Screen = "welcome" | "questions" | "disqualified" | "done";

// Progresso guardado no navegador enquanto a pessoa preenche (expira em 7 dias)
const PROGRESS_KEY = "espindola-form-progress-v3";
const PROGRESS_TTL = 7 * 24 * 60 * 60 * 1000;
const REDIRECT_SECONDS = 3;
const TELEFONE_INDEX = questions.findIndex((q) => q.key === "telefone");
type SavedProgress = { screen: Screen; index: number; answers: Answers; leadId: string; savedAt: number };

export default function FormularioTrafegoPage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [error, setError] = useState<string | null>(null);
  // Contagem na página de obrigado antes de ir para o WhatsApp (null = sem contagem)
  const [countdown, setCountdown] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  // Bloqueia cliques repetidos enquanto uma escolha está sendo processada
  const choosingRef = useRef(false);
  // Identificador da sessão: o n8n usa para juntar envios da mesma pessoa (ex.: desqualificado e depois qualificado)
  const leadIdRef = useRef<string>("");

  const question = questions[index];
  const value = answers[question.key];
  const progress =
    screen === "done" || screen === "disqualified"
      ? 100
      : screen === "welcome"
        ? 0
        : ((index + 1) / (questions.length + 1)) * 100;

  useEffect(() => {
    choosingRef.current = false;
  }, [index, screen]);

  // Funil do formulário no Clarity e no GTM: quem abriu e em que pergunta está (a última registrada é onde parou)
  const funnelStepRef = useRef("");
  useEffect(() => {
    if (screen !== "questions") return;
    const step = `${index + 1}-${question.key}`;
    if (funnelStepRef.current === step) return;
    if (!funnelStepRef.current) {
      clarityEvent("form_trafego_aberto");
      clarityUpgrade("form_trafego");
      pushDataLayer({ event: "form_trafego_aberto" });
    }
    funnelStepRef.current = step;
    claritySet("form_trafego_etapa", step);
    pushDataLayer({ event: "form_trafego_etapa", etapa: step });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, index]);

  // Restaura o progresso salvo, para quem recarregar a página não perder o que já respondeu
  const restoredRef = useRef(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as SavedProgress;
        const fresh = Date.now() - saved.savedAt < PROGRESS_TTL;
        if (fresh && saved.answers && saved.index >= 0 && saved.index < questions.length) {
          setAnswers({ ...emptyAnswers, ...saved.answers });
          setIndex(saved.index);
          setScreen(saved.screen === "disqualified" ? "disqualified" : "questions");
          if (saved.leadId) leadIdRef.current = saved.leadId;
        } else {
          localStorage.removeItem(PROGRESS_KEY);
        }
      }
    } catch {
      // Sem acesso ao armazenamento: o formulário segue normalmente, só não guarda o progresso
    }
    restoredRef.current = true;
  }, []);

  // Salva o progresso a cada mudança e apaga depois do envio final
  useEffect(() => {
    if (!restoredRef.current) return;
    try {
      if (screen === "done" || screen === "disqualified") {
        localStorage.removeItem(PROGRESS_KEY);
      } else if (screen !== "welcome") {
        const data: SavedProgress = { screen, index, answers, leadId: leadIdRef.current, savedAt: Date.now() };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
      }
    } catch {
      // ignora
    }
  }, [screen, index, answers]);

  // Depois de 3 s na página de obrigado, leva para o WhatsApp na mesma aba.
  // (Na mesma aba porque um window.open fora do clique seria bloqueado como pop-up.)
  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      window.location.href = whatsappUrl(answers);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown]);

  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  const pushEvent = (event: string, a: Answers) => {
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, faturamento: a.faturamento });
  };

  const whatsappUrl = (a: Answers) => {
    const instagram = a.instagram.trim().startsWith("@") ? a.instagram.trim() : `@${a.instagram.trim()}`;
    const text = [
      "Olá! Vim pela página de tráfego pago e quero alavancar meu faturamento.",
      "",
      `*Nome:* ${a.nome}`,
      `*WhatsApp:* ${a.telefone}`,
      `*Instagram:* ${instagram}`,
      `*Sobre a empresa:* ${a.sobre}`,
      `*Faturamento:* ${a.faturamento}`,
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  // Salva as respostas no n8n (via /api/lead). keepalive garante o envio mesmo se a pessoa sair da página.
  const sendLead = (status: "qualificado" | "desqualificado" | "incompleto", a: Answers, etapa: string) => {
    if (!leadIdRef.current) {
      leadIdRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...a, status, etapa, leadId: leadIdRef.current }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) console.error("Falha ao salvar lead: status", res.status);
      })
      .catch((err) => console.error("Falha ao salvar lead", err));
  };

  const keeperRef = useRef<HTMLInputElement>(null);
  useVisibleViewport();
  // Antes da transição: segura o teclado aberto se a próxima pergunta também é de digitar
  const releaseFocus = (next?: number) =>
    handOffFocus(keeperRef.current, next !== undefined && questions[next]?.type !== "choice");

  const goTo = (next: number) => {
    releaseFocus(next);
    setDirection(next > index ? 1 : -1);
    setError(null);
    setIndex(next);
  };

  const advance = useCallback(
    (current: Answers) => {
      const q = questions[index];
      const problem = q.validate(current[q.key]);
      if (problem) {
        setError(problem);
        return;
      }

      // Até R$ 10 mil: segue normalmente (salva e vai para o WhatsApp), só não conta como conversão no Meta e no Google.
      if (q.key === "faturamento" && current.faturamento === MIN_REVENUE_OPTION) {
        pushEvent("lead_trafego_desqualificado", current);
        clarityEvent("form_trafego_desqualificado");
        sendLead("desqualificado", current, "final");
        setCountdown(REDIRECT_SECONDS);
        setScreen("disqualified");
        return;
      }

      if (index < questions.length - 1) {
        // A partir do WhatsApp já dá para contatar: salva como incompleto a cada passo, para quem abandonar no meio
        if (index >= TELEFONE_INDEX) sendLead("incompleto", current, questions[index + 1].key);
        releaseFocus(index + 1);
        setDirection(1);
        setError(null);
        setIndex(index + 1);
        return;
      }

      pushEvent("lead_trafego", current);
      clarityEvent("form_trafego_qualificado");
      trackPixelCustom("LeadTrafegoQualificado", { faturamento: current.faturamento });
      sendLead("qualificado", current, "final");
      setCountdown(REDIRECT_SECONDS);
      setScreen("done");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index],
  );

  const setValue = (key: Key, type: Question["type"], v: string) => {
    setError(null);
    setAnswers((a) => ({ ...a, [key]: type === "tel" ? formatPhone(v) : v }));
  };

  const choose = (option: string) => {
    if (choosingRef.current) return;
    choosingRef.current = true;
    const next = { ...answers, [question.key]: option };
    setAnswers(next);
    setError(null);
    setTimeout(() => advance(next), 320);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !(question.type === "textarea" && e.shiftKey)) {
      e.preventDefault();
      e.stopPropagation();
      advance(answers);
    }
  };

  // Atalhos de teclado para perguntas de múltipla escolha (A, B, C...)
  useEffect(() => {
    if (screen !== "questions" || question.type !== "choice") return;
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const i = LETTERS.indexOf(e.key.toUpperCase());
      if (i >= 0 && question.options && i < question.options.length) {
        choose(question.options[i]);
      } else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
        // Com o foco num botão, o próprio clique nativo já trata o Enter
        advance(answers);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, index, answers]);

  const slide = {
    initial: (d: number) => ({ opacity: 0, y: d > 0 ? 60 : -60 }),
    animate: { opacity: 1, y: 0 },
    exit: (d: number) => ({ opacity: 0, y: d > 0 ? -60 : 60 }),
  };

  return (
    <main className="rf">
      <KeyboardKeeper inputRef={keeperRef} />
      <div className="rf__progress" aria-hidden="true">
        <motion.span animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
      </div>

      <header className="rf__header">
        <Link href="/trafego-pago" aria-label="Voltar para a página de tráfego pago">
          <Image src="/svg/logo.svg" alt="Espindola Studio" width={110} height={40} unoptimized />
        </Link>
      </header>

      <div className="rf__stage">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          {screen === "welcome" && (
            <motion.section
              key="welcome"
              className="rf__screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="rf__title rf__title--big">
                Chegou a hora de alavancar o faturamento da sua empresa com <em>anúncios online!</em>
              </h1>
              <p className="rf__description">
                Responda algumas perguntas rápidas para eu entender o momento do seu negócio.
              </p>
              <div className="rf__actions">
                <button type="button" className="rf__ok" onClick={() => setScreen("questions")}>
                  Começar
                </button>
                <span className="rf__hint">
                  pressione <strong>Enter ↵</strong>
                </span>
              </div>
              <p className="rf__time">
                <ClockIcon /> Leva menos de 1 minuto
              </p>
              <WelcomeEnter onEnter={() => setScreen("questions")} />
            </motion.section>
          )}

          {screen === "questions" && (
            <motion.section
              key={`q-${index}`}
              className="rf__screen"
              custom={direction}
              variants={slide}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={focusInput}
            >
              <div className="rf__question">
                <span className="rf__number">
                  {index + 1}
                  <ArrowRightIcon />
                </span>
                <div className="rf__body">
                  <h2 className="rf__title">
                    {question.title(answers)}
                    <span className="rf__required">*</span>
                  </h2>
                  {question.description && <p className="rf__description">{question.description}</p>}

                  {question.type === "choice" && question.options ? (
                    <div className="rf__choices" role="radiogroup">
                      {question.options.map((option, i) => (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={value === option}
                          className={`rf__choice ${value === option ? "is-selected" : ""}`}
                          onClick={() => choose(option)}
                        >
                          <span className="rf__key">{LETTERS[i]}</span>
                          <span>{option}</span>
                          {value === option && <CheckIcon />}
                        </button>
                      ))}
                    </div>
                  ) : question.type === "textarea" ? (
                    <textarea
                      ref={(el) => {
                        inputRef.current = el;
                      }}
                      data-clarity-mask="true"
                      className="rf__input rf__input--area"
                      rows={3}
                      value={value}
                      placeholder={question.placeholder}
                      onChange={(e) => setValue(question.key, question.type, e.target.value)}
                      onKeyDown={onKeyDown}
                    />
                  ) : (
                    <input
                      ref={(el) => {
                        inputRef.current = el;
                      }}
                      data-clarity-mask="true"
                      className="rf__input"
                      type={question.type}
                      inputMode={question.type === "tel" ? "tel" : "text"}
                      autoComplete={
                        question.key === "nome" ? "name" : question.key === "telefone" ? "tel" : "off"
                      }
                      value={value}
                      placeholder={question.placeholder}
                      onChange={(e) => setValue(question.key, question.type, e.target.value)}
                      onKeyDown={onKeyDown}
                    />
                  )}

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        className="rf__error"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        role="alert"
                      >
                        <AlertIcon /> {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {question.type !== "choice" && (
                    <div className="rf__actions">
                      <button type="button" className="rf__ok" onClick={() => advance(answers)}>
                        {index === questions.length - 1 ? "Enviar" : "OK"}
                        <CheckIcon />
                      </button>
                      <span className="rf__hint">
                        {question.type === "textarea" ? (
                          <>
                            <strong>Shift + Enter ↵</strong> para nova linha
                          </>
                        ) : (
                          <>
                            pressione <strong>Enter ↵</strong>
                          </>
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.section>
          )}

          {screen === "disqualified" && (
            <motion.section
              key="disqualified"
              className="rf__screen rf__screen--center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="rf__done-icon">
                <CheckIcon />
              </div>
              <h2 className="rf__title rf__title--big">
                Muito bem, <em>{firstName(answers)}!</em>
              </h2>
              <p className="rf__description">
                Obrigado por responder. Recebi suas informações e vou te chamar no WhatsApp para conversarmos sobre o seu
                negócio.
              </p>
              <p className="rf__description rf__description--small" aria-live="polite">
                {countdown ? `Abrindo o WhatsApp em ${countdown}...` : "Se o WhatsApp não abriu, clique abaixo:"}
              </p>
              <div className="rf__actions rf__actions--center">
                <a href={whatsappUrl(answers)} className="rf__ok" onClick={() => setCountdown(null)}>
                  Enviar pelo WhatsApp
                </a>
              </div>
            </motion.section>
          )}

          {screen === "done" && (
            <motion.section
              key="done"
              className="rf__screen rf__screen--center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="rf__done-icon">
                <CheckIcon />
              </div>
              <h2 className="rf__title rf__title--big">
                Obrigado por participar, <em>{firstName(answers)}!</em>
              </h2>
              <p className="rf__description">
                Recebi suas informações. Vou analisar o seu negócio e te chamar no WhatsApp para mostrar o plano de
                anúncios ideal para a sua empresa.
              </p>
              <p className="rf__description rf__description--small" aria-live="polite">
                {countdown ? `Abrindo o WhatsApp em ${countdown}...` : "Se o WhatsApp não abriu, clique abaixo:"}
              </p>
              <div className="rf__actions rf__actions--center">
                <a href={whatsappUrl(answers)} className="rf__ok" onClick={() => setCountdown(null)}>
                  Enviar pelo WhatsApp
                </a>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {screen === "questions" && (
        <nav className="rf__nav" aria-label="Navegar entre perguntas">
          <button type="button" onClick={() => index > 0 && goTo(index - 1)} disabled={index === 0} aria-label="Pergunta anterior">
            <ChevronIcon up />
          </button>
          <button type="button" onClick={() => advance(answers)} aria-label="Próxima pergunta">
            <ChevronIcon />
          </button>
        </nav>
      )}
    </main>
  );
}

