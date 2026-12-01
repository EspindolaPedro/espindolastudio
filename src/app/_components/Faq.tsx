import { AnimatedTitle } from "./AnimatedTitle";
import type { FaqItem } from "../_lib/faq";
import "./faq.css";

type Props = {
  id?: string;
  kicker?: string;
  title: string;
  accent: string;
  items: readonly FaqItem[];
};

/** Perguntas frequentes em acordeão nativo (details/summary): funciona sem JavaScript e o Google lê todo o texto. */
export function Faq({ id = "perguntas", kicker = "Perguntas frequentes", title, accent, items }: Props) {
  return (
    <section id={id} className="section faq">
      <div className="shell">
        <div className="faq__heading">
          <span className="section-kicker">{kicker}</span>
          <AnimatedTitle title={title} accent={accent} />
        </div>

        <div className="faq__list">
          {items.map((item, index) => (
            <details key={item.question} className="faq__item" open={index === 0}>
              <summary>
                <h3>{item.question}</h3>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
