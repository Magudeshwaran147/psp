
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { company } from "@/data/company";

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value: string | null;
  href?: string | undefined;
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: InfoRowProps) {
  return (
    <li className="flex gap-4 border-b border-border py-5 last:border-b-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/40 text-accent">
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>

        {value ? (
          href ? (
            <a
              href={href}
              className="mt-1 block break-words font-display text-lg text-foreground hover:text-accent"
            >
              {value}
            </a>
          ) : (
            <p className="mt-1 font-display text-lg text-foreground">
              {value}
            </p>
          )
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            To be added
          </p>
        )}
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { contact } = company;

  return (
    <>
      {/* Page Hero */}
      <PageHero
        kicker="Contact Us"
        title="Talk to our team"
        description="Tell us about your spring or component requirement. Attach a drawing or reference file if you have one."
      />

      {/* Contact Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="panel p-7">
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                Contact information
              </h2>

              <ul className="mt-3">
                <InfoRow
                  icon={Phone}
                  label="Phone"
                  value={contact.phone}
                  href={
                    contact.phone
                      ? `tel:${contact.phone.replace(/\s/g, "")}`
                      : undefined
                  }
                />

                <InfoRow
                  icon={Mail}
                  label="Email"
                  value={contact.email}
                  href={
                    contact.email
                      ? `mailto:${contact.email}`
                      : undefined
                  }
                />

                <InfoRow
                  icon={MessageCircle}
                  label="WhatsApp enquiry"
                  value={
                    contact.whatsapp
                      ? "Chat on WhatsApp"
                      : null
                  }
                  href={
                    contact.whatsapp
                      ? `https://wa.me/${contact.whatsapp}`
                      : undefined
                  }
                />

                <InfoRow
                  icon={MapPin}
                  label="Factory location"
                  value={
                    contact.addressLines.length
                      ? contact.addressLines.join(", ")
                      : null
                  }
                />
              </ul>

              {contact.hours ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  {contact.hours}
                </p>
              ) : null}
            </div>

            {/* Factory Map */}
            <div className="panel overflow-hidden">
              {contact.mapEmbedUrl ? (
                <iframe
                  title="Factory location map"
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              ) : (
                <div className="bg-grid flex h-72 flex-col items-center justify-center gap-3 bg-surface p-6 text-center">
                  <MapPin className="h-7 w-7 text-accent" />

                  <p className="font-display text-base text-foreground">
                    Factory location map
                  </p>

                  <p className="max-w-xs text-sm text-muted-foreground">
                    The map appears here once the factory address has been added.
                  </p>
                </div>
              )}
            </div>

            {/* Request Quote Link */}
            <p className="text-sm text-muted-foreground">
              Need pricing for a specific part?{" "}

              <Link
                to="/request-quote"
                className="text-accent hover:underline"
              >
                Request a quote
              </Link>
              .
            </p>
          </div>

          {/* Enquiry Form */}
          <div>
            <h2 className="mb-6 text-2xl font-bold uppercase sm:text-3xl">
              Send an enquiry
            </h2>

            <EnquiryForm kind="contact" />
          </div>

        </div>
      </section>
    </>
  );
}
