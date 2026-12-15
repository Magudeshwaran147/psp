import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FactoryBackdrop } from "@/components3d";
import { whyChoose } from "@/data/content";

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <FactoryBackdrop className="absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-radial from-transparent to-background" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="08 / Why us"
          title="Why Choose Precision Spring Products?"
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 0.08} className="h-full">
              <article className="glass h-full rounded-lg border border-border p-7 transition-colors duration-500 hover:border-primary/50">
                <p className="font-tech text-xs tracking-[0.3em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
