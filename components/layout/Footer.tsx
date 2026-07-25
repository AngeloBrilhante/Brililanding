import { Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { site } from "@/lib/config/site";

/**
 * Footer minimalista: uma linha de marca, três colunas curtas e a barra legal.
 * Sem newsletter e sem repetir CTA — a chamada já aconteceu na seção anterior.
 */
const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Navegação",
    links: [
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "Disciplinas", href: "#recursos" },
      { label: "Processo", href: "#processo" },
      { label: "Contato", href: "#orcamento" },
    ],
  },
  {
    title: "Modelos",
    links: [
      { label: "Pet shop", href: "/templates/pet-shop" },
      { label: "Clínica", href: "/templates/clinica" },
      { label: "Restaurante", href: "/templates/restaurante" },
      { label: "Loja", href: "/templates/loja" },
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08]">
      <div className="container-brili py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(2,1fr)_1.2fr] lg:gap-10">
          {/* marca */}
          <div className="max-w-xs">
            <BrandLogo />
            <p className="mt-6 text-[15px] leading-relaxed text-cloud-muted">
              Estúdio de design e desenvolvimento. {site.location}.
            </p>
          </div>

          {/* colunas */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-cloud-faint">
                {col.title}
              </h3>
              <ul className="mt-6 flex flex-col gap-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="link-underline text-[15px] text-cloud-muted transition-colors duration-200 hover:text-cloud"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* contato */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-cloud-faint">Contato</h3>
            <ul className="mt-6 flex flex-col gap-3.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-[15px] text-cloud transition-colors duration-200"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[15px] text-cloud-muted transition-colors duration-200 hover:text-cloud"
                >
                  <span className="link-underline">WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>

            <div className="mt-8 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] text-cloud-muted transition-colors duration-200 hover:border-white/25 hover:text-cloud"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-[13px] text-cloud-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p>CNPJ 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
