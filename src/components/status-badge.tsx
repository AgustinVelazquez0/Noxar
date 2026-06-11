import { cn } from "@/lib/utils";

type Tone = "neutral" | "violet" | "amber" | "green" | "blue" | "red";

const toneClass: Record<Tone, string> = {
  neutral: "border-line bg-surface-2 text-faint",
  violet: "border-nox/30 bg-nox/10 text-nox",
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  green: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  blue: "border-sky-500/30 bg-sky-500/10 text-sky-400",
  red: "border-red-500/30 bg-red-500/10 text-red-400",
};

const statusTone: Record<string, Tone> = {
  // Project
  ACTIVE: "violet",
  IN_REVIEW: "amber",
  DELIVERED: "blue",
  CLOSED: "neutral",
  // Invoice
  DRAFT: "neutral",
  SENT: "violet",
  PAID: "green",
  OVERDUE: "red",
  // Delivery
  PENDING: "amber",
  APPROVED: "green",
  REVISION_REQUESTED: "red",
};

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const tone = statusTone[status] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
        toneClass[tone],
        className,
      )}
    >
      {status.replace(/_/g, " ").toLowerCase()}
    </span>
  );
}
