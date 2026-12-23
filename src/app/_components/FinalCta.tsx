import type { ReactNode } from "react";
import { Title } from "./ui";
import "./blocks.css";

/** Fechamento: bloco grande com borda de luz girando. */
export function FinalCta({
  id,
  kicker,
  title,
  text,
  action,
  notes,
}: {
  id?: string;
  kicker: string;
  title: string;
  text: string;
  action: ReactNode;
  notes?: readonly string[];
}) {
  return (
    <section id={id} className="section--tight">
      <div className="shell">
        <div className="final" data-watch="">
          <div className="final__inner">
            <p className="kicker">{kicker}</p>
            <Title text={title} />
            <p className="lead">{text}</p>
            <div className="final__action">{action}</div>
            {notes && (
              <ul className="final__notes">
                {notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
