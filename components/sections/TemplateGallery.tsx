"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { templates } from "@/lib/config/templates";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Galeria de templates — carrossel horizontal de nichos.
 * Cards com demo disponível abrem /templates/<slug> em NOVA ABA (parece um site
 * real e o link é compartilhável). Cards sem demo mostram "Em breve".
 * - Scroll horizontal com snap + botões prev/next.
 * - Hover: escala + o rótulo inferior sobe.
 */
export default function TemplateGallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="templates" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="container-brili">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Modelos por segmento"
            title={
              <>
                Veja um site pronto do <span className="accent-serif">seu</span> ramo
              </>
            }
            subtitle="Clique e explore um modelo real do seu segmento — é assim que o site da sua empresa pode ficar."
          />
          <div className="flex shrink-0 gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Anterior"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cloud-muted transition-all hover:border-brand-400/50 hover:text-cloud"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Próximo"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cloud-muted transition-all hover:border-brand-400/50 hover:text-cloud"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Trilho */}
      <motion.div
        ref={trackRef}
        variants={staggerContainer(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewport}
        className="no-scrollbar mask-x-fade mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-6 lg:px-8"
      >
        {templates.map((t) => {
          const isLink = t.available && t.slug;
          const Wrapper = (isLink ? "a" : "div") as React.ElementType;
          const linkProps = isLink
            ? {
                href: `/templates/${t.slug}`,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <motion.article
              key={t.name}
              variants={fadeUp}
              className="shrink-0 snap-start"
            >
              <Wrapper
                {...linkProps}
                className={`group relative block aspect-[4/5] w-[248px] overflow-hidden rounded-3xl border border-white/10 sm:w-[288px] ${
                  isLink ? "cursor-pointer" : "cursor-default"
                }`}
                aria-label={
                  isLink ? `Abrir modelo de ${t.name} em nova aba` : `${t.name} — em breve`
                }
              >
                {/* fundo do template */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${t.gradient} transition-transform duration-700 ease-out ${
                    isLink ? "group-hover:scale-105" : "opacity-70 grayscale-[0.3]"
                  }`}
                />
                {/* barra de janela fake */}
                <div className="absolute left-4 right-4 top-4 flex items-center gap-1.5 opacity-70">
                  <span className="h-2 w-2 rounded-full bg-black/20" />
                  <span className="h-2 w-2 rounded-full bg-black/20" />
                  <span className="h-2 w-2 rounded-full bg-black/20" />
                </div>

                {/* selo status */}
                <div className="absolute right-4 top-3.5">
                  {isLink ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      <ExternalLink className="h-3 w-3" />
                      Ver demo
                    </span>
                  ) : (
                    <span className="rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      Em breve
                    </span>
                  )}
                </div>

                {/* conteúdo */}
                <div
                  className={`absolute inset-0 flex flex-col justify-center p-7 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${t.text}`}
                >
                  <span className="text-5xl drop-shadow-md">{t.emoji}</span>
                  <span className="mt-3 font-display text-3xl font-semibold leading-tight">
                    {t.name}
                  </span>
                  <span className="mt-1 text-sm opacity-80">{t.category}</span>
                </div>

                {/* rótulo inferior */}
                {isLink && (
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/35 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
                    Abrir modelo de {t.name} →
                  </div>
                )}
              </Wrapper>
            </motion.article>
          );
        })}
      </motion.div>

      <p className="container-brili mt-8 text-center text-sm text-cloud-faint">
        Não achou o seu segmento?{" "}
        <a href="#orcamento" className="text-brand-300 underline-offset-4 hover:underline">
          Fazemos um modelo sob medida.
        </a>
      </p>
    </section>
  );
}
