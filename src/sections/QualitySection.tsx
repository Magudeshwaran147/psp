import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Certifications } from "@/components/common/Certifications";
import { InspectionVisual } from "@/components/common/InspectionVisual";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { qualitySteps } from "@/data/content";
import { cn } from "@/lib/utils";

export function QualityInspector() {
  const [active, setActive] = useState<string>(qualitySteps[1].key);
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="panel bg-grid relative flex min-h-[26rem] flex-col overflow-hidden p-6">
        <p className="tech-label">Inspection view</p>
        <div className="mx-auto min-h-0 w-full max-w-md flex-1 py-4">
          <InspectionVisual active={active} />
        </div>
      </div>
      <ol className="flex flex-col gap-3">
        {qualitySteps.map((step, i) => (
          <li key={step.key}>
            <button
              type="button"
              aria-pressed={active === step.key}
              onClick={() => setActive(step.key)}
              onPointerEnter={() => setActive(step.key)}
              onFocus={() => setActive(step.key)}
              className={cn(
                "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 rounded-lg border p-5 text-left transition-all duration-300",
                active === step.key ? "border-primary/60 bg-card shadow-glow" : "border-border bg-card/40 hover:border-steel/30",
              )}
            >
              <span className="font-tech text-xs tracking-[0.25em] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display text-base font-semibold text-foreground">{step.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{step.description}</span>
              </span>
              <span className="w-8 text-right text-sm font-medium text-steel">{step.callout}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function QualitySection() {
  return (
    <section className="border-t border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="07 / Quality"
          title="Quality Is Built Into Every Component"
          description="Five inspection points follow a component from incoming wire to final release. Select a stage to see what is checked."
        />
        <Reveal className="mt-14">
          <QualityInspector />
        </Reveal>
        <Reveal className="mt-8">
          <Certifications />
        </Reveal>
        <Link to="/quality" className="mt-8 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-foreground">
          Our quality approach <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
