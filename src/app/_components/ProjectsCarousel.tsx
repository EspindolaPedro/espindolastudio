"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type Project = { image: string; title: string };

const AUTOPLAY_SECONDS = 40; // tempo para uma volta completa
const FRICTION = 0.94; // desaceleração depois de soltar o dedo

/**
 * Carrossel infinito que gira sozinho e pode ser arrastado
 * para frente e para trás com o dedo ou o mouse.
 */
export function ProjectsCarousel({ items, ariaLabel }: { items: readonly Project[]; ariaLabel: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!viewport || !track || !group) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let offset = 0;
    let velocity = 0; // px por ms, usado no embalo depois de soltar
    let dragging = false;
    let hovering = false;
    let startX = 0;
    let startOffset = 0;
    let lastX = 0;
    let lastTime = 0;
    let previous = performance.now();
    let frame = 0;

    const loop = (now: number) => {
      const dt = Math.min(now - previous, 64);
      previous = now;
      const width = group.offsetWidth;

      if (!dragging && width > 0) {
        if (Math.abs(velocity) > 0.01) {
          offset += velocity * dt;
          velocity *= Math.pow(FRICTION, dt / 16);
        } else {
          velocity = 0;
          if (!hovering && !reduceMotion) offset += (width / (AUTOPLAY_SECONDS * 1000)) * dt;
        }
      }

      if (width > 0) offset = ((offset % width) + width) % width;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      velocity = 0;
      startX = lastX = e.clientX;
      startOffset = offset;
      lastTime = performance.now();
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add("is-dragging");
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      offset = startOffset - (e.clientX - startX);
      const elapsed = now - lastTime;
      if (elapsed > 0) velocity = -(e.clientX - lastX) / elapsed;
      lastX = e.clientX;
      lastTime = now;
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (performance.now() - lastTime > 80) velocity = 0; // parou antes de soltar
      viewport.releasePointerCapture?.(e.pointerId);
      viewport.classList.remove("is-dragging");
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={viewportRef} className="projects-carousel" role="region" aria-label={ariaLabel}>
      <div ref={trackRef} className="projects-carousel__track">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            ref={copyIndex === 0 ? groupRef : undefined}
            className="projects-carousel__group"
            aria-hidden={copyIndex > 0}
          >
            {items.map((item, index) => (
              <article key={`${item.image}-${copyIndex}-${index}`} className="carousel-project">
                <div className="carousel-project__media">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 768px) 70vw, 28vw"
                  />
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
