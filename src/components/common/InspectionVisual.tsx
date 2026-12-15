import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const coils = Array.from({ length: 9 }, (_, i) => 70 + i * 27.5);

/**
 * Technical drawing of a spring with its inspection characteristics.
 * `active` selects which dimension callout is highlighted:
 * material (Ø d), dimensional (Ø D), process (p), verification (F), final (L₀).
 */
export function InspectionVisual({ active }: { active: string }) {
  const reduced = useReducedMotion();
  const tone = (key: string) =>
    cn("transition-all duration-500", active === key ? "stroke-accent opacity-100" : "stroke-steel opacity-25");
  const text = (key: string) =>
    cn("font-sans text-[13px] font-medium transition-all duration-500", active === key ? "fill-accent opacity-100" : "fill-steel opacity-30");

  return (
    <svg viewBox="0 0 320 360" className="h-full w-full" role="img" aria-label="Spring inspection drawing with dimension callouts">
      <defs>
        <linearGradient id="inspect-steel" x1="0" x2="1">
          <stop offset="0" stopColor="#4d5a69" />
          <stop offset="0.45" stopColor="#eef3f8" />
          <stop offset="1" stopColor="#3f4b59" />
        </linearGradient>
      </defs>

      {coils.map((y) => (
        <ellipse key={y} cx="160" cy={y} rx="70" ry="15" fill="none" stroke="url(#inspect-steel)" strokeWidth="8" />
      ))}

      {/* Scan line sweeping the part. */}
      {!reduced ? (
        <motion.line
          x1="70"
          x2="250"
          stroke="#00e0ff"
          strokeWidth="1"
          opacity="0.7"
          animate={{ y1: [55, 305, 55], y2: [55, 305, 55] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      {/* Ø d: wire diameter */}
      <g fill="none" strokeWidth="1.2" className={tone("material")}>
        <path d="M92 66 L52 40 H28" />
        <circle cx="92" cy="66" r="6" />
      </g>
      <text x="28" y="34" className={text("material")}>Ø d</text>

      {/* Ø D: outer diameter */}
      <g fill="none" strokeWidth="1.2" className={tone("dimensional")}>
        <path d="M86 332 H234 M86 322 V342 M234 322 V342" strokeDasharray="5 4" />
      </g>
      <text x="148" y="352" className={text("dimensional")}>Ø D</text>

      {/* p: pitch */}
      <g fill="none" strokeWidth="1.2" className={tone("process")}>
        <path d="M62 152.5 V180 M52 152.5 H72 M52 180 H72" />
      </g>
      <text x="36" y="170" className={text("process")}>p</text>

      {/* F: test load */}
      <g fill="none" strokeWidth="1.6" className={tone("verification")}>
        <path d="M160 8 V44 M152 34 L160 46 L168 34" />
      </g>
      <text x="174" y="22" className={text("verification")}>F</text>

      {/* L₀: free length */}
      <g fill="none" strokeWidth="1.2" className={tone("final")}>
        <path d="M272 58 V302 M262 58 H282 M262 302 H282" strokeDasharray="5 4" />
      </g>
      <text x="284" y="184" className={text("final")}>L₀</text>
    </svg>
  );
}
