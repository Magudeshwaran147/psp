import { CapabilityCard } from "@/components/cards/CapabilityCard";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { capabilities } from "@/data/capabilities";

export function CapabilitySection() {
  return (
    <section className="border-t border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="03 / Capabilities"
          title="Advanced Manufacturing Capabilities"
          description="The processes behind a finished spring, from coiling and forming through to inspection."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, i) => (
            <Reveal key={capability.slug} delay={(i % 3) * 0.08} className="h-full">
              <CapabilityCard capability={capability} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
