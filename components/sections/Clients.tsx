import { socialLogos } from "@/lib/config/site";

/**
 * Faixa de prova social. Estática de propósito — o brief pede nada contínuo,
 * então o marquee infinito saiu. Uma linha fina, cinza, sem card e sem borda
 * arredondada: só uma régua tipográfica separando o hero do conteúdo.
 */
export default function Clients() {
  return (
    <section className="border-y border-white/[0.06]">
      <div className="container-brili py-10 sm:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
          <p className="shrink-0 text-xs uppercase tracking-[0.2em] text-cloud-faint">
            Segmentos que atendemos
          </p>

          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-8">
            {socialLogos.slice(0, 6).map((name) => (
              <li
                key={name}
                className="font-display text-lg font-medium tracking-tight text-cloud-faint transition-colors duration-300 hover:text-cloud-muted"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
