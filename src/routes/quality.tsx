
import { Certifications } from "@/components/common/Certifications";
import { DraftTag } from "@/components/common/DraftTag";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { getImage } from "@/data/gallery";
import { ContactCTA } from "@/sections/ContactCTA";
import { QualityInspector } from "@/sections/QualitySection";

const stages = [
  {
    title: "Incoming material inspection",
    text: "Wire is checked on receipt against the ordered grade and diameter, and kept identifiable so it can be traced through production.",
  },
  {
    title: "In-process inspection",
    text: "First-off parts are verified before the run starts, and key characteristics are re-checked at intervals so drift is caught early.",
  },
  {
    title: "Final quality inspection",
    text: "Finished components are inspected against the drawing before they are approved for packing and dispatch.",
  },
  {
    title: "Measurement and testing",
    text: "Dimensional checks cover wire and coil diameters, free length and squareness. Load testing confirms spring force at the specified lengths.",
  },
];

export default function QualityPage() {
  const image = getImage("quality-inspection");

  return (
    <>
      <PageHero
        kicker="Quality Assurance"
        title="Quality Is Built Into Every Component"
        description="Inspection follows the component through manufacture, from the wire that arrives to the part that leaves."
      />

      {/* Quality Policy */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              kicker="Quality policy"
              title="Our quality policy"
            />

            <Reveal delay={0.1}>
              <DraftTag
                label="Draft wording"
                className="mt-6"
              />

              <blockquote className="mt-4 border-l-2 border-primary pl-6 font-display text-xl leading-relaxed text-steel sm:text-2xl">
                We aim to supply springs and components that meet the customer's drawing and requirements, by
                controlling our processes, verifying our work and improving how we manufacture.
              </blockquote>
            </Reveal>
          </div>

          {image ? (
            <Reveal delay={0.15}>
              <figure className="relative overflow-hidden rounded-lg border border-border">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                  className="aspect-[3/2] w-full object-cover"
                />

                {image.demo ? (
                  <figcaption className="absolute left-3 top-3 rounded-sm bg-background/80 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-warning backdrop-blur-sm">
                    Demo image
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* Inspection Stages */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Inspection stages"
            title="Checked at every stage"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, i) => (
              <Reveal
                key={stage.title}
                delay={i * 0.08}
                className="h-full"
              >
                <article className="panel h-full p-7">
                  <p className="font-tech text-xs tracking-[0.3em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {stage.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Quality control"
            title="What gets measured"
            description="Select an inspection point to highlight the characteristic it controls on the spring."
          />

          <Reveal className="mt-12">
            <QualityInspector />
          </Reveal>

          <Reveal className="mt-8">
            <Certifications />
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
