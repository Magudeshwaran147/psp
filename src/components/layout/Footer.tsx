
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/common/Logo";
import { capabilities } from "@/data/capabilities";
import { company, navigation } from "@/data/company";
import { products } from "@/data/products";

const linkClass =
  "text-sm text-muted-foreground transition-colors hover:text-accent";

export function Footer() {
  const { contact, social } = company;

  const hasContact = Boolean(
    contact.phone ||
    contact.email ||
    contact.addressLines.length
  );

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">

        {/* Company */}
        <div>
          <Logo />

          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {company.shortDescription}
          </p>

          {social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Navigation */}
        <nav aria-label="Footer">
          <h2 className="tech-label">Company</h2>

          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Products */}
        <nav aria-label="Products">
          <h2 className="tech-label">Products</h2>

          <ul className="mt-5 space-y-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/products/${p.slug}`}
                  className={linkClass}
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Capabilities */}
        <nav aria-label="Capabilities">
          <h2 className="tech-label">Capabilities</h2>

          <ul className="mt-5 space-y-3">
            {capabilities.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/capabilities#${c.slug}`}
                  className={linkClass}
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="tech-label">Contact</h2>

          {hasContact ? (
            <ul className="mt-5 space-y-4 text-sm text-muted-foreground">

              {contact.addressLines.length > 0 && (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{contact.addressLines.join(", ")}</span>
                </li>
              )}

              {contact.phone && (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                </li>
              )}

              {contact.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Send us your requirement through the{" "}
              <Link to="/contact" className="text-accent hover:underline">
                contact form
              </Link>{" "}
              or{" "}
              <Link to="/request-quote" className="text-accent hover:underline">
                request a quote
              </Link>
              .
            </p>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-accent">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-accent">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
