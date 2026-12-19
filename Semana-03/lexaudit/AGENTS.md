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

- `/` is the habeas-data chat (useChat -> /api/chat -> `@lovable.dev/ai-gateway` `streamResponse`, prompt in src/lib/ai/chat.server.ts; /api/models lists allowed models); only the server allowlist is accepted, with no cross-provider fallback; why: Lovable AI credentials stay server-side and model changes remain deliberate.
- The shared Lovable AI model catalog and default live in src/lib/ai/models.ts; regenerate src/generated/ai-gateway with every allowed model after changing it; why: the browser selector, server validation and SDK contracts must agree.
- The original no-JS HTML/CSS prototype is kept verbatim in src/legacy and injected on `/prototipo`; why: its radio/label CSS state machine must behave exactly as the source.
