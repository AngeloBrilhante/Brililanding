"use client";

/**
 * Fundo "aurora": blobs de gradiente roxo desfocados que se movem lentamente.
 * CSS puro (keyframes gradient-pan/float) — barato e suave. Reutilizado no
 * hero e no CTA final. `pointer-events-none` para não bloquear a interface.
 */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* halo radial central */}
      <div className="absolute left-1/2 top-1/3 h-[640px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(124,58,237,0.30)_0%,_rgba(10,10,15,0)_70%)]" />
      {/* blobs animados — blur menor no mobile por performance */}
      <div className="absolute -left-24 top-10 h-[380px] w-[380px] animate-float rounded-full bg-brand-600/25 blur-[60px] sm:blur-[120px]" />
      <div className="absolute right-[-6%] top-24 h-[420px] w-[420px] animate-float-slow rounded-full bg-fuchsia-600/20 blur-[60px] sm:blur-[130px]" />
      <div className="absolute bottom-[-10%] left-1/3 h-[360px] w-[360px] animate-float rounded-full bg-brand-500/20 blur-[60px] sm:blur-[120px]" />
      {/* faixa de gradiente que "panela" horizontalmente */}
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(120deg,_rgba(124,58,237,0.10),_rgba(168,85,247,0.06),_rgba(109,40,217,0.10))] bg-[length:200%_200%] animate-gradient-pan" />
    </div>
  );
}
