/**
 * Tipos do "motor de templates".
 * Cada nicho (pet shop, clínica, loja...) é apenas um TemplateConfig:
 * um tema (cores/fontes via CSS variables) + conteúdo estruturado.
 * As seções são componentes reutilizáveis que leem esses dados.
 * → Para criar um novo template: copie lib/templates/pet-shop.ts, ajuste
 *   tema e textos, e registre em lib/templates/registry.ts.
 */

export type TemplateTheme = {
  bg: string; // fundo da página
  surface: string; // cartões/superfícies
  ink: string; // texto principal
  muted: string; // texto secundário
  border: string; // bordas
  primary: string; // cor de marca do template
  primaryInk: string; // texto sobre a cor primária
  accent: string; // cor de apoio
  heroFrom: string; // gradiente do hero (início)
  heroTo: string; // gradiente do hero (fim)
  display: string; // CSS var da fonte de títulos (ex.: "var(--font-poppins)")
  body: string; // CSS var da fonte de corpo
};

export type Stat = { value: string; label: string };

export type ServiceItem = {
  icon: string; // chave resolvida no componente (ver iconMap)
  name: string;
  desc: string;
  price?: string;
};

export type ProductItem = {
  name: string;
  price: string;
  tag?: string;
  emoji?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  emoji?: string;
};

export type TemplateConfig = {
  slug: string;
  niche: string; // "Pet Shop"
  businessName: string; // nome fictício do estabelecimento
  logoEmoji: string;
  tagline: string;
  metaDescription: string;

  theme: TemplateTheme;
  nav: { label: string; href: string }[];

  hero: {
    badge?: string;
    title: string;
    highlight?: string; // palavra destacada na cor primária
    titleAfter?: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary?: string;
    stats?: Stat[];
    emoji?: string; // foco visual do hero (placeholder de foto)
    art?: "vet"; // ilustração 3D no lugar do emoji (components/templates/art)
    floatingBadge?: string; // texto do selo flutuante (default "Agende online")
  };

  services: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    items: ServiceItem[];
  };

  products?: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    cta?: string; // texto do botão final (default "Ver catálogo completo")
    items: ProductItem[];
  };

  about?: {
    eyebrow?: string;
    title: string;
    text: string;
    points?: string[];
    stats?: Stat[];
    emoji?: string;
  };

  testimonials?: {
    eyebrow?: string;
    title: string;
    items: Testimonial[];
  };

  contact: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    phone: string;
    whatsapp?: string;
    address: string;
    hours: string;
    cta: string;
  };
};
