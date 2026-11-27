# Build folder template

Copy this folder to `prototypes/<slug>/` and rename the slug in `meta.json`.

Required files:

- `index.html` — the working prototype. Self-contained, opens offline, computes something. Carry `<meta name="robots" content="noindex, nofollow">` while it is staging.
- `spec.md` — the build spec.
- `draft.md` — the publish-ready draft, or `copy.md` for landing-page copy.
- `meta.json` — the manifest. Fill every field; the gallery reads it and so does the monthly review.

Rules:

1. One folder per build. Never overwrite another build's folder.
2. `index.html` is the entry point. No build step, no dependencies, no npm.
3. Do not delete or edit the near-me pages at the repo root — this repo also serves a live demo site.
4. Add the build to `prototypes/index.html` in the same commit.
5. Promotion is the owner's call. The agent leaves `status` at `staging`.
