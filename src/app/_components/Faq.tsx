import { Plus } from "lucide-react";
import type { FaqItem } from "../_lib/faq";
import { Title } from "./ui";
import "./blocks.css";

type Props = {
  id?: string;
  kicker?: string;
  title: string;
  items: readonly FaqItem[];
};

/** Perguntas frequentes em acordeão nativo (details/summary): funciona sem JavaScript e o Google lê todo o texto. */
export function Faq({ id = "perguntas", kicker = "Perguntas frequentes", title, items }: Props) {
  return (
    <section id={id} className="section paper" aria-labelledby={`${id}-t`}>
      <div className="shell faq">
        <div className="head faq__head">
          <p className="kicker">{kicker}</p>
          <Title id={`${id}-t`} text={title} className="title--md" />
        </div>
        <div className="faq__list">
          {items.map((item, index) => (
            <details key={item.question} className="faq__item" open={index === 0} name={id}>
              <summary>
                <h3>{item.question}</h3>
                <span aria-hidden="true">
                  <Plus size={20} />
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
