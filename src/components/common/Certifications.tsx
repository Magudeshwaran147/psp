import { ShieldCheck } from "lucide-react";
import { company } from "@/data/company";

/** Shows only certifications listed in src/data/company.ts. */
export function Certifications() {
  const { certifications } = company;
  return (
    <div className="panel p-8">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 text-accent" />
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">Certifications</h3>
      </div>
      {certifications.length ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.name} className="rounded-md border border-border p-4">
              <p className="font-display font-semibold text-foreground">{c.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-accent hover:underline">
                  View certificate
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Certification details are published here once they have been confirmed by the company. No certifications are
          listed at present.
        </p>
      )}
    </div>
  );
}
