
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/cards/ProductCard";
import { buttonClass, inputClass } from "@/components/common/ui";
import { PageHero } from "@/components/layout/PageHero";
import { productCategories, products } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductSearch {
  q?: string;
  category?: string;
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const update = (patch: ProductSearch) => {
    const next = new URLSearchParams(searchParams);

    if (patch.q !== undefined) {
      if (patch.q) {
        next.set("q", patch.q);
      } else {
        next.delete("q");
      }
    }

    if (patch.category !== undefined) {
      if (patch.category) {
        next.set("category", patch.category);
      } else {
        next.delete("category");
      }
    }

    setSearchParams(next, {
      replace: true,
      preventScrollReset: true,
    });
  };

  const term = q.trim().toLowerCase();

  const results = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!term ||
        [p.name, p.category, p.summary, ...p.applications]
          .join(" ")
          .toLowerCase()
          .includes(term)),
  );

  return (
    <>
      <PageHero
        kicker="Products"
        title="Product Catalogue"
        description="Springs and formed components produced to drawing. Filter by category, search, and open any product to inspect it in 3D."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          {/* Category Filters and Search */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by category"
            >
              {["", ...productCategories].map((c) => (
                <button
                  key={c || "all"}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => update({ category: c })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                    category === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-steel/40 hover:text-foreground",
                  )}
                >
                  {c || "All"}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="search"
                aria-label="Search products"
                placeholder="Search products"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                className={cn(inputClass, "pl-11")}
              />
            </div>
          </div>

          {/* Product Count */}
          <p
            className="mt-8 text-sm text-muted-foreground"
            aria-live="polite"
          >
            {results.length}{" "}
            {results.length === 1 ? "product" : "products"}
          </p>

          {/* Product List */}
          {results.length ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <div
                  key={product.slug}
                  className="flex flex-col gap-3"
                >
                  <ProductCard
                    product={product}
                    index={products.indexOf(product)}
                  />

                  <Link
                    to="/request-quote"
                    state={{ product: product.category }}
                    className={buttonClass("outline", "md", "w-full")}
                  >
                    Enquire about {product.name}
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="panel mt-6 p-12 text-center">
              <p className="font-display text-xl text-foreground">
                No products match your search.
              </p>

              <button
                type="button"
                onClick={() => update({ q: "", category: "" })}
                className={buttonClass("outline", "md", "mt-6")}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
