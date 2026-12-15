
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Magnetic } from "@/components/common/Magnetic";
import { buttonClass } from "@/components/common/ui";
import { HeroSpring } from "@/components3d";
import { company } from "@/data/company";

const headline = [
  "Engineering Precision.",
  "Powering Performance.",
];

function LoadingScreen() {
  return (
    <motion.div
      className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-background"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      role="status"
    >
      <div className="flex h-16 items-center gap-1.5" aria-hidden>
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="h-full w-1 origin-center rounded-full bg-linear-to-b from-steel to-primary"
            style={{
              animation: `coil-pulse 1.1s ease-in-out ${i * 0.09}s infinite`,
            }}
          />
        ))}
      </div>

      <p className="tech-label">Precision Spring Products</p>
    </motion.div>
  );
}

export function HeroSection() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  const onReady = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 6000);

    return () => window.clearTimeout(timer);
  }, []);

  const show = ready || Boolean(reduced);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-background">
      <div
        className="bg-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        aria-hidden
      />

      <div
        className="absolute right-[-10%] top-1/4 h-[36rem] w-[36rem] rounded-full bg-primary/10 blur-[120px]"
        aria-hidden
      />

      <HeroSpring onReady={onReady} className="absolute inset-0" />

      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent lg:via-background/40"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            className="tech-label"
            initial={false}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7 }}
          >
            Precision Spring Manufacturing
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-bold uppercase leading-[0.98] sm:text-6xl lg:text-7xl">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={i === 0 ? "block text-metal" : "block text-primary"}
                  initial={false}
                  animate={show ? { y: "0%" } : { y: "110%" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15 + i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            initial={false}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {company.description}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={false}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            <Magnetic>
              <Link to="/products" className={buttonClass("primary", "lg")}>
                Explore Our Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>

            <Magnetic>
              <Link to="/capabilities" className={buttonClass("outline", "lg")}>
                Discover Our Capabilities
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-end justify-between px-5 sm:px-8">
        <a
          href="#production"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-accent"
        >
          <ChevronDown className="h-4 w-4 animate-bounce" />
          Scroll
        </a>

        <p className="hidden font-tech text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:block">
          Compression spring · live 3D model
        </p>
      </div>

      <AnimatePresence>
        {!ready ? <LoadingScreen /> : null}
      </AnimatePresence>
    </section>
  );
}
