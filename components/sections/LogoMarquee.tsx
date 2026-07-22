"use client";

import { socialLogos } from "@/lib/config/site";

/**
 * Faixa de prova social — marquee infinito e suave.
 * Técnica: duplicamos a lista e animamos o trilho em -50% (translateX).
 * Como há duas cópias idênticas, o loop é perfeito e sem "salto".
 * `mask-x-fade` esmaece as bordas; pausa no hover para leitura.
 */
export default function LogoMarquee() {
  const row = [...socialLogos, ...socialLogos];

  return (
    <section className="border-y border-white/5 bg-ink-800/40 py-10">
      <div className="container-brili">
        <p className="mb-7 text-center text-xs uppercase tracking-[0.2em] text-cloud-faint">
          Marcas que já confiam na Brili
        </p>
      </div>

      <div className="mask-x-fade pause-on-hover relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-14 pr-14">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-medium text-cloud-faint/70 transition-colors hover:text-cloud"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
