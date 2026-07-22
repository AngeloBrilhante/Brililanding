"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { CodeMock } from "@/components/mockups";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

const points = [
  "Você conta a ideia; a nossa equipe escreve o código.",
  "Hospedagem, domínio e segurança de nível empresarial inclusos.",
  "Cresça sem trocar de site — a estrutura acompanha o seu negócio.",
];

/**
 * Seção "Velocidade & entrega": texto à esquerda, mockup (código + site pronto)
 * à direita sobre um bloco de cor vibrante. Tudo entra com reveal no scroll.
 */
export default function VibeCoding() {
  return (
    <section id="vibe" className="relative py-16 sm:py-24 lg:py-32">
      <div className="container-brili">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texto */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={inViewport}
          >
            <motion.span variants={fadeUp} className="eyebrow mb-4">
              <Zap className="h-4 w-4 text-brand-400" />
              Velocidade real
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl"
            >
              Seu site no ar antes do{" "}
              <span className="accent-serif">café esfriar</span>.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-lg text-lg leading-relaxed text-cloud-muted"
            >
              A Brili une design caprichado com uma base técnica de verdade —
              código limpo, rápido e seguro. Você lança com confiança e evolui
              sem dor de cabeça.
            </motion.p>

            <motion.ul variants={fadeUp} className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-cloud-muted">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600/25 text-brand-300">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                      <path
                        d="M5 12l4 4 10-10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp} className="mt-9">
              <Button href="#orcamento" variant="primary" size="lg">
                Pedir orçamento
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Mockup sobre bloco vibrante */}
          <Reveal direction="left" className="relative">
            <div className="relative rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-800 p-6 shadow-glow sm:p-10">
              {/* textura de brilho */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
              <div className="relative animate-float-slow">
                <CodeMock />
              </div>
              {/* selo flutuante */}
              <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-800/95 px-4 py-2.5 shadow-card backdrop-blur">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-gradient text-white">
                  <Zap className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-cloud">
                    Publicado
                  </div>
                  <div className="text-xs text-cloud-faint">em 38 segundos</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
