"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
    if (!visible) return el.pause();
    const play = () => void el.play().catch(() => {});
    if (!matchMedia("(pointer: coarse)").matches) return play();
    /* no toque, o vídeo espera a rolagem parar: decodificar junto engasga o aparelho */
    let timer: ReturnType<typeof setTimeout>;
    const hold = () => {
      el.pause();
      clearTimeout(timer);
      timer = setTimeout(play, 180);
    };
    hold();
    addEventListener("scroll", hold, { passive: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", hold);
    };
  }, [load, visible]);

  return (
    <div ref={box} className="loop">
      <Image src={`/video/${name}.webp`} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      {load && (
        <video
          ref={video}
          muted
          playsInline
          loop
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
