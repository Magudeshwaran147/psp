
import {
  Factory,
  Microscope,
  Settings2,
  Wrench,
} from "lucide-react";

import { Gallery } from "@/components/common/Gallery";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

import { PageHero } from "@/components/layout/PageHero";

import { getImage } from "@/data/gallery";

import { ContactCTA } from "@/sections/ContactCTA";

// Infrastructure Areas
const areas = [
  {
    icon: Factory,
    title: "Factory overview",
    text: "Production is organised as a flow from wire stock through forming, heat treatment and finishing to inspection and dispatch.",
  },
  {
    icon: Settings2,
    title: "Production equipment",
    text: "Coiling and forming equipment set up for repeatable production of springs and wire components.",
  },
  {
    icon: Wrench,
    title: "Manufacturing machinery",
    text: "CNC spring coiling and wire forming machinery with programmable, servo-driven tooling.",
  },
  {
    icon: Microscope,
    title: "Inspection equipment",
    text: "Measuring equipment for checking dimensions and spring loads against the drawing.",
  },
];

// Infrastructure Page
export default function InfrastructurePage() {
  const machine = getImage("cnc-machine");
  const floor = getImage("production-facility");

  return (
    <>
      {/* Hero Section */}
      <PageHero
        kicker="Infrastructure"
        title="Powering Precision Through Technology"
        description="The machinery, equipment and production environment behind every component."
      />

      {/* Manufacturing Machinery Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">

          {machine ? (
            <Reveal>
              <figure className="relative overflow-hidden rounded-lg border border-border bg-steel">

                <img
                  src={machine.src}
                  alt={machine.alt}
                  width={500}
                  height={375}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-contain p-6 mix-blend-multiply"
                />

                <figcaption className="absolute bottom-0 left-0 bg-background/85 px-4 py-2 font-tech text-[10px] uppercase tracking-[0.25em] text-accent backdrop-blur-sm">
                  {machine.title}
                </figcaption>

              </figure>
            </Reveal>
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-card">
              <Factory className="h-16 w-16 text-muted-foreground" />
            </div>
          )}

          <div>
            <SectionHeading
              kicker="Manufacturing machinery"
              title="CNC spring coiling and forming"
              description="Multi-axis CNC spring machines feed, coil, bend and cut wire in a single programmed cycle. Tool slides arranged around the forming point shape the wire from several directions, which allows springs and complex wire forms to be produced on the same machine."
            />
          </div>

        </div>
      </section>

      {/* Infrastructure Areas */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {areas.map((area, i) => {
              const Icon = area.icon;

              return (
                <Reveal
                  key={area.title}
                  delay={i * 0.08}
                  className="h-full"
                >
                  <article className="panel h-full p-7">

                    <Icon className="h-6 w-6 text-accent" />

                    <h2 className="mt-5 text-lg font-semibold text-foreground">
                      {area.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {area.text}
                    </p>

                  </article>
                </Reveal>
              );
            })}

          </div>

        </div>
      </section>

      {/* Production Environment */}
      {floor && (
        <section className="relative overflow-hidden">

          <img
            src={floor.src}
            alt={floor.alt}
            loading="lazy"
            width={1536}
            height={1024}
            className="h-[28rem] w-full object-cover sm:h-[36rem]"
          />

          <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-transparent" />

          <div className="absolute inset-0 flex items-center">

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">

              <Reveal className="max-w-xl">

                <p className="tech-label">
                  Production environment
                </p>

                <h2 className="mt-4 text-3xl font-bold uppercase leading-tight sm:text-5xl">
                  An orderly floor makes consistent parts
                </h2>

                <p className="mt-5 text-base leading-relaxed text-steel">
                  Clean, well-organised work areas support stable processes,
                  safe handling and traceable flow of material.
                </p>

                {floor.demo && (
                  <p className="mt-5 text-[10px] uppercase tracking-[0.14em] text-warning">
                    Demo image
                  </p>
                )}

              </Reveal>

            </div>

          </div>

        </section>
      )}

      {/* Factory Gallery */}
      <section className="py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <SectionHeading
            kicker="Image gallery"
            title="Factory gallery"
            description="Filter by area and select a photograph to view it full screen. Images tagged 'Demo image' are illustrative and will be replaced with photographs of the company's own facility."
          />

          <div className="mt-12">
            <Gallery />
          </div>

        </div>

      </section>

      {/* Contact CTA */}
      <ContactCTA />

    </>
  );
}
