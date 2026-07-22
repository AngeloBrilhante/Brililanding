import { site } from "@/lib/config/site";
import BrandMark from "./BrandMark";

/**
 * Logo da Brili: símbolo entrelaçado (BrandMark) + wordmark.
 * Reaproveitada na navbar e no footer. Um glow roxo sutil aparece no hover.
 */
export default function BrandLogo({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href="#topo"
      onClick={onClick}
      aria-label={`${site.name} — início`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute inset-0 rounded-full bg-brand-500/30 opacity-0 blur-[10px] transition-opacity duration-300 group-hover:opacity-100" />
        <BrandMark className="relative h-9 w-9 drop-shadow-[0_2px_8px_rgba(124,58,237,0.35)]" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-cloud">
        {site.name}
      </span>
    </a>
  );
}
