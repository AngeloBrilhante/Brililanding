import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";

/**
 * Layout isolado do site da Clínica Vem Sorrir (rota /vem-sorrir).
 * Fica sob o root layout, mas é autocontido: carrega as próprias fontes
 * (Cormorant serifada delicada nos títulos + Nunito no corpo) e pinta o
 * próprio fundo claro por cima do tema escuro da Brili.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-vs-display",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-vs-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Clínica Vem Sorrir — Odontologia humanizada e especializada" },
  description:
    "Transformando sorrisos com excelência. Facetas, próteses, clínica geral, restaurações, clareamento e odontopediatria. Agende sua avaliação pelo WhatsApp.",
};

export default function VemSorrirLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${cormorant.variable} ${nunito.variable}`}>{children}</div>;
}
