/**
 * Manufacturing capabilities. `verified: false` marks a capability as draft
 * content: it is shown with a "Draft" tag until the company confirms it offers
 * the process. Set `verified: true` once confirmed, or remove the entry.
 */
export type CapabilityIcon = "target" | "cpu" | "rotate" | "flame" | "sparkles" | "scan";

export interface Capability {
  slug: string;
  name: string;
  icon: CapabilityIcon;
  /** Key of an image in src/data/gallery.ts. */
  image: string;
  summary: string;
  technical: string;
  relatedProducts: string[];
  verified: boolean;
}

export const capabilities: Capability[] = [
  {
    slug: "precision-spring-manufacturing",
    name: "Precision Spring Manufacturing",
    icon: "target",
    image: "finished-springs",
    summary:
      "Springs produced to drawing, with geometry and load controlled through each stage of manufacture.",
    technical:
      "A spring's performance is set by wire diameter, mean coil diameter, number of active coils and material. Manufacturing precision means holding those parameters within tolerance so that load at length, rate and free length stay consistent from part to part.",
    relatedProducts: ["compression-springs", "tension-springs", "torsion-springs"],
    verified: false,
  },
  {
    slug: "cnc-wire-forming",
    name: "CNC Wire Forming",
    icon: "cpu",
    image: "cnc-machine",
    summary:
      "Programmable multi-axis forming of wire into clips, hooks, legs and complex three-dimensional shapes.",
    technical:
      "CNC forming machines feed wire through a quill while servo-driven tool slides bend, loop and cut it in a programmed sequence. Because the sequence is stored as a program, a shape can be repeated accurately and changed over quickly between part numbers.",
    relatedProducts: ["wire-forms", "torsion-springs", "custom-engineered-components"],
    verified: false,
  },
  {
    slug: "spring-coiling",
    name: "Spring Coiling",
    icon: "rotate",
    image: "spring-coiling",
    summary:
      "Coiling of round wire into helical springs with controlled diameter, pitch and coil count.",
    technical:
      "During coiling, wire is pushed against coiling points that set the coil diameter while a pitch tool spaces the coils. Adjusting these tools during the cycle produces closed ends, variable pitch, and conical or barrel bodies.",
    relatedProducts: ["compression-springs", "automotive-springs", "custom-engineered-components"],
    verified: false,
  },
  {
    slug: "heat-treatment",
    name: "Heat Treatment",
    icon: "flame",
    image: "heat-treatment",
    summary:
      "Stress relieving after coiling to stabilise spring geometry and improve service behaviour.",
    technical:
      "Cold coiling leaves residual stresses in the wire. Holding the springs at a controlled temperature for a defined time relieves those stresses, which stabilises dimensions and supports resistance to relaxation and fatigue. Time and temperature depend on the wire material.",
    relatedProducts: ["compression-springs", "tension-springs", "automotive-springs"],
    verified: false,
  },
  {
    slug: "surface-finishing",
    name: "Surface Finishing",
    icon: "sparkles",
    image: "surface-finishing",
    summary:
      "Finishing operations selected to suit the corrosion environment and the appearance required.",
    technical:
      "A surface finish protects the spring from its operating environment and can also influence fatigue life. The finish is agreed with the customer according to the application, the base material and any specification called out on the drawing.",
    relatedProducts: ["automotive-springs", "wire-forms", "compression-springs"],
    verified: false,
  },
  {
    slug: "quality-inspection",
    name: "Quality Inspection",
    icon: "scan",
    image: "quality-inspection",
    summary:
      "Dimensional and load checks carried out against the drawing before components are released.",
    technical:
      "Inspection confirms the characteristics that define spring function: wire and coil diameters, free length, squareness, and load at one or more test lengths. Results are compared with the tolerances on the customer drawing.",
    relatedProducts: ["compression-springs", "torsion-springs", "automotive-springs"],
    verified: false,
  },
];
