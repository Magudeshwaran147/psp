import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, galleryCategories, type GalleryCategory, type GalleryImage } from "@/data/gallery";
import { cn } from "@/lib/utils";

function DemoBadge() {
  return (
    <span className="rounded-sm bg-background/80 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-warning backdrop-blur-sm">
      Demo image
    </span>
  );
}

/** Filterable photo grid with a full-screen viewer (arrow keys / Esc). */
export function Gallery({ images = gallery, limit }: { images?: GalleryImage[]; limit?: number }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filtered = images.filter((img) => filter === "All" || img.category === filter);
  const visible = limit && filter === "All" ? filtered.slice(0, limit) : filtered;
  const current = openIndex === null ? undefined : visible[openIndex];

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, step]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs by category">
        {(["All", ...galleryCategories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setOpenIndex(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
              filter === category
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-steel/40 hover:text-foreground",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((img, index) => (
            <motion.button
              layout
              key={img.key}
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpenIndex(index)}
              aria-label={`View full screen: ${img.title}`}
              className={cn(
                "group relative aspect-[3/2] overflow-hidden rounded-lg border border-border text-left",
                img.cutout ? "bg-steel" : "bg-card",
              )}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={1536}
                height={1024}
                className={cn(
                  "h-full w-full transition-transform duration-700 ease-out group-hover:scale-110",
                  img.cutout ? "object-contain p-4 mix-blend-multiply" : "object-cover",
                )}
              />
              <span className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent opacity-90" />
              <span className="absolute left-3 top-3">{img.demo ? <DemoBadge /> : null}</span>
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-4 bottom-4">
                <span className="tech-label block">{img.category}</span>
                <span className="mt-1 block font-display text-base font-semibold text-foreground">{img.title}</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIndex(null)}
          >
            <motion.figure
              key={current.key}
              className="relative flex max-h-full max-w-6xl flex-col"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={current.src}
                alt={current.alt}
                className={cn("max-h-[78vh] w-auto rounded-lg object-contain", current.cutout && "bg-steel")}
              />
              <figcaption className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="font-display text-base font-semibold text-foreground">{current.title}</span>
                <span>{current.category}</span>
                {current.demo ? <DemoBadge /> : null}
              </figcaption>
            </motion.figure>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close full-screen view"
              onClick={() => setOpenIndex(null)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
            {visible.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
