import type { TemplateConfig } from "@/lib/templates/types";

/**
 * Rodapé simples do template. Neutro e escuro (independe do tema claro),
 * com logo, navegação e a linha de "site criado pela Brili".
 */
export default function TemplateFooter({ config }: { config: TemplateConfig }) {
  return (
    <footer
      className="px-5 py-12 sm:px-8"
      style={{ background: "var(--t-ink)", color: "var(--t-bg)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span
              className="grid h-10 w-10 place-items-center rounded-2xl text-xl"
              style={{ background: "var(--t-primary)" }}
            >
              {config.logoEmoji}
            </span>
            <div>
              <div className="text-lg font-extrabold">{config.businessName}</div>
              <div className="text-sm opacity-70">{config.tagline}</div>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {config.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold opacity-80 transition-opacity hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm opacity-60">
          © {new Date().getFullYear()} {config.businessName}. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
}
