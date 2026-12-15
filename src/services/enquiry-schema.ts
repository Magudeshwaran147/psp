import { z } from "zod";
import { uploadRules } from "@/data/content";

export type EnquiryKind = "contact" | "quote";
export type EnquiryValues = Record<string, string | File | undefined>;

/** Returns an error message, or null when the file is acceptable (or absent). */
export function validateDrawing(file: { name: string; size: number } | undefined): string | null {
  if (!file) return null;
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!(uploadRules.extensions as readonly string[]).includes(extension)) {
    return `Unsupported file type. Allowed: ${uploadRules.extensions.map((e) => e.toUpperCase()).join(", ")}.`;
  }
  if (file.size > uploadRules.maxSizeMb * 1024 * 1024) {
    return `File is too large. Maximum size is ${uploadRules.maxSizeMb} MB.`;
  }
  return null;
}

const required = (label: string, max = 150) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be under ${max} characters`);
const optional = (label: string, max = 500) =>
  z.string().trim().max(max, `${label} must be under ${max} characters`);
const email = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .max(255, "Email address is too long")
  .email("Enter a valid email address");
const phone = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number");
const file = z
  .custom<File | undefined>((value) => value === undefined || value instanceof File, "Invalid file")
  .superRefine((value, ctx) => {
    const problem = validateDrawing(value);
    if (problem) ctx.addIssue({ code: "custom", message: problem });
  })
  .optional();

export const contactSchema = z.object({
  fullName: required("Full name"),
  companyName: required("Company name"),
  email,
  phone,
  productCategory: required("Product category"),
  quantity: optional("Required quantity", 100),
  message: required("Message", 2000),
  file,
});

export const quoteSchema = z.object({
  fullName: required("Customer name"),
  companyName: required("Company name"),
  email,
  phone,
  productCategory: required("Product type"),
  material: optional("Material requirement"),
  dimensions: optional("Dimensions"),
  quantity: required("Quantity", 100),
  application: optional("Application"),
  message: optional("Additional requirements", 2000),
  file,
});

export const schemaFor = (kind: EnquiryKind) => (kind === "contact" ? contactSchema : quoteSchema);
