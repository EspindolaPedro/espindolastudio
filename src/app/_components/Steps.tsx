import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import "./blocks.css";

/** Processo em etapas com uma linha que se desenha conforme a pessoa rola. */
export function Steps({
  items,
  phase,
}: {
  items: readonly { title: string; text: string; icon: LucideIcon }[];
  phase: string;
}) {
  return (
    <ol className="line" data-progress="line">
      {items.map((item, i) => (
        <li key={i} style={{ "--at": (i + 0.3) / items.length } as CSSProperties}>
          <span className="line__node" aria-hidden="true">
            <item.icon size={22} strokeWidth={1.75} />
          </span>
          <div data-reveal="">
            <small>
              {phase} 0{i + 1}
            </small>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
