import type { Config } from "tailwindcss";

/**
 * Design tokens da Brili.
 * - Cores base: quase-preto + roxos/lilás (referência GoDaddy Airo).
 * - Fontes ligadas às CSS variables injetadas pelo next/font em app/layout.tsx.
 * - Keyframes: animações que rodam via CSS puro (marquee, float, glow, gradiente),
 *   deixando o JS (Framer/GSAP) só para o que precisa de scroll/estado.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // fundo — preto neutro (sem viés roxo: o roxo é só acento)
        ink: {
          DEFAULT: "#08080A",
          900: "#08080A",
          800: "#0D0D10",
          700: "#131316",
          600: "#1A1A1E",
        },
        // superfícies claras (seções invertidas, ritmo editorial)
        paper: {
          DEFAULT: "#FAFAFA",
          muted: "#F1F1F2",
          ink: "#0B0B0D",
          soft: "#6B6B73",
        },
        // roxos da marca
        brand: {
          50: "#F5F1FF",
          100: "#EDE6FF",
          200: "#D9CBFF",
          300: "#BFA6FF",
          400: "#A855F7", // lilás/roxo claro (acento)
          500: "#8B48F0",
          600: "#7C3AED", // roxo principal
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#3C1A78",
        },
        // texto — cinzas neutros
        cloud: {
          DEFAULT: "#F4F4F6",
          muted: "#9B9BA3",
          faint: "#6A6A72",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      // Sombras neutras e discretas — nada de glow/neon.
      boxShadow: {
        card: "0 30px 60px -30px rgba(0, 0, 0, 0.75)",
        lift: "0 40px 90px -40px rgba(0, 0, 0, 0.85)",
        screen: "0 60px 120px -50px rgba(0, 0, 0, 0.9)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(120deg, #7C3AED 0%, #A855F7 50%, #6D28D9 100%)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease-in-out infinite",
        "glow-pulse": "glow-pulse 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
