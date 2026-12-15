import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DraftTag } from "@/components/common/DraftTag";
import { capabilityIcons } from "@/components/common/icons";
import type { Capability } from "@/data/capabilities";
import { getImage } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function CapabilityCard({ capability }: { capability: Capability }) {
  const Icon = capabilityIcons[capability.icon];
  const image = getImage(capability.image);
  return (
    <article className="panel group flex h-full flex-col overflow-hidden transition-colors duration-500 hover:border-primary/50">
      <div className={cn("relative aspect-[16/9] overflow-hidden", image?.cutout ? "bg-steel" : "bg-surface")}>
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            width={1536}
            height={1024}
            className={cn(
              "h-full w-full transition-transform duration-700 group-hover:scale-105",
              image.cutout ? "object-contain p-3 mix-blend-multiply" : "object-cover",
            )}
          />
        ) : null}
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/20 to-transparent" />
        <span className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-md border border-primary/40 bg-background/80 text-accent backdrop-blur-sm">
          <Icon className="h-5 w-5 transition-transform duration-700 group-hover:rotate-[360deg]" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {!capability.verified ? <DraftTag className="mb-3 self-start" /> : null}
        <h3 className="text-xl font-semibold text-foreground">{capability.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{capability.summary}</p>
        <Link
          to={`/capabilities#${capability.slug}`}
          className="mt-5 inline-flex items-center gap-2 self-start font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:text-foreground"
          aria-label={`Learn more about ${capability.name}`}
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
