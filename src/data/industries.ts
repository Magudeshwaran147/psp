export type IndustryIcon = "car" | "cog" | "factory" | "ruler" | "zap" | "wrench";

export interface Industry {
  name: string;
  icon: IndustryIcon;
  description: string;
}

/** Sectors the product range is intended for. No customer relationships are claimed. */
export const industries: Industry[] = [
  {
    name: "Automotive Industry",
    icon: "car",
    description:
      "Spring solutions for vehicle systems where repeatable load and durability under cyclic duty are essential.",
  },
  {
    name: "Automobile Components",
    icon: "cog",
    description:
      "Springs and formed parts supplied as elements of larger component assemblies and sub-systems.",
  },
  {
    name: "Industrial Machinery",
    icon: "factory",
    description:
      "Return, loading and damping springs for production equipment, tooling and mechanical handling.",
  },
  {
    name: "Engineering Applications",
    icon: "ruler",
    description:
      "Components developed against an engineering drawing for mechanisms with defined force and travel.",
  },
  {
    name: "Electrical Equipment",
    icon: "zap",
    description:
      "Contact, switch and connector springs where consistent force supports reliable operation.",
  },
  {
    name: "Custom Industrial Applications",
    icon: "wrench",
    description:
      "Special spring forms and wire components engineered around an individual application brief.",
  },
];
