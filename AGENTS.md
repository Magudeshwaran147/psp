<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing is TanStack Router file routes in `src/routes` (no react-router-dom, no `src/pages`): the platform stack is fixed.
- Company facts live only in `src/data/*.ts`; `null`/empty values render as "to be confirmed". Never hard-code or invent figures, certifications or contact details in components: the client requires verified content only.
- Unconfirmed content carries `verified: false` / `<DraftTag>`; demo photos carry `demo: true` in `src/data/gallery.ts`: drafts must stay visibly marked.
- three.js / R3F code lives in `src/components3d` and is imported only through `src/components3d/index.tsx` (lazy, client-only, in-view, WebGL fallback): three must not load during SSR or off-screen.
- Do not use drei `<Html>` or `<Environment preset>`/`<Text>`: Html caused React unmount errors and presets/fonts fetch from external CDNs. Use sprites and Lightformers.
- Enquiry forms go through `src/services/enquiries.ts`; without `VITE_API_BASE_URL` they return `demo` and the UI must say nothing was sent. Success is shown only on a 2xx from the backend.
- Colours are tokens in `src/styles.css` (dark-only palette); hex literals are allowed only inside 3D scenes and SVG gradients.
- Scroll-driven 3D (`ProductionScene`) must be a pure function of scroll progress, never of elapsed time: scrolling up has to play it in reverse.
