# Precision Spring Products website

Interactive 3D corporate site: TanStack Start (React 19 + Vite + TypeScript), Tailwind CSS v4,
three.js / React Three Fiber / drei, GSAP ScrollTrigger and Framer Motion.

## Commands

```bash
bun install
bun run dev      # development server
bun run build    # production build
bun run test     # unit tests (form validation and submission rules)
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, contact details, statistics, certifications, social links | `src/data/company.ts` |
| Products and specifications | `src/data/products.ts` |
| Capabilities (set `verified: true` once confirmed) | `src/data/capabilities.ts` |
| Industries | `src/data/industries.ts` |
| Process stages, quality steps, upload limits | `src/data/content.ts` |
| Photographs (replace demo images, set `demo: false`) | `src/data/gallery.ts` + `src/assets/images` |
| Logo | `src/components/common/Logo.tsx` and `public/favicon.svg` |
| Colours and fonts | `src/styles.css` |

Values left as `null` or empty are shown as "to be confirmed" / "On request" rather than invented.

## Structure

- `src/routes`: pages (`/`, `/about`, `/products`, `/products/$slug`, `/capabilities`,
  `/infrastructure`, `/quality`, `/contact`, `/request-quote`, legal pages)
- `src/sections`: homepage sections
- `src/components3d`: procedural spring geometry and 3D scenes (lazy-loaded, WebGL fallback)
- `src/components`: layout, cards, forms and shared UI
- `src/services`: enquiry validation and submission

## Enquiries

Forms run in demo mode until `VITE_API_BASE_URL` is set. See `docs/laravel-integration.md`.
