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

## Sushi site
- Catalog data (combos, products, delivery fee) lives in src/lib/sushi-data.ts; why: one source for hero and menu.
- Cart is client state in src/lib/cart.tsx persisted to localStorage; orders are not stored yet; why: first version without backend.
- Hero themes per combo are applied as CSS variables (--h-*) on the hero section; why: lets each combo recolor everything with one switch.
- Media images sit on pure black and use mix-blend-screen + radial masks to float over dark backgrounds; the site stays dark theme.

- Admin access uses confirmed email invitations in a service-only table and separate user_roles; why: public signup must never grant administrator rights.
- User profile fields live in profiles with own-user policies; why: profile edits cannot change access permissions.
- Custom catalog and branding use Cloud tables; private media paths are stored and resolved to signed URLs through site-data.ts; why: image storage remains compatible with the workspace's private-bucket policy.
