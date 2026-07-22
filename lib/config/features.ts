import type { LucideIcon } from "lucide-react";
import {
  Rocket,
  Code2,
  Palette,
  Sparkles,
  Gauge,
  ShieldCheck,
  Boxes,
  GitBranch,
  Terminal,
  Wand2,
  Image as ImageIcon,
  MousePointerClick,
} from "lucide-react";

/**
 * Seção de features com tabs (referência: "Pronto para devs, amigável para iniciantes").
 * Cada tab tem um público, um mockup (`mock`) e uma lista de cards curtos.
 */
export type FeatureCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export type FeatureTab = {
  id: string;
  label: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  mock: "builder" | "code" | "design";
  cards: FeatureCard[];
};

export const featureTabs: FeatureTab[] = [
  {
    id: "empresas",
    label: "Pequenas empresas",
    icon: Rocket,
    headline: "Um site profissional, sem dor de cabeça.",
    description:
      "Você foca no seu negócio; a gente cuida de todo o site — textos, imagens, publicação e hospedagem.",
    mock: "builder",
    cards: [
      {
        icon: Wand2,
        title: "Feito sob medida",
        text: "Um site pensado do zero para o seu negócio — nada de template genérico.",
      },
      {
        icon: Gauge,
        title: "Entrega rápida",
        text: "Seu site no ar em poucos dias, pronto para receber clientes.",
      },
      {
        icon: MousePointerClick,
        title: "Você pede, a gente ajusta",
        text: "Precisou mudar algo? É só chamar no WhatsApp — sem burocracia.",
      },
      {
        icon: ShieldCheck,
        title: "Seguro por padrão",
        text: "SSL, backups e hospedagem gerenciada inclusos em todo projeto.",
      },
    ],
  },
  {
    id: "devs",
    label: "Tecnologia",
    icon: Code2,
    headline: "Poder de verdade sob o capô.",
    description:
      "Código limpo, rápido e seguro — do jeito que sites de verdade são feitos, sem gambiarra.",
    mock: "code",
    cards: [
      {
        icon: Terminal,
        title: "Código limpo",
        text: "Next.js + Tailwind, feito à mão e fácil de manter.",
      },
      {
        icon: GitBranch,
        title: "Fluxo profissional",
        text: "Ambientes de teste, preview e publicação com segurança.",
      },
      {
        icon: Boxes,
        title: "APIs & integrações",
        text: "Conecte pagamentos, CRMs e webhooks sem gambiarra.",
      },
      {
        icon: Gauge,
        title: "Performance nativa",
        text: "SSR, edge e imagens otimizadas prontos de fábrica.",
      },
    ],
  },
  {
    id: "criativos",
    label: "Criativos",
    icon: Palette,
    headline: "Sua estética, pixel a pixel.",
    description:
      "Tipografia, cores e animações refinadas para portfólios e marcas que vivem do visual.",
    mock: "design",
    cards: [
      {
        icon: Palette,
        title: "Design system",
        text: "Tokens de cor e tipografia consistentes em todo o site.",
      },
      {
        icon: Sparkles,
        title: "Animações prontas",
        text: "Reveals, parallax e micro-interações com um toque.",
      },
      {
        icon: ImageIcon,
        title: "Galerias ricas",
        text: "Layouts de portfólio que fazem o trabalho brilhar.",
      },
      {
        icon: Wand2,
        title: "Fontes premium",
        text: "Catálogo curado com pareamentos que já funcionam.",
      },
    ],
  },
];
