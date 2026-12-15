/**
 * Factory photography. To replace a demo image with a real company photograph,
 * upload the new file as an asset in src/assets/images, point the import below
 * at it and set `demo: false`. Demo images carry a visible "Demo image" tag.
 */
import cncMachine from "@/assets/images/cnc-spring-coiling-machine.jpg.asset.json";
import finishedSprings from "@/assets/images/finished-springs.jpg.asset.json";
import heatTreatment from "@/assets/images/heat-treatment.jpg.asset.json";
import packedComponents from "@/assets/images/packed-components.jpg.asset.json";
import productionFacility from "@/assets/images/production-facility.jpg.asset.json";
import qualityInspection from "@/assets/images/quality-inspection.jpg.asset.json";
import rawWire from "@/assets/images/raw-wire-coils.jpg.asset.json";
import springCoiling from "@/assets/images/spring-coiling.jpg.asset.json";
import surfaceFinishing from "@/assets/images/surface-finishing.jpg.asset.json";

export const galleryCategories = [
  "Manufacturing Equipment",
  "Spring Production",
  "CNC Machinery",
  "Quality Inspection",
  "Production Facility",
  "Finished Components",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryImage {
  key: string;
  src: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  /** true = illustrative demo image, not the company's own facility. */
  demo: boolean;
  /** Product cut-outs on a white background are fitted instead of cropped. */
  cutout?: boolean;
}

export const gallery: GalleryImage[] = [
  {
    key: "cnc-machine",
    src: cncMachine.url,
    title: "CNC spring coiling and forming machine",
    alt: "Multi-axis CNC spring coiling and wire forming machine with control panel",
    category: "CNC Machinery",
    demo: false,
    cutout: true,
  },
  {
    key: "spring-coiling",
    src: springCoiling.url,
    title: "Spring coiling",
    alt: "Close-up of steel wire being coiled into a compression spring",
    category: "Spring Production",
    demo: true,
  },
  {
    key: "raw-wire",
    src: rawWire.url,
    title: "Spring wire stock",
    alt: "Coils of steel spring wire stored on racks",
    category: "Spring Production",
    demo: true,
  },
  {
    key: "heat-treatment",
    src: heatTreatment.url,
    title: "Heat treatment furnace",
    alt: "Steel springs on a conveyor belt entering a tempering furnace",
    category: "Manufacturing Equipment",
    demo: true,
  },
  {
    key: "surface-finishing",
    src: surfaceFinishing.url,
    title: "Surface finishing line",
    alt: "Coated springs hanging on racks in a finishing line",
    category: "Manufacturing Equipment",
    demo: true,
  },
  {
    key: "quality-inspection",
    src: qualityInspection.url,
    title: "Dimensional inspection",
    alt: "Digital caliper measuring a steel compression spring on an inspection table",
    category: "Quality Inspection",
    demo: true,
  },
  {
    key: "production-facility",
    src: productionFacility.url,
    title: "Production floor",
    alt: "Rows of CNC machines on a clean factory floor",
    category: "Production Facility",
    demo: true,
  },
  {
    key: "finished-springs",
    src: finishedSprings.url,
    title: "Finished springs and wire forms",
    alt: "Assortment of compression, extension and torsion springs and wire clips",
    category: "Finished Components",
    demo: true,
  },
  {
    key: "packed-components",
    src: packedComponents.url,
    title: "Packed for dispatch",
    alt: "Springs packed in cartons and trays on a pallet",
    category: "Finished Components",
    demo: true,
  },
];

export const getImage = (key: string): GalleryImage | undefined => gallery.find((g) => g.key === key);
