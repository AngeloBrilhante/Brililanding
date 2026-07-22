"use client";

import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import Aurora from "@/components/ui/Aurora";
import Button from "@/components/ui/Button";
import { site } from "@/lib/config/site";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * CTA final / ORÇAMENTO (âncora #orcamento — destino dos botões de preço).
 * Bloco grande com aurora e um convite para conversar pelo WhatsApp.
 */
export default function FinalCTA() {
  return (
    <section id="orcamento" className="relative py-14 sm:py-24">
      <div className="container-brili">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-ink-800/60 px-6 py-20 text-center sm:px-16 sm:py-28">
          <Aurora />
          {/* borda com brilho */}
          <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-brand-400/20" />

          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={inViewport}
            className="relative mx-auto max-w-2xl"
          >
            <motion.span
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-cloud-muted"
            >
              <Sparkles className="h-4 w-4 text-brand-300" />
              Vamos conversar — sem compromisso
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="text-balance text-4xl font-semibold leading-[1.05] sm:text-6xl"
            >
              Vamos construir o seu{" "}
              <span className="accent-serif">site</span>?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-xl text-lg text-cloud-muted"
            >
              Conte pra gente sobre o seu negócio. Respondemos rápido no WhatsApp
              com uma proposta sob medida e os próximos passos.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Button
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                <MessageCircle className="h-5 w-5" />
                Pedir orçamento no WhatsApp
              </Button>
              <Button href="#templates" variant="outline" size="lg" magnetic={false}>
                Ver modelos
              </Button>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-5 text-sm text-cloud-faint">
              Ou envie um e-mail para{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-brand-300 underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
