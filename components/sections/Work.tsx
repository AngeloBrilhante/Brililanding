"use client";

import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { works, demos } from "@/lib/config/work";

/**
 * TRABALHOS — o miolo da página.
 *
 * Ritmo editorial: cada projeto ocupa uma faixa larga, com a imagem alternando
 * de lado e o texto ancorado na coluna oposta. Sem card, sem sombra colorida:
 * a imagem é o elemento, o resto é espaço.
 *
 * As capturas vêm de /public/mockups (demos reais publicados em /templates).
 */
export default function Work() {
  return (
    <section id="trabalhos" className="py-8 sm:py-12">
      <div className="container-brili">
        {/* cabeçalho da seção */}
        <Reveal className="flex flex-col gap-6 border-b border-white/[0.08] pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <span className="index-num">(02)</span>
              Trabalhos
            </span>
            <h2 className="mt-6 max-w-xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Modelos por segmento — prontos para navegar
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-relaxed text-cloud-muted">
            Uma seleção recente. Cada peça abre em uma versão navegável — pode
            clicar e rolar à vontade.
          </p>
        </Reveal>

        {/* cases */}
        <div className="mt-20 flex flex-col gap-28 sm:gap-36">
          {works.map((w, i) => {
            const flipped = i % 2 === 1;

            return (
              <Reveal key={w.client}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* imagem */}
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block lg:col-span-8 ${
                      flipped ? "lg:order-2 lg:col-start-5" : ""
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-ink-800 shadow-card">
                      <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-cloud-muted backdrop-blur">
                        Modelo
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={w.image}
                        alt={`Site de ${w.client} criado pela Brili`}
                        width={1100}
                        height={760}
                        loading="lazy"
                        decoding="async"
                        className="block aspect-[11/7] w-full object-cover object-top transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.02]"
                      />
                    </div>
                  </a>

                  {/* texto */}
                  <div className={`lg:col-span-4 ${flipped ? "lg:order-1 lg:col-start-1" : ""}`}>
                    <div className="flex items-center gap-3 text-cloud-faint">
                      <span className="index-num">{w.index}</span>
                      <span className="h-px flex-1 bg-white/[0.1]" />
                      <span className="text-xs tabular-nums">{w.year}</span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-cloud sm:text-3xl">
                      {w.client}
                    </h3>
                    <p className="mt-1.5 text-sm text-brand-400">{w.segment}</p>

                    <p className="mt-6 text-[15px] leading-relaxed text-cloud-muted">
                      {w.summary}
                    </p>

                    <dl className="mt-8 flex gap-10">
                      {w.results.map((r) => (
                        <div key={r.label}>
                          <dt className="font-display text-xl font-medium tracking-tight text-cloud">
                            {r.value}
                          </dt>
                          <dd className="mt-1 text-[13px] text-cloud-faint">{r.label}</dd>
                        </div>
                      ))}
                    </dl>

                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-9 inline-flex items-center gap-2 text-[15px] text-cloud"
                    >
                      <span className="link-underline">Abrir o projeto</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* grade secundária de demos */}
        <Reveal className="mt-28 border-t border-white/[0.08] pt-12 sm:mt-36">
          <p className="text-[15px] text-cloud-muted">
            Outros segmentos com modelo pronto para navegar
          </p>

          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {demos.map((d) => (
              <li key={d.name}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-ink-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={d.image}
                      alt={`Modelo de site para ${d.name}`}
                      width={1100}
                      height={760}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="link-underline text-[15px] text-cloud-muted transition-colors duration-200 group-hover:text-cloud">
                      {d.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-cloud-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
