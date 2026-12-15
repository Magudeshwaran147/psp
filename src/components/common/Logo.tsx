
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      alt="PSP Logo"
      className={cn("h-15 w-auto object-contain", className)}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col font-tech font-bold uppercase leading-none tracking-[0.2em] text-foreground">
        <span className="text-[13px]">Precision Spring</span>
        <span className="mt-1.5 text-[9px] font-medium tracking-[0.52em] text-accent">
          Products
        </span>
      </span>
    </span>
  );
}
