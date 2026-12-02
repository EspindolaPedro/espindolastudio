/**
 * Microsoft Clarity (projeto zmubsbicpo): gravações de sessão e mapas de calor.
 * O script é carregado em app/layout.tsx. Aqui ficam só os atalhos para marcar eventos e etiquetas,
 * que viram filtros no painel do Clarity (ex.: "quem abriu o formulário" e "em que pergunta parou").
 */
export const CLARITY_ID = "zmubsbicpo";

type Clarity = (...args: unknown[]) => void;

function clarity(...args: unknown[]) {
  if (typeof window === "undefined") return;
  (window as unknown as { clarity?: Clarity }).clarity?.(...args);
}

/** Evento personalizado: aparece em Filtros > Eventos personalizados. */
export function clarityEvent(name: string) {
  clarity("event", name);
}

/** Etiqueta da sessão: aparece em Filtros > Etiquetas personalizadas. */
export function claritySet(key: string, value: string) {
  clarity("set", key, value);
}

/** Garante que a sessão seja gravada por completo (o Clarity pode amostrar sessões longas). */
export function clarityUpgrade(reason: string) {
  clarity("upgrade", reason);
}
