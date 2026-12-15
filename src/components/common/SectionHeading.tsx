import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className,
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="tech-label">{kicker}</p>
      <h2 className="mt-4 text-3xl font-bold uppercase leading-[1.08] text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p> : null}
    </Reveal>
  );
}
