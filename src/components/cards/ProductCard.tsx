
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SpringViewer } from "@/components3d";
import type { Product } from "@/data/products";

/** Product card with a live 3D preview that spins up and glows on hover. */
export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const [active, setActive] = useState(false);

  return (
    <Link
      to={`/products/${product.slug}`}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="panel group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-ring"
    >
      <div className="relative h-56 bg-grid bg-surface">
        <span className="tech-label absolute left-4 top-4 z-10">
          {String(index + 1).padStart(2, "0")}
        </span>

        <SpringViewer
          model={product.model}
          active={active}
          className="h-full w-full"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-card to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-foreground">
          {product.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {product.summary}
        </p>

        <dl className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
          {product.specs.slice(0, 3).map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-4"
            >
              <dt className="uppercase tracking-[0.12em] text-muted-foreground">
                {spec.label}
              </dt>

              <dd className="font-medium text-steel">
                {spec.value ?? "On request"}
              </dd>
            </div>
          ))}
        </dl>

        <span className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          View Details
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
