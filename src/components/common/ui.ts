import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

/** Shared call-to-action styling for links and buttons. */
export function buttonClass(variant: Variant = "primary", size: "md" | "lg" = "md", className?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-display font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60",
    size === "lg" ? "h-13 px-7 text-[13px]" : "h-11 px-5 text-xs",
    variant === "primary" && "bg-primary text-primary-foreground hover:bg-accent hover:shadow-glow",
    variant === "outline" && "border border-steel/30 bg-background/30 text-foreground backdrop-blur-sm hover:border-accent hover:text-accent",
    variant === "ghost" && "text-accent hover:text-foreground",
    className,
  );
}

export const inputClass =
  "w-full rounded-md border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-primary/30 aria-invalid:border-destructive";
