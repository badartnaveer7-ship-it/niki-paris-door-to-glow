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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## NIKI architecture
- Keep the single-page salon experience in the home route, using hash links for its sections, so the entrance and editorial narrative stay continuous.
- Keep service definitions and WhatsApp message construction in src/lib/booking.ts, with business-rule tests in src/test/booking.test.ts, so booking cards and selector share one source.
- Use Framer Motion scroll transforms for the sticky doors and respect reduced motion; the reduced-motion entrance shows the interior directly.
- Keep booking entirely client-side via wa.me and directions via Google Maps search links; these require no service connectors or stored customer data.
- Bundle original editorial photography under public/images and use root-relative /images paths with bronze fallbacks for portable deployments; generated ambiance and illustrative reviews are not verified business content.
- Render hexagon LED accents as pointer-inert SVG layers inside the existing entrance and doors, so decorative lighting never changes the scroll transforms.
- Represent quote-only services with a null price and format them through servicePrice, so cards and booking options never append a euro symbol to a quote.

- Keep the five requested security headers in vercel.json for all Vercel routes; do not add frame-denial headers to the embedded Lovable preview.
- Render chart CSS as React text children, never raw HTML, and keep external new-tab links protected by noopener noreferrer.
