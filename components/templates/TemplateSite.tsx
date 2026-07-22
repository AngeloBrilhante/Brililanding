import type { CSSProperties } from "react";
import type { TemplateConfig } from "@/lib/templates/types";
import TemplateHeader from "./sections/TemplateHeader";
import TemplateHero from "./sections/TemplateHero";
import TemplateServices from "./sections/TemplateServices";
import TemplateProducts from "./sections/TemplateProducts";
import TemplateAbout from "./sections/TemplateAbout";
import TemplateTestimonials from "./sections/TemplateTestimonials";
import TemplateContact from "./sections/TemplateContact";
import TemplateFooter from "./sections/TemplateFooter";
import BriliBadge from "./BriliBadge";

/**
 * Monta um template-demo completo a partir do config.
 * Injeta o tema (cores/fontes) como CSS variables no wrapper .template-root —
 * todas as seções leem essas variáveis, então o mesmo layout serve qualquer nicho.
 * Seções opcionais (products/about/testimonials) se auto-ocultam se ausentes.
 */
export default function TemplateSite({ config }: { config: TemplateConfig }) {
  const t = config.theme;

  const themeVars = {
    "--t-bg": t.bg,
    "--t-surface": t.surface,
    "--t-ink": t.ink,
    "--t-muted": t.muted,
    "--t-border": t.border,
    "--t-primary": t.primary,
    "--t-primary-ink": t.primaryInk,
    "--t-accent": t.accent,
    "--t-display": t.display,
    "--t-body": t.body,
  } as CSSProperties;

  return (
    <div className="template-root min-h-screen" style={themeVars}>
      <TemplateHeader config={config} />
      <main>
        <TemplateHero config={config} />
        <TemplateServices config={config} />
        <TemplateProducts config={config} />
        <TemplateAbout config={config} />
        <TemplateTestimonials config={config} />
        <TemplateContact config={config} />
      </main>
      <TemplateFooter config={config} />
      <BriliBadge />
    </div>
  );
}
