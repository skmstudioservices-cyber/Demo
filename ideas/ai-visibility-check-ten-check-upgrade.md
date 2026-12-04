# The ten-check upgrade — finish the checker skmtools already ships

**Verdict given:** PARK · **Original score:** 39/45 (the AEO card) · **Revival:** 8/10
**Tier:** T1 · **Window:** 365 days · **Type:** Internal fix · **Notion:** https://app.notion.com/p/428d732a925f8199b084fb958a33ba34
**Parked on:** 2026-12-05, in the run that built the near-me ledger. Parked because it is an edit to a live build, not a new page — and because three Notion cards already describe one product.

## Where it would live

`skmtools` → the existing `/ai-visibility-check/` page. **Not** a new URL.

## What it is

The live build at `builds/tools/ai-visibility-check/` scores six checks out of 100. The AEO card names four checks it does not carry, all checkable by fetching a public page:

1. NAP match — does the business's name, address and phone match the mapsnearme listing?
2. Sitemap freshness — is `lastmod` inside the last 90 days?
3. Internal links to the money page — does the homepage reach the enquiry page in one click?
4. A quotable statistic on the homepage — one dated number a summariser can lift.

Adding them turns six checks into ten and upgrades the asset without splitting the query set.

## How to build it

Edit the one file. Add four toggles to the existing checklist markup, re-weight the six existing checks from 100 to a ten-check total (suggested: crawlers 15, JS copy 12, LocalBusiness schema 12, answer block 12, FAQ 9, speed 8, NAP 10, sitemap 8, internal links 8, quotable stat 6 — sums to 100), and version the instrument label to "v2, 10 checks" so a returning user's old score is not silently re-scaled.

## Effort

3 hours: one hour of markup and weights, two hours rewriting the plain-English explanation under each new check.

## How it earns

Same `/audit/` enquiry form, same URL, same traffic. The upgrade raises the qualification rate rather than the volume: an owner who fails NAP and internal links has a fixable, sellable problem.

## Pros

- One URL, one score, one form — the opposite of the duplicate mistake already logged for washroomsnearme and toiletsnearme
- NAP and internal links are the two checks most likely to convert into a paid fix
- No new content, no new domain, no new sitemap entry

## Cons

- It is invisible work: no new page, no new ranking, nothing to announce
- Re-weighting changes every historical score, so the version label is mandatory
- The live build was built 1 December 2026 and has not been promoted yet; editing a staging file twice is wasted effort if the promotion changes the markup

## The fix

Do it **after** promotion, in skmtools' own stack, not in the staging copy — and do it as a version bump with the label visible on the page.

## Reuse as

The ten-check rubric doubles as a one-page PDF a customer can hand to whoever runs their site, which is a better sales artefact than a score alone.

## Keywords

check if chatgpt mentions my business · ai visibility audit india · get cited by chatgpt · ai search optimisation india · geo for small business india · am i in google ai overview. Demand evidence: Search Console for skmtools.pages.dev returned 1 impression in 30 days (4 Nov – 2 Dec 2026) — create-demand, not harvest. No third-party volume claimed.

## Data needed

None beyond the public page itself. Each of the ten checks has a fetch or a lookup that answers it.

## Risk

Low. Never promise a citation, a ranking or an AI mention. Label the score as our own instrument, and label the version, because the weights changed.

## Revisit

**2027-01-05** — one month after the near-me ledger's publish-by date, by which time the live build should have been promoted and the edit can land in the real stack.

**Source trend:** https://hunted.space/top-products/weekly/2026/W49
