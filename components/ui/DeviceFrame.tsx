/**
 * Molduras de dispositivo — notebook e smartphone.
 *
 * São desenhadas em CSS puro (bordas, raios e um degradê sutil no alumínio),
 * sem imagem de moldura e sem sombra colorida. A tela recebe um screenshot
 * real de um site feito pela Brili (ver /public/mockups).
 *
 * Nada aqui anima: as molduras são estáticas por decisão de performance.
 */

export function LaptopFrame({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  // Sem `relative` fixo: quem chama pode posicionar a moldura com `absolute`
  // (o Tailwind resolveria `.relative` por cima e o posicionamento sumiria).
  return (
    <figure className={className}>
      {/* corpo / bisel */}
      <div className="rounded-t-2xl border border-white/[0.12] bg-gradient-to-b from-white/[0.14] to-white/[0.04] p-2 shadow-screen sm:p-2.5">
        <div className="overflow-hidden rounded-lg bg-ink-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={1280}
            height={800}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="block h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* base do notebook */}
      <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl border-x border-b border-white/[0.1] bg-gradient-to-b from-white/[0.1] to-white/[0.03] sm:h-3.5">
        <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-full bg-white/[0.12]" />
      </div>
    </figure>
  );
}

export function PhoneFrame({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="rounded-[2rem] border border-white/[0.14] bg-gradient-to-b from-white/[0.16] to-white/[0.05] p-1.5 shadow-screen">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-ink-800">
          {/* ilha da câmera */}
          <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black/80" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={390}
            height={844}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </figure>
  );
}
