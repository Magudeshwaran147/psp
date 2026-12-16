
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { SpringProduction } from "@/components3d";
import { getImage } from "@/data/gallery";
import { cn } from "@/lib/utils";

const steps = [
  {
    until: 0.12,
    title: "Wire feed",
    text: "Spring wire is fed through the guide to the forming point.",
  },
  {
    until: 0.8,
    title: "Coiling",
    text: "Tool slides bend the wire around the coiling point, turn by turn.",
  },
  {
    until: 0.88,
    title: "Cut-off",
    text: "The cutting tool separates the finished spring from the wire.",
  },
  {
    until: 1.01,
    title: "Finished spring",
    text: "A complete compression spring, ready for heat treatment.",
  },
];

const TOTAL_COILS = 9;

export function ProductionSection() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  const [step, setStep] = useState(0);
  const [coils, setCoils] = useState(0);

  const machine = getImage("cnc-machine");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const element = root.current;

    if (!element) return;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end: "bottom bottom",

      onUpdate: (self) => {
        const p = self.progress;

        progress.current = p;

        if (bar.current) {
          bar.current.style.transform = `scaleX(${p})`;
        }

        const currentStep = steps.findIndex((s) => p < s.until);

        setStep(currentStep === -1 ? steps.length - 1 : currentStep);

        setCoils(
          Math.round(
            Math.min(Math.max((p - 0.12) / 0.68, 0), 1) *
            TOTAL_COILS
          )
        );
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const current = steps[step] ?? steps[0]!;

  return (
    <section
      ref={root}
      id="production"
      aria-label="Spring production in 3D"
      className="relative h-[420vh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden border-y border-border bg-background">

        <div
          className="bg-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_10%,transparent_75%)]"
          aria-hidden="true"
        />
    
        <div
          className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]"
          aria-hidden="true"
        />



        <div className="absolute inset-y-0 -left-[0%] w-[0%] lg:-left-[0%] lg:w-[130%]">
          <SpringProduction
            progress={progress}
            className="absolute inset-0"
            fallback={
              machine ? (
                <div className="flex h-full items-center justify-center p-10">
                  <img
                    src={machine.src}
                    alt={machine.alt}
                    className="max-h-[70%] rounded-lg bg-steel object-contain p-6"
                  />
                </div>
              ) : null
            }
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/90 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent"
          aria-hidden="true"
        />

        <div className="pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-8 pt-24 sm:px-8 sm:pt-28">

          <div className="max-w-md">
            <p className="tech-label">
              Spring production · live 3D
            </p>

            <h2 className="mt-3 text-2xl font-bold uppercase leading-[1.05] sm:text-4xl">
              <span className="text-metal">
                Watch a spring{" "}
              </span>

              <span className="text-primary">
                take shape
              </span>
            </h2>

            <p className="mt-3 hidden text-sm text-muted-foreground sm:block">
              Scroll down to run the coiling machine. Scroll up to reverse it.
            </p>
          </div>

          <div>
            <div className="max-w-sm" aria-live="polite">
              <p className="font-tech text-xs tracking-[0.3em] text-accent">
                {String(step + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </p>

              <p className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                {current.title}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-steel">
                {current.text}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-5">

              <ol className="hidden gap-2 sm:flex" aria-hidden="true">
                {steps.map((s, i) => (
                  <li
                    key={s.title}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-300",
                      i === step
                        ? "border-accent bg-primary/15 text-accent"
                        : i < step
                          ? "border-primary/40 text-steel"
                          : "border-border text-muted-foreground"
                    )}
                  >
                    {s.title}
                  </li>
                ))}
              </ol>

              <div className="h-px flex-1 bg-border">
                <div
                  ref={bar}
                  className="h-full origin-left bg-linear-to-r from-primary to-accent"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>

              <p className="font-tech text-xs tracking-[0.2em] text-steel">
                COIL {String(coils).padStart(2, "0")} /{" "}
                {String(TOTAL_COILS).padStart(2, "0")}
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
