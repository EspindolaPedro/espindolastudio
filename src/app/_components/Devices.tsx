"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./devices.css";

/** Capturas reais dos sites: dobra inicial (leve) e página inteira (entra depois, rolando). */
export const SITES = {
  trancas: { name: "Estúdio DNA Afro", url: "estudio-dna-afro.pages.dev", desktop: 12368, mobile: 14378, seconds: 60 },
  academia: { name: "Power Fitness", url: "power-fitness-academia.pages.dev", desktop: 5000, mobile: 6000, seconds: 30 },
  solar: { name: "Apollum Energia Solar", url: "apollum-energia-solar.pages.dev", desktop: 5000, mobile: 6000, seconds: 30 },
} as const;

export type SiteSlug = keyof typeof SITES;

type ScreenProps = {
  slug: SiteSlug;
  device: "desktop" | "mobile";
  sizes: string;
  priority?: boolean;
  scroll?: boolean;
};

/**
 * Tela do aparelho. A página inteira só é baixada quando a tela está à vista e a
 * pessoa já mexeu na página; com movimento reduzido ou aparelho fraco fica só a dobra.
 */
function Screen({ slug, device, sizes, priority, scroll = true }: ScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const site = SITES[slug];
  const desktop = device === "desktop";

  useEffect(() => {
    const el = ref.current;
    if (!el || !scroll) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // no celular, a captura grande de computador pesa demais: só a tela do celular rola
    if (desktop && matchMedia("(max-width: 700px)").matches) return;
    let idle: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
    const stop = () => events.forEach((name) => removeEventListener(name, go));
    // só baixa depois do primeiro sinal de gente usando a página
    function go() {
      stop();
      if (visible) idle ??= setTimeout(() => setFull(true), 200);
    }
    const io = new IntersectionObserver(([e]) => {
      el.toggleAttribute("data-seen", e.isIntersecting);
      visible = e.isIntersecting && el.offsetWidth > 0 && document.documentElement.dataset.fx !== "baixo";
      if (visible) events.forEach((name) => addEventListener(name, go, { passive: true }));
      else stop();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(idle);
    };
  }, [desktop, scroll]);

  return (
    <div ref={ref} className={`screen screen--${device}`} style={{ "--t": `${site.seconds}s` } as CSSProperties}>
      <Image
        src={`/portfolio/${slug}-${desktop ? "d-960" : "m-390"}.webp`}
        alt={`Site ${site.name} no ${desktop ? "computador" : "celular"}`}
        width={desktop ? 960 : 390}
        height={desktop ? 600 : 844}
        sizes={sizes}
        priority={priority}
      />
      {full && (
        <Image
          className="screen__full"
          src={`/portfolio/${slug}-${desktop ? "dfull-1200" : "mfull-390"}.webp`}
          alt=""
          aria-hidden="true"
          width={desktop ? 1200 : 390}
          height={desktop ? site.desktop : site.mobile}
          sizes={sizes}
          loading="eager"
          onLoad={(e) => e.currentTarget.setAttribute("data-ready", "")}
        />
      )}
    </div>
  );
}

export function Notebook({ className = "", ...p }: Omit<ScreenProps, "device"> & { className?: string }) {
  return (
    <div className={`notebook ${className}`}>
      <div className="notebook__lid">
        <Screen {...p} device="desktop" />
      </div>
      <div className="notebook__base" aria-hidden="true" />
    </div>
  );
}

export function Phone({ className = "", ...p }: Omit<ScreenProps, "device"> & { className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <Screen {...p} device="mobile" />
    </div>
  );
}
