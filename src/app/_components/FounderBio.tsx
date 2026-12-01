"use client";

import Image from "next/image";
import { motion, easeOut } from "framer-motion";
import { AnimatedTitle } from "./AnimatedTitle";
import { RevealButton, ArrowUpRightIcon } from "./RevealButton";

type Props = {
  id?: string;
  kicker: string;
  title: string;
  accent: string;
  role: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  imageAlt: string;
  /** Botão opcional depois da apresentação */
  cta?: { href: string; label: string };
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: easeOut },
};

/** Seção "quem está por trás": foto, nome e um resumo da trajetória. */
export function FounderBio({ id, kicker, title, accent, role, paragraphs, highlights, imageAlt, cta }: Props) {
  return (
    <section id={id} className="section founder">
      <div className="shell founder__grid">
        <motion.figure className="founder__photo" {...reveal}>
          <Image
            src="/pedro-espindola.jpg"
            alt={imageAlt}
            width={720}
            height={900}
            sizes="(max-width: 820px) 80vw, 420px"
          />
          <figcaption>
            <strong>Pedro Espindola</strong>
            <span>{role}</span>
          </figcaption>
        </motion.figure>

        <motion.div className="founder__copy" {...reveal}>
          <span className="section-kicker">{kicker}</span>
          <AnimatedTitle title={title} accent={accent} />
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <ul className="founder__highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {cta && (
            <div className="founder__cta">
              <RevealButton
                href={cta.href}
                label={cta.label}
                icon={<ArrowUpRightIcon />}
                className="wa-btn--accent"
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
