"use client";

import { Instagram, Linkedin, Twitter, ArrowRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { site } from "@/lib/config/site";

/**
 * Footer completo: marca + newsletter, colunas de links, social e barra legal.
 */
const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Produto",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Templates", href: "#templates" },
      { label: "Orçamento", href: "#orcamento" },
      { label: "Loja online", href: "#produtos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", href: "#" },
      { label: "Clientes", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Carreiras", href: "#" },
    ],
  },
  {
    title: "Suporte",
    links: [
      { label: "Central de ajuda", href: "#" },
      { label: "Contato", href: `mailto:${site.email}` },
      { label: "Status", href: "#" },
      { label: "Comunidade", href: "#" },
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900/80 pt-16">
      <div className="container-brili">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Marca + newsletter */}
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cloud-muted">
              Sites profissionais sob medida para o seu negócio — design premium,
              rápidos e feitos para vender.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-4"
            >
              <label htmlFor="newsletter" className="sr-only">
                Seu e-mail
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="Seu melhor e-mail"
                className="min-w-0 flex-1 bg-transparent text-sm text-cloud outline-none placeholder:text-cloud-faint"
              />
              <button
                type="submit"
                aria-label="Assinar newsletter"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-gradient text-white transition-transform hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Colunas de links */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-cloud">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cloud-muted transition-colors hover:text-cloud"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 py-8 sm:flex-row">
          <p className="text-sm text-cloud-faint">
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cloud-muted transition-all hover:border-brand-400/50 hover:text-cloud"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
