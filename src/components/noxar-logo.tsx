import { cn } from "@/lib/utils";

/**
 * Noxar waveform mark: five vertical bars of varying height + opacity,
 * per the brand spec in NOXAR_MASTER_DOCUMENT (§4 Logo).
 */
export function NoxarMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      role="img"
      aria-label="Noxar"
      className={className}
    >
      <rect x="0" y="5" width="3" height="18" rx="1.5" fill="#7C6AF5" />
      <rect x="5" y="0" width="3" height="28" rx="1.5" fill="#7C6AF5" opacity="0.7" />
      <rect x="10" y="8" width="3" height="12" rx="1.5" fill="#7C6AF5" opacity="0.5" />
      <rect x="15" y="2" width="3" height="24" rx="1.5" fill="#7C6AF5" opacity="0.85" />
      <rect x="20" y="10" width="3" height="8" rx="1.5" fill="#7C6AF5" opacity="0.4" />
    </svg>
  );
}

export function NoxarLogo({
  className,
  markSize = 28,
}: {
  className?: string;
  markSize?: number;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <NoxarMark size={markSize} />
      <span className="text-xl font-medium tracking-[-0.03em] text-white">
        noxar
      </span>
    </div>
  );
}
