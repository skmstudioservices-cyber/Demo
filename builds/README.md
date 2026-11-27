# Builds — the pre-deploy hub

Every build lands here first, organised by **what it is** rather than what it is called. Nothing here is live on a production site; the hub exists so a build can be opened in a browser, tested, argued about and only then promoted.

Live: <https://skm-lab.pages.dev/builds/>

## Folders by type

| Folder | What goes in it | Examples |
|---|---|---|
| `tools/` | Anything interactive that computes or checks something | calculators, converters, eligibility checkers |
| `trackers/` | Pages that hold a running number and need refreshing | price trackers, medal tallies, live counters |
| `guides/` | Static explainer or landing pages with no computation | rule explainers, comparisons |
| `dashboards/` | Multi-metric views over a dataset | portfolio monitors, data walls |

A build that does not fit gets a new type folder, named in the plural, and a line in this table.

## One build

```
builds/<type>/<slug>/
  index.html      the working build, self-contained, opens offline
  spec.md         structure, data table with sources, copy, SEO, schema, outreach
  draft.md        publish-ready draft, or copy.md for landing-page copy
  meta.json       manifest: build_type, target site, window, score, formula, sample run, promote step
```

## Rules

1. **One folder per build.** Never overwrite another build's folder.
2. **`index.html` is the entry point.** No build step, no npm, no framework.
3. **Noindex while staging**, and `robots.txt` disallows every hub folder.
4. **Do not touch the repo root.** The flat `*.html` pages, `css/`, `js/`, `maps/`, `directory/`, `sitemap/`, `sw/` and `sitemap.xml` serve the live near-me demo.
5. **Update `builds/index.html` in the same commit.** A build that is not in the gallery does not exist.
6. **Promotion is the owner's call.** The agent leaves `status` at `staging`.
7. **Keep the design.** If the build produced a look worth reusing, copy it into `designs/layouts/<slug>/` before it moves.

## Promoting a build

1. Open it, test the inputs, the arithmetic, the offline load and the mobile width.
2. Read `meta.json` for `target_site`, `target_url_path` and the `promote` step.
3. Rebuild it in the target site's own stack and design — the hub file is a specification, not the production artefact.
4. Take the title, meta and schema from `spec.md`.
5. Set `status` to `promoted` in `meta.json` and note the live URL.
