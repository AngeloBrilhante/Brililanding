"use client";

/**
 * Chip/pill de sugestão (usado abaixo do input do hero e como tags).
 * Interativo por padrão (button); vira estático se `as="span"`.
 */
export default function Pill({
  children,
  onClick,
  className = "",
  as = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  as?: "button" | "span";
}) {
  const classes = `inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-cloud-muted transition-all duration-300 hover:border-brand-400/50 hover:bg-white/[0.07] hover:text-cloud ${className}`;

  if (as === "span") {
    return <span className={classes}>{children}</span>;
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
