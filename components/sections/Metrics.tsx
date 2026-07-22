"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import { metrics } from "@/lib/config/metrics";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Métricas/benefícios — 3 blocos com números em count-up ao entrar na viewport.
 * Card com brilho sutil no topo; ícone em pílula de vidro.
 */
export default function Metrics() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32">
      <div className="container-brili">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="grid gap-5 md:grid-cols-3"
        >
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8"
              >
                {/* linha de brilho superior */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>

                <div className="font-display text-5xl font-semibold tracking-tight text-cloud">
                  <CountUp
                    to={m.value}
                    decimals={m.decimals ?? 0}
                    prefix={m.prefix ?? ""}
                    suffix={m.suffix ?? ""}
                  />
                </div>
                <div className="mt-3 text-lg font-medium text-cloud">
                  {m.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-cloud-muted">
                  {m.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
