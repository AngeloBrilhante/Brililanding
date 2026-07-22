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
        {/* Camada de fundo ambiente: glows fixos + grain para profundidade premium. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Blur reduzido no mobile (backdrop/blur gigante trava GPU de celular). */}
          <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-700/20 blur-[70px] sm:blur-[140px]" />
          <div className="absolute bottom-0 right-[-10%] h-[480px] w-[560px] rounded-full bg-brand-500/10 blur-[70px] sm:blur-[130px]" />
        </div>
        <div aria-hidden className="grain-overlay" />

        <LenisProvider>
          <div className="relative z-10">{children}</div>
        </LenisProvider>
      </body>
    </html>
  );
}
