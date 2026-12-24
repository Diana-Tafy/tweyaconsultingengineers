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

## Architecture

- Use TanStack Start file routes for each public page and keep the shared announcement, navigation, footer and floating contact action in `src/routes/__root.tsx` so every page stays consistent.
- Keep replaceable demo content in `src/data/site.ts`; page components present that content rather than duplicating business data.
- Application and newsletter forms still prepare an email in the visitor’s mail client; contact and quote forms persist through a validated server function.
- Keep private admin routes under the client-only `_authenticated` gate, with email login at `/admin/login`; enforce role checks in protected server functions and enquiry RLS, never client-editable metadata.
- Store contact and quote enquiries together with a kind discriminator and page the private list newest-first; the existing Contact form handles both entry paths without duplicating public forms.

- Keep brand colours and dark-surface colour overrides in `src/styles.css`, with semantic button tokens; this preserves exact palette values and readable contrast across every page.
- Keep DAT Joint Venture partnership content in `src/data/site.ts` and render it through `src/components/PartnershipSection.tsx` so the Home and About versions stay consistent.
- Store project disciplines as a `categories` array and filter with `includes`; joint Transport / Civil projects must appear under both filters.
- Keep provisional section visibility and demo mode in `siteSettings`; render the footer ribbon only through `DemoRibbon` and use each stat's `isVisible` flag so later admin settings can control them without presentation changes.
- Derive public contact details and ProfessionalService JSON-LD from `siteSettings.company`; keep page canonical origins in those settings so a later admin source cannot introduce mismatched business facts.
- Keep the router-derived sitemap inventory with explicit `staticData.sitemap` decisions on every route; use page-specific canonical URLs and omit unsupported lastmod dates.
