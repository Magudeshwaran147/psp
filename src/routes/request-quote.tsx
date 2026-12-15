
import { useLocation, useSearchParams } from "react-router-dom";
import {
  FileText,
  MessagesSquare,
  Ruler,
} from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";

const steps = [
  {
    icon: FileText,
    title: "Share your requirement",
    text: "Product type, quantity and a drawing or sample reference.",
  },
  {
    icon: Ruler,
    title: "Technical review",
    text: "The requirement is reviewed for geometry, material and process route.",
  },
  {
    icon: MessagesSquare,
    title: "Quotation",
    text: "You receive a response covering feasibility and commercial terms.",
  },
];

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  // Get product from URL query parameter
  const queryProduct = searchParams.get("product");

  // Get product from React Router navigation state
  const stateProduct = location.state?.product;

  // Support both navigation methods
  const product =
    typeof stateProduct === "string" && stateProduct
      ? stateProduct
      : queryProduct || "";

  return (
    <>
      {/* Page Hero */}
      <PageHero
        kicker="Request a Quote"
        title="Request a quotation"
        description="For automotive and industrial customers. The more detail you provide, the more precise our response."
      />

      {/* Quote Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr]">

          {/* Quotation Steps */}
          <ol className="space-y-5">
            {steps.map((step, i) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.title}
                  className="panel flex gap-5 p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/40 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div>
                    <p className="font-tech text-[10px] tracking-[0.3em] text-accent">
                      STEP {String(i + 1).padStart(2, "0")}
                    </p>

                    <h2 className="mt-2 text-lg font-semibold text-foreground">
                      {step.title}
                    </h2>

                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Enquiry Form */}
          <div>
            <EnquiryForm
              kind="quote"
              defaultProduct={product}
            />
          </div>

        </div>
      </section>
    </>
  );
}
