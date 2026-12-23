/**
 * Arraste nas faixas que correm sozinhas ([data-marquee] > trilho com animação CSS).
 * Em vez de mover o trilho por fora, anda no tempo da própria animação: o laço
 * continua infinito e tudo fica na GPU. Ao soltar há inércia; 2 s depois volta a correr.
 */
export function dragMarquees() {
  const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
  const wheeled = new WeakSet<HTMLElement>();
  const off: (() => void)[] = [];
  let inertia = 0;

  const find = (e: Event) => (e.target as Element).closest?.<HTMLElement>("[data-marquee]") ?? null;

  /** pausa a faixa e devolve a função que a desloca em pixels */
  const hold = (box: HTMLElement) => {
    clearTimeout(timers.get(box));
    cancelAnimationFrame(inertia);
    const track = box.firstElementChild as HTMLElement;
    const animation = track.getAnimations()[0];
    if (!animation) return null;
    box.dataset.drag ??= "";
    const duration = Number(animation.effect!.getTiming().duration);
    const half = track.scrollWidth / 2;
    return (dx: number) => {
      const t = Number(animation.currentTime ?? 0) - (dx / half) * duration;
      animation.currentTime = ((t % duration) + duration) % duration;
    };
  };

  const resume = (box: HTMLElement) => {
    clearTimeout(timers.get(box));
    timers.set(box, setTimeout(() => delete box.dataset.drag, 2000));
  };

  const down = (e: PointerEvent) => {
    const box = find(e);
    if (!box || e.button !== 0) return;
    cancelAnimationFrame(inertia);
    let move: ((dx: number) => void) | null = null;
    const start = e.clientX;
    const startY = e.clientY;
    let x = start;
    let time = e.timeStamp;
    let speed = 0;
    let dragged = false;

    const drag = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      if (!dragged) {
        const across = Math.abs(ev.clientX - start);
        if (across < 6 || across < Math.abs(ev.clientY - startY)) return;
        move = hold(box);
        if (!move) return;
        dragged = true;
        box.dataset.drag = "on";
        box.setPointerCapture(e.pointerId);
      }
      const dx = ev.clientX - x;
      speed = dx / Math.max(ev.timeStamp - time, 1);
      x = ev.clientX;
      time = ev.timeStamp;
      move!(dx);
    };

    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      removeEventListener("pointermove", drag);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      if (box.dataset.drag === "on") box.dataset.drag = "";
      if (dragged) {
        // arrastou: o clique que vem junto não abre o print
        const swallow = (c: Event) => {
          c.stopPropagation();
          c.preventDefault();
        };
        addEventListener("click", swallow, { capture: true, once: true });
        setTimeout(() => removeEventListener("click", swallow, { capture: true }), 50);
        if (ev.timeStamp - time < 80) {
          let v = Math.max(-3, Math.min(3, speed));
          const glide = () => {
            v *= 0.94;
            move!(v * 16);
            if (Math.abs(v) > 0.02) inertia = requestAnimationFrame(glide);
          };
          inertia = requestAnimationFrame(glide);
        }
        resume(box);
      }
    };

    addEventListener("pointermove", drag, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
  };

  /* trackpad: o ouvinte que bloqueia o gesto de voltar fica só na faixa */
  const wheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const box = e.currentTarget as HTMLElement;
    const move = hold(box);
    if (!move) return;
    e.preventDefault();
    move(-e.deltaX);
    resume(box);
  };

  const over = (e: PointerEvent) => {
    const box = find(e);
    if (!box || wheeled.has(box)) return;
    wheeled.add(box);
    box.addEventListener("wheel", wheel, { passive: false });
    off.push(() => box.removeEventListener("wheel", wheel));
  };

  const native = (e: DragEvent) => {
    if (find(e)) e.preventDefault();
  };

  document.addEventListener("pointerdown", down);
  document.addEventListener("pointerover", over, { passive: true });
  document.addEventListener("dragstart", native);
  return () => {
    document.removeEventListener("pointerdown", down);
    document.removeEventListener("pointerover", over);
    document.removeEventListener("dragstart", native);
    cancelAnimationFrame(inertia);
    off.forEach((f) => f());
  };
}
