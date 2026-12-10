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

- Keep customer, payment and backup-server flows frontend-only with ephemeral React demo state and no customer data. The public visitor counter is the sole persistent exception: store only the aggregate website visit total in Lovable Cloud, never visitor identities or browsing details.
- Put reusable public sections and workspace views in components, with distinct TanStack leaf routes and page metadata; this keeps the demo extensible without route duplication.
- Demo role selection controls only interface visibility, not real authorization; production authentication and backup adapters must be implemented separately in a future stage.
- Keep the company homepage photo carousel in a reusable component using Embla for horizontal looping; pause automatic movement for interaction and reduced-motion preferences.
- Site images live as real files under public/images and are referenced by absolute /images/... paths, never Lovable CDN pointers, because the site is also self-hosted on Ubuntu where /__l5e/ asset URLs do not exist.
- Self-hosted Ubuntu builds use `BUILD_TARGET=node` (vite.config.ts sets nitro preset node-server); the default build targets Cloudflare and does not run under plain Node.
