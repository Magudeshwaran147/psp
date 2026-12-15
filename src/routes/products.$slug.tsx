
import { Link, useParams, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Move3d,
} from "lucide-react";

import { ProductCard } from "@/components/cards/ProductCard";
import { Reveal } from "@/components/common/Reveal";
import { buttonClass } from "@/components/common/ui";

import { SpringViewer } from "@/components3d";

import {
  getProduct,
  products,
  type SpecItem,
} from "@/data/products";

// Product Not Found
function ProductNotFound({ slug }: { slug?: string }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-44 text-center sm:px-8">
      <p className="tech-label">Product not found</p>

      <h1 className="mt-5 text-4xl font-bold uppercase">
        We could not find "{slug || "this product"}"
      </h1>

      <Link
        to="/products"
        className={buttonClass("primary", "lg", "mt-8")}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to products
      </Link>
    </section>
  );
}

// Product Specification Table
function SpecTable({
  title,
  items,
}: {
  title: string;
  items: SpecItem[];
}) {
  return (
    <div className="panel p-7">
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
        {title}
      </h2>

      <dl className="mt-5 divide-y divide-border text-sm">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-6 py-3"
          >
            <dt className="text-muted-foreground">
              {item.label}
            </dt>

            <dd className="text-right font-medium text-steel">
              {item.value ?? "On request"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Product Bullet List
function BulletList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="panel p-7">
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
        {title}
      </h2>

      <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />

            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Product Details Page
export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const navigate = useNavigate();

  // Get product by URL slug
  const product = slug ? getProduct(slug) : undefined;

  // Handle invalid product
  if (!product) {
    return slug === undefined ? <ProductNotFound /> : <ProductNotFound slug={slug} />;
  }

  // Related products
  const related = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  // Product position
  const index = products.findIndex(
    (p) => p.slug === product.slug
  );

  return (
    <>
      {/* Product Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-surface pb-16 pt-32 sm:pt-36">

        <div
          className="bg-grid absolute inset-0 mask-[linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          {/* Back to Products */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            All products
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">

            {/* 3D Spring Viewer */}
            <div className="panel bg-grid relative h-[24rem] overflow-hidden bg-background sm:h-[34rem]">

              <SpringViewer
                key={product.slug}
                model={product.model}
                interactive
                zoom
                className="h-full w-full"
              />

              <p className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Move3d className="h-4 w-4 text-accent" />
                Drag to rotate · scroll or pinch to zoom
              </p>

            </div>

            {/* Product Information */}
            <div>

              <p className="tech-label">
                {String(index + 1).padStart(2, "0")} / {product.category}
              </p>

              <h1 className="mt-5 text-4xl font-bold uppercase leading-[1.04] sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-steel">
                {product.summary}
              </p>

              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              {/* Action Buttons */}
              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  to="/request-quote"
                  state={{ product: product.category }}
                  className={buttonClass("primary", "lg")}
                >
                  Request Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/contact"
                  className={buttonClass("outline", "lg")}
                >
                  Talk to our team
                </Link>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Product Specifications */}
      <section className="py-16 sm:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Values shown as "On request" are confirmed against your drawing or requirement. Share your specification and
            we will respond with what can be produced.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">

            {/* Technical Specifications */}
            <Reveal>
              <SpecTable
                title="Technical specifications"
                items={product.specs}
              />
            </Reveal>

            {/* Available Dimensions */}
            <Reveal delay={0.08}>
              <SpecTable
                title="Available dimensions"
                items={product.dimensions}
              />
            </Reveal>

            {/* Material Information */}
            <Reveal>
              <div className="panel h-full p-7">

                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                  Material information
                </h2>

                {product.materials.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {product.materials.map((material) => (
                      <li
                        key={material}
                        className="rounded-full border border-border px-4 py-2 text-sm text-steel"
                      >
                        {material}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    Material is selected to suit the load, fatigue and environmental requirements of the application.
                    Tell us the grade or specification you need in your enquiry and we will confirm availability.
                  </p>
                )}

              </div>
            </Reveal>

            {/* Applications */}
            <Reveal delay={0.08}>
              <BulletList
                title="Typical applications"
                items={product.applications}
              />
            </Reveal>

            {/* Customization */}
            <Reveal className="lg:col-span-2">
              <BulletList
                title="Customization options to specify"
                items={product.customization}
              />
            </Reveal>

          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <h2 className="text-2xl font-bold uppercase sm:text-3xl">
            Related products
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {related.map((p) => (
              <ProductCard
                key={p.slug}
                product={p}
                index={products.indexOf(p)}
              />
            ))}

          </div>

        </div>
      </section>
    </>
  );
}
