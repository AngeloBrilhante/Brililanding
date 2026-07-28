/**
 * Configuração central da marca e navegação.
 * Edite aqui nome, links do menu e CTAs — refletem na navbar e no footer.
 */
// WhatsApp da Brili (formato: DDI + DDD + número, só dígitos).
const whatsapp = "5585998028431";
const waMessage =
  "Olá! Vim pelo site da Brili e quero um site que traga mais clientes para o meu negócio. Podemos conversar?";

/** Link direto para o WhatsApp da Brili, com a mensagem já pronta. */
export const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waMessage)}`;

export const site = {
  name: "Brili",
  tagline: "Sites profissionais sob medida",
  email: "brilisystems.ofc@gmail.com",
  whatsapp,
  location: "Fortaleza, Brasil",
  // CTA principal: chamada direta no WhatsApp com apelo de necessidade.
  ctaPrimary: { label: "Quero vender mais", href: waHref },
  ctaLogin: { label: "Ver trabalhos", href: "#trabalhos" },
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Trabalhos", href: "#trabalhos" },
  { label: "Disciplinas", href: "#recursos" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#orcamento" },
];

/** Segmentos atendidos, exibidos na faixa abaixo do hero. */
export const socialLogos: string[] = [
  "Estética",
  "Restaurantes",
  "Pet shop",
  "Moda",
  "Joalheria",
  "Automotivo",
];

/** Barra de promoção fina no topo (fechável). */
export const promo = {
  text: "Por tempo limitado — 20% OFF no seu primeiro projeto.",
  couponLabel: "Cupom:",
  coupon: "BRILI20",
  href: "#orcamento",
};
