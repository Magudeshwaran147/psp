
import { useEffect } from "react";

import { DraftTag } from "@/components/common/DraftTag";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { SpringViewer } from "@/components3d";

import { getImage } from "@/data/gallery";
import { ContactCTA } from "@/sections/ContactCTA";

const pillars = [
  {
    title: "Manufacturing philosophy",
    text: "Make it right at the source. A spring that is coiled correctly needs no correction later, so the emphasis is on stable set-ups, controlled processes and checks made while the job is running.",
  },
  {
    title: "Engineering approach",
    text: "Start from the application. Load, travel, available space, duty cycle and environment define the spring; the drawing and process route follow from those requirements.",
  },
  {
    title: "Our commitment to quality",
    text: "Quality is treated as a manufacturing responsibility rather than a final gate. Material, dimensions and function are verified at defined points before a component is released.",
  },
];

const companyDirections = [
  {
    label: "Vision",
    text: "To be a trusted source of precision springs and components for automotive and industrial manufacturers.",
  },
  {
    label: "Mission",
    text: "To deliver spring solutions that perform as specified, through sound engineering, controlled manufacturing and consistent quality.",
  },
];

export default function AboutPage() {
  // SEO Metadata
  useEffect(() => {
    document.title = "About Us | Precision Spring Products";

    const description =
      "About Precision Spring Products: our manufacturing philosophy, engineering approach and commitment to quality in springs and automotive components.";

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    return () => {
      // Cleanup is intentionally omitted so the page metadata
      // remains available until another route updates it.
    };
  }, []);

  // Factory and production images
  const visuals = [
    "production-facility",
    "spring-coiling",
    "finished-springs",
  ]
    .map((key) => getImage(key))
    .filter((image) => image !== undefined);

  return (
    <>
      {/* Page Hero */}
      <PageHero
        kicker="About Us"
        title="About Precision Spring Products"
        description="A manufacturer of precision-engineered springs and automotive components, focused on demanding industrial applications."
      />

      {/* Company Introduction */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              kicker="Company introduction"
              title="Springs engineered for the job they do"
            />

            <Reveal
              className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground"
              delay={0.1}
            >
              <p>
                Precision Spring Products focuses on manufacturing
                precision-engineered spring solutions and automotive
                components designed to meet demanding industrial applications.
              </p>

              <p>
                The range covers compression, tension and torsion springs,
                wire forms, automotive springs and custom engineered
                components, each produced to the customer's drawing or
                developed around an application brief.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="panel bg-grid h-[26rem] overflow-hidden bg-surface sm:h-[30rem]">
              <SpringViewer
                model="assembly"
                interactive
                className="h-full w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="border-y border-border bg-surface py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Direction"
            title="Vision and mission"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {companyDirections.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1}>
                <article className="panel h-full p-8">
                  <DraftTag label="Draft wording" />

                  <h3 className="mt-4 font-tech text-sm uppercase tracking-[0.3em] text-accent">
                    {item.label}
                  </h3>

                  <p className="mt-4 font-display text-xl leading-snug text-foreground sm:text-2xl">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Philosophy */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="How we work"
            title="Philosophy, engineering and quality"
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <p className="font-tech text-xs tracking-[0.3em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-2xl font-semibold text-foreground">
                  {pillar.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Factory and Team */}
      <section className="border-t border-border bg-surface py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Factory and team"
            title="Inside the facility"
            description="Illustrative photographs are shown until the company's own factory and team photographs are added."
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {visuals.map((image, i) => (
              <Reveal key={image.key} delay={i * 0.1}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    width={1536}
                    height={1024}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />

                  <figcaption className="absolute inset-x-5 bottom-5">
                    <span className="font-display text-lg font-semibold text-foreground">
                      {image.title}
                    </span>

                    {image.demo ? (
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-warning">
                        Demo image
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCTA />
    </>
  );
}
