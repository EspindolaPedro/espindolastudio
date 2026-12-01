import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formulário | Gestão de Tráfego Pago | Espindola Studio",
  description: "Responda algumas perguntas rápidas e receba uma análise do seu negócio para anúncios online.",
  alternates: {
    canonical: "/formulario",
  },
  robots: { index: false, follow: true },
};

export default function FormularioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
