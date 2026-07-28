"use client";

import { Check, Minus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { comparison } from "@/lib/config/work";
import { waHref } from "@/lib/config/site";

/**
 * COMPARATIVO — a única seção clara da página.
 *
 * A inversão de cor existe para criar o pico de contraste do documento e
 * marcar o momento em que o argumento fica direto. Duas colunas: à esquerda o
 * cenário comum (cinza, ícone neutro), à direita a Brili (preto, marca roxa).
 */
export default function Comparison() {
  return (
    <section className="bg-paper py-28 text-paper-ink sm:py-36 lg:py-44">
      <div className="container-brili">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-paper-soft">
            <span className="font-display text-xs tabular-nums tracking-[0.2em]">(05)</span>
            Comparativo
          </span>
          <h2 className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            A diferença aparece no segundo mês
          </h2>
          <p className="mt-7 text-[17px] leading-relaxed text-paper-soft">
            Não é sobre ter um site bonito. É sobre o que ele faz quando ninguém
            está olhando.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 lg:grid-cols-2">
          {/* cenário comum */}
          <div className="bg-paper p-8 sm:p-12">
            <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-paper-soft">
              {comparison.them.label}
            </h3>
            <ul className="mt-9 flex flex-col gap-5">
              {comparison.them.points.map((p) => (
                <li key={p} className="flex gap-4 text-[15px] leading-relaxed text-paper-soft">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-black/25" strokeWidth={1.5} />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Brili */}
          <div className="bg-paper-muted p-8 sm:p-12">
            <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-brand-700">
              {comparison.us.label}
            </h3>
            <ul className="mt-9 flex flex-col gap-5">
              {comparison.us.points.map((p) => (
                <li key={p} className="flex gap-4 text-[15px] leading-relaxed text-paper-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-[19px] font-medium text-paper-ink">
            Cansado de um site que não traz clientes?
          </p>
          <Button href={waHref} target="_blank" rel="noopener noreferrer" size="lg">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Quero um site que vende
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
