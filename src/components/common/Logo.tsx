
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
      <img
        src="/psp/favicon.svg"
        alt="Precision Spring Products"
        className="h-12 w-12 shrink-0 object-contain"
      />

      <span className="flex flex-col font-tech font-bold uppercase leading-none tracking-[0.2em] text-foreground">
        <span className="text-[13px]">Precision Spring</span>
        <span className="mt-1.5 text-[9px] font-medium tracking-[0.52em] text-accent">
          Products
        </span>
      </span>
    </span>


  );
}
