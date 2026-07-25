import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TemplateSite from "@/components/templates/TemplateSite";
import BriliPetSite from "@/components/templates/petshop/BriliPetSite";
import ClinicaSite from "@/components/templates/clinica/ClinicaSite";
import LojaSite from "@/components/templates/loja/LojaSite";
import RestauranteSite from "@/components/templates/restaurante/RestauranteSite";
import JoiasSite from "@/components/templates/joias/JoiasSite";
import AutomotivoSite from "@/components/templates/automotivo/AutomotivoSite";
import { getTemplate, templateSlugs } from "@/lib/templates/registry";

/**
 * Templates com layout sob medida (fora do motor genérico).
 * O config em lib/templates/ segue valendo para metadados e para a galeria.
 */
const CUSTOM_LAYOUTS: Record<string, () => JSX.Element> = {
  "pet-shop": BriliPetSite,
  clinica: ClinicaSite,
  loja: LojaSite,
  restaurante: RestauranteSite,
  joias: JoiasSite,
  automotivo: AutomotivoSite,
};

/**
 * Rota de cada template-demo: /templates/<slug> (ex.: /templates/pet-shop).
 * Gerada estaticamente para todos os slugs registrados; slug inválido → 404.
 */
export function generateStaticParams() {
  return templateSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const config = getTemplate(params.slug);
  if (!config) return { title: "Template não encontrado" };
  return {
    title: `${config.businessName} — ${config.niche} (modelo Brili)`,
    description: config.metaDescription,
  };
}

export default function TemplatePage({
  params,
}: {
  params: { slug: string };
}) {
  const config = getTemplate(params.slug);
  if (!config) notFound();

  const Custom = CUSTOM_LAYOUTS[params.slug];
  if (Custom) return <Custom />;

  return <TemplateSite config={config} />;
}
