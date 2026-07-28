"use client";

import Reveal from "@/components/ui/Reveal";
import { capabilities } from "@/lib/config/work";

/**
 * O QUE FAZEMOS — lista tipográfica, não grade de cards.
 *
 * Cada disciplina é uma linha separada por um fio. No hover a linha inteira
 * clareia e o título desliza 4px para a direita: a microinteração é o próprio
 * layout reagindo, sem sombra nem elevação.
 */
export default function Capabilities() {
  return (
    <section id="recursos" className="relative isolate overflow-hidden py-28 sm:py-36 lg:py-44">
      {/* brilho roxo ambiente (padrão intercalado entre as seções) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-12%] top-1/3 -z-10 h-[460px] w-[620px] -translate-y-1/2 rounded-full bg-brand-500/15 blur-[130px]"
      />
      <div className="container-brili">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">
            <span className="index-num">(03)</span>
            Disciplinas
          </span>
          <h2 className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Um time só, do começo ao fim
          </h2>
        </Reveal>

        <ul className="mt-16 border-t border-white/[0.08]">
          {capabilities.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06}>
              <div className="group grid gap-5 border-b border-white/[0.08] py-10 transition-colors duration-500 hover:bg-white/[0.015] sm:py-12 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                <span className="index-num lg:col-span-1">{c.index}</span>

                <h3 className="font-display text-2xl font-medium tracking-tight text-cloud transition-transform duration-500 ease-out will-change-transform group-hover:translate-x-1 sm:text-[1.75rem] lg:col-span-4">
                  {c.title}
                </h3>

                <p className="max-w-lg text-[15px] leading-relaxed text-cloud-muted lg:col-span-4">
                  {c.description}
                </p>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:col-span-3 lg:justify-end">
                  {c.items.map((item) => (
                    <li key={item} className="text-[13px] text-cloud-faint">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
