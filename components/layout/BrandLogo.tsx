import { site } from "@/lib/config/site";
import BrandMark from "./BrandMark";

/**
 * Logo da Brili: símbolo entrelaçado (BrandMark) + wordmark.
 * Reaproveitada na navbar e no footer. Sem glow — no hover o wordmark apenas
 * clareia, nada além disso.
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
      <BrandMark className="h-8 w-8" />
      <span className="text-[17px] font-semibold tracking-tight text-cloud/90 transition-colors duration-200 group-hover:text-cloud">
        {site.name}
      </span>
    </a>
  );
}
