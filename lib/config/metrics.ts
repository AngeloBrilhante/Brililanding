import type { LucideIcon } from "lucide-react";
import { Activity, ShieldCheck, TrendingUp } from "lucide-react";

/**
 * Métricas/benefícios com count-up.
 * `value` é o número animado; `decimals`, `prefix` e `suffix` formatam a exibição.
 */
export type Metric = {
  icon: LucideIcon;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
};

export const metrics: Metric[] = [
  {
    icon: Activity,
    value: 99.9,
    decimals: 1,
    suffix: "%",
    label: "Uptime garantido",
    description:
      "Infraestrutura redundante que mantém seu site no ar quando o cliente precisa.",
  },
  {
    icon: ShieldCheck,
    value: 100,
    suffix: "%",
    label: "Seguro por padrão",
    description:
      "SSL, backups automáticos e proteção contra ataques inclusos, sem configuração.",
  },
  {
    icon: TrendingUp,
    value: 3.2,
    decimals: 1,
    suffix: "x",
    label: "Mais rápido pra crescer",
    description:
      "Cresça de uma página a uma loja completa sem trocar de plataforma ou de stack.",
  },
];
