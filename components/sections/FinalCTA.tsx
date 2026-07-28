"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { site } from "@/lib/config/site";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * CTA final (âncora #orcamento).
 *
 * Um bloco quase vazio: título enorme, uma linha de texto, dois caminhos de
 * contato. Sem caixa, sem borda, sem aurora — o espaço em volta é o design.
 */
export default function FinalCTA() {
  return (
    <section id="orcamento" className="relative isolate overflow-hidden py-32 sm:py-44 lg:py-52">
      {/* brilho roxo ambiente atrás da chamada final */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[600px] w-[720px] rounded-full bg-brand-600/20 blur-[140px]"
      />
      <div className="container-brili">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="max-w-4xl"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            <span className="index-num">(06)</span>
            Contato
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-8 text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.96] tracking-[-0.035em]"
          >
            Vamos construir
            <br />o <span className="accent-serif">seu</span>.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-10 max-w-lg text-[17px] leading-relaxed text-cloud-muted"
          >
            Conte o que o seu negócio precisa resolver. Respondemos em algumas
            horas com uma proposta objetiva — sem reunião obrigatória.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center gap-3">
            <Button
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Falar no WhatsApp
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={`mailto:${site.email}`} variant="outline" size="lg">
              {site.email}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
