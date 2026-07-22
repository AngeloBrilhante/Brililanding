import { Poppins, Nunito } from "next/font/google";

/**
 * Layout dos templates-demo. Carrega fontes "amigáveis" (Poppins/Nunito) e
 * expõe suas CSS variables para os temas dos templates escolherem.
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

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${poppins.variable} ${nunito.variable}`}>{children}</div>
  );
}
