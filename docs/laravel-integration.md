# Laravel + MySQL integration

The site works without a backend (demo mode). To receive enquiries, deploy a Laravel API and set
`VITE_API_BASE_URL` to its origin (see `.env.example`). No secrets belong in the frontend.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/products` | Product list (replaces `src/data/products.ts`) |
| GET | `/api/products/{slug}` | One product |
| GET | `/api/capabilities` | Capabilities (replaces `src/data/capabilities.ts`) |
| POST | `/api/contact-enquiries` | Contact form (`multipart/form-data`) |
| POST | `/api/quote-enquiries` | Quote form (`multipart/form-data`) |

The frontend treats only a 2xx response as accepted. Return `422` with Laravel's standard
`{ message, errors }` body for validation failures. Enable CORS for the site's origin.

## Request fields (see `src/services/enquiries.ts`)

`full_name`, `company_name`, `email`, `phone`, `product_category`, `quantity`, `message`,
`drawing` (file); quote requests add `material_requirement`, `dimensions`, `application`.

## Validation (mirror `src/services/enquiry-schema.ts`)

```php
$request->validate([
    'full_name' => 'required|string|max:150',
    'company_name' => 'required|string|max:150',
    'email' => 'required|email|max:255',
    'phone' => ['required', 'regex:/^\+?[\d\s()-]{7,20}$/'],
    'product_category' => 'required|string|max:150',
    'quantity' => 'nullable|string|max:100',      // required for quotes
    'message' => 'required|string|max:2000',      // nullable for quotes
    'drawing' => 'nullable|file|max:10240|mimes:pdf,png,jpg,jpeg,dwg,dxf,step,stp',
]);
```

Store uploads on a private disk with a generated file name (`$file->store('drawings', 'private')`),
never the client's name, and escape all values when displaying them in an admin view.

## Tables

- `product_categories`: id, name, slug (unique), timestamps
- `products`: id, product_category_id (FK), slug (unique), name, model_type, summary, description,
  specs (JSON), materials (JSON), dimensions (JSON), applications (JSON), customization (JSON), timestamps
- `capabilities`: id, slug (unique), name, summary, technical, image, verified (bool), timestamps
- `contact_enquiries`: id, full_name, company_name, email, phone, product_category, quantity (nullable),
  message (text), timestamps
- `quote_enquiries`: id, full_name, company_name, email, phone, product_category, material_requirement
  (nullable), dimensions (nullable), quantity, application (nullable), message (text, nullable), timestamps
- `enquiry_files`: id, enquirable_type, enquirable_id (polymorphic), disk, path, original_name, mime,
  size, timestamps
