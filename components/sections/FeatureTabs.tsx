"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { BuilderMock, CodeMock, DesignMock } from "@/components/mockups";
import { featureTabs } from "@/lib/config/features";
import { EASE, fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Features com tabs (referência "pronto para devs, amigável para iniciantes").
 * - A pílula ativa desliza entre as abas via layoutId (animação compartilhada).
 * - O conteúdo troca com AnimatePresence (fade + slide), sem "pulo" de layout.
 */
function TabMock({ kind }: { kind: "builder" | "code" | "design" }) {
  if (kind === "builder") return <BuilderMock />;
  if (kind === "design") return <DesignMock />;
  return <CodeMock />;
}

export default function FeatureTabs() {
  const [active, setActive] = useState(featureTabs[0].id);
  const tab = featureTabs.find((t) => t.id === active) ?? featureTabs[0];

  return (
    <section id="recursos" className="relative py-16 sm:py-24 lg:py-32">
      <div className="container-brili">
        <SectionHeading
          eyebrow="Por que a Brili"
          title={
            <>
              Cada detalhe pensado para o seu{" "}
              <span className="accent-serif">negócio</span>
            </>
          }
          subtitle="Seja qual for o seu segmento, a gente entrega um site à sua altura."
        />

        {/* Abas */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {featureTabs.map((t) => {
            const Icon = t.icon;
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-cloud-muted hover:text-cloud"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0 -z-10 rounded-full bg-brand-gradient shadow-glow"
                  />
                )}
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Conteúdo da aba */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
            >
              {/* Texto + cards */}
              <div>
                <h3 className="text-3xl font-semibold leading-tight text-cloud sm:text-4xl">
                  {tab.headline}
                </h3>
                <p className="mt-4 max-w-lg text-cloud-muted">
                  {tab.description}
                </p>

                <motion.div
                  variants={staggerContainer(0.08)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={inViewport}
                  className="mt-8 grid gap-4 sm:grid-cols-2"
                >
                  {tab.cards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <motion.div
                        key={card.title}
                        variants={fadeUp}
                        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-brand-400/30 hover:bg-white/[0.04]"
                      >
                        <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h4 className="mb-1 text-sm font-semibold text-cloud">
                          {card.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-cloud-muted">
                          {card.text}
                        </p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Mockup da aba */}
              <div className="relative">
                <div className="absolute -inset-6 rounded-[2.5rem] bg-brand-600/10 blur-3xl" />
                <div className="relative animate-float-slow">
                  <TabMock kind={tab.mock} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
