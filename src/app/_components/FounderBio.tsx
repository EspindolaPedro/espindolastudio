import Image from "next/image";
import { Check } from "lucide-react";
import { Btn, Title } from "./ui";
import "./blocks.css";

type Props = {
  id?: string;
  kicker: string;
  title: string;
  role: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  imageAlt: string;
  /** Botão opcional depois da apresentação */
  cta?: { href: string; label: string };
};

/** Seção "quem está por trás": foto, nome e um resumo da trajetória. */
export function FounderBio({ id, kicker, title, role, paragraphs, highlights, imageAlt, cta }: Props) {
  return (
    <section id={id} className="section paper">
      <div className="shell founder">
        <figure className="founder__photo" data-reveal="zoom">
          <Image src="/pedro-espindola.jpg" alt={imageAlt} width={720} height={900} sizes="(max-width: 860px) 80vw, 420px" />
          <figcaption>
            <strong>Pedro Espindola</strong>
            <span>{role}</span>
          </figcaption>
        </figure>
        <div>
          <p className="kicker">{kicker}</p>
          <Title text={title} className="title--md" />
          {paragraphs.map((text) => (
            <p key={text} className="founder__text" data-reveal="">
              {text}
            </p>
          ))}
          <ul className="founder__tags">
            {highlights.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {cta && (
            <div className="founder__cta">
              <Btn href={cta.href}>{cta.label}</Btn>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
