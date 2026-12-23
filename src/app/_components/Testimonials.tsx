"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Title } from "./ui";
import "./testimonials.css";

/* Prints reais de conversas no WhatsApp, com nomes, fotos, links e telefones borrados. h: altura com 1080 px de largura. */
export const CHATS = {
  noAr: {
    n: 1,
    h: 1315,
    alt: "Conversa de WhatsApp: aviso de que o site está no ar e a resposta agradecendo e desejando boas festas",
  },
  produtos: {
    n: 2,
    h: 863,
    alt: "Conversa de WhatsApp sobre ajustes nos produtos da loja, com a resposta: Você é fantástico, vou olhar agora",
  },
  atendimento: {
    n: 3,
    h: 1599,
    alt: "Conversa de WhatsApp sobre valor e pagamento de uma loja virtual, terminando com elogio ao atendimento",
  },
  valor: { n: 4, h: 739, alt: "Conversa de WhatsApp: envio do site pronto e a pergunta: Qual seria o valor?" },
  gostei: {
    n: 5,
    h: 1223,
    alt: "Conversa de WhatsApp em que a pessoa diz que gostou muito do site e pergunta como colocar no ar",
  },
  muitoBom: { n: 6, h: 1424, alt: "Conversa de WhatsApp: apresentação do site criado e a resposta: Muito bom!" },
} as const;

export type ChatKey = keyof typeof CHATS;

export function Testimonials({
  kicker = "Depoimentos",
  title = "O que os clientes _respondem._",
  text,
  keys = Object.keys(CHATS) as ChatKey[],
}: {
  kicker?: string;
  title?: string;
  text?: string;
  keys?: ChatKey[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const items = keys.map((k) => CHATS[k]);
  const current = open === null ? null : items[open];
  const marquee = items.length > 1;
  // poucos prints: repete para a faixa dar a volta sem buraco em tela larga
  const reel = items.length > 1 && items.length < 5 ? [...items, ...items] : items;

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => ((i ?? 0) + d + items.length) % items.length);

  return (
    <section id="depoimentos" className="section chats paper">
      <div className="shell head head--center">
        <p className="kicker">{kicker}</p>
        <Title text={title} className="title--md" />
        {text ? <p className="lead">{text}</p> : null}
      </div>

      <div className={`chats__window${marquee ? " chats__window--marquee" : ""}`} data-marquee={marquee ? "" : undefined} data-watch="">
        <div className="chats__track">
          {(marquee ? [0, 1] : [0]).map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={copy === 1 ? "chats__clone" : undefined}>
              {reel.map((chat, i) => (
                <li key={i} aria-hidden={i >= items.length || undefined}>
                  <button type="button" onClick={() => show(i % items.length)} tabIndex={copy === 1 || i >= items.length ? -1 : 0}>
                    <Image
                      src={`/depoimentos/conversa-${chat.n}-1080.webp`}
                      alt={chat.alt}
                      width={1080}
                      height={chat.h}
                      sizes="(max-width: 700px) 78vw, 340px"
                    />
                    <span aria-hidden="true">
                      <Expand size={16} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="chats__zoom"
        aria-label="Print ampliado"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        data-lenis-prevent
      >
        {current && (
          <>
            <Image
              src={`/depoimentos/conversa-${current.n}-1080.webp`}
              alt={current.alt}
              width={1080}
              height={current.h}
              sizes="(max-width: 700px) 94vw, 540px"
            />
            <div className="chats__controls">
              <button type="button" onClick={() => step(-1)} aria-label="Print anterior">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Fechar">
                <X size={22} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Próximo print">
                <ChevronRight size={22} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
