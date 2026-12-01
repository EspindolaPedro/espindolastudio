"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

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

const MAX_SPREAD = 0.9; // tempo máximo (s) entre a primeira e a última letra

const letter: Variants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Título com revelação letra a letra quando entra na tela.
 * As palavras nunca quebram no meio, leitores de tela recebem o texto inteiro
 * e quem prefere menos movimento vê o título parado.
 */
export function AnimatedTitle({ title, accent, as = "h2", className, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();
  const Tag = as;
  const fullText = [title, accent].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();

  if (reduceMotion) {
    return (
      <Tag className={className}>
        {title} {accent && <em>{accent}</em>}
      </Tag>
    );
  }

  const parts = [
    { text: title, accent: false },
    { text: accent ?? "", accent: true },
  ].filter((p) => p.text.trim());

  const totalLetters = fullText.replace(/\s/g, "").length || 1;
  const stagger = Math.min(0.03, MAX_SPREAD / totalLetters);

  const MotionTag = as === "h1" ? motion.h1 : motion.h2;

  return (
    <MotionTag
      key={fullText}
      className={className}
      aria-label={fullText}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {parts.map((part, partIndex) => {
        const words = part.text.trim().split(/\s+/);
        const content = words.map((word, wordIndex) => (
          <span key={wordIndex}>
            <span className="anim-title__word" aria-hidden="true">
              {Array.from(word).map((char, charIndex) => (
                <motion.span key={charIndex} className="anim-title__char" variants={letter}>
                  {char}
                </motion.span>
              ))}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </span>
        ));
        const spacer = partIndex > 0 ? " " : null;
        return part.accent ? (
          <span key={partIndex}>
            {spacer}
            <motion.em transition={{ staggerChildren: stagger }}>{content}</motion.em>
          </span>
        ) : (
          <span key={partIndex}>
            {spacer}
            {content}
          </span>
        );
      })}
    </MotionTag>
  );
}
