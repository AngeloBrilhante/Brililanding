import { Poppins, Nunito, Cormorant_Garamond, Playfair_Display } from "next/font/google";

/**
 * Layout dos templates-demo. Carrega fontes e expõe suas CSS variables para os
 * temas dos templates escolherem:
 * - Poppins/Nunito → nichos "amigáveis" (ex.: pet shop).
 * - Cormorant Garamond → serifada elegante para nichos sofisticados (clínica).
 * Fica aninhado sob o root layout (mantém Lenis/smooth scroll), mas cada
 * TemplateSite pinta seu próprio fundo por cima do tema escuro da Brili.
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"], // títulos usam 600–800; 500 não é usado
  variable: "--font-poppins",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${poppins.variable} ${nunito.variable} ${cormorant.variable} ${playfair.variable}`}
    >
      {children}
    </div>
  );
}
