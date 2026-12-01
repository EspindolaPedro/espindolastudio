export type FaqItem = { question: string; answer: string };

/** Dados estruturados FAQPage (schema.org) a partir das mesmas perguntas mostradas na página. */
export function faqSchema(items: readonly FaqItem[], id: string) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
