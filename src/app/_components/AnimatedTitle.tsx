"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  /** Parte normal do título */
  title: string;
  /** Parte em destaque (serif itálico, dentro de <em>) */
  accent?: string;
  as?: "h1" | "h2";
  className?: string;
  /** Atraso antes de começar, em segundos */
  delay?: number;
};

const MAX_SPREAD = 0.8; // tempo máximo (s) entre a primeira e a última letra
const EAGER_SPREAD = 0.45; // no h1 do topo, mais rápido: é o primeiro texto que a pessoa lê

/**
 * Título com revelação letra a letra quando entra na tela.
 * A animação é só CSS (opacity + transform), disparada por um único
 * IntersectionObserver, para não pesar no scroll. As palavras nunca quebram
 * no meio, leitores de tela recebem o texto inteiro e quem prefere menos
 * movimento vê o título parado.
 */
export function AnimatedTitle({ title, accent, as = "h2", className, delay = 0 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const Tag = as;
  const fullText = [title, accent].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();

  // O h1 fica no topo da página: anima só com CSS, assim que a página aparece, sem esperar o JavaScript.
  // Antes ele ficava invisível até o JS carregar, o que em celulares lentos deixava o topo em branco por segundos.
  const eager = as === "h1";

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const totalLetters = fullText.replace(/\s/g, "").length || 1;
  const stagger = Math.min(0.03, (eager ? EAGER_SPREAD : MAX_SPREAD) / totalLetters);
  let letterIndex = 0;

  const renderWords = (text: string) => {
    const words = text.trim().split(/\s+/);
    return words.map((word, wordIndex) => (
      <span key={wordIndex}>
        <span className="anim-title__word">
          {Array.from(word).map((char, charIndex) => {
            const style = { "--d": `${(delay + letterIndex++ * stagger).toFixed(3)}s` } as CSSProperties;
            return (
              <span key={charIndex} className="anim-title__char" style={style}>
                {char}
              </span>
            );
          })}
        </span>
        {wordIndex < words.length - 1 ? " " : null}
      </span>
    ));
  };

  const classes = ["anim-title", eager ? "anim-title--eager" : "", visible ? "is-visible" : "", className ?? ""].filter(Boolean).join(" ");

  return (
    <Tag ref={ref} className={classes} aria-label={fullText}>
      <span aria-hidden="true">
        {title.trim() && renderWords(title)}
        {accent?.trim() && (
          <>
            {title.trim() ? " " : null}
            <em>{renderWords(accent)}</em>
          </>
        )}
      </span>
    </Tag>
  );
}
