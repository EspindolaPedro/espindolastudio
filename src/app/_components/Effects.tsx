"use client";

import { dragMarquees } from "./dragMarquee";
import { usePathname, useRouter } from "next/navigation";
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
  const router = useRouter();

  // troca de página: deixa o navegador pintar o toque antes de montar a próxima (INP).
  // Sem isso, a montagem inteira da página entra no tempo de resposta do clique.
  useEffect(() => {
    const go = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target || a.hasAttribute("download")) return;
      if (a.origin !== location.origin || a.pathname === location.pathname) return;
      // arquivos e rotas de API seguem o caminho normal do navegador
      if (a.pathname.startsWith("/api/") || /\.\w+$/.test(a.pathname)) return;
      e.preventDefault();
      // o link apaga um pouco: resposta visível já no primeiro quadro
      a.dataset.going = "";
      setTimeout(() => delete a.dataset.going, 2000);
      requestAnimationFrame(() => setTimeout(() => router.push(a.pathname + a.search + a.hash)));
    };
    // na captura: o <Link> vê o defaultPrevented e não navega por conta própria
    document.addEventListener("click", go, true);
    return () => document.removeEventListener("click", go, true);
  }, [router]);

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
              if (first) el.dataset.state = "wait";
              continue;
            }
            enter.unobserve(el);
            el.removeAttribute("data-state");
          }
        },
        { rootMargin: "0px 0px -6% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => enter.observe(el));

      // contadores: só com mouse; no toque o valor final do servidor fica como está
      const zeroed = new WeakSet<Element>();
      const counted = new WeakSet<Element>();
      const count = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const el = e.target as HTMLElement;
            const first = !counted.has(el);
            counted.add(el);
            // já na tela ao carregar e sem [data-count-now]: não volta para zero
            if (first && e.isIntersecting && el.dataset.countNow === undefined) {
              count.unobserve(el);
              continue;
            }
            if (first) {
              zeroed.add(el);
              format(el, 0);
            }
            if (e.intersectionRatio < 0.6 || !zeroed.has(el)) continue;
            count.unobserve(el);
            const target = Number(el.dataset.count);
            let start = 0;
            const step = (t: number) => {
              start ||= t;
              const p = Math.min((t - start) / 1200, 1);
              format(el, target * (1 - (1 - p) ** 3));
              if (p < 1) frames.push(requestAnimationFrame(step));
            };
            frames.push(requestAnimationFrame(step));
          }
        },
        { threshold: [0, 0.6] },
      );
      if (!matchMedia("(pointer: coarse)").matches) {
        document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => count.observe(el));
      }
      cleanups.push(() => {
        enter.disconnect();
        count.disconnect();
        frames.forEach(cancelAnimationFrame);
      });
    }

    // o botão do WhatsApp sai de cena para não cobrir o nome gigante do rodapé
    const float = document.querySelector<HTMLElement>(".whatsapp-float");
    const signature = document.querySelector(".signature");
    if (float && signature) {
      const end = new IntersectionObserver(([e]) => float.toggleAttribute("data-away", e.isIntersecting));
      end.observe(signature);
      cleanups.push(() => {
        end.disconnect();
        float.removeAttribute("data-away");
      });
    }

    // barra de progresso, linhas do processo e frases palavra por palavra
    const bar = document.querySelector<HTMLElement>(".progress");
    const touch = matchMedia("(pointer: coarse)").matches;
    const lines = reduced || touch ? [] : [...document.querySelectorAll<HTMLElement>("[data-progress]")];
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
        // o palco começa inclinado e endireita nos primeiros pixels de rolagem
        const q =
          el.dataset.progress === "stage"
            ? scrollY / (vh * 0.5)
            : el.dataset.progress === "rise"
              ? (vh - r.top) / (r.height * 0.9)
              : p;
        const value = Math.max(0, Math.min(1, q)).toFixed(3);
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

  // faixas que correm sozinhas também se arrastam
  useEffect(dragMarquees, []);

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

  // computador: botão que puxa para o mouse, cartão que inclina com um brilho e um anel no cursor
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ring = document.querySelector<HTMLElement>(".cursor")!;
    let magnet: HTMLElement | null = null;
    let card: HTMLElement | null = null;
    let event: PointerEvent | null = null;
    let frame = 0;
    const reset = (el: HTMLElement | null) => {
      el?.style.removeProperty("translate");
      el?.style.removeProperty("--rx");
      el?.style.removeProperty("--ry");
    };
    const paint = () => {
      frame = 0;
      const e = event!;
      const target = e.target as HTMLElement;
      const nextMagnet = target.closest<HTMLElement>(".btn");
      const nextCard = target.closest<HTMLElement>("[data-tilt]");
      if (nextMagnet !== magnet) reset(magnet);
      if (nextCard !== card) reset(card);
      magnet = nextMagnet;
      card = nextCard;
      ring.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
      ring.toggleAttribute("data-over", !!target.closest("a, button, summary"));
      ring.dataset.on = "";
      if (magnet) {
        const b = magnet.getBoundingClientRect();
        magnet.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.12}px ${(e.clientY - b.top - b.height / 2) * 0.2}px`;
      }
      if (card) {
        const b = card.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width;
        const y = (e.clientY - b.top) / b.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.setProperty("--ry", `${(x - 0.5) * 4}deg`);
        card.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
      }
    };
    const move = (e: PointerEvent) => {
      event = e;
      frame ||= requestAnimationFrame(paint);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true" />
    </>
  );
}
