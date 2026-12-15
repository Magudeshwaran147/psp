import { company } from "@/data/company";
import { cn } from "@/lib/utils";

/** Marks content that still needs confirmation by the company. */
export function DraftTag({ label = "Draft: pending confirmation", className }: { label?: string; className?: string }) {
  if (!company.showDraftLabels) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-warning/40 bg-warning/10 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-warning",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-warning" aria-hidden />
      {label}
    </span>
  );
}
