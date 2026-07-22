"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ProductMock } from "@/components/mockups";
import { products } from "@/lib/config/products";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Grid de produtos (referência Squarespace).
 * 4 cards com mockup; no hover o card eleva, o glow acende e a seta desliza.
 * Reveal com stagger ao entrar na viewport.
 */
export default function ProductGrid() {
  return (
    <section id="produtos" className="relative py-16 sm:py-24 lg:py-32">
      <div className="container-brili">
        <SectionHeading
          eyebrow="Tudo em um só lugar"
          title={
            <>
              Uma plataforma, <span className="accent-serif">todas</span> as
              ferramentas
            </>
          }
          subtitle="De domínio a loja online: cada peça funciona junta, sem plugins nem dor de cabeça."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-5 shadow-card transition-colors duration-300 hover:border-brand-400/30"
              >
                {/* Glow do card no hover */}
                <div
                  className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b ${product.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-cloud-muted transition-all duration-300 group-hover:border-brand-400/50 group-hover:bg-brand-600/20 group-hover:text-cloud">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <h3 className="mb-1.5 text-lg font-semibold text-cloud">
                    {product.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-cloud-muted">
                    {product.description}
                  </p>

                  {/* Mockup do produto */}
                  <div className="mt-auto">
                    <ProductMock kind={product.mock} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
