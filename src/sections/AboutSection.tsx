import { Link } from "react-router-dom";
import { ArrowRight, Move3d } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { buttonClass } from "@/components/common/ui";
import { SpringViewer } from "@/components3d";
import type { ModelType } from "@/data/products";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Company overview",
    text: "A manufacturer focused on springs and related automotive components, built around drawing-led production.",
  },
  {
    title: "Engineering approach",
    text: "Each requirement starts with the application: load, travel, space and operating environment.",
  },
  {
    title: "Manufacturing expertise",
    text: "Coiling and forming processes are set up to hold geometry consistently across the production run.",
  },
  {
    title: "Quality commitment",
    text: "Inspection is part of the process from incoming material through to the finished component.",
  },
];

const models: { label: string; model: ModelType }[] = [
  { label: "Compression", model: "compression" },
  { label: "Tension", model: "extension" },
  { label: "Torsion", model: "torsion" },
  { label: "Assembly", model: "assembly" },
];

export function AboutSection() {
  const [model, setModel] = useState<ModelType>("compression");
  return (
    <section id="introduction" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            kicker="01 / Introduction"
            title="Engineering Beyond Expectations"
            description="Precision Spring Products focuses on manufacturing precision-engineered spring solutions and automotive components designed to meet demanding industrial applications."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="border-l border-primary/50 pl-5">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10" delay={0.2}>
            <Link to="/about" className={buttonClass("outline", "lg")}>
              Explore More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="panel overflow-hidden">
            <div className="bg-grid relative h-[26rem] bg-surface sm:h-[32rem]">
              <SpringViewer model={model} interactive className="h-full w-full" />
              <p className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Move3d className="h-4 w-4 text-accent" /> Drag to rotate
              </p>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-border p-4" role="group" aria-label="Choose 3D model">
              {models.map((m) => (
                <button
                  key={m.model}
                  type="button"
                  aria-pressed={model === m.model}
                  onClick={() => setModel(m.model)}
                  className={cn(
                    "rounded-md border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                    model === m.model
                      ? "border-primary bg-primary/15 text-accent"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
