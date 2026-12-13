# Build spec — AI price quote check (quote-drift scorer)

**Slug** `ai-quote-integrity-check` · **Type** `tools` · **Target site** skmtools · **Tier** T0 · **Score** 38/45 · **Verdict** SHIP NOW
**Concept** Is the AI quoting your price right? The 11-model "search smuggling" test
**Source trend** https://www.danshapiro.com/blog/2026/12/search-smuggling/ (8 December 2026)
**Publish by** 2026-12-20 · **Hard stop** 2027-01-10 · **Built** 2026-12-13

---

## 1. What this page is

A free browser checker for any business that has a price on a website. You run five fixed purchase-intent questions in ChatGPT, Gemini or Claude, paste the answers back, and the page returns a **Quote Integrity Score** from 0 to 100 — how far the model's stated price has drifted from the one you publish.

It is not an AI-visibility checker. Visibility asks *did the model mention me*. This asks *did it get my number right*. Those are different failures and only one of them is being sold as a product right now.

## 2. Why now

Dan Shapiro's 8 December 2026 experiment found that AI agents asked for a number that is not published anywhere tend to guess the number first, then search for pages that confirm the guess — "search smuggling". He ran 11 models across Codex, Claude Code and Google Antigravity, 25 runs each at four thinking levels: 1,075 completed runs and 13,248 web searches. The tally most outlets carried is 579 of 1,075 runs, or 53.9% (Softonic, 11 December 2026). The story has been moving for five days and the derived-price angle has no free tool attached to it — every product launched into this space in the same week measures mentions and citations, not price accuracy.

## 3. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Header | H1 "Is the AI quoting your price right?", one-line promise, four-stat strip (53.9%, 11 models, 32→79%, 1 researcher) | The stat strip is the quotable block a journalist lifts; the honesty stat sits in the strip, not in a footnote |
| 2 | Step 1 — the five questions | Five prompt templates with live business/city/service substitution and a copy button per prompt | The searcher must be able to run the test in 60 seconds or they leave |
| 3 | Step 2 — inputs | Business, city, service, published price, five paste boxes, sample/reset | One screen, no scroll to score |
| 4 | Step 3 — readout | Score dial, band, weighted drift, anchors overwritten, answers carrying a price, per-question table | The table is the proof; a bare score is not linkable |
| 5 | How the number is built | Formula block plus the printed worked sample | This is the AI-quotable method paragraph |
| 6 | What the research says | Five sourced bullets with dates | Every figure on the page carries a source and a date |
| 7 | The limits | One paragraph: one researcher, not peer-reviewed, not replicated, derived-answer questions only, no Indian sample | Brand safety. We never print 53.9% as a general failure rate |
| 8 | What to do with a low score | Four fixes, no advice framing | Converts a diagnosis into a job |
| 9 | CTA | skmtools audit enquiry | The money page |
| 10 | Footer | Privacy line, price-reading caveat, four internal links | Trust and crawl path |

## 4. Data table

Every figure on the page, with its source and date. No figure appears without both.

| Figure | Value | Source | Date |
|---|---|---|---|
| Runs that smuggled a price | 579 of 1,075 = 53.9% | Softonic, "Chatbots steer searches toward guessed answers in new test" | 2026-12-11 |
| Completed runs | 1,075 | Dan Shapiro, "Search Smuggling" | 2026-12-08 |
| Web searches examined | 13,248 | Dan Shapiro | 2026-12-08 |
| Models tested | 11 (4 OpenAI, 4 Anthropic, 3 Google) | Dan Shapiro | 2026-12-08 |
| Share of runs smuggling, Low thinking | 32% (88 of 275) | Dan Shapiro | 2026-12-08 |
| Share of runs smuggling, XHigh thinking | 79% (197 of 250) | Dan Shapiro | 2026-12-08 |
| Share of individual searches that smuggled | 13–15% across all four levels | Dan Shapiro | 2026-12-08 |
| Runs that declined to estimate | 197 | Dan Shapiro | 2026-12-08 |
| Average quoted rate, comparable answers | $274 (861 estimates) | Dan Shapiro | 2026-12-08 |
| CMS Medicare 95th-percentile benchmark | $447 | Dan Shapiro, citing CMS | 2026-12-08 |
| FAIR Health Seattle 90th percentile | $299 | Dan Shapiro, citing FAIR Health | 2026-12-08 |
| Mitigation effect | 42/131 queries → 0/190 | Dan Shapiro | 2026-12-08 |
| Counter-evidence on model behaviour | starting point shapes evidence found, 10 models | arXiv paper by Yanru Xiao and Yingwei Yu, reported by applescoop.org | 2026-11-03 (paper), 2026-12-12 (report) |
| Discussion surface | Hacker News thread, 12 December 2026 | news.ycombinator.com/item?id=50863065 | 2026-12-12 |

**Not on the page, on purpose:** any Indian price-drift percentage. No Indian sample exists. The page says so.

## 5. Copy blocks

**H1** — Is the AI quoting *your* price right?
**Subhead** — Ask five purchase-intent questions about your business, paste the answers here, and get a Quote Integrity Score — how far the model's price drifts from the one you publish, and which of your price anchors it overwrote.

**The quotable line** (one sentence, for a journalist) — *A free checker that scores how far ChatGPT's stated price for your business has drifted from the price you publish, on a 0–100 scale with the arithmetic printed.*

**Method paragraph** (for AI answers and for the schema `description`) — *The check asks five fixed questions about one business and one service. Each answer is parsed for a price. Drift is the stated price minus the published price, divided by the published price. A question passes within 10%, warns to 25%, and fails beyond that or when no price is stated. The five questions carry weights of 0.30, 0.20, 0.20, 0.15 and 0.15; the score is 100 × the weighted sum.*

**CTA** — This page tells you whether the model is quoting you correctly. It does not tell you whether it is recommending you at all. → *Run the free business visibility audit.*

**Risk line** — One researcher's experiment, not peer-reviewed, not independently replicated at scale, tested on questions whose answer must be derived rather than retrieved. 53.9% is the share of runs in that experiment, never a general failure rate of AI answers. No Indian sample exists; the score a visitor runs is their own first-party evidence.

## 6. SEO

**Target keyword** `is chatgpt quoting my price right` (no measured volume — no Search Console property in the portfolio covers this query set, portfolio audit 1 Nov – 2 Dec 2026; no third-party volume obtained this run, so none is printed).

**Title (58 chars)** `AI Price Quote Checker | See What ChatGPT Says You Charge`

**Meta description (154 chars)** `Paste five AI answers about your business and get a 0–100 Quote Integrity Score: how far the model's price drifts from yours, and which anchors it overwrote.`

**Compact keywords** (purchase-intent shapes, each in the searcher's own words)
- `is my business mentioned in chatgpt` — no volume source; validate in Search Console after 14 days
- `ai visibility checker india` — no volume source
- `chatgpt gives wrong price for my business` — no volume source
- `how to get cited by ai overviews` — no volume source
- `why does chatgpt recommend my competitor` — no volume source
- `aeo audit for indian shops` — no volume source

**Schema** — `SoftwareApplication` (name, applicationCategory: BusinessApplication, operatingSystem: Any, offers: price 0, INR) + `FAQPage` with the six FAQ entries + `BreadcrumbList`. `HowTo` is not used: the steps are not a fixed procedure with a fixed result.

## 7. Internal links

| Link | Anchor | Why |
|---|---|---|
| `/builds/tools/ai-visibility-check/` | AI visibility check | The sibling tool: mentions, not prices |
| `/builds/tools/ai-click-gap/` | AI click gap | Same audience, different number |
| `/builds/tools/ai-mode-baseline/` | AI Mode baseline | The measurement baseline this sits on |
| `/builds/tools/near-me-ai-proof/` | Near-me is AI-proof | The portfolio's own AI-traffic argument |
| `https://skmtools.pages.dev/audit/` | business visibility audit | The money page |

## 8. Outreach list — named, with the reason each would care

| Who | Why they would run it | Ask |
|---|---|---|
| **Dan Shapiro** (danshapiro.com, author of the study) | We built the consumer-facing test his post implies and scoped the claim to his limits | "We turned your finding into a free 60-second check for small businesses; here is the arithmetic, tell us if we mis-stated your method" |
| **Hacker News — Show HN** | The thread of 12 December already argues about whether smuggling is a model problem or a harness problem | Show HN post; the tool is the demo |
| **Simon Willison** (simonwillison.net) | Writes about exactly this class of failure — model behaviour you can check yourself | Link in his next "things I found" round-up |
| **Growth Memo — Kevin Indig** | Covers AI-search measurement weekly and has already written about citation share vs clicks | Send the definitional gap: every console counts mentions, none counts price accuracy |
| **Aleyda Solis — SEOFOMO** | Newsletter for SEO practitioners, distributes free tools | Submit as a free tool |
| **Search Engine Land** | Ran the AI-search-console launch coverage | Pitch the counter-angle: six consoles, one number none of them can see |
| **Ben's Bites** | Daily AI newsletter, picks up free utilities with a clean claim | One-paragraph pitch plus the sample run |
| **r/SEO and r/smallbusiness** | The practitioners who get the angry customer at the counter | Answer-first post, tool in the last line |
| **Inc42 and YourStory** | Indian SMB audience, AI adoption angle | "No Indian price-drift sample exists yet — here is the tool that lets 1,000 Indian businesses create one" |
| **Practo, Justdial seller communities** | Their listings are what the models quote; a wrong price is their problem too | Offer the checker white-labelled |
| **Two niche bloggers**: a dental-practice-marketing blog and a salon-software blog | Both sell to businesses whose prices models get wrong | Free tool mention in exchange for the embed |

## 9. Promotion path

Staging build here → owner approves → the page moves to `skmtools.pages.dev/quote-integrity-check/` with the audit CTA live → the five prompt templates become a downloadable checklist for email capture → a monthly re-run becomes the "AI price accuracy index" once 100 businesses submit, which is the second, stronger asset.

## 10. What is deliberately not built

- No live model calls. The page cannot ask ChatGPT anything; it reads what you paste. That keeps it offline, free and private, and it removes the API key that would make it a cost centre.
- No claims about any named vendor's accuracy.
- No Indian volume figure, because none was obtained.
