"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Plus } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import { SectionEyebrow } from "./TemplateServices";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Loja / produtos do template. Cards com "foto" (emoji), preço, tag e um
 * botão de carrinho fake (apenas visual — é uma demonstração).
 * → Para produtos reais: troque o bloco do emoji por <img> e ligue o botão.
 */
export default function TemplateProducts({
  config,
}: {
  config: TemplateConfig;
}) {
  const products = config.products;
  if (!products) return null;

  return (
    <section id="loja" className="py-14 sm:py-24" style={{ background: "var(--t-surface)" }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow
          eyebrow={products.eyebrow}
          title={products.title}
          subtitle={products.subtitle}
        />

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {products.items.map((p) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              className="group overflow-hidden rounded-3xl"
              style={{ background: "var(--t-bg)", border: "1px solid var(--t-border)" }}
            >
              {/* "foto" do produto */}
              <div
                className="relative grid aspect-[4/3] place-items-center overflow-hidden"
                style={{
                  background: `linear-gradient(150deg, ${config.theme.heroFrom}, var(--t-surface))`,
                }}
              >
                <span className="text-6xl transition-transform duration-500 group-hover:scale-110">
                  {p.emoji ?? "🛍️"}
                </span>
                {p.tag && (
                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold"
                    style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
                  >
                    {p.tag}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold sm:text-base" style={{ color: "var(--t-ink)" }}>
                    {p.name}
                  </h3>
                  <p className="text-lg font-extrabold" style={{ color: "var(--t-primary)" }}>
                    {p.price}
                  </p>
                </div>
                <button
                  aria-label={`Adicionar ${p.name} ao carrinho`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform hover:scale-110"
                  style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
          >
            <ShoppingBag className="h-4 w-4" />
            {products.cta ?? "Ver catálogo completo"}
          </a>
        </div>
      </div>
    </section>
  );
}
