import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Layers, PackageCheck, PencilRuler, RotateCw, ScanLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { processStages } from "@/data/content";
import { cn } from "@/lib/utils";

const icons = [Layers, PencilRuler, RotateCw, Flame, ScanLine, PackageCheck];

/**
 * Engineering timeline. A GSAP ScrollTrigger maps scroll position through the
 * section to a 0..1 progress value, which fills the connecting line and marks
 * every stage reached so far as active.
 */
export function ProcessSection() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        end: "bottom 60%",
        onUpdate: (self) => setProgress(self.progress),
      });
      gsap.from(".process-stage", {
        opacity: 0,
        y: 36,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const activeIndex = Math.min(processStages.length - 1, Math.floor(progress * processStages.length));

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="bg-grid absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black,transparent)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="04 / Process"
          title="From Raw Material to Precision Performance"
          description="Six controlled stages take a coil of wire to a finished, inspected component."
        />

        <div ref={root} className="relative mt-16">
          {/* Connecting line: vertical on small screens, horizontal on large. */}
          <div className="absolute bottom-0 left-6 top-0 w-px bg-border lg:hidden" aria-hidden>
            <div className="h-full w-full origin-top bg-linear-to-b from-primary to-accent" style={{ transform: `scaleY(${progress})` }} />
          </div>
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-border lg:block" aria-hidden>
            <div className="h-full w-full origin-left bg-linear-to-r from-primary to-accent" style={{ transform: `scaleX(${progress})` }} />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-5">
            {processStages.map((stage, i) => {
              const Icon = icons[i] ?? Layers;
              const reached = i <= activeIndex && progress > 0;
              const current = i === activeIndex && progress > 0;
              return (
                <li key={stage.code} className="process-stage relative pl-16 lg:pl-0 lg:pt-20" aria-current={current ? "step" : undefined}>
                  <span
                    className={cn(
                      "absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border bg-background transition-all duration-500",
                      reached ? "border-accent text-accent" : "border-border text-muted-foreground",
                      current && "shadow-glow scale-110",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className={cn("font-tech text-xs tracking-[0.3em] transition-colors", reached ? "text-accent" : "text-muted-foreground")}>
                    {stage.code}
                  </p>
                  <h3 className={cn("mt-2 font-display text-lg font-semibold leading-snug transition-colors", reached ? "text-foreground" : "text-steel/70")}>
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
