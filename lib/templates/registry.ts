import type { TemplateConfig } from "./types";
import { petShop } from "./pet-shop";
import { clinica } from "./clinica";
import { loja } from "./loja";
import { restaurante } from "./restaurante";
import { joias } from "./joias";
import { automotivo } from "./automotivo";

/**
 * Registro central de templates disponíveis.
 * A chave é o slug usado na URL (/templates/<slug>).
 * Novos nichos: importe o config e adicione aqui.
 */
export const templateRegistry: Record<string, TemplateConfig> = {
  [petShop.slug]: petShop,
  [clinica.slug]: clinica,
  [loja.slug]: loja,
  [restaurante.slug]: restaurante,
  [joias.slug]: joias,
  [automotivo.slug]: automotivo,
};

export const templateSlugs = Object.keys(templateRegistry);

export function getTemplate(slug: string): TemplateConfig | undefined {
  return templateRegistry[slug];
}
