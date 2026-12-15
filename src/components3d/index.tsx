import { useInView, useReducedMotion } from "framer-motion";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { ModelType } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * Public 3D components. The scenes (and three.js itself) are lazy-loaded in the
 * browser only, mounted when scrolled into view, and replaced by a drawn
 * fallback where WebGL is unavailable.
 */
const HeroScene = lazy(() => import("./HeroScene"));
const ViewerScene = lazy(() => import("./ViewerScene"));
const BackdropScene = lazy(() => import("./BackdropScene"));
const ProductionScene = lazy(() => import("./ProductionScene"));

let webglSupport: boolean | undefined;
function detectWebGL() {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

/** null while unknown (server render / before mount). */
export function useWebGL() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => setSupported(detectWebGL()), []);
  return supported;
}

function useLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => setLow(window.matchMedia("(max-width: 768px)").matches), []);
  return low;
}

/** Drawn spring shown when WebGL cannot run. */
export function SpringFallback({ className }: { className?: string }) {
  const coils = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div className={cn("flex h-full w-full flex-col items-center justify-center gap-3", className)}>
      <svg viewBox="0 0 200 260" className="h-4/5 max-h-80 w-auto" role="img" aria-label="Illustration of a helical compression spring">
        <defs>
          <linearGradient id="fallback-steel" x1="0" x2="1">
            <stop offset="0" stopColor="#5d6b7a" />
            <stop offset="0.45" stopColor="#f2f6fa" />
            <stop offset="1" stopColor="#4a5766" />
          </linearGradient>
        </defs>
        {coils.map((i) => (
          <ellipse key={i} cx="100" cy={30 + i * 25} rx="62" ry="15" fill="none" stroke="url(#fallback-steel)" strokeWidth="9" />
        ))}
      </svg>
      <p className="text-xs text-muted-foreground">Interactive 3D view is not available on this device.</p>
    </div>
  );
}

function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
    </div>
  );
}

function SceneFrame({
  className,
  children,
  fallback = true,
  fallbackNode,
}: {
  className?: string | undefined;
  children: ReactNode;
  fallback?: boolean;
  fallbackNode?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Only keep a WebGL context alive while the scene is near the viewport.
  const inView = useInView(ref, { margin: "150px" });
  const webgl = useWebGL();
  return (
    <div ref={ref} className={cn("relative", className)}>
      {webgl === false ? (
        fallbackNode ? (
          fallbackNode
        ) : fallback ? (
          <SpringFallback />
        ) : null
      ) : webgl && inView ? (
        <Suspense fallback={<SceneLoader />}>{children}</Suspense>
      ) : null}
    </div>
  );
}

export function SpringViewer({
  model,
  interactive = false,
  zoom = false,
  active = false,
  className,
}: {
  model: ModelType;
  interactive?: boolean;
  zoom?: boolean;
  active?: boolean;
  className?: string;
}) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <SceneFrame className={className}>
      <ViewerScene model={model} interactive={interactive} zoom={zoom} active={active} reducedMotion={reducedMotion} />
    </SceneFrame>
  );
}

export function HeroSpring({ onReady, className }: { onReady: () => void; className?: string }) {
  const reducedMotion = Boolean(useReducedMotion());
  const lowPower = useLowPower();
  const webgl = useWebGL();
  // No WebGL: nothing to wait for, so release the loading screen.
  useEffect(() => {
    if (webgl === false) onReady();
  }, [webgl, onReady]);
  return (
    <div className={cn("relative", className)}>
      {webgl === false ? (
        <SpringFallback className="ml-auto w-full opacity-70 lg:w-1/2" />
      ) : webgl ? (
        <Suspense fallback={null}>
          <HeroScene onReady={onReady} reducedMotion={reducedMotion} lowPower={lowPower} />
        </Suspense>
      ) : null}
    </div>
  );
}

export function FactoryBackdrop({ className }: { className?: string }) {
  const reducedMotion = Boolean(useReducedMotion());
  const lowPower = useLowPower();
  return (
    <SceneFrame className={className} fallback={false}>
      <BackdropScene reducedMotion={reducedMotion} lowPower={lowPower} />
    </SceneFrame>
  );
}

/** Scroll-driven coiling machine. `progress` is a ref holding 0..1 scroll progress. */
export function SpringProduction({
  progress,
  className,
  fallback,
}: {
  progress: RefObject<number>;
  className?: string;
  fallback: ReactNode;
}) {
  return (
    <SceneFrame className={className} fallbackNode={fallback}>
      <ProductionScene progress={progress} />
    </SceneFrame>
  );
}
