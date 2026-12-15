import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Gallery } from "@/components/common/Gallery";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { buttonClass } from "@/components/common/ui";

export function InfrastructureSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="06 / Infrastructure"
            title="Powering Precision Through Technology"
            description="A look at the equipment and environment behind spring production. Select any photograph to view it full screen."
          />
          <Link to="/infrastructure" className={buttonClass("outline", "lg", "self-start lg:self-auto")}>
            View Infrastructure
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Reveal className="mt-12">
          <Gallery limit={6} />
        </Reveal>
      </div>
    </section>
  );
}
