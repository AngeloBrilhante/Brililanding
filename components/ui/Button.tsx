"use client";

import Link from "next/link";
import Magnetic from "./Magnetic";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  // Primário: gradiente da marca + glow no hover + leve scale.
  primary:
    "text-white bg-brand-gradient bg-[length:180%_180%] shadow-glow hover:shadow-glow-strong hover:bg-[position:100%_50%] hover:-translate-y-0.5",
  // Contorno: vidro discreto que ganha borda roxa no hover.
  outline:
    "text-cloud glass hover:border-brand-400/60 hover:bg-white/[0.06] hover:-translate-y-0.5",
  // Fantasma: só texto.
  ghost: "text-cloud-muted hover:text-cloud hover:bg-white/5",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-[15px] gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

const base =
  "relative inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50 disabled:pointer-events-none";

/**
 * Botão premium (variantes primary/outline/ghost + 3 tamanhos), com hover rico
 * (glow + gradiente animado + micro-elevação) e envoltório magnético opcional.
 * Renderiza <Link> quando há `href`, senão <button>. Mantemos uma lista enxuta
 * de props (as que a landing usa) para evitar conflitos de tipo anchor/button.
 */
type ButtonProps = {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  disabled?: boolean;
  "aria-label"?: string;
};

export default function Button({
  variant = "primary",
  size = "md",
  magnetic = variant === "primary",
  className = "",
  children,
  href,
  onClick,
  type = "button",
  target,
  rel,
  disabled,
  ...aria
}: ButtonProps) {
  const classes = `${base} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const inner = href ? (
    <Link
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={classes}
      aria-label={aria["aria-label"]}
    >
      {children}
    </Link>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={aria["aria-label"]}
    >
      {children}
    </button>
  );

  return magnetic ? <Magnetic className="inline-block">{inner}</Magnetic> : inner;
}
