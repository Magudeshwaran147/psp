import { industryIcons } from "@/components/common/icons";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { industries } from "@/data/industries";

export function IndustrySection() {
  return (
    <section className="border-t border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="05 / Industries"
          title="Engineered for Industrial Applications"
          description="Springs and formed components for sectors where dependable mechanical performance is required."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => {
            const Icon = industryIcons[industry.icon];
            return (
              <Reveal key={industry.name} delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative h-full overflow-hidden bg-card p-8 transition-colors duration-500 hover:bg-background">
                  <Icon
                    className="absolute -right-6 -top-6 h-36 w-36 text-steel/5 transition-all duration-700 group-hover:rotate-12 group-hover:text-primary/15"
                    strokeWidth={1}
                    aria-hidden
                  />
                  <span className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/40 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{industry.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{industry.description}</p>
                  <span className="mt-6 block h-px w-10 bg-primary transition-all duration-500 group-hover:w-24" aria-hidden />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
