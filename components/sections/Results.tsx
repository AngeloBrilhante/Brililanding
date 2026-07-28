"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import { metrics } from "@/lib/config/metrics";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * RESULTADOS — três números grandes, sem card e sem ícone.
 * O contraste vem do tamanho: o número domina, o texto sussurra.
 */
export default function Results() {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/[0.06] py-24 sm:py-32">
      {/* brilho roxo ambiente */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/2 -z-10 h-[420px] w-[620px] -translate-y-1/2 rounded-full bg-brand-500/15 blur-[130px]"
      />
      <div className="container-brili">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="grid gap-14 sm:grid-cols-3 sm:gap-10"
        >
          {metrics.map((m) => (
            <motion.div key={m.label} variants={fadeUp}>
              <div className="font-display text-[clamp(3rem,7vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-cloud">
                <CountUp
                  to={m.value}
                  decimals={m.decimals ?? 0}
                  prefix={m.prefix ?? ""}
                  suffix={m.suffix ?? ""}
                />
              </div>
              <div className="mt-6 text-[15px] font-medium text-cloud">{m.label}</div>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-cloud-faint">
                {m.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
