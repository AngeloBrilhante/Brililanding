"use client";

import Reveal from "@/components/ui/Reveal";
import { process } from "@/lib/config/work";

/**
 * PROCESSO — quatro etapas em colunas, ligadas por um fio horizontal.
 * A régua no topo de cada coluna dá a sensação de linha do tempo sem
 * desenhar nenhuma decoração extra.
 */
export default function Process() {
  return (
    <section id="processo" className="py-28 sm:py-36 lg:py-44">
      <div className="container-brili">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-20">
          <Reveal>
            <span className="eyebrow">
              <span className="index-num">(04)</span>
              Processo
            </span>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Do primeiro contato ao ar em duas semanas
            </h2>
            <p className="mt-7 max-w-md text-[17px] leading-relaxed text-cloud-muted">
              Sem reunião desnecessária e sem etapa surpresa. Você acompanha cada
              entrega e aprova antes de seguir.
            </p>
          </Reveal>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.07}>
                <div className="border-t border-white/[0.12] pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="index-num">{p.step}</span>
                    <span className="text-[13px] text-cloud-faint">{p.duration}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-cloud">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-cloud-muted">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
