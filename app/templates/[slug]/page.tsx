import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TemplateSite from "@/components/templates/TemplateSite";
import { getTemplate, templateSlugs } from "@/lib/templates/registry";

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
  return <TemplateSite config={config} />;
}
