import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formulário | Loja Virtual | Espindola Studio",
  description: "Responda algumas perguntas rápidas e descubra o melhor caminho para a sua loja virtual.",
  alternates: {
    canonical: "/formulario-ecommerce",
  },
  robots: { index: false, follow: true },
};

export default function FormularioEcommerceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
