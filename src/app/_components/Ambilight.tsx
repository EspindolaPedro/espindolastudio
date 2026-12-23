"use client";

import { useEffect, useRef } from "react";

/**
 * Luz ambiente atrás das telas: uma amostra minúscula do que está passando no vídeo,
 * borrada pelo CSS. No computador acompanha o vídeo a 4 quadros por segundo; no
 * celular e em aparelho fraco pinta o pôster uma vez.
 */
export function Ambilight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const context = canvas.getContext("2d")!;
    let timer: ReturnType<typeof setInterval> | undefined;

    const paint = () => {
      const video = host.querySelector("video");
      const poster = host.querySelector("img");
      const source = video?.hasAttribute("data-on") ? video : poster?.complete && poster.naturalWidth ? poster : null;
      if (!source) return false;
      context.drawImage(source, 0, 0, canvas.width, canvas.height);
      canvas.dataset.on = "";
      return true;
    };

    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (!e.isIntersecting) return;
      const live =
        matchMedia("(pointer: fine) and (min-width: 900px)").matches &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.fx === "alto";
      const done = paint();
      if (live) timer = setInterval(paint, 250);
      else if (!done) timer = setInterval(() => paint() && clearInterval(timer), 500);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return <canvas ref={ref} className="ambi" width={24} height={15} aria-hidden="true" />;
}
