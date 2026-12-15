import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Header band used at the top of every inner page. */
export function PageHero({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="bg-grid absolute inset-0 mask-[linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="tech-label">{kicker}</p>
          <h1 className="mt-5 text-4xl font-bold uppercase leading-[1.04] text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        </motion.div>
        {children ? <div className="relative">{children}</div> : null}
      </div>
    </section>
  );
}
