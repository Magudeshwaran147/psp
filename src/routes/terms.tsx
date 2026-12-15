
import { useEffect } from "react";

import { DraftTag } from "@/components/common/DraftTag";
import { PageHero } from "@/components/layout/PageHero";

const sections = [
  {
    title: "Use of this website",
    text: "The content of this website is provided for general information about Precision Spring Products and its product range. It may be updated at any time.",
  },
  {
    title: "Product information",
    text: "Descriptions, images and 3D models are illustrative. Specifications for any order are those agreed in writing against the customer's drawing or requirement.",
  },
  {
    title: "Enquiries and quotations",
    text: "Submitting an enquiry or quote request does not create a contract. Any supply is subject to a written quotation and order acceptance.",
  },
  {
    title: "Intellectual property",
    text: "Website content belongs to Precision Spring Products unless stated otherwise. Drawings submitted by customers remain the property of the customer.",
  },
];

export default function LegalPage() {
  // SEO Metadata
  useEffect(() => {
    document.title = "Terms and Conditions | Precision Spring Products";

    const description =
      "Terms governing the use of the Precision Spring Products website.";

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;
  }, []);

  return (
    <>
      {/* Page Hero */}
      <PageHero
        kicker="Legal"
        title="Terms and Conditions"
        description="Terms governing the use of the Precision Spring Products website."
      />

      {/* Terms and Conditions */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <DraftTag label="Draft: to be reviewed by the company before launch" />

          <div className="mt-8 space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-semibold text-foreground">
                  {section.title}
                </h2>

                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
