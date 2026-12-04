# The 12-point AEO audit — the second checker skmtools does not need

**Verdict given:** WEAK · **Original score:** 40/45 · **Revival:** 3/10
**Tier:** T1 · **Window:** 365 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/428d732a925f8199b084fb958a33ba34
**Parked on:** 2026-12-04, in the run that built the gold rate board. This card was the highest-scored Draft in the pipeline and was skipped because its job is already done by a live build on the same site.

## Where it would live

`skmtools` → `/ai-visibility-audit/` — a 12-point public audit an owner runs on themselves.

## What it is

Twelve checks: does ChatGPT name the business for "best X in &lt;city&gt;", does a Google AI Overview cite the site, llms.txt present, LocalBusiness schema valid, robots.txt allows GPTBot / PerplexityBot / ClaudeBot, canonical host consistency, NAP match against the mapsnearme listing, page speed, FAQ block present, one quotable statistic on the homepage, sitemap freshness, internal links to the money page. All twelve are checkable by fetching a public page.

## How to build it

A single HTML page with twelve yes/no toggles, a weighted score out of 100, and a "fix this" enquiry form. Six hours, most of it writing the plain-English explanation under each check.

## How it earns

skmtools audit result page → service enquiry. Click path: score out of 12 → the three failing checks named → enquiry form. Secondary: a mapsnearme listing upsell for businesses that fail the NAP check.

## Pros

- The check list is genuinely good and covers things the live build does not: NAP match, sitemap freshness, internal links to the money page.
- skmtools already sells the visibility question, so the audience exists.
- Every check is verifiable from a public page — no private data, no claim that needs defending.

## Cons

- **It duplicates a build that already shipped on 2026-12-01:** `builds/tools/ai-visibility-check/` — "AI Search Visibility Check", six weighted checks, score out of 100, plus a clicks-at-risk calculation, on the same site, against the same keyword set (`ai visibility audit india`, `get cited by chatgpt`, `geo for small business india`).
- Two checkers on one domain split the same query set and the same enquiry form. That is the same mistake the 30 Nov audit found between toiletsnearme and washroomsnearme: two properties, one query set, both diluted.
- The card's own artefact note says "not built this run", which is why it was still sitting at score 40 — the score is stale relative to the repo, not a signal that the work is open.

## The fix

Do not build a second page. Add the four checks the live build is missing — NAP match against the mapsnearme listing, sitemap freshness, internal links to the money page, and the homepage quotable statistic — as a "full audit" tier *inside* `builds/tools/ai-visibility-check/`. That keeps one URL, one score, one form, and upgrades the existing asset from six checks to ten.

## Reuse as

A ten-check scoring rubric embedded in the existing skmtools build, and a one-page PDF the customer can hand to whoever runs their site.

## Keywords

check if chatgpt mentions my business · ai visibility audit india · get cited by chatgpt · ai search optimisation india · geo for small business india · am i in google ai overview. Demand evidence as recorded on the card: Search Console for skmtools.pages.dev returned 1 impression in 30 days (4 Nov – 2 Dec 2026), so this is a create-demand page, not a harvest page. No third-party volume claimed.

## Data needed

The twelve checks as written on the card, each with the fetch or lookup that answers it. No dataset required.

## Risk

Low. Never promise a citation, a ranking or an AI mention — say "checkable, not guaranteed". No claim of affiliation with OpenAI, Google or Perplexity. The score is our own instrument and must be labelled as one.

## Revisit

**2027-03-01** — revisit only if the existing six-check build is retired or if skmtools moves to a different domain. Otherwise the four missing checks go into the live build, not into a new page.

**Source trend:** https://hunted.space/top-products/weekly/2026/W49
