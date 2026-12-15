
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/common/Magnetic";
import { Reveal } from "@/components/common/Reveal";
import { buttonClass } from "@/components/common/ui";
import { SpringViewer } from "@/components3d";

export function ContactCTA() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-20 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:py-24">

        <Reveal>
          <p className="tech-label">
            Start a project
          </p>

          <h2 className="mt-5 text-3xl font-bold uppercase leading-[1.05] sm:text-5xl">
            <span className="text-metal">
              Let's engineer your{" "}
            </span>

            <span className="text-primary">
              next solution.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Looking for precision-engineered springs or customized automotive components? Connect with our team to
            discuss your requirements.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic>
              <Link
                to="/request-quote"
                className={buttonClass("primary", "lg")}
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                to="/contact"
                className={buttonClass("outline", "lg")}
              >
                Contact Our Team
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        <SpringViewer
          model="automotive"
          active
          className="h-72 w-full lg:h-96"
        />

      </div>
    </section>
  );
}
