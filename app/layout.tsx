import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";

/**
 * Tipografia (via next/font — zero layout shift, self-hosted no build):
 * - Inter  → corpo e UI (sans geométrica, neutra e legível).
 * - Space Grotesk → títulos grandes (display com caráter).
 * - Instrument Serif (italic) → palavra de acento tipo "crescer".
 * Cada uma expõe uma CSS variable consumida pelo Tailwind (fontFamily).
 */
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brili.com.br"),
  title: {
    default: "Brili — Sites profissionais sob medida",
    template: "%s · Brili",
  },
  description:
    "A Brili cria sites profissionais sob medida para o seu negócio — design premium, rápidos e feitos para transformar visitantes em clientes.",
  keywords: [
    "criação de sites",
    "site para empresa",
    "agência de sites",
    "loja online",
    "landing page",
    "Brili",
  ],
  openGraph: {
    title: "Brili — Sites profissionais sob medida",
    description:
      "Sites profissionais sob medida para o seu negócio, com design premium e feitos para vender.",
    locale: "pt_BR",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${display.variable} ${serif.variable}`}
    >
      <body className="relative min-h-screen bg-ink text-cloud">
        {/*
          Fundo: preto sólido + um degradê vertical quase imperceptível e ruído
          fino. Sem aurora, sem grid, sem glow — a profundidade vem da
          tipografia e do espaço, não de luz colorida.
        */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(180deg,#0C0C0F_0%,#08080A_38%,#08080A_100%)]"
        />
        <div aria-hidden className="grain-overlay" />

        <LenisProvider>
          <div className="relative z-10">{children}</div>
        </LenisProvider>
      </body>
    </html>
  );
}
