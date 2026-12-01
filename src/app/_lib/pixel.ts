/**
 * Pixel do Meta (1147731324246608). O código base já é carregado pelo Google Tag Manager (GTM-5K722LJ4),
 * por isso aqui só disparamos eventos. Não instale o Pixel de novo no código: o Meta acusa "Duplicate Pixel ID".
 */
type Fbq = (...args: unknown[]) => void;

/** Evento personalizado (ex.: LeadEcommerceQualificado). Não faz nada se o Pixel não carregou. */
export function trackPixelCustom(event: string, data?: Record<string, string>) {
  if (typeof window === "undefined") return;
  (window as unknown as { fbq?: Fbq }).fbq?.("trackCustom", event, data);
}
