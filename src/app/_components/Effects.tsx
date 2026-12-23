"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Um único componente cuida dos efeitos ligados à rolagem do site inteiro:
 * entradas ([data-reveal]), contadores ([data-count]), linhas e frases que se
 * preenchem ([data-progress]), loops que só rodam na tela ([data-watch], .ring),
 * barra de progresso e rolagem suave no desktop.
 * O HTML do servidor sai completo e visível: nada depende do JS para aparecer.
 */
export function Effects() {
  const pathname = usePathname();

  // nível de efeitos pelo aparelho: <html data-fx="alto|medio|baixo">
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.fx) return;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    let level = "alto";
    if ((nav.deviceMemory ?? 8) <= 4 || nav.hardwareConcurrency <= 4) level = "medio";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) level = "baixo";
    if ((nav.deviceMemory ?? 8) <= 2) level = "baixo";
    root.dataset.fx = level;
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-seen", e.isIntersecting);
    });
    document.querySelectorAll(".ring, [data-watch]").forEach((el) => watch.observe(el));
    cleanups.push(() => watch.disconnect());

    if (!reduced) {
      const format = (el: HTMLElement, value: number) => {
        const decimals = Number(el.dataset.decimals ?? 0);
        el.textContent =
          (el.dataset.prefix ?? "") +
          value.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
          (el.dataset.suffix ?? "");
      };
      const frames: number[] = [];
      // a primeira resposta do observer diz o que já está na tela, sem forçar cálculo de layout
      const seenOnce = new WeakSet<Element>();
      const enter = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const el = e.target as HTMLElement;
            const first = !seenOnce.has(el);
            seenOnce.add(el);
            if (!e.isIntersecting) {
              if (first) {
                if (el.dataset.count !== undefined) format(el, 0);
                else el.dataset.state = "wait";
              }
              continue;
            }
            enter.unobserve(el);
            const waiting = el.dataset.state === "wait";
            el.removeAttribute("data-state");
            // na primeira resposta já está visível: fica como veio do servidor
            if (el.dataset.count === undefined || (first && !waiting)) continue;
            const target = Number(el.dataset.count);
            let start = 0;
            const step = (t: number) => {
              start ||= t;
              const p = Math.min((t - start) / 1500, 1);
              format(el, target * (1 - (1 - p) ** 3));
              if (p < 1) frames.push(requestAnimationFrame(step));
            };
            frames.push(requestAnimationFrame(step));
          }
        },
        { rootMargin: "0px 0px -6% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach((el) => enter.observe(el));
      cleanups.push(() => {
        enter.disconnect();
        frames.forEach(cancelAnimationFrame);
      });
    }

    // barra de progresso, linhas do processo e frases palavra por palavra
    const bar = document.querySelector<HTMLElement>(".progress");
    const lines = reduced ? [] : [...document.querySelectorAll<HTMLElement>("[data-progress]")];
    let frame = 0;
    // só mede as linhas que estão por perto
    const near = new Set<Element>();
    const closeBy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) near.add(e.target);
          else near.delete(e.target);
        }
        schedule();
      },
      { rootMargin: "25% 0px" },
    );
    lines.forEach((el) => closeBy.observe(el));
    cleanups.push(() => closeBy.disconnect());
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      if (bar) {
        const max = document.documentElement.scrollHeight - vh;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      }
      const shown = lines.filter((el) => near.has(el));
      const rects = shown.map((el) => el.getBoundingClientRect());
      shown.forEach((el, i) => {
        const r = rects[i];
        const words = el.dataset.progress === "words";
        const p = words ? (vh * 0.86 - r.top) / (r.height + vh * 0.2) : (vh * 0.66 - r.top) / r.height;
        const value = Math.max(0, Math.min(1, p)).toFixed(3);
        if (el.style.getPropertyValue("--p") !== value) el.style.setProperty("--p", value);
      });
      document.querySelector(".site-header")?.toggleAttribute("data-solid", scrollY > 24);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    cleanups.push(() => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  // rolagem suave só com mouse
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let destroy = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      const lenis = new Lenis({ lerp: 0.12, autoRaf: true, anchors: { offset: -80 } });
      destroy = () => lenis.destroy();
    });
    return () => {
      alive = false;
      destroy();
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
