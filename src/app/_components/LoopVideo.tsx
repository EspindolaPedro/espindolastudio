"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* No toque toca um vídeo por vez: o maior na tela, e só depois que a rolagem para. */
const queue = new Set<HTMLVideoElement>();
let settle: ReturnType<typeof setTimeout>;

function area(el: Element) {
  const r = el.parentElement!.getBoundingClientRect();
  const w = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
  const h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  return Math.max(0, w) * Math.max(0, h);
}

function pick() {
  clearTimeout(settle);
  settle = setTimeout(() => {
    let best: HTMLVideoElement | undefined;
    let size = 0;
    for (const el of queue) {
      const a = area(el);
      if (a > size) [best, size] = [el, a];
    }
    for (const el of queue) if (el !== best) el.pause();
    best?.play().catch(() => {});
  }, 220);
}

function hold() {
  for (const el of queue) if (!el.paused) el.pause();
  pick();
}

function join(el: HTMLVideoElement) {
  // captura: a rolagem lateral da vitrine também conta
  if (!queue.size) addEventListener("scroll", hold, { capture: true, passive: true });
  queue.add(el);
  pick();
  return () => {
    queue.delete(el);
    el.pause();
    if (!queue.size) removeEventListener("scroll", hold, { capture: true });
    else pick();
  };
}

/**
 * Vídeo de um site rolando. O pôster é a imagem que carrega primeiro; o vídeo só é
 * baixado depois do load, quando está na tela. Pausa fora dela (e, no toque,
 * enquanto a página rola). Com movimento
 * reduzido, economia de dados ou aparelho fraco fica só o pôster.
 */
export function LoopVideo({
  name,
  alt,
  width,
  height,
  sizes,
  priority,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  // este site abre com uma vinheta quase preta: o vídeo começa depois dela
  const from = name === "trancas-desk" ? 2.6 : name === "trancas-cel" ? 1.6 : 0;

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let io: IntersectionObserver | undefined;
    const start = () => {
      timer = setTimeout(() => {
        if (document.documentElement.dataset.fx === "baixo") return;
        io = new IntersectionObserver(([e]) => {
          setVisible(e.isIntersecting);
          if (e.isIntersecting) setLoad(true);
        });
        io.observe(box.current!);
      }, 600);
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      removeEventListener("load", start);
      clearTimeout(timer);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (matchMedia("(pointer: coarse)").matches) return visible ? join(el) : el.pause();
    if (visible) el.play().catch(() => {});
    else el.pause();
  }, [load, visible]);

  return (
    <div ref={box} className="loop">
      <Image src={`/video/${name}.webp`} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      {load && (
        <video
          ref={video}
          muted
          playsInline
          loop={!from}
          onLoadedMetadata={(e) => from && (e.currentTarget.currentTime = from)}
          onEnded={(e) => {
            e.currentTarget.currentTime = from;
            void e.currentTarget.play().catch(() => {});
          }}
          preload="none"
          aria-hidden="true"
          data-on={playing || undefined}
          onPlaying={() => setPlaying(true)}
        >
          <source src={`/video/${name}.webm`} type="video/webm" />
          <source src={`/video/${name}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
