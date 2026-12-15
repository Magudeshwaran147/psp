
import { DraftTag } from "@/components/common/DraftTag";
import { PageHero } from "@/components/layout/PageHero";

// Privacy Policy Sections
const sections = [
  {
    title: "Information we collect",
    text: "When you submit an enquiry or quote request we collect the details you enter in the form, such as your name, company, email address, phone number, your requirement and any file you attach.",
  },
  {
    title: "How we use it",
    text: "The information is used to respond to your enquiry, prepare quotations and communicate with you about your requirement. It is not sold to third parties.",
  },
  {
    title: "Files and drawings",
    text: "Drawings and reference files you upload are treated as confidential and used only to assess and respond to your requirement.",
  },
  {
    title: "Your choices",
    text: "You can ask us to correct or delete the information you have submitted by contacting us through the contact page.",
  },
];

// Privacy Policy Page
export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <PageHero
        kicker="Legal"
        title="Privacy Policy"
        description="How Precision Spring Products handles information submitted through this website."
      />

      {/* Privacy Policy Content */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">

          {/* Draft Notice */}
          <DraftTag label="Draft: to be reviewed by the company before launch" />

          {/* Policy Sections */}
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
