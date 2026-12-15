import { describe, expect, it, vi } from "vitest";
import { contactSchema, quoteSchema, validateDrawing } from "@/services/enquiry-schema";
import { submitEnquiry } from "@/services/enquiries";

const contact = {
  fullName: "A Kumar",
  companyName: "Acme Auto",
  email: "a.kumar@example.com",
  phone: "+91 98765 43210",
  productCategory: "Compression Springs",
  quantity: "",
  message: "Need springs to drawing.",
};

describe("enquiry validation", () => {
  it("requires the mandatory contact fields", () => {
    const result = contactSchema.safeParse({ ...contact, fullName: "", message: " " });
    expect(result.success).toBe(false);
    const fields = result.success ? [] : result.error.issues.map((i) => i.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["fullName", "message"]));
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...contact, email: "not-an-email" }).success).toBe(false);
    expect(contactSchema.safeParse(contact).success).toBe(true);
  });

  it("requires a quantity on quote requests", () => {
    const quote = { ...contact, material: "", dimensions: "", application: "", message: "" };
    expect(quoteSchema.safeParse(quote).success).toBe(false);
    expect(quoteSchema.safeParse({ ...quote, quantity: "5000" }).success).toBe(true);
  });

  it("checks drawing file type and size", () => {
    expect(validateDrawing(undefined)).toBeNull();
    expect(validateDrawing({ name: "spring.PDF", size: 1024 })).toBeNull();
    expect(validateDrawing({ name: "virus.exe", size: 1024 })).toMatch(/Unsupported file type/);
    expect(validateDrawing({ name: "big.pdf", size: 11 * 1024 * 1024 })).toMatch(/too large/);
  });
});

describe("enquiry submission", () => {
  it("never reports success in demo mode (no backend configured)", async () => {
    const fetchImpl = vi.fn();
    const result = await submitEnquiry("contact", contact, { baseUrl: undefined, fetchImpl });
    expect(result.status).toBe("demo");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports success only when the backend accepts the enquiry", async () => {
    const ok = vi.fn(async (_url: string | URL | Request) => new Response("{}", { status: 201 }));
    const failing = vi.fn(async () => new Response("{}", { status: 500 }));
    const offline = vi.fn(async () => {
      throw new Error("network");
    });
    const base = "https://api.example.com";
    expect((await submitEnquiry("quote", contact, { baseUrl: base, fetchImpl: ok as typeof fetch })).status).toBe("accepted");
    expect(ok.mock.calls[0]?.[0]).toBe("https://api.example.com/api/quote-enquiries");
    expect((await submitEnquiry("quote", contact, { baseUrl: base, fetchImpl: failing })).status).toBe("error");
    expect((await submitEnquiry("quote", contact, { baseUrl: base, fetchImpl: offline })).status).toBe("error");
  });
});
