import { Info } from "lucide-react";

export function DemoBadge({ label = "Demo placeholder" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
      <Info className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
