import type { EnquiryKind, EnquiryValues } from "./enquiry-schema";

/**
 * Enquiry submission.
 *
 * Set VITE_API_BASE_URL (see .env.example) to the Laravel API origin to send
 * enquiries for real. Without it the site runs in DEMO MODE: forms validate but
 * nothing is sent, and the visitor is told so. A submission is only ever
 * reported as "accepted" when the backend answers with a 2xx status.
 */
const configuredBase = import.meta.env["VITE_API_BASE_URL"] as string | undefined;

export const isBackendConfigured = Boolean(configuredBase);

export type SubmitResult =
  | { status: "accepted" }
  | { status: "demo" }
  | { status: "error"; message: string };

const endpoints: Record<EnquiryKind, string> = {
  contact: "/api/contact-enquiries",
  quote: "/api/quote-enquiries",
};

/** Form field → Laravel request field (snake_case). */
const fieldNames: Record<string, string> = {
  fullName: "full_name",
  companyName: "company_name",
  email: "email",
  phone: "phone",
  productCategory: "product_category",
  quantity: "quantity",
  material: "material_requirement",
  dimensions: "dimensions",
  application: "application",
  message: "message",
  file: "drawing",
};

export async function submitEnquiry(
  kind: EnquiryKind,
  values: EnquiryValues,
  options: { baseUrl?: string | undefined; fetchImpl?: typeof fetch } = {},
): Promise<SubmitResult> {
  const baseUrl = "baseUrl" in options ? options.baseUrl : configuredBase;
  if (!baseUrl) return { status: "demo" };

  const body = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === "") continue;
    body.append(fieldNames[key] ?? key, value);
  }

  try {
    const response = await (options.fetchImpl ?? fetch)(`${baseUrl.replace(/\/$/, "")}${endpoints[kind]}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    if (response.ok) return { status: "accepted" };
    if (response.status === 422) {
      // Laravel validation error: { message, errors: { field: [..] } }
      const data = (await response.json().catch(() => null)) as { message?: string } | null;
      return { status: "error", message: data?.message ?? "Some details were not accepted. Please review the form." };
    }
    return { status: "error", message: "The enquiry could not be sent. Please try again in a few minutes." };
  } catch {
    return { status: "error", message: "We could not reach the server. Check your connection and try again." };
  }
}
