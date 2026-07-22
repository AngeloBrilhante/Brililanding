"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import { SectionEyebrow } from "./TemplateServices";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Depoimentos — cards com 5 estrelas, citação e autor (avatar em emoji).
 */
export default function TemplateTestimonials({
  config,
}: {
  config: TemplateConfig;
}) {
  const t = config.testimonials;
  if (!t) return null;

  return (
    <section className="py-14 sm:py-24" style={{ background: "var(--t-surface)" }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow eyebrow={t.eyebrow} title={t.title} />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {t.items.map((item) => (
            <motion.figure
              key={item.name}
              variants={fadeUp}
              className="flex flex-col rounded-3xl p-6"
              style={{ background: "var(--t-bg)", border: "1px solid var(--t-border)" }}
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4"
                    style={{ color: "#F5B400", fill: "#F5B400" }}
                  />
                ))}
              </div>
              <blockquote
                className="flex-1 text-[15px] leading-relaxed"
                style={{ color: "var(--t-ink)" }}
              >
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full text-xl"
                  style={{ background: "var(--t-primary)" }}
                >
                  {item.emoji ?? "🐾"}
                </span>
                <div>
                  <div className="text-sm font-bold" style={{ color: "var(--t-ink)" }}>
                    {item.name}
                  </div>
                  {item.role && (
                    <div className="text-xs" style={{ color: "var(--t-muted)" }}>
                      {item.role}
                    </div>
                  )}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
