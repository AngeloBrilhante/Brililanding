/**
 * Mockups ilustrativos (placeholders premium).
 * São blocos/SVG que representam telas de produto sem depender de imagens reais.
 * → Para trocar por screenshots reais: substitua o conteúdo de cada componente
 *   por <Image src="/mockups/xxx.png" .../> mantendo o mesmo wrapper.
 *
 * Todos são presentational (sem estado) — seguros para render no servidor.
 */

/* Barra de janela (três "semáforos") + barra de URL opcional. */
export function BrowserFrame({
  url,
  children,
  className = "",
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-800/90 shadow-card backdrop-blur ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        {url && (
          <div className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-xs text-cloud-faint">
            {url}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

/* Linhas/blocos genéricos reutilizados nos mockups */
const Bar = ({ w = "100%", h = 8 }: { w?: string; h?: number }) => (
  <span
    className="block rounded-full bg-white/10"
    style={{ width: w, height: h }}
  />
);

/* ---------- HERO: dashboard "Olá, Alex" ---------- */
export function DashboardMock() {
  const bars = [40, 62, 48, 78, 56, 90, 70, 84];
  return (
    <div className="grid grid-cols-[1fr_120px] gap-3 p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            <Bar w="90px" h={10} />
            <Bar w="60px" h={7} />
          </div>
          <span className="rounded-full bg-brand-gradient px-3 py-1 text-[10px] font-medium text-white">
            + Novo
          </span>
        </div>
        {/* KPIs */}
        <div className="grid grid-cols-3 gap-2">
          {["R$ 20.320", "1.284", "93,5%"].map((v, i) => (
            <div
              key={i}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
            >
              <div className="text-[11px] font-semibold text-cloud">{v}</div>
              <Bar w="70%" h={5} />
            </div>
          ))}
        </div>
        {/* Gráfico de barras (crescimento sutil via CSS) */}
        <div className="flex h-24 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] p-3">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-brand-700 to-brand-400"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      {/* Coluna lateral: donut de progresso */}
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3">
        <div
          className="grid h-16 w-16 place-items-center rounded-full"
          style={{
            background:
              "conic-gradient(#A855F7 0% 72%, rgba(255,255,255,0.08) 72% 100%)",
          }}
        >
          <div className="grid h-11 w-11 place-items-center rounded-full bg-ink-800 text-[11px] font-semibold text-cloud">
            72%
          </div>
        </div>
        <div className="w-full space-y-1.5">
          <Bar w="100%" h={6} />
          <Bar w="80%" h={6} />
          <Bar w="60%" h={6} />
        </div>
      </div>
    </div>
  );
}

/* ---------- HERO: telefone com card de reserva ---------- */
export function PhoneMock() {
  return (
    <div className="w-full overflow-hidden rounded-[1.6rem] border border-white/15 bg-ink-800 p-2 shadow-card">
      <div className="rounded-[1.2rem] bg-gradient-to-b from-ink-700 to-ink-800 p-3">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
        <div className="mb-3 flex items-center justify-between">
          <Bar w="50px" h={9} />
          <span className="h-6 w-6 rounded-full bg-brand-gradient" />
        </div>
        <div className="mb-3 h-20 rounded-xl bg-gradient-to-br from-brand-600/40 to-fuchsia-500/20" />
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="mb-1 text-[11px] font-semibold text-cloud">
            Mesa para 2
          </div>
          <div className="mb-2 text-[10px] text-cloud-faint">
            11:30 · 12 de maio
          </div>
          <div className="rounded-lg bg-brand-gradient py-1.5 text-center text-[10px] font-medium text-white">
            Confirmar
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- VIBE CODING: file explorer + app gerado ---------- */
export function CodeMock() {
  const files = [
    "public",
    "src",
    "components",
    "app/page.tsx",
    "styles.css",
    "index.html",
  ];
  return (
    <div className="grid grid-cols-[130px_1fr] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b12] shadow-card">
      {/* explorer */}
      <div className="border-r border-white/10 bg-black/30 p-3">
        <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium text-brand-300">
          <span className="h-2 w-2 rounded-full bg-brand-400" /> Feito pela Brili
        </div>
        <ul className="space-y-1.5 font-mono text-[10px] text-cloud-faint">
          {files.map((f) => (
            <li key={f} className="flex items-center gap-1.5">
              <span className="text-brand-400/70">›</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      {/* preview do app */}
      <div className="bg-gradient-to-br from-brand-700/20 to-transparent p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-tight text-[#ff6b3d]">
            HIGHFIRE
          </span>
          <span className="h-4 w-4 rounded-full bg-white/10" />
        </div>
        <div className="mb-2 h-16 rounded-lg bg-gradient-to-br from-[#ff6b3d]/30 to-[#febc2e]/20" />
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-center">
          <div className="text-[11px] font-semibold text-cloud">Mesa para 2</div>
          <div className="mt-1 inline-block rounded bg-[#ff6b3d] px-3 py-1 text-[9px] font-medium text-white">
            Reservar
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- PRODUTOS: mockups pequenos ---------- */
export function DomainsMock() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
        <span className="text-[11px] text-cloud-faint">🔍</span>
        <span className="text-[11px] font-medium text-cloud">
          minhamarca<span className="text-brand-300">.com.br</span>
        </span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {[".com", ".com.br", ".io", ".shop"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-cloud-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StoreMock() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 h-14 rounded-lg bg-gradient-to-br from-fuchsia-500/30 to-brand-600/20" />
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Bar w="52px" h={7} />
          <span className="text-[11px] font-semibold text-cloud">R$ 129</span>
        </div>
        <div className="flex gap-1">
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-cloud">
            Pix
          </span>
          <span className="rounded bg-brand-gradient px-1.5 py-0.5 text-[9px] text-white">
            Comprar
          </span>
        </div>
      </div>
    </div>
  );
}

export function ServicesMock() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className={`h-5 rounded ${
              i === 3 ? "bg-brand-gradient" : "bg-white/10"
            }`}
          />
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-[10px] text-cloud">
        <span className="font-semibold">15:30</span> · Consulta agendada
      </div>
    </div>
  );
}

export function SitesMock() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 flex items-center justify-between">
        <Bar w="40px" h={7} />
        <div className="flex gap-1">
          <Bar w="16px" h={5} />
          <Bar w="16px" h={5} />
          <Bar w="16px" h={5} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <div className="col-span-2 h-12 rounded-lg bg-gradient-to-br from-brand-600/30 to-transparent" />
        <div className="space-y-1.5">
          <Bar w="100%" h={6} />
          <Bar w="70%" h={6} />
          <Bar w="85%" h={6} />
        </div>
      </div>
    </div>
  );
}

/* ---------- FEATURE TABS ---------- */
export function BuilderMock() {
  return (
    <BrowserFrame url="brili.com.br/editor" className="w-full">
      <div className="grid grid-cols-[1fr_92px] gap-3 p-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 rounded-lg border border-brand-400/40 bg-brand-600/10 px-3 py-2">
            <span className="text-brand-300">✦</span>
            <span className="text-[11px] text-cloud-muted">
              Editando: seção de depoimentos
            </span>
          </div>
          <div className="h-16 rounded-lg bg-gradient-to-br from-brand-600/30 to-transparent" />
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2"
              >
                <span className="mb-1 block h-4 w-4 rounded-full bg-white/10" />
                <Bar w="100%" h={5} />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.02] p-2">
          <Bar w="100%" h={6} />
          <Bar w="80%" h={6} />
          <div className="h-8 rounded bg-gradient-to-r from-brand-600/70 to-brand-400/50" />
          <Bar w="60%" h={6} />
        </div>
      </div>
    </BrowserFrame>
  );
}

export function DesignMock() {
  const swatches = ["#7C3AED", "#A855F7", "#F0A531", "#28c840", "#ff5f57"];
  return (
    <BrowserFrame url="brili.com.br/design" className="w-full">
      <div className="space-y-3 p-4">
        <div className="flex items-end gap-2">
          <span className="font-serif text-3xl italic text-brand-300">Aa</span>
          <span className="font-display text-2xl font-semibold text-cloud">
            Aa
          </span>
          <span className="font-sans text-lg text-cloud-muted">Aa</span>
        </div>
        <div className="flex gap-1.5">
          {swatches.map((c) => (
            <span
              key={c}
              className="h-7 w-7 rounded-full border border-white/10"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-16 rounded-lg bg-gradient-to-br from-brand-600/40 to-fuchsia-500/20" />
          <div className="h-16 rounded-lg bg-gradient-to-br from-amber-500/30 to-transparent" />
          <div className="h-16 rounded-lg bg-gradient-to-br from-emerald-500/25 to-transparent" />
        </div>
      </div>
    </BrowserFrame>
  );
}

/* Seletor por chave — usado pelos cards de produto */
export function ProductMock({ kind }: { kind: string }) {
  switch (kind) {
    case "domains":
      return <DomainsMock />;
    case "store":
      return <StoreMock />;
    case "services":
      return <ServicesMock />;
    case "sites":
      return <SitesMock />;
    default:
      return <SitesMock />;
  }
}
