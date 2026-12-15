
import { Link } from "react-router-dom";
import { ArrowRight, Factory } from "lucide-react";

import { DraftTag } from "@/components/common/DraftTag";
import { capabilityIcons } from "@/components/common/icons";
import { Reveal } from "@/components/common/Reveal";
import { buttonClass } from "@/components/common/ui";

import { PageHero } from "@/components/layout/PageHero";
import { FactoryBackdrop } from "@/components3d";

import { capabilities } from "@/data/capabilities";
import { getImage } from "@/data/gallery";
import { getProduct } from "@/data/products";

import { cn } from "@/lib/utils";
import{ ContactCTA } from "@/sections/ContactCTA";

export default function CapabilitiesPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        kicker="Capabilities"
        title="Manufacturing Capabilities"
        description="The processes that take wire to a finished spring: coiling, forming, heat treatment, finishing and inspection."
      >
        <FactoryBackdrop className="hidden h-56 lg:block" />
      </PageHero>

      {/* Capabilities Sections */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {capabilities.map((capability, i) => {
          const Icon = capabilityIcons[capability.icon] || Factory;
          const image = getImage(capability.image);

          return (
            <section
              key={capability.slug}
              id={capability.slug}
              className="grid scroll-mt-24 items-center gap-10 border-b border-border py-16 last:border-b-0 sm:py-20 lg:grid-cols-2 lg:gap-16"
            >
              {/* Capability Image */}
              <Reveal
                className={cn(
                  i % 2 === 1 && "lg:order-2"
                )}
              >
                <figure
                  className={cn(
                    "relative aspect-[3/2] overflow-hidden rounded-lg border border-border",
                    image?.cutout ? "bg-steel" : "bg-card"
                  )}
                >
                  {image ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading={i === 0 ? "eager" : "lazy"}
                      width={1536}
                      height={1024}
                      className={cn(
                        "h-full w-full",
                        image.cutout
                          ? "object-contain p-6 mix-blend-multiply"
                          : "object-cover"
                      )}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Factory className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}

                  {image?.demo && (
                    <figcaption className="absolute left-3 top-3 rounded-sm bg-background/80 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-warning backdrop-blur-sm">
                      Demo image
                    </figcaption>
                  )}
                </figure>
              </Reveal>

              {/* Capability Information */}
              <Reveal delay={0.1}>
                <div className="flex flex-wrap items-center gap-4">

                  <span className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/40 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>

                  <p className="font-tech text-xs tracking-[0.3em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>

                  {!capability.verified && <DraftTag />}

                </div>

                {/* Title */}
                <h2 className="mt-6 text-3xl font-bold uppercase leading-tight sm:text-4xl">
                  {capability.name}
                </h2>

                {/* Description */}
                <p className="mt-5 text-lg leading-relaxed text-steel">
                  {capability.summary}
                </p>

                {/* Technical Process */}
                <h3 className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  How it works
                </h3>

                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {capability.technical}
                </p>

                {/* Related Products */}
                <h3 className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Related products
                </h3>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {capability.relatedProducts.map((slug) => {
                    const product = getProduct(slug);

                    if (!product) return null;

                    return (
                      <li key={slug}>
                        <Link
                          to={`/products/${slug}`}
                          className="inline-block rounded-full border border-border px-4 py-2 text-sm text-steel transition-colors hover:border-accent hover:text-accent"
                        >
                          {product.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Request Quote */}
                <Link
                  to="/request-quote"
                  className={buttonClass("outline", "md", "mt-8")}
                >
                  Enquire about this capability
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </Reveal>
            </section>
          );
        })}

      </div>

      {/* Contact CTA */}
      <ContactCTA />
    </>
  );
}
