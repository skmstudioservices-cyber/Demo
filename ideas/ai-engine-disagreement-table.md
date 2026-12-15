# The engine-disagreement table — how far apart four AI engines are on the same prompt set (skmtools)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 60 days
**Notion card:** created 15 December 2026 (Draft, Big Boss)
**Source trend:** https://www.prnewswire.com/news-releases/as-chatgpt-opens-its-numbers-to-brands-writesonic-unifies-them-in-ai-search-console-302963617.html (2026-12-10)

## Where it would live

skmtools, beside the AI-visibility audit. It is the natural follow-up to the error-bars build: that page says how precise a single engine's number is, this one says why one blended number across engines is worse.

## What it is

Writesonic's own research across 161,286 prompts claims that no two of the four AI engines it studied agree on more than 24% of the sources they cite (PR Newswire, 10 December 2026 — a vendor claim, repeated as a claim). If that holds, a blended "AI visibility" percentage is an average of four different answers, and the spread between them is a bigger number than the monthly change anyone is reporting.

The asset would be a table: one prompt, four engines, four citation sets, and the overlap between them — published for a fixed prompt set, dated, and re-run monthly.

## How to build it

1) Fix a 50-prompt set for one Indian category (say "best CA in Pune") and freeze it, with the freeze date published.
2) Run each prompt on four engines, three times each, on the same day, and store the raw answers.
3) Compute pairwise source overlap and the citation rate per engine.
4) Publish the overlap matrix and the per-engine rates with intervals, using the error-bars arithmetic.
5) Re-run monthly and publish the series.

**Effort:** 6 hours to build the pipeline and the page; roughly 2 hours a month to re-run. Needs API keys for at least two engines — that is the real cost, not the code.

## How it earns

It feeds the same audit enquiry the error-bars page feeds, and it is the page an agency links to when a client asks why two tools disagree. No affiliate: naming four engines and selling placement to one would void it.

## Pros

- The claim is already in the wild and nobody has published the underlying matrix.
- A monthly re-run is a recurring reason to be linked again, which is rare for a tools page.
- It reuses the error-bars method instead of inventing a second one.

## Cons

- Needs paid API access to at least two engines, so it is not a one-working-day build.
- One frozen prompt set in one category is a small sample; the honest headline is narrow.
- Google's surfaces cannot be sampled the same way as the API models, so the matrix will be four engines of which one is not Google.

## The fix

Do not blend. Publish the spread, not the average, and label the prompt set as one category in one city. The value is the variance, and the variance is what the blended dashboards hide.

## Reuse

**reuse_as:** A free "why do my two AI visibility tools disagree" checker — paste two vendors' citation rates for the same period and see whether the gap is inside the sampling error of either panel.

**revisit_after:** 2027-02-15 — after the error-bars page has 60 days of impressions, which tells us whether anyone wants the follow-up.

## Keywords

ai visibility tools disagree · chatgpt vs google ai overviews citations · ai engine citation overlap · which ai engine cites my site · blended ai visibility score wrong

## Data needed

The frozen 50-prompt set with its freeze date; raw answers per engine per run; pairwise source overlap; per-engine citation rates with n and intervals. Writesonic's 161,286-prompt claim (PR Newswire, 10 Dec 2026) as the motivating figure, labelled a vendor claim.

## Risk

Low. Naming engines and measuring their outputs is fair comment. The risk is statistical, not legal: publishing a small sample as if it were a population. Every row carries its n.

## Revival score

**6/10** — the method exists and the claim is public, but it needs paid API access and a monthly commitment. It becomes an 8 if the error-bars page earns its first link, because then the follow-up has an audience waiting.
