"use client";

import { motion } from "framer-motion";
import type { TemplateConfig } from "@/lib/templates/types";
import { ServiceIcon } from "@/components/templates/icons";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Grade de serviços do template. Cards com ícone, descrição e preço,
 * que elevam no hover. Cores do tema.
 */
export default function TemplateServices({
  config,
}: {
  config: TemplateConfig;
}) {
  const { services } = config;

  return (
    <section id="servicos" className="py-14 sm:py-24" style={{ background: "var(--t-bg)" }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow eyebrow={services.eyebrow} title={services.title} subtitle={services.subtitle} />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.items.map((item) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="rounded-3xl p-6 transition-shadow hover:shadow-xl"
              style={{ background: "var(--t-surface)", border: "1px solid var(--t-border)" }}
            >
              <span
                className="mb-4 grid h-14 w-14 place-items-center rounded-2xl"
                style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
              >
                <ServiceIcon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-xl font-bold" style={{ color: "var(--t-ink)" }}>
                {item.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                {item.desc}
              </p>
              {item.price && (
                <p className="mt-4 text-sm font-bold" style={{ color: "var(--t-accent)" }}>
                  {item.price}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Cabeçalho de seção do template (reaproveitado nas seções internas). */
export function SectionEyebrow({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewport}
      className={center ? "text-center" : "text-left"}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="text-sm font-extrabold uppercase tracking-wider"
          style={{ color: "var(--t-primary)" }}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={`mt-2 text-3xl font-extrabold sm:text-4xl ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        style={{ color: "var(--t-ink)" }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-3 text-lg ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}
          style={{ color: "var(--t-muted)" }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
