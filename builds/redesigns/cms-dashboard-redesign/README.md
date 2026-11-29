# Nexus CMS — what to change before the redesign

Audited 30 November 2026 against `skmstudioservices-cyber/my-CMS-dashboard` (Astro 7 + Tailwind 4, deployed as a Cloudflare Worker with 7 D1 bindings and 4 KV namespaces) and `skmstudioservices-cyber/CMS`.

## The `CMS` repo is empty

Two files: a `README.md` containing the single line `# CMS`, and a one-line blank `index.html`. The Worker serving `cms.india-in.workers.dev` has no source in it. Either delete the repo and the GSC property, or point it at the real code.

## Five blockers, in the order they block each other

### 1. The API runs on a runtime that never executes it
`functions/api/cf.ts` is a **Pages Function**. The project deploys as a **Worker** (`"main": "dist/_worker.js/index.js"`), where the `functions/` directory is not part of the runtime. Every `fetch('/api/cf')` therefore 404s, which is why `index.astro`, `cloudflare.astro` and `github.astro` all sit on "Loading saved Cloudflare data…" and never resolve.

**Fix:** pick one runtime. Either move the route into the Worker (a `/api/*` handler ahead of the asset binding) or move the project to Pages. Do not keep both.

### 2. Nothing writes the snapshot
`cf:snapshot` in KV `NEXUS_CACHE` is read by the API and written by nothing. `wrangler.jsonc` declares three cron triggers (`0 */3`, `0 */6`, `0 2`) but there is no `scheduled()` export anywhere in the repo, so the crons fire into a Worker that has no handler.

**Fix:** add the scheduled handler that refreshes the snapshot, or remove the triggers. Unhandled crons still bill as invocations and still return nothing.

### 3. Seven D1 databases, zero queries
`CMS_DB`, `SEO_DB`, `MAPS_DB`, `PINCODE_DB`, `EXAM_DB`, `EXAM_APAC`, `SKMTOOLS_DB` are all bound in `wrangler.jsonc` and referenced nowhere in `src/` or `functions/`. `schema.sql` defines `cms_sites`, `cms_databases` and friends; no code reads them.

**This is the real dashboard you already paid for.** The site registry, the per-site metrics, the D1 row counts — all of it is one query away and currently invisible.

### 4. The GitHub page asks Cloudflare for GitHub data
`src/pages/github.astro` fetches `/api/cf` and reads `data.source.commit`. That can only ever show the commit Cloudflare happened to build, never repo state, branches or open PRs.

**Fix:** a `/api/github` route reading the GitHub API with a token in a Worker secret. Cache 5 minutes.

### 5. Three screens admit they are unfinished
- `content.astro`: "Persistent storage not implemented yet".
- `settings.astro`: preferences go to `localStorage` only, so they never reach the account or a site.
- `phase-0.astro`: a review stub kept in the sidebar.

**Fix:** finish or remove. A dead nav item costs trust every time it is clicked, and the sidebar is the first thing anyone sees.

## Smaller things worth fixing in the same pass

- `Sidebar.astro` mixes emoji (`📊`, `🔌`) with geometric glyphs (`◫`, `◇`). Pick one system — the emoji look accidental at 14px.
- `Base.astro` loads Google Fonts on demand for 11 family options. Two are enough; each extra is a render-blocking request for a preference most users never change.
- `Feedback.astro` posts nowhere. Wire it to a D1 table or hide it.
- `wrangler.jsonc` binds `AI` with no prompt, no route and no guardrail. Either build it or drop the binding.

## The design below

`index.html` is the target state, not the current one. It renders a weighted readiness score from a module list, filters by state, and shows the data contract to build against:

```
GET /api/state -> { generatedAt, modules[], totals, crons[] }
modules[]      -> { id, state: ok|warn|bad|idle, weight, source, reason, ageMinutes }
readiness      -> sum(weight where state=ok) / sum(weight) x 100
```

Sample run: 15 modules, 100 total weight, 6 wired → **6% readiness** — which is the honest score for the current build, and the reason the redesign waits until blockers 1–3 are fixed. A prettier shell over an empty API is the same failure with better typography.
