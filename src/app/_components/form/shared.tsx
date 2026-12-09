"use client";

import { useEffect } from "react";

/** Peças comuns aos formulários de uma pergunta por vez (/formulario e /formulario-ecommerce). */

export const LETTERS = "ABCDEFGH";

export function WelcomeEnter({ onEnter }: { onEnter: () => void }) {
  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Enter") onEnter();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onEnter]);
  return null;
}

/**
 * Prende o formulário na área visível da tela (acima do teclado do celular).
 * Sem isso, ao abrir o teclado o navegador empurra a página para cima e a pergunta sai do centro.
 */
export function useVisibleViewport() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty("--rf-vh", `${vv.height}px`);
      root.style.setProperty("--rf-top", `${vv.offsetTop}px`);
      // Teclado aberto: a área visível encolhe bastante em relação à janela
      root.toggleAttribute("data-rf-keyboard", window.innerHeight - vv.height > 120);
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      root.style.removeProperty("--rf-vh");
      root.style.removeProperty("--rf-top");
      root.removeAttribute("data-rf-keyboard");
    };
  }, []);
}

/**
 * Campo invisível que segura o foco (e o teclado do celular aberto) enquanto uma pergunta de texto
 * troca pela próxima. Sem ele o teclado fecha e abre de novo a cada pergunta, e a tela pula.
 */
export function KeyboardKeeper({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <input
      ref={inputRef}
      className="rf__keeper"
      aria-hidden="true"
      tabIndex={-1}
      autoComplete="off"
      onFocus={(e) => (e.currentTarget.value = "")}
    />
  );
}

/**
 * Tira o foco do campo atual antes da transição, para nada digitado cair na pergunta que está saindo.
 * Se a próxima pergunta também é de digitar, passa o foco para o KeyboardKeeper e o teclado continua aberto.
 */
export function handOffFocus(keeper: HTMLInputElement | null, nextIsTyping: boolean) {
  const active = document.activeElement as HTMLElement | null;
  const typing = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement;
  if (nextIsTyping && typing && keeper) {
    keeper.focus({ preventScroll: true });
    return;
  }
  active?.blur();
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/** Gera o identificador da sessão, usado pelo n8n para juntar envios da mesma pessoa */
export function newLeadId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Envia o lead para /api/lead. keepalive garante o envio mesmo se a pessoa sair da página. */
export function postLead(payload: Record<string, string>) {
  fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  })
    .then((res) => {
      if (!res.ok) console.error("Falha ao salvar lead: status", res.status);
    })
    .catch((err) => console.error("Falha ao salvar lead", err));
}

export function pushDataLayer(data: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CheckIcon() {
  return (
    <svg {...iconProps} strokeWidth={2.6} className="rf__icon">
      <path d="m5 12.5 4.2 4.2L19 7.4" />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg {...iconProps} strokeWidth={2.4} className="rf__icon">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronIcon({ up = false }: { up?: boolean }) {
  return (
    <svg {...iconProps} strokeWidth={2.4} className="rf__icon">
      <path d={up ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg {...iconProps} strokeWidth={2.2} className="rf__icon">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16v.5" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg {...iconProps} strokeWidth={2} className="rf__icon">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
