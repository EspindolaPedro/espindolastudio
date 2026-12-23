"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { MoveRight } from "lucide-react";
import "./pinrow.css";

/**
 * Vitrine que anda de lado enquanto a pessoa rola a página (sticky + translate3d,
 * sem bibliotecas). Sem JavaScript, com movimento reduzido ou em aparelho fraco
 * vira um carrossel comum, arrastável.
 */
export function PinRow({
  head,
  children,
  hintPin = "Continue rolando",
  hintSwipe = "Arraste para o lado",
}: {
  head: ReactNode;
  children: ReactNode;
  hintPin?: string;
  hintSwipe?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.fx === "baixo") return;
    // no toque a fileira presa à rolagem treme (barra de endereço, inércia): arrasta com o dedo
    if (matchMedia("(pointer: coarse)").matches) return;
    // quem já está olhando a seção (ou passou dela) não vê a página pular
    if (outer.current!.getBoundingClientRect().top < innerHeight * 0.6) return;
    // em telas muito baixas o cartão não caberia na área fixada
    if (innerHeight < 540) return;
    setPinned(true);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const box = outer.current!;
    const view = inner.current!;
    const row = track.current!;
    let distance = 0;
    let top = 0;
    let frame = 0;
    let last = -1;

    const paint = () => {
      frame = 0;
      const x = Math.round(Math.max(0, Math.min(distance, scrollY - top)) * 2) / 2;
      if (x === last) return;
      row.style.transform = `translate3d(${-(last = x)}px,0,0)`;
      if (innerWidth > 900) row.style.setProperty("--pan", (distance ? x / distance : 0).toFixed(3));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const measure = () => {
      distance = Math.max(0, row.scrollWidth - view.clientWidth);
      box.style.height = `${distance + view.offsetHeight}px`;
      top = box.getBoundingClientRect().top + scrollY;
      last = -1;
      schedule();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    ro.observe(document.body);
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      ro.disconnect();
      removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      box.style.height = "";
      row.style.transform = "";
    };
  }, [pinned]);

  // teclado: leva a rolagem até o cartão que recebeu o foco
  const focus = (e: FocusEvent) => {
    if (!pinned || !(e.target as HTMLElement).matches(":focus-visible")) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card || !outer.current) return;
    const top = outer.current.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + card.offsetLeft - 24 });
  };

  return (
    <div ref={outer}>
      <div ref={inner} className={`pinrow${pinned ? " pinrow--pinned" : ""}`}>
        <div className="shell pinrow__head">
          {head}
          <p className="pinrow__hint">
            {pinned ? hintPin : hintSwipe} <MoveRight size={16} aria-hidden="true" />
          </p>
        </div>
        <div ref={track} className="pinrow__track" onFocus={focus}>
          {children}
        </div>
      </div>
    </div>
  );
}
