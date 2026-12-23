"use client";

import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import "../formulario/respondi.css";
import {
  AlertIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  KeyboardKeeper,
  LETTERS,
  WelcomeEnter,
  formatPhone,
  handOffFocus,
  newLeadId,
  postLead,
  pushDataLayer,
  useVisibleViewport,
} from "../_components/form/shared";
import { clarityEvent, claritySet, clarityUpgrade } from "../_lib/clarity";
import { trackPixelCustom } from "../_lib/pixel";

const WHATSAPP_NUMBER = "5567991593756";
const LP_PATH = "/loja-virtual";

type Answers = {
  nome: string;
  telefone: string;
  email: string;
  instagram: string;
  segmento: string;
  segmentoOutro: string;
  estagio: string;
  faturamento: string;
  interesse: string;
};

type Key = keyof Answers;

type Question = {
  key: Key;
  type: "text" | "tel" | "email" | "textarea" | "choice";
  title: (a: Answers) => React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  options?: string[];
  /** Opção que abre um campo para a pessoa digitar (ex.: "Outro") */
  otherOption?: string;
  /** Só mostra a pergunta quando a condição for verdadeira */
  when?: (a: Answers) => boolean;
  validate: (value: string, a: Answers) => string | null;
};

const OTHER = "Outro";
const HAS_PHYSICAL = "Tenho loja física e quero vender online";
const HAS_ONLINE = "Já tenho loja virtual e quero melhorar";
const SOCIAL_ONLY = "Vendo só pelo Instagram ou WhatsApp";
const STARTING = "Estou começando agora";
const START_TODAY = "Sim, quero começar hoje";

// Lead qualificado: já tem loja (física ou virtual) e quer começar o projeto agora
const isQualified = (a: Answers) => (a.estagio === HAS_PHYSICAL || a.estagio === HAS_ONLINE) && a.interesse === START_TODAY;

const firstName = (a: Answers) => a.nome.trim().split(" ")[0] || "";
const segmentOf = (a: Answers) => (a.segmento === OTHER ? a.segmentoOutro.trim() || OTHER : a.segmento);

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
    description: "É por lá que eu vou falar com você sobre a sua loja.",
    placeholder: "(67) 99999-9999",
    validate: (v) => (v.replace(/\D/g, "").length >= 10 ? null : "Informe um número com DDD."),
  },
  {
    key: "email",
    type: "email",
    title: () => "Qual é o seu melhor e-mail?",
    description: "Para eu te enviar a proposta e os materiais da loja.",
    placeholder: "voce@sualoja.com.br",
    validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : "Informe um e-mail válido."),
  },
  {
    key: "instagram",
    type: "text",
    title: () => "Qual é o @ do Instagram da sua loja?",
    description: "Se ainda não tiver, pode colocar o seu @ pessoal.",
    placeholder: "@sualoja",
    validate: (v) => (v.trim().replace("@", "").length > 1 ? null : "Informe o @ do Instagram."),
  },
  {
    key: "segmento",
    type: "choice",
    title: () => "Qual é o segmento da sua loja?",
    options: [
      "Moda e acessórios",
      "Beleza e cosméticos",
      "Alimentos e bebidas",
      "Casa e decoração",
      "Saúde e suplementos",
      "Pet",
      "Eletrônicos e informática",
      OTHER,
    ],
    otherOption: OTHER,
    validate: (v, a) => {
      if (!v) return "Escolha uma opção.";
      if (v === OTHER && a.segmentoOutro.trim().length < 2) return "Conte qual é o segmento da sua loja.";
      return null;
    },
  },
  {
    key: "estagio",
    type: "choice",
    title: () => "Em que momento a sua loja está hoje?",
    options: [HAS_PHYSICAL, HAS_ONLINE, SOCIAL_ONLY, STARTING],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
  {
    key: "faturamento",
    type: "choice",
    title: () => "Qual é o faturamento mensal da sua loja hoje?",
    description: "Somando todos os canais: loja física, Instagram, WhatsApp e internet.",
    options: ["Até R$ 10 mil", "De R$ 10 a 30 mil", "De R$ 30 a 100 mil", "Acima de R$ 100 mil"],
    when: (a) => a.estagio !== STARTING,
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
  {
    key: "interesse",
    type: "choice",
    title: (a) => (
      <>
        Última pergunta, <em>{firstName(a)}</em>! Você quer começar o projeto da sua loja hoje?
      </>
    ),
    description: "Sem pressão: se ainda não for a hora, eu guardo o seu contato e te chamo depois.",
    options: [START_TODAY, "Ainda não, estou pesquisando"],
    validate: (v) => (v ? null : "Escolha uma opção."),
  },
];

const visibleQuestions = (a: Answers) => questions.filter((q) => !q.when || q.when(a));

const emptyAnswers: Answers = {
  nome: "",
  telefone: "",
  email: "",
  instagram: "",
  segmento: "",
  segmentoOutro: "",
  estagio: "",
  faturamento: "",
  interesse: "",
};

type Screen = "welcome" | "questions" | "done" | "later";

// Progresso guardado no navegador enquanto a pessoa preenche (expira em 7 dias)
const PROGRESS_KEY = "espindola-ecommerce-progress-v2";
const PROGRESS_TTL = 7 * 24 * 60 * 60 * 1000;
type SavedProgress = { screen: Screen; index: number; answers: Answers; leadId: string; savedAt: number };

export default function FormularioEcommercePage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const otherRef = useRef<HTMLInputElement | null>(null);
  // Bloqueia cliques repetidos enquanto uma escolha está sendo processada
  const choosingRef = useRef(false);
  const leadIdRef = useRef<string>("");

  const list = visibleQuestions(answers);
  const question = list[Math.min(index, list.length - 1)];
  const value = answers[question.key];
  const otherOpen = Boolean(question.otherOption && value === question.otherOption);
  const progress =
    screen === "done" || screen === "later" ? 100 : screen === "welcome" ? 0 : ((index + 1) / (list.length + 1)) * 100;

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
      clarityEvent("form_ecommerce_aberto");
      clarityUpgrade("form_ecommerce");
      pushDataLayer({ event: "form_ecommerce_aberto" });
    }
    funnelStepRef.current = step;
    claritySet("form_ecommerce_etapa", step);
    pushDataLayer({ event: "form_ecommerce_etapa", etapa: step });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, index]);

  // Restaura o progresso salvo, para quem recarregar a página não perder o que já respondeu
  const restoredRef = useRef(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as SavedProgress;
        const restored = { ...emptyAnswers, ...saved.answers };
        const fresh = Date.now() - saved.savedAt < PROGRESS_TTL;
        if (fresh && saved.index >= 0 && saved.index < visibleQuestions(restored).length) {
          setAnswers(restored);
          setIndex(saved.index);
          setScreen("questions");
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

  // Salva o progresso a cada mudança e apaga quando o formulário termina
  useEffect(() => {
    if (!restoredRef.current) return;
    try {
      if (screen === "done" || screen === "later") {
        localStorage.removeItem(PROGRESS_KEY);
      } else if (screen === "questions") {
        const data: SavedProgress = { screen, index, answers, leadId: leadIdRef.current, savedAt: Date.now() };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
      }
    } catch {
      // ignora
    }
  }, [screen, index, answers]);

  const focusInput = () => (otherRef.current ?? inputRef.current)?.focus({ preventScroll: true });

  const summary = (a: Answers) => {
    const instagram = a.instagram.trim().startsWith("@") ? a.instagram.trim() : `@${a.instagram.trim()}`;
    return {
      instagram,
      segmento: segmentOf(a),
      faturamento: a.estagio === STARTING ? "Ainda não vende" : a.faturamento,
    };
  };

  const whatsappUrl = (a: Answers) => {
    const s = summary(a);
    const text = [
      "Olá! Vim pela página de loja virtual e quero começar o projeto da minha loja.",
      "",
      `*Nome:* ${a.nome}`,
      `*WhatsApp:* ${a.telefone}`,
      `*E-mail:* ${a.email.trim()}`,
      `*Instagram:* ${s.instagram}`,
      `*Segmento:* ${s.segmento}`,
      `*Momento:* ${a.estagio}`,
      `*Faturamento:* ${s.faturamento}`,
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  // Salva as respostas no n8n (via /api/lead). Quem quer começar hoje e quem ainda está pesquisando: os dois ficam salvos.
  const sendLead = (status: "qualificado" | "futuro" | "incompleto", a: Answers, etapa = "final") => {
    if (!leadIdRef.current) leadIdRef.current = newLeadId();
    const s = summary(a);
    postLead({
      formulario: "ecommerce",
      status,
      etapa,
      leadId: leadIdRef.current,
      nome: a.nome,
      telefone: a.telefone,
      email: a.email.trim(),
      instagram: s.instagram,
      segmento: s.segmento,
      estagio: a.estagio,
      faturamento: s.faturamento,
      interesse: a.interesse,
      // Resumo legível para o aviso do WhatsApp e a planilha, que já usam o campo "sobre"
      sobre: `E-commerce · ${s.segmento} · ${a.estagio} · ${a.interesse}`,
    });
  };

  const keeperRef = useRef<HTMLInputElement>(null);
  useVisibleViewport();
  // Antes da transição: segura o teclado aberto se a próxima pergunta também é de digitar
  const releaseFocus = (nextQuestion?: Question) =>
    handOffFocus(keeperRef.current, Boolean(nextQuestion && nextQuestion.type !== "choice"));

  const goTo = (next: number) => {
    releaseFocus(list[next]);
    setDirection(next > index ? 1 : -1);
    setError(null);
    setIndex(next);
  };

  const advance = useCallback(
    (current: Answers) => {
      const currentList = visibleQuestions(current);
      const q = currentList[index];
      const problem = q.validate(current[q.key], current);
      if (problem) {
        setError(problem);
        choosingRef.current = false;
        if (q.otherOption && current[q.key] === q.otherOption) otherRef.current?.focus();
        return;
      }

      if (index < currentList.length - 1) {
        // A partir do WhatsApp já dá para contatar: salva como incompleto a cada passo, para quem abandonar no meio
        if (currentList.findIndex((x) => x.key === "telefone") <= index) {
          sendLead("incompleto", current, currentList[index + 1].key);
        }
        releaseFocus(currentList[index + 1]);
        setDirection(1);
        setError(null);
        setIndex(index + 1);
        return;
      }

      if (isQualified(current)) {
        // Só este evento conta como conversão nos anúncios: quem já tem loja e quer começar hoje
        const s = summary(current);
        clarityEvent("form_ecommerce_qualificado");
        pushDataLayer({ event: "lead_ecommerce", segmento: s.segmento, faturamento: s.faturamento });
        trackPixelCustom("LeadEcommerceQualificado", { segmento: s.segmento, faturamento: s.faturamento });
        sendLead("qualificado", current);
        window.open(whatsappUrl(current), "_blank", "noopener,noreferrer");
        setScreen("done");
      } else {
        clarityEvent("form_ecommerce_futuro");
        pushDataLayer({ event: "lead_ecommerce_futuro", segmento: segmentOf(current) });
        sendLead("futuro", current);
        setScreen("later");
      }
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
    const next = { ...answers, [question.key]: option };
    setAnswers(next);
    setError(null);
    // "Outro" abre o campo para digitar e espera o OK
    if (question.otherOption && option === question.otherOption) {
      setTimeout(() => {
        otherRef.current?.focus({ preventScroll: true });
        // No celular o campo fica abaixo das opções: rola até ele
        otherRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 60);
      return;
    }
    choosingRef.current = true;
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

  const isLast = index === list.length - 1;

  return (
    <main className="rf">
      <KeyboardKeeper inputRef={keeperRef} />
      <div className="rf__progress" aria-hidden="true">
        <motion.span animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
      </div>

      <header className="rf__header">
        <Link href={LP_PATH} aria-label="Voltar para a página de loja virtual">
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
                Vamos tirar a sua <em>loja virtual</em> do papel?
              </h1>
              <p className="rf__description">
                Responda algumas perguntas rápidas para eu entender o momento da sua loja e indicar o melhor caminho.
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
              key={`q-${question.key}`}
              className="rf__screen"
              custom={direction}
              variants={slide}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => question.type !== "choice" && focusInput()}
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
                    <>
                      <div className={`rf__choices ${question.options.length > 5 ? "rf__choices--grid" : ""}`} role="radiogroup">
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

                      {otherOpen && (
                        <motion.div
                          className="rf__other"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <input
                            ref={otherRef}
                            data-clarity-mask="true"
                      className="rf__input"
                            type="text"
                            aria-label="Qual é o segmento da sua loja?"
                            value={answers.segmentoOutro}
                            placeholder="Digite o segmento da sua loja..."
                            onChange={(e) => setValue("segmentoOutro", "text", e.target.value)}
                            onKeyDown={onKeyDown}
                          />
                          <div className="rf__actions">
                            <button type="button" className="rf__ok" onClick={() => advance(answers)}>
                              OK
                              <CheckIcon />
                            </button>
                            <span className="rf__hint">
                              pressione <strong>Enter ↵</strong>
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </>
                  ) : (
                    <input
                      ref={(el) => {
                        inputRef.current = el;
                      }}
                      data-clarity-mask="true"
                      className="rf__input"
                      type={question.type === "tel" || question.type === "email" ? question.type : "text"}
                      inputMode={question.type === "tel" || question.type === "email" ? question.type : "text"}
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
                        {isLast ? "Enviar" : "OK"}
                        <CheckIcon />
                      </button>
                      <span className="rf__hint">
                        pressione <strong>Enter ↵</strong>
                      </span>
                    </div>
                  )}
                </div>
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
                Bora começar, <em>{firstName(answers)}!</em>
              </h2>
              <p className="rf__description">
                Recebi suas informações. Me chama no WhatsApp com o resumo que eu já preparei: vamos conversar sobre a
                plataforma ideal e os próximos passos da sua loja ainda hoje.
              </p>
              <p className="rf__description rf__description--small">Se o WhatsApp não abriu automaticamente, clique abaixo:</p>
              <div className="rf__actions rf__actions--center">
                <a href={whatsappUrl(answers)} target="_blank" rel="noopener noreferrer" className="rf__ok">
                  Enviar pelo WhatsApp
                </a>
              </div>
            </motion.section>
          )}

          {screen === "later" && (
            <motion.section
              key="later"
              className="rf__screen rf__screen--center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="rf__done-icon">
                <CheckIcon />
              </div>
              <h2 className="rf__title rf__title--big">
                Contato salvo, <em>{firstName(answers)}!</em>
              </h2>
              <p className="rf__description">
                Obrigado pelas respostas. Guardei o seu contato e vou analisar o momento da sua loja. Quando fizer
                sentido, te chamo no WhatsApp para conversar, sem compromisso.
              </p>
              <p className="rf__description">
                Enquanto isso, veja as lojas que já criamos e os resultados que elas tiveram com anúncios.
              </p>
              <div className="rf__actions rf__actions--center">
                <Link href={`${LP_PATH}#projetos`} className="rf__ok">
                  Ver lojas e resultados
                </Link>
                <a
                  href="https://www.instagram.com/eupedroespindola/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rf__ghost"
                >
                  Seguir no Instagram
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
