
import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { company } from "@/data/company";

export function StatsSection() {
  return (
    <section
      aria-label="Manufacturing statistics"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-8 lg:grid-cols-4">
        {company.stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.08}
            className="min-w-0 border-border px-3 py-10 odd:border-r sm:px-6 lg:border-r lg:last:border-r-0"
          >
            <p className="font-tech text-3xl font-bold text-metal sm:text-4xl lg:text-4xl">
              {stat.value === null ? (
                <span aria-hidden>—</span>
              ) : (
                <Counter value={stat.value} suffix={stat.suffix} />
              )}
            </p>

            <p className="mt-4 break-words font-display text-sm font-semibold uppercase tracking-normal text-foreground sm:text-base">
              {stat.label}
            </p>

            <p className="mt-2 whitespace-normal break-words text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {stat.value === null
                ? "Figure to be confirmed"
                : stat.caption}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
