# Infra TODO

Carry-overs from Session 4 (2026-05-13) that didn't ship today. Resolve before / during the relevant later sessions.

## R2 bucket (deferred to Session 6)
- [ ] Enable R2 on the Cloudflare account dashboard (Storage & databases → R2 → Enable). Fresh accounts must opt-in via the dashboard before `wrangler r2 bucket create` works. May require adding a payment method on file (free-tier usage stays at $0).
- [ ] Create the bucket: `npx wrangler r2 bucket create iskra-shares`
- [ ] Uncomment the `[[r2_buckets]]` block in `wrangler.toml`
- [ ] `npx wrangler deploy` to attach the binding

R2 is not load-bearing until the upload endpoint exists (Session 6). Deferring is intentional, not a bug.

## Custom domain wiring (deferred to Session 4.6 or Session 4.5)
- `ikohi.me` is registered at home.pl. A partial "Add a site" flow was started in Cloudflare on 2026-05-13 then aborted — the zone is in a stale pending state. Either complete the add-zone flow or delete + restart it.
- [ ] In Cloudflare dashboard, finish or restart "Add a site" for `ikohi.me`
- [ ] Note the two nameservers Cloudflare assigns
- [ ] Log into home.pl panel → change nameservers to the two CF values
- [ ] Wait 5–30 min for propagation (`dig NS ikohi.me` should return CF nameservers)
- [ ] In `wrangler.toml`, uncomment the `routes = [{ pattern = "ikohi.me/*", zone_name = "ikohi.me" }]` block
- [ ] `npx wrangler deploy`

## Wrangler version
- [ ] `npx wrangler` warns 4.86.0 → 4.90.1 update available. Non-urgent. Bump during a polish session.
