import type { LucideIcon } from "lucide-react";
import { Globe, ShoppingBag, CalendarClock, LayoutTemplate } from "lucide-react";

/**
 * Grid de produtos (seção "produtos" — referência Squarespace).
 * `mock` escolhe qual mockup ilustrativo renderizar no card.
 */
export type Product = {
  icon: LucideIcon;
  title: string;
  description: string;
  mock: "domains" | "store" | "services" | "sites";
  accent: string; // classe de gradiente do brilho do card
};

export const products: Product[] = [
  {
    icon: Globe,
    title: "Domínios",
    description:
      "Registre o domínio dos seus sonhos com SSL, DNS premium e privacidade inclusos.",
    mock: "domains",
    accent: "from-brand-600/30 to-transparent",
  },
  {
    icon: ShoppingBag,
    title: "Loja online",
    description:
      "Venda produtos, aceite Pix e cartão, gerencie pedidos e envios em um só lugar.",
    mock: "store",
    accent: "from-fuchsia-600/25 to-transparent",
  },
  {
    icon: CalendarClock,
    title: "Agendamentos",
    description:
      "Agenda automatizada com pagamentos integrados e lembretes para seus clientes.",
    mock: "services",
    accent: "from-violet-600/25 to-transparent",
  },
  {
    icon: LayoutTemplate,
    title: "Sites & Portfólios",
    description:
      "Páginas institucionais e portfólios que comunicam autoridade e elevam a marca.",
    mock: "sites",
    accent: "from-indigo-600/25 to-transparent",
  },
];
