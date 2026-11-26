import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avaliação Método Body Up",
  description:
    "Responda à avaliação inicial do Método Body Up e receba uma análise personalizada com a Dra. Juliane Elaine.",
  robots: "noindex, nofollow",
};

export default function QuizLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
