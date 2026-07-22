/**
 * Cards da galeria de templates na home da Brili.
 * Cada card representa um nicho. Quando `slug` existe e `available` é true,
 * o card abre o demo em /templates/<slug> (nova aba). Os demais mostram "Em breve".
 *
 * → Para publicar um novo nicho: crie o config em lib/templates/, registre em
 *   lib/templates/registry.ts e marque aqui `available: true` com o `slug`.
 */
export type GalleryTemplate = {
  name: string; // nome do nicho exibido
  category: string;
  emoji: string;
  slug?: string; // rota do demo (se houver)
  available: boolean;
  gradient: string; // fundo do thumbnail (Tailwind)
  text: string; // cor do texto sobre o thumbnail
};

export const templates: GalleryTemplate[] = [
  {
    name: "Pet Shop",
    category: "Petshop & veterinário",
    emoji: "🐾",
    slug: "pet-shop",
    available: true,
    gradient: "from-[#FF7A1A] to-[#FFB25E]",
    text: "text-white",
  },
  {
    name: "Clínica",
    category: "Saúde & bem-estar",
    emoji: "🩺",
    slug: "clinica",
    available: true,
    gradient: "from-[#1E6FE0] to-[#67C7E8]",
    text: "text-white",
  },
  {
    name: "Loja",
    category: "Varejo & e-commerce",
    emoji: "🛍️",
    slug: "loja",
    available: true,
    gradient: "from-[#0F0E15] to-[#3C1A78]",
    text: "text-white",
  },
  {
    name: "Restaurante",
    category: "Gastronomia & delivery",
    emoji: "🍽️",
    slug: "restaurante",
    available: true,
    gradient: "from-[#D9481F] to-[#F0A531]",
    text: "text-white",
  },
  {
    name: "Beleza",
    category: "Salão & estética",
    emoji: "💇",
    slug: "beleza",
    available: true,
    gradient: "from-[#B0446C] to-[#F0A6C4]",
    text: "text-white",
  },
  {
    name: "Serviços",
    category: "Profissionais & obras",
    emoji: "🔧",
    slug: "servicos",
    available: true,
    gradient: "from-[#2B6E4F] to-[#7FD1A6]",
    text: "text-white",
  },
];
