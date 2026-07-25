"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, PawPrint } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import { fadeUp, staggerContainer, EASE } from "@/lib/motion";
import VetHeroArt from "@/components/templates/art/VetHeroArt";

/**
 * Hero do template. Gradiente quente do tema, título com palavra destacada na
 * cor primária, CTAs e uma "foto" (placeholder com emoji + selos flutuantes).
 * → Para foto real: troque o bloco do emoji por <img> mantendo o rounded-[2rem].
 */
export default function TemplateHero({ config }: { config: TemplateConfig }) {
  const { hero, contact } = config;
  const wa = contact.whatsapp;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(160deg, ${config.theme.heroFrom}, ${config.theme.heroTo})`,
      }}
    >
      {/* patinhas decorativas ao fundo */}
      <PawPrint
        className="pointer-events-none absolute left-[6%] top-24 h-10 w-10 rotate-[-20deg] opacity-10"
        style={{ color: "var(--t-primary)" }}
      />
      <PawPrint
        className="pointer-events-none absolute right-[10%] top-40 h-8 w-8 rotate-12 opacity-10"
        style={{ color: "var(--t-primary)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
        {/* Texto */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="visible"
        >
          {hero.badge && (
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold"
              style={{
                background: "var(--t-surface)",
                color: "var(--t-primary)",
                border: "1px solid var(--t-border)",
              }}
            >
              {hero.badge}
            </motion.span>
          )}

          <motion.h1
            variants={fadeUp}
            className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl"
            style={{ color: "var(--t-ink)" }}
          >
            {hero.title}{" "}
            {hero.highlight && (
              <span style={{ color: "var(--t-primary)" }}>{hero.highlight}</span>
            )}
            {hero.titleAfter ? ` ${hero.titleAfter}` : ""}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-md text-lg leading-relaxed"
            style={{ color: "var(--t-muted)" }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href={wa ? `https://wa.me/${wa}` : "#contato"}
              target={wa ? "_blank" : undefined}
              rel={wa ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
            >
              {hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </a>
            {hero.ctaSecondary && (
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-colors"
                style={{
                  background: "var(--t-surface)",
                  color: "var(--t-ink)",
                  border: "1px solid var(--t-border)",
                }}
              >
                {hero.ctaSecondary}
              </a>
            )}
          </motion.div>

          {/* Stats */}
          {hero.stats && (
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-8"
            >
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <div
                    className="text-2xl font-extrabold"
                    style={{ color: "var(--t-ink)" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-sm" style={{ color: "var(--t-muted)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* "Foto" do hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xs sm:max-w-md"
        >
          {hero.art === "vet" ? (
            /* Ilustração 3D (SVG) — ver components/templates/art/VetHeroArt */
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/25 sm:rounded-[2.5rem]">
              <VetHeroArt className="block aspect-square w-full" />
            </div>
          ) : (
            <div
              className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-[2rem] shadow-2xl sm:aspect-square sm:rounded-[2.5rem]"
              style={{
                background: `linear-gradient(150deg, var(--t-primary), ${config.theme.accent})`,
              }}
            >
              <span className="text-[6.5rem] drop-shadow-lg sm:text-[11rem]">
                {hero.emoji ?? "🐾"}
              </span>
              {/* brilho */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
            </div>
          )}

          {/* selo flutuante: avaliação */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-8 flex items-center gap-2 rounded-2xl px-4 py-2.5 shadow-xl"
            style={{ background: "var(--t-surface)" }}
          >
            <Star
              className="h-5 w-5"
              style={{ color: "#F5B400", fill: "#F5B400" }}
            />
            <div className="leading-tight">
              <div className="text-sm font-extrabold" style={{ color: "var(--t-ink)" }}>
                4,9 / 5
              </div>
              <div className="text-xs" style={{ color: "var(--t-muted)" }}>
                +2 mil avaliações
              </div>
            </div>
          </motion.div>

          {/* selo flutuante: agendamento */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-3 -right-2 flex items-center gap-2 rounded-2xl px-4 py-2.5 shadow-xl"
            style={{ background: "var(--t-surface)" }}
          >
            <span
              className="grid h-8 w-8 place-items-center rounded-full text-sm"
              style={{ background: "var(--t-accent)", color: "#fff" }}
            >
              ✓
            </span>
            <div className="text-sm font-bold" style={{ color: "var(--t-ink)" }}>
              {hero.floatingBadge ?? "Agende online"}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
