/**
 * Company configuration: the single place to edit company facts.
 * Anything set to null / left empty is shown on the site as "to be confirmed"
 * instead of an invented value. Fill these in with verified information only.
 */
export interface CompanyStat {
  label: string;
  /** Verified figure. Leave null until the company confirms it. */
  value: number | null;
  suffix: string;
  caption: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Optional link to the certificate document. */
  href?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const company = {
  name: "Precision Spring Products",
  tagline: "Engineering Precision. Powering Performance.",
  description:
    "Precision Spring Products delivers precision-engineered spring solutions and automotive components through advanced manufacturing, technical expertise, and uncompromising quality.",
  shortDescription:
    "Precision-engineered springs and automotive components for demanding industrial applications.",

  /** Contact details: null hides the item and shows a "to be added" note. */
  contact: {
    phone: null as string | null,
    email: null as string | null,
    /** Digits only, with country code, e.g. "919876543210". */
    whatsapp: null as string | null,
    addressLines: [] as string[],
    /** Google Maps "embed" URL for the factory location. */
    mapEmbedUrl: null as string | null,
    hours: null as string | null,
  },

  social: [] as SocialLink[],

  /** Homepage statistics. Counters animate once a verified number is entered. */
  stats: [
    { label: "Years of Experience", value: null, suffix: "+", caption: "In spring manufacturing" },
    { label: "Product Categories", value: 6, suffix: "", caption: "Listed in the catalogue" },
    { label: "Manufacturing Capacity", value: null, suffix: "", caption: "Components per month" },
    { label: "Quality Performance", value: null, suffix: "%", caption: "Measured acceptance rate" },
  ] as CompanyStat[],

  /** Only certifications confirmed by the company belong here. */
  certifications: [] as Certification[],

  /** Shows a "Draft" tag on content that still needs company confirmation. */
  showDraftLabels: true,
};

export const esgLinks = [
  { label: "Policies", to: "/esg/policies" },
  { label: "Sustainability Report", to: "/esg/sustainability" },
  { label: "GHG Inventory", to: "/esg/ghg" },
] as const;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Capabilities", to: "/capabilities" },
  { label: "Infrastructure", to: "/infrastructure" },
  { label: "Quality", to: "/quality" },
  { label: "ESG", to: "/esg" },
  { label: "Contact", to: "/contact" },
] as const;
