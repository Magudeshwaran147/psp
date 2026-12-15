/**
 * Product catalogue. Edit names, descriptions and specifications here.
 * A spec value of null is shown as "On request": never enter a figure
 * the company has not verified.
 */
export type ModelType =
  | "compression"
  | "extension"
  | "torsion"
  | "wireform"
  | "automotive"
  | "custom"
  | "assembly";

export interface SpecItem {
  label: string;
  value: string | null;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** Which procedural 3D model represents the product. */
  model: ModelType;
  summary: string;
  description: string;
  specs: SpecItem[];
  /** Confirmed material grades. Empty = "confirmed on enquiry". */
  materials: string[];
  dimensions: SpecItem[];
  applications: string[];
  customization: string[];
}

const onRequest = (labels: string[]): SpecItem[] => labels.map((label) => ({ label, value: null }));

export const products: Product[] = [
  {
    slug: "compression-springs",
    name: "Compression Springs",
    category: "Compression Springs",
    model: "compression",
    summary:
      "Open-coil helical springs that resist axial compressive force and return to their free length.",
    description:
      "Compression springs store energy when a load pushes the coils together and release it as the load is removed. They are wound to a defined wire diameter, coil diameter, pitch and free length so that the spring delivers the required load at the working height.",
    specs: onRequest(["Wire diameter", "Outer diameter", "Free length", "Spring rate", "End type"]),
    materials: [],
    dimensions: onRequest(["Wire diameter range", "Outer diameter range", "Free length range", "Total coils"]),
    applications: [
      "Valve and actuator return mechanisms",
      "Suspension and damping assemblies",
      "Switchgear and electrical contacts",
      "General machine and tooling assemblies",
    ],
    customization: ["End configuration", "Pitch and number of coils", "Load at working height", "Surface finish"],
  },
  {
    slug: "tension-springs",
    name: "Tension Springs",
    category: "Tension Springs",
    model: "extension",
    summary:
      "Close-wound extension springs with formed hooks or loops that resist a pulling force.",
    description:
      "Tension (extension) springs are wound with the coils touching and carry an initial tension. When the ends are pulled apart the spring extends and provides a return force. End hooks and loops are formed to suit how the spring is attached in the assembly.",
    specs: onRequest(["Wire diameter", "Outer diameter", "Body length", "Initial tension", "Hook type"]),
    materials: [],
    dimensions: onRequest(["Wire diameter range", "Outer diameter range", "Length inside hooks", "Hook opening"]),
    applications: [
      "Return and counterbalance mechanisms",
      "Brake and clutch linkages",
      "Lever and latch assemblies",
      "Industrial equipment guards and covers",
    ],
    customization: ["Hook or loop style", "Hook orientation", "Initial tension", "Surface finish"],
  },
  {
    slug: "torsion-springs",
    name: "Torsion Springs",
    category: "Torsion Springs",
    model: "torsion",
    summary:
      "Helical springs with formed legs that deliver torque when rotated about the coil axis.",
    description:
      "Torsion springs work by twisting: the legs are deflected around the axis of the coil body and the spring resists with a proportional torque. Leg length, leg angle and winding direction are defined to match the mating components.",
    specs: onRequest(["Wire diameter", "Coil diameter", "Leg length", "Leg angle", "Winding direction"]),
    materials: [],
    dimensions: onRequest(["Wire diameter range", "Coil diameter range", "Body length", "Leg length range"]),
    applications: [
      "Hinges, lids and covers",
      "Lever return mechanisms",
      "Clips and clamping devices",
      "Automotive interior and body mechanisms",
    ],
    customization: ["Leg form and length", "Leg angle", "Left- or right-hand winding", "Surface finish"],
  },
  {
    slug: "wire-forms",
    name: "Wire Forms",
    category: "Wire Forms",
    model: "wireform",
    summary:
      "Wire bent into application-specific shapes such as clips, rings, retainers and brackets.",
    description:
      "Wire forms are produced by bending wire through a programmed sequence of angles and radii. They are made to a customer drawing or sample and are used wherever a part must locate, retain, clip or link other components.",
    specs: onRequest(["Wire diameter", "Developed length", "Bend radii", "Tolerance", "Finish"]),
    materials: [],
    dimensions: onRequest(["Wire diameter range", "Overall envelope", "Minimum bend radius"]),
    applications: [
      "Retaining clips and rings",
      "Locating pins and linkages",
      "Hooks, handles and brackets",
      "Cable and hose management parts",
    ],
    customization: ["Shape to drawing or sample", "Bend sequence", "End preparation", "Surface finish"],
  },
  {
    slug: "automotive-springs",
    name: "Automotive Springs",
    category: "Automotive Components",
    model: "automotive",
    summary:
      "Springs developed for vehicle systems where consistent load and fatigue behaviour matter.",
    description:
      "Automotive springs are specified around the duty cycle of the vehicle system they serve: repeated loading, vibration, temperature and packaging space. Geometry and processing are agreed against the customer's drawing and test requirements.",
    specs: onRequest(["Wire diameter", "Coil geometry", "Load requirement", "Fatigue requirement", "Finish"]),
    materials: [],
    dimensions: onRequest(["Wire diameter range", "Coil diameter range", "Free length range"]),
    applications: [
      "Chassis and suspension systems",
      "Braking and clutch systems",
      "Engine and transmission assemblies",
      "Seating, closures and body hardware",
    ],
    customization: ["Geometry to customer drawing", "Load and rate targets", "Validation requirements", "Surface finish"],
  },
  {
    slug: "custom-engineered-components",
    name: "Custom Engineered Components",
    category: "Custom Springs",
    model: "custom",
    summary:
      "Special springs and formed components developed around a drawing, sample or application brief.",
    description:
      "When a standard spring form does not fit, the component is engineered around the application: available space, required force or torque, travel, operating environment and assembly method. Conical, barrel and variable-pitch geometries are typical examples of special forms.",
    specs: onRequest(["Geometry", "Wire diameter", "Load or torque", "Working travel", "Finish"]),
    materials: [],
    dimensions: onRequest(["Envelope size", "Wire diameter range", "Tolerance class"]),
    applications: [
      "Assemblies with limited packaging space",
      "Non-linear load requirements",
      "Replacement of obsolete components",
      "Prototype and development programmes",
    ],
    customization: ["Developed from drawing or sample", "Special coil geometry", "Prototype quantities", "Surface finish"],
  },
];

export const productCategories = products.map((p) => p.category);

export const getProduct = (slug: string): Product | undefined => products.find((p) => p.slug === slug);
