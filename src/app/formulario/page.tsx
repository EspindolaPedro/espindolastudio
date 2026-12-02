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
  WelcomeEnter,
  formatPhone,
  pushDataLayer,
} from "../_components/form/shared";
import { clarityEvent, claritySet, clarityUpgrade } from "../_lib/clarity";
import { trackPixelCustom } from "../_lib/pixel";

const WHATSAPP_NUMBER = "5567991593756";
const DAILY_BUDGET = "R$ 20 a R$ 30";
const MIN_MANAGEMENT_FEE = "R$ 597";
// Faixa de faturamento que não atendemos no tráfego pago
const MIN_REVENUE_OPTION = "Até R$ 10 mil";

type Answers = {
  nome: string;
  telefone: string;
  instagram: string;
  faturamento: string;
  sobre: string;
  verba: string;
  maoDeObra: string;
  email: string;
};

type Key = keyof Answers;

type Question = {
  key: Key;
  type: "text" | "tel" | "email" | "textarea" | "choice";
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
    key: "faturamento",
    type: "choice",
    title: () => "Qual é o faturamento mensal da sua empresa hoje?",
    options: ["Até R$ 10 mil", "De R$ 10 a 30 mil", "De R$ 30 a 100 mil", "Acima de R$ 100 mil"],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
  {
    key: "sobre",
    type: "textarea",
    title: () => "Fale um pouco sobre o seu negócio.",
    description: "Qual o seu segmento, seus pontos fortes e seus pontos fracos?",
    placeholder: "Ex.: Tenho uma loja de roupas femininas. Ponto forte: atendimento. Ponto fraco: poucos clientes novos...",
    validate: (v) => (v.trim().length >= 10 ? null : "Conte um pouco mais (mínimo de 10 caracteres)."),
  },
  {
    key: "verba",
    type: "choice",
    title: () => (
      <>
        Para ter resultado, é preciso investir <em>entre R$ 20 e R$ 30 por dia</em> em anúncios. Você
        consegue?
      </>
    ),
    description:
      "Na prática: R$ 20 por dia dá cerca de R$ 600 por mês, e R$ 30 por dia, cerca de R$ 900 por mês. Esse valor é pago direto para o Meta ou Google, não para mim.",
    options: ["Sim, consigo investir", "Não, ainda não consigo"],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
  {
    key: "maoDeObra",
    type: "choice",
    title: () => (
      <>
        Os planos de gestão de tráfego começam a partir de <em>{MIN_MANAGEMENT_FEE} por mês</em>. Está dentro do seu
        orçamento?
      </>
    ),
    options: ["Sim, está dentro", "Não, está fora do orçamento"],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
  {
    key: "email",
    type: "email",
    title: (a) => (
      <>
        Última pergunta, <em>{firstName(a)}</em>! Qual o seu melhor e-mail?
      </>
    ),
    placeholder: "voce@empresa.com.br",
    validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : "Informe um e-mail válido."),
  },
];

const emptyAnswers: Answers = {
  nome: "",
  telefone: "",
  instagram: "",
  faturamento: "",
  sobre: "",
  verba: "",
  maoDeObra: "",
  email: "",
};


type Screen = "welcome" | "questions" | "disqualified" | "done";

// Progresso guardado no navegador enquanto a pessoa preenche (expira em 7 dias)
const PROGRESS_KEY = "espindola-form-progress-v1";
const PROGRESS_TTL = 7 * 24 * 60 * 60 * 1000;
const TELEFONE_INDEX = questions.findIndex((q) => q.key === "telefone");
type SavedProgress = { screen: Screen; index: number; answers: Answers; leadId: string; savedAt: number };

export default function FormularioTrafegoPage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [error, setError] = useState<string | null>(null);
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
      if (screen === "done") {
        localStorage.removeItem(PROGRESS_KEY);
      } else if (screen !== "welcome") {
        const data: SavedProgress = { screen, index, answers, leadId: leadIdRef.current, savedAt: Date.now() };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
      }
    } catch {
      // ignora
    }
  }, [screen, index, answers]);

  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  const pushEvent = (event: string) => {
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, faturamento: answers.faturamento });
  };

  const whatsappUrl = (a: Answers) => {
    const instagram = a.instagram.trim().startsWith("@") ? a.instagram.trim() : `@${a.instagram.trim()}`;
    const text = [
      "Olá! Vim pela página de tráfego pago e quero alavancar meu faturamento.",
      "",
      `*Nome:* ${a.nome}`,
      `*WhatsApp:* ${a.telefone}`,
      `*Instagram:* ${instagram}`,
      `*E-mail:* ${a.email}`,
      `*Faturamento:* ${a.faturamento}`,
      `*Sobre o negócio:* ${a.sobre}`,
      `*Verba de ${DAILY_BUDGET}/dia (cerca de R$ 600 a R$ 900/mês):* ${a.verba}`,
      `*Gestão a partir de ${MIN_MANAGEMENT_FEE}/mês:* ${a.maoDeObra}`,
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

  // Tira o foco do campo atual antes da transição, para nada digitado cair na pergunta que está saindo
  const releaseFocus = () => (document.activeElement as HTMLElement | null)?.blur();

  const goTo = (next: number) => {
    releaseFocus();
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

      // Só seguem empresas que faturam acima de R$ 10 mil e topam a verba e a gestão. Os demais ficam salvos como desqualificados.
      const belowRevenue = q.key === "faturamento" && current.faturamento === MIN_REVENUE_OPTION;
      if (belowRevenue || ((q.key === "verba" || q.key === "maoDeObra") && current[q.key].startsWith("Não"))) {
        pushEvent("lead_trafego_desqualificado");
        clarityEvent("form_trafego_desqualificado");
        sendLead("desqualificado", current, q.key);
        setScreen("disqualified");
        return;
      }

      if (index < questions.length - 1) {
        // A partir do WhatsApp já dá para contatar: salva como incompleto a cada passo, para quem abandonar no meio
        if (index >= TELEFONE_INDEX) sendLead("incompleto", current, questions[index + 1].key);
        releaseFocus();
        setDirection(1);
        setError(null);
        setIndex(index + 1);
        return;
      }

      pushEvent("lead_trafego");
      clarityEvent("form_trafego_qualificado");
      trackPixelCustom("LeadTrafegoQualificado", { faturamento: current.faturamento });
      sendLead("qualificado", current, "final");
      window.open(whatsappUrl(current), "_blank", "noopener,noreferrer");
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

  // Volta para a pergunta em que a pessoa respondeu "Não", mantendo tudo o que já foi preenchido
  const tryAgain = () => {
    setAnswers((a) => ({ ...a, [questions[index].key]: "" }));
    setError(null);
    setDirection(-1);
    setScreen("questions");
  };

  const slide = {
    initial: (d: number) => ({ opacity: 0, y: d > 0 ? 60 : -60 }),
    animate: { opacity: 1, y: 0 },
    exit: (d: number) => ({ opacity: 0, y: d > 0 ? -60 : 60 }),
  };

  return (
    <main className="rf">
      <div className="rf__progress" aria-hidden="true">
        <motion.span animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
      </div>

      <header className="rf__header">
        <Link href="/trafego-pago" aria-label="Voltar para a página de tráfego pago">
          <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={110} height={27} />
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
                <ClockIcon /> Leva menos de 2 minutos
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
                      autoFocus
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
                      autoFocus
                      inputMode={question.type === "tel" ? "tel" : question.type === "email" ? "email" : "text"}
                      autoComplete={
                        question.key === "nome" ? "name" : question.key === "telefone" ? "tel" : question.key === "email" ? "email" : "off"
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
              <h2 className="rf__title rf__title--big">
                Obrigado pela <em>sinceridade!</em>
              </h2>
              {question.key === "faturamento" ? (
                <p className="rf__description">
                  Hoje a nossa gestão de tráfego atende empresas que já faturam acima de R$ 10 mil por mês. É a partir
                  daí que os anúncios conseguem escalar com segurança e dar o retorno que o seu negócio merece.
                </p>
              ) : (
                <p className="rf__description">
                  Hoje o tráfego pago ainda não cabe no seu momento, e está tudo bem. Preferimos ser transparentes: com
                  uma verba abaixo do mínimo, as campanhas não ganham força para trazer o resultado que o seu negócio
                  merece.
                </p>
              )}
              <p className="rf__description">
                Quando chegar a hora, é só voltar aqui. Enquanto isso, um site profissional ajuda a sua empresa a ser
                encontrada, passar confiança e já deixa tudo pronto para os anúncios.
              </p>
              <div className="rf__actions rf__actions--center">
                <Link href="/" className="rf__ok">
                  Conhecer os sites
                </Link>
                <button type="button" className="rf__ghost" onClick={tryAgain}>
                  Tentar novamente
                </button>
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
                Obrigado, <em>{firstName(answers)}!</em>
              </h2>
              <p className="rf__description">
                Recebi suas informações. Vou analisar o seu negócio e te chamar no WhatsApp para mostrar o plano de
                anúncios ideal para a sua empresa.
              </p>
              <p className="rf__description rf__description--small">Se o WhatsApp não abriu automaticamente, clique abaixo:</p>
              <div className="rf__actions rf__actions--center">
                <a href={whatsappUrl(answers)} target="_blank" rel="noopener noreferrer" className="rf__ok">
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

