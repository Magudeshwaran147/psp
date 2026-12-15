import { CircleCheck, Info, Paperclip, TriangleAlert, X } from "lucide-react";
import { useId, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { buttonClass, inputClass } from "@/components/common/ui";
import { uploadRules } from "@/data/content";
import { productCategories } from "@/data/products";
import { cn } from "@/lib/utils";
import { schemaFor, type EnquiryKind, type EnquiryValues } from "@/services/enquiry-schema";
import { isBackendConfigured, submitEnquiry, type SubmitResult } from "@/services/enquiries";

interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  placeholder?: string;
  autoComplete?: string;
  wide?: boolean;
}

const fields: Record<EnquiryKind, FieldConfig[]> = {
  contact: [
    { name: "fullName", label: "Full Name", type: "text", required: true, autoComplete: "name" },
    { name: "companyName", label: "Company Name", type: "text", required: true, autoComplete: "organization" },
    { name: "email", label: "Email Address", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "productCategory", label: "Product Category", type: "select", required: true },
    { name: "quantity", label: "Required Quantity", type: "text", required: false, placeholder: "e.g. 5,000 pcs" },
    { name: "message", label: "Message", type: "textarea", required: true, wide: true, placeholder: "Tell us about your requirement" },
  ],
  quote: [
    { name: "fullName", label: "Customer Name", type: "text", required: true, autoComplete: "name" },
    { name: "companyName", label: "Company Name", type: "text", required: true, autoComplete: "organization" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Mobile Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "productCategory", label: "Product Type", type: "select", required: true },
    { name: "quantity", label: "Quantity", type: "text", required: true, placeholder: "e.g. 10,000 pcs per month" },
    { name: "material", label: "Material Requirement", type: "text", required: false, placeholder: "Grade or specification, if known" },
    { name: "dimensions", label: "Dimensions", type: "text", required: false, placeholder: "Wire Ø, coil Ø, free length…" },
    { name: "application", label: "Application", type: "text", required: false, wide: true, placeholder: "Where and how the component is used" },
    { name: "message", label: "Additional Requirements", type: "textarea", required: false, wide: true, placeholder: "Tolerances, finish, testing, delivery schedule…" },
  ],
};

export function EnquiryForm({ kind, defaultProduct }: { kind: EnquiryKind; defaultProduct?: string | undefined }) {
  const id = useId();
  const config = fields[kind];
  const [result, setResult] = useState<SubmitResult | null>(null);

  // Validate with the shared zod schema so the same rules are unit-tested.
  const resolver: Resolver<EnquiryValues> = async (values) => {
    const parsed = schemaFor(kind).safeParse(values);
    if (parsed.success) return { values: parsed.data as EnquiryValues, errors: {} };
    const errors: Record<string, { type: string; message: string }> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= { type: "validation", message: issue.message };
    }
    return { values: {}, errors };
  };

  const defaults: EnquiryValues = Object.fromEntries(config.map((f) => [f.name, ""]));
  if (defaultProduct && productCategories.includes(defaultProduct)) defaults["productCategory"] = defaultProduct;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({ resolver, defaultValues: defaults });

  const file = watch("file");
  const errorFor = (name: string) => errors[name]?.message as string | undefined;

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    const outcome = await submitEnquiry(kind, values);
    setResult(outcome);
    // Only clear the form when the backend has really accepted the enquiry.
    if (outcome.status === "accepted") reset(defaults);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="panel p-6 sm:p-9" aria-describedby={`${id}-mode`}>
      {!isBackendConfigured ? (
        <p id={`${id}-mode`} className="mb-7 flex gap-3 rounded-md border border-warning/40 bg-warning/10 p-4 text-sm text-warning">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Demo mode: this form is not connected to a server yet. You can try it, but enquiries are not sent or
            stored.
          </span>
        </p>
      ) : (
        <span id={`${id}-mode`} className="sr-only">
          Fields marked with an asterisk are required.
        </span>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {config.map((field) => {
          const fieldId = `${id}-${field.name}`;
          const error = errorFor(field.name);
          const common = {
            id: fieldId,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${fieldId}-error` : undefined,
            ...register(field.name),
          };
          return (
            <div key={field.name} className={cn(field.wide && "sm:col-span-2")}>
              <label htmlFor={fieldId} className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-steel">
                {field.label}
                {field.required ? <span className="text-accent"> *</span> : null}
              </label>
              {field.type === "select" ? (
                <select {...common} className={inputClass}>
                  <option value="">Select…</option>
                  {productCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea {...common} rows={5} placeholder={field.placeholder} className={inputClass} />
              ) : (
                <input
                  {...common}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  className={inputClass}
                />
              )}
              {error ? (
                <p id={`${fieldId}-error`} role="alert" className="mt-2 text-xs text-destructive">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-file`} className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-steel">
            {kind === "quote" ? "Technical Drawing Upload" : "Upload Drawing / Reference File"}
          </label>
          <div className={cn("flex flex-wrap items-center gap-4 rounded-md border border-dashed p-4", errorFor("file") ? "border-destructive" : "border-input")}>
            <label htmlFor={`${id}-file`} className={cn(buttonClass("outline"), "cursor-pointer")}>
              <Paperclip className="h-4 w-4" />
              Choose file
            </label>
            <input
              id={`${id}-file`}
              type="file"
              className="sr-only"
              accept={uploadRules.extensions.map((e) => `.${e}`).join(",")}
              aria-describedby={`${id}-file-help`}
              onChange={(e) => {
                setValue("file", e.target.files?.[0], { shouldValidate: true });
                e.target.value = "";
              }}
            />
            {file instanceof File ? (
              <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                <span className="truncate">{file.name}</span>
                <button
                  type="button"
                  aria-label="Remove file"
                  onClick={() => setValue("file", undefined, { shouldValidate: true })}
                  className="rounded-full p-1 text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            ) : (
              <span className="text-sm text-muted-foreground">No file selected</span>
            )}
          </div>
          <p id={`${id}-file-help`} className="mt-2 text-xs text-muted-foreground">
            {uploadRules.extensions.map((e) => e.toUpperCase()).join(", ")} · up to {uploadRules.maxSizeMb} MB
          </p>
          {errorFor("file") ? (
            <p role="alert" className="mt-2 text-xs text-destructive">
              {errorFor("file")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="submit" disabled={isSubmitting} className={buttonClass("primary", "lg")}>
          {isSubmitting ? "Sending…" : kind === "quote" ? "Submit Quote Request" : "Send Enquiry"}
        </button>
        <p className="text-xs text-muted-foreground">
          <span className="text-accent">*</span> Required fields
        </p>
      </div>

      <div aria-live="polite" className="mt-6">
        {result?.status === "accepted" ? (
          <p className="flex gap-3 rounded-md border border-success/40 bg-success/10 p-4 text-sm text-success">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Thank you. Your enquiry has been received and our team will respond shortly.
          </p>
        ) : null}
        {result?.status === "demo" ? (
          <p className="flex gap-3 rounded-md border border-warning/40 bg-warning/10 p-4 text-sm text-warning">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            Demo submission: your details passed validation, but nothing was sent because no server is connected yet.
          </p>
        ) : null}
        {result?.status === "error" ? (
          <p role="alert" className="flex gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {result.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
