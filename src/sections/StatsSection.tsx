import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { company } from "@/data/company";

/** Figures come from src/data/company.ts. Unverified ones are never invented. */
export function StatsSection() {
  return (
    <section aria-label="Manufacturing statistics" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {company.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="border-border px-4 py-10 odd:border-r lg:border-r lg:last:border-r-0 sm:px-8">
            <p className="font-tech text-4xl font-bold text-metal sm:text-5xl">
              {stat.value === null ? <span aria-hidden>—</span> : <Counter value={stat.value} suffix={stat.suffix} />}
            </p>
            <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-foreground">{stat.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stat.value === null ? "Figure to be confirmed" : stat.caption}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
