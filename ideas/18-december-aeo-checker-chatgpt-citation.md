# Is my shop recommended by ChatGPT — the AEO checker, 12 checks and a score out of 12 (skmtools)

**Verdict:** SHIP NOW (card) · **Overdue this run, not built** · **Original score:** 40/45 · **Revival:** 8/10 · **Tier:** T1 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/428d732a925f8199b084fb958a33ba34
**Source trend:** https://hunted.space/top-products/weekly/2026/W49 (2026-12-01)

## Where it would live

skmtools, as the free checker above the paid audit. The buyer's question has moved from "why am I not on Google" to "why does ChatGPT not know I exist", and skmtools already sells the audit that answers the second one.

## What it is

A 12-point public audit any shop owner can run on themselves: does ChatGPT name the business for "best X in <city>", does a Google AI Overview cite the site, is there an `llms.txt`, is the LocalBusiness schema valid, does robots.txt allow GPTBot / PerplexityBot / ClaudeBot, is the canonical host consistent, does the NAP match the mapsnearme listing, how fast is the page, is there an FAQ block, is there one quotable statistic on the homepage, is the sitemap fresh, and does the homepage link to the money page. Every one is checkable by fetching a public page — no private data, no login.

## How to build it

1) Ship the 12 checks as a self-scored checklist first — that is one working day and it needs no crawler. 2) Wire the three machine-checkable ones (robots.txt, schema, canonical) to a Worker fetch so the score is partly automatic. 3) Print the failing checks by name under the score. 4) Put the paid audit behind the result, never in front of it. Five hours for step 1, two days for the automated version.

**Effort:** 5 hours for the manual version; 2 days automated.

## How it earns

skmtools audit result page → service enquiry. Click path: score out of 12 → the three failing checks named → "fix this" enquiry form. Secondary: a mapsnearme directory listing upsell for businesses that fail the NAP check.

## Pros

Highest-scored card in the pipeline at 40/45 and the only one with a 365-day window, so the missed publish-by costs nothing but a week. AEO is now a product category — AEOsome appeared on Product Hunt on 30 November 2026 — and every tool selling it is foreign SaaS that does not index an Indian shop in an Indian city. The checks are self-scorable, so the page ships before any crawler exists.

## Cons

No measured demand: Search Console returned 1 impression in 30 days for skmtools.pages.dev (4 November – 2 December 2026). This is a create-demand page, not a harvest page. The card was due on 10 December and the run that reached it built the near-me defence memo instead, so the asset is now eight days behind its own review date.

## The fix

Build the manual checklist this week and label the score as a self-assessment until the three automated checks are wired. The publish-by should move to 24 December 2026 and the review date to 31 December 2026; nothing about the trend has decayed, and the 365-day window means the page can be refreshed four times before it needs replacing.

## Reuse as

A free "AI visibility self-check" tool that any of the near-me sites could embed as a lead magnet — the same 12 rows serve a plumber, a dentist and a CA, and the checklist doubles as the paid audit's own script.

## Revisit after

2026-12-24 — build it, do not re-score it. If it is not built by then, the question is why, not whether.

## Revival reason

8/10 — the highest-scored card in the pipeline, the longest window in the pipeline, and the only blocker is that nobody has spent five hours. Not a 9 or 10 only because there is no measured demand to prove the page will be found.

## Keywords

check if chatgpt mentions my business; ai visibility audit india; get cited by chatgpt; ai search optimisation india; geo for small business india; am i in google ai overview. Demand evidence: skmtools.pages.dev returned 1 impression in 30 days (Search Console, 4 Nov – 2 Dec 2026) — a create-demand page. No third-party volume figure claimed.

## Data needed

The 12 checks and their pass conditions, all public: ChatGPT and Perplexity answers for a prompt set, robots.txt, `llms.txt`, schema.org LocalBusiness validation, canonical host, NAP against the mapsnearme row, page speed, FAQ block presence, homepage statistic, sitemap date, internal link to the money page. No private data, no scraping behind a login.

## Risk

Low. Never promise a citation, a ranking or an AI mention — say "checkable, not guaranteed". No claim of affiliation with OpenAI, Google or Perplexity. The score is our own 12-point instrument and must be labelled as such on the page.
