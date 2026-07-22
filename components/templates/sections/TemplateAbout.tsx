"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import Reveal from "@/components/ui/Reveal";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Seção "Sobre" — texto + pontos fortes à esquerda, "foto" (emoji) + stats
 * à direita. Layout split que inverte no mobile.
 */
export default function TemplateAbout({ config }: { config: TemplateConfig }) {
  const about = config.about;
  if (!about) return null;

  return (
    <section id="sobre" className="py-14 sm:py-24" style={{ background: "var(--t-bg)" }}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* Texto */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
        >
          {about.eyebrow && (
            <motion.span
              variants={fadeUp}
              className="text-sm font-extrabold uppercase tracking-wider"
              style={{ color: "var(--t-primary)" }}
            >
              {about.eyebrow}
            </motion.span>
          )}
          <motion.h2
            variants={fadeUp}
            className="mt-2 text-3xl font-extrabold sm:text-4xl"
            style={{ color: "var(--t-ink)" }}
          >
            {about.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "var(--t-muted)" }}
          >
            {about.text}
          </motion.p>

          {about.points && (
            <motion.ul variants={fadeUp} className="mt-6 space-y-3">
              {about.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ background: "var(--t-accent)", color: "#fff" }}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-medium" style={{ color: "var(--t-ink)" }}>
                    {p}
                  </span>
                </li>
              ))}
            </motion.ul>
          )}
        </motion.div>

        {/* Visual + stats */}
        <Reveal direction="left" className="relative">
          <div
            className="grid aspect-[4/5] place-items-center overflow-hidden rounded-[2.5rem] shadow-xl"
            style={{
              background: `linear-gradient(150deg, var(--t-accent), var(--t-primary))`,
            }}
          >
            <span className="text-[9rem] drop-shadow-lg">{about.emoji ?? "🏠"}</span>
          </div>

          {about.stats && (
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 gap-3">
              {about.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl px-5 py-3 text-center shadow-xl"
                  style={{ background: "var(--t-surface)", border: "1px solid var(--t-border)" }}
                >
                  <div className="text-xl font-extrabold" style={{ color: "var(--t-primary)" }}>
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold" style={{ color: "var(--t-muted)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
