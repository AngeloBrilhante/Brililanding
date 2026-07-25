import Link from "next/link";

/**
 * Botão da Brili.
 *
 * Regras do design: altura generosa, raio de pílula, sem glow/neon/gradiente.
 * O hover é uma elevação de 1px com transição curta (200ms) — nada mais.
 * Roxo aparece só na variante `primary`; o resto é preto, branco e cinza.
 */

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-500",
  outline:
    "border border-white/15 text-cloud hover:border-white/30 hover:bg-white/[0.04]",
  // sobre fundo claro (seções invertidas)
  light: "bg-ink text-white hover:bg-ink-700",
  ghost: "text-cloud-muted hover:text-cloud",
};

const SIZES: Record<Size, string> = {
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-[15px]",
};

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-tight will-change-transform transition-[background-color,border-color,color,transform] duration-200 ease-out hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  target,
  rel,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
  "aria-label"?: string;
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
