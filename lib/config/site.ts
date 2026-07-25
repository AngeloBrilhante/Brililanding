/**
 * Configuração central da marca e navegação.
 * Edite aqui nome, links do menu e CTAs — refletem na navbar e no footer.
 */
export const site = {
  name: "Brili",
  tagline: "Sites profissionais sob medida",
  email: "contato@brili.com.br",
  // WhatsApp da Brili (formato: DDI + DDD + número, só dígitos).
  whatsapp: "5585998028431",
  location: "São Paulo, Brasil",
  ctaPrimary: { label: "Pedir orçamento", href: "#orcamento" },
  ctaLogin: { label: "Ver trabalhos", href: "#trabalhos" },
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Disciplinas", href: "#recursos" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#orcamento" },
];

/** Marcas exibidas no marquee de prova social (faixa de logos). */
export const socialLogos: string[] = [
  "Nora",
  "Verta",
  "Altona",
  "Kirin",
  "Meridian",
  "Osso",
  "Lumenn",
  "Cassia",
  "Vinci",
  "Aurea",
];

/** Barra de promoção fina no topo (fechável). */
export const promo = {
  text: "Por tempo limitado — 20% OFF no seu primeiro projeto.",
  couponLabel: "Cupom:",
  coupon: "BRILI20",
  href: "#orcamento",
};
