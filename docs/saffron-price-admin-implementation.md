# Saffron price management — implementation notes

## Current state
- Public price table remains the existing HTML table and image-backed layout.
- Approved source values are the ten prices in `.v0-cms/saffron-prices/price-list.md`.
- This branch adds a database migration only. It does not connect to Neon, change the public table, or publish anything.

## Neon migration
Review and apply `database/migrations/001_saffron_price_management.sql` manually to the intended Neon branch. It creates two new tables only:
- `public.saffron_prices`: current values, order, active state, and publication state.
- `public.saffron_price_history`: append-only record of initial values and later changes.

The seed uses the approved GitHub prices exactly and uses `ON CONFLICT DO NOTHING`, so rerunning it will not overwrite a price that has since been edited.

## Next application work
1. Add the Neon serverless driver and regenerate `bun.lock` with the repository's Bun version.
2. Implement server-only functions for admin login, listing/editing prices, publication toggles, and history reads. Every private operation must verify the admin session on the server.
3. Render public prices from published and active database rows, with a safe fallback only if explicitly designed and tested.
4. Configure server-only Vercel environment variables for the Preview deployment first; never expose `DATABASE_URL` or the admin secret through `VITE_*` variables.
5. Verify the Preview build, login protection, price edits, audit history, and public HTML before considering production.

## Safety
- Do not apply this migration to a database until the Neon project and branch are confirmed.
- Do not put database credentials, admin passwords, session secrets, or tokens in Git.
- Do not merge this branch or deploy to production without explicit approval.
