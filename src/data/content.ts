/** Editable copy for process, quality and "why choose us" sections. */

export const processStages = [
  {
    code: "01",
    title: "Raw Material Selection",
    description: "Wire is selected to suit the load, fatigue and environmental demands of the application.",
  },
  {
    code: "02",
    title: "Engineering & Design",
    description: "Geometry, tolerances and process route are defined from the drawing or application brief.",
  },
  {
    code: "03",
    title: "Spring Manufacturing",
    description: "Wire is coiled or formed to shape with diameter, pitch and length held under control.",
  },
  {
    code: "04",
    title: "Heat Treatment",
    description: "Stress relieving stabilises the formed geometry and prepares the spring for service.",
  },
  {
    code: "05",
    title: "Quality Inspection",
    description: "Dimensions and loads are verified against the drawing before the batch is released.",
  },
  {
    code: "06",
    title: "Final Packaging & Dispatch",
    description: "Components are packed to protect them in transit and dispatched to the customer.",
  },
] as const;

export const qualitySteps = [
  {
    key: "material",
    title: "Material Inspection",
    description: "Incoming wire is checked against the specified grade and size before it enters production.",
    callout: "Ø d",
  },
  {
    key: "dimensional",
    title: "Dimensional Inspection",
    description: "Coil diameter, free length and coil count are measured against drawing tolerances.",
    callout: "Ø D",
  },
  {
    key: "process",
    title: "Production Quality Control",
    description: "In-process checks keep the set-up on target throughout the production run.",
    callout: "p",
  },
  {
    key: "verification",
    title: "Product Verification",
    description: "Functional characteristics such as load at length are confirmed on sampled parts.",
    callout: "F",
  },
  {
    key: "final",
    title: "Final Inspection",
    description: "A final check is completed before components are approved for packing and dispatch.",
    callout: "L₀",
  },
] as const;

export const whyChoose = [
  {
    title: "Precision Engineering",
    description: "Every component is produced against defined dimensions and tolerances.",
  },
  {
    title: "Consistent Product Quality",
    description: "Process control and inspection are aimed at part-to-part repeatability.",
  },
  {
    title: "Advanced Manufacturing Approach",
    description: "Programmable coiling and forming support accurate, repeatable production.",
  },
  {
    title: "Application-Based Solutions",
    description: "Springs are specified around the forces, travel and environment of the application.",
  },
  {
    title: "Technical Expertise",
    description: "Engineering support from the first drawing review through to production.",
  },
  {
    title: "Customer-Focused Service",
    description: "Clear communication on requirements, samples and delivery.",
  },
] as const;

/** Upload rules for technical drawings (contact and quote forms). */
export const uploadRules = {
  maxSizeMb: 10,
  extensions: ["pdf", "png", "jpg", "jpeg", "dwg", "dxf", "step", "stp"],
} as const;
