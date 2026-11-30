# Build spec — AI Search Visibility Check

**Slug:** `ai-visibility-check` · **Type:** tool (checker) · **Build:** 2026-12-01
**Notion card:** AI Mode took 40% of the clicks — the free GEO check for an Indian local business (skmtools) · score 40/45 · T4 · window 365 days · SHIP NOW
**Source trend:** https://ppc.land/googles-ai-mode-cuts-clicks-to-websites-by-18-8-points-field-test-finds/ (PPC Land, 17 Nov 2026)
**Hub:** https://skm-lab.pages.dev/builds/tools/ai-visibility-check/
**Publish by:** 2026-12-05 · **Hard stop:** none — the trend is structural, so this page has no expiry date, only a refresh date.

---

## 1. What the page is

A free, no-signup, six-check audit that scores an Indian local business out of 100 on whether AI search can read, quote and cite it — and puts a rupee-free but concrete number on the traffic the AI answer is already taking away.

It is not an article about AI search. It is a tool that produces a number, a ranked fix list and a click-loss estimate, and then sells the competitor-gap audit.

**Who arrives:** the owner of a clinic, salon, coaching centre, dental practice, gym or restaurant who has noticed organic clicks falling and has read somewhere that "Google shows an AI answer now". They are not SEO professionals. They can open a `robots.txt` file but will not read a spec.

**What they type:** `ai search visibility check`, `is my business in chatgpt`, `geo audit india`, `business visibility audit`, `google ai overviews traffic drop`.

**The one-sentence pitch a journalist could quote:** *A six-check test tells an Indian small business, in under a minute, whether ChatGPT and Google's AI answers can read its site at all — because a blocked crawler costs more than every other mistake combined.*

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Masthead | Kicker (`SKM Studio · staging build · free check, no signup`), H1, standfirst | Says "tool, not blog post" in the first 60 pixels. |
| 1 | Score board | 190px dial, score out of 100, band label, band headline, band note, four-segment scale strip | The answer is visible before the user does anything. It is the screenshot people share. |
| 2 | The six checks | Six rows, each: question, the exact test to run, weight chip, Yes / No / Not sure segmented control | The weight chip next to each question is the whole design argument: it tells the user which failure is expensive before they fix anything. |
| 3 | Fix list | Failing checks only, sorted by points recoverable, each with the action and the how, `+N points` on the right, `unverified` flag on "Not sure" | This is the part a user copies into their to-do list. Sorted by points, never by page order. |
| 4 | Click exposure | Three inputs (monthly clicks, AI-answer share, click loss), one output block: clicks left, clicks lost, percent lost, formula printed | Turns an abstract score into a number in the user's own traffic. The formula is on the page because a printed formula is what makes it quotable. |
| 5 | Evidence table | Eight rows: figure, value, source and date | Every number on the page is checkable in one scroll. No figure appears anywhere on the page that is not in this table. |
| 6 | Method | The formula, all six weights with a one-line reason, and a plain statement that the weights are a judgement | The method paragraph is what an AI answer quotes and what a journalist checks. |
| 7 | CTA | Headline, subhead, primary button to the paid audit, secondary button that loads a sample business | One money path, one demo path. No newsletter capture — the paid audit is the conversion. |
| 8 | Footer | Staging notice, and the limitations of both studies in plain words | The limitations block is brand safety as well as honesty: it stops the page becoming an overclaim. |

No navigation bar, no cookie banner, no chat widget. One page, one job.

---

## 3. The data table (what the page is built on)

Every row is on the page, with its date. Nothing is carried over from memory.

| Column | What it holds | Source | Date |
|---|---|---|---|
| Outbound organic click change where an AI Overview appears | −39.8% | Agarwal (ISB) & Sen (CMU), randomised field experiment, 1,065 US desktop Chrome users, 68,089 searches, 7 Jan–10 Feb 2026. SSRN 6513059. | Posted 3 Apr 2026, revised 8 Jul 2026 |
| Zero-click search change, same condition | +34.5% | Same study | Same |
| AI Mode arm: external clicks per search | 0.36 vs 0.53 control | Same study, as reported by PPC Land | 17 Nov 2026 |
| CTR to outside sites under a full AI Mode switch | −18.8 points (95% CI −22.2 to −15.3) | Wang, Metaxa, Gleason, Wilson, Bart; arXiv:2608.18352, 1,100 US users, one week; preprint, not peer reviewed | 18 Aug 2026 (reported 17 Nov 2026) |
| Top-10,000 sites blocking GPTBot by name | 12.2% (7,183 reachable sites) | eSEOspace, AI Crawler Access Study | Scan of 17 Nov 2026 |
| Top-10,000 sites blocking OAI-SearchBot by name | 3.5% | Same | Same |
| Top-10,000 sites blocking Claude-SearchBot by name | 3.3% | Same | Same |
| Top-10,000 sites with a valid llms.txt | 12.5% | Same | Same |
| Google AI Mode in India | English Labs 24 Jun 2025; English + Hindi for all users 8 Sep 2025; +7 Indian languages 8 Oct 2025 | Google India blog (three posts) | 24 Jun / 8 Sep / 8 Oct 2025 |

**Second source for the robots.txt share, if a reader challenges the first:** Palanor, robots.txt of the 10,000 most-linked sites, November 2026 — 22.2% of 7,806 readable sites block at least one named AI crawler; GPTBot 15.8%. The two studies differ on what they count (any block vs. home-page block), so the page uses the more conservative eSEOspace figure and says which study it used.

**Not used, and why:** any Indian search-volume figure. No first-party Search Console pull was made for this build and no third-party volume tool was queried, so the page prints no volume numbers and the card's keyword list carries no demand figure. Adding a sourced estimate is the Data Collector's job before promotion (see §9).

---

## 4. Copy blocks

**H1:** Is your business in the AI answer?

**Standfirst:** Six checks decide whether ChatGPT, Perplexity and Google's AI answers can read your page and cite it. Answer them below and get a weighted score out of 100 — plus the clicks the AI answer is already taking from you.

**The quotable line (put it in a pull quote on the promoted page):** A blocked crawler costs more than every other mistake on this list combined.

**Band headlines (fixed strings — do not rewrite per user):**
- 0–39 Invisible — *AI answers cannot use this page yet*
- 40–59 Thin — *Partly readable — the gap is structural*
- 60–79 Discoverable — *Readable, but the answer shape is missing*
- 80–100 AI-ready — *AI answers can read, quote and cite this page*

**Method paragraph (this is the paragraph an AI answer will lift):** The score is the sum of six weighted checks out of 100: crawler access 25, copy present in the HTML without JavaScript 20, LocalBusiness schema with name, address and phone 15, a plain-text question-and-answer block 15, a sitemap dated within 90 days 15, and an `/llms.txt` file 10. A check passes or it does not; "not sure" scores zero and is marked unverified.

**CTA headline:** Want the competitor gap, not just your own score?

**CTA subhead:** The free check tells you where you stand. The paid audit runs the same six checks on the three businesses that outrank you, shows the exact lines they have that you do not, and gives you the fix order by clicks recovered.

**CTA button:** Open the full audit · **Secondary:** Load a sample business

---

## 5. SEO

**Target keyword:** `ai search visibility check`

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`AI Search Visibility Check | Score Your Business in 60 Seconds` — 62 characters.

**Meta description (156 characters):**
`Six checks decide whether ChatGPT, Perplexity and Google's AI answers can read and cite your business. Weighted score out of 100, plus the clicks at risk.`

**URL on the target site:** `https://skmtools.pages.dev/ai-visibility-check/`

**H-structure:** H1 once (masthead). H2 for each of the four numbered sections plus the CTA. No H3 except the method sub-head.

**Schema (three blocks, all inline JSON-LD):**

1. `WebApplication` — name, `applicationCategory: BusinessApplication`, `operatingSystem: Any`, `offers: {price: 0, priceCurrency: INR}`, `featureList` = the six checks, `publisher` = SKM Studio.
2. `FAQPage` — four questions, matching the draft's FAQ block word for word:
   - Can ChatGPT read my website?
   - Why did my Google clicks drop when AI Overviews appeared?
   - What is an llms.txt file and do I need one?
   - Does blocking GPTBot stop Google from using my content?
3. `BreadcrumbList` — Home → Tools → AI Search Visibility Check.

Do **not** mark up the score itself as `Rating` or `AggregateRating`: it is computed from the user's own answers, not a review of anything.

**AI-visibility plan:** the printed formula, the weights, the evidence table and the method paragraph are the four extractable blocks. Add the same six weights to `llms.txt` on skmtools so the numbers are readable without rendering the page.

---

## 6. Internal links (money path first)

| Anchor text | Destination | Why |
|---|---|---|
| Open the full audit | `/audit/` on skmtools (paid tier) | The only conversion. Above the fold of the CTA block. |
| business visibility audit | `/audit/` | Keyword-bearing anchor, used once in body copy. |
| GEO vs SEO for Indian shops | `/blog/aeo-vs-seo-for-indian-shops/` | The explainer that catches the reader who is not ready to buy. |
| Google AI Overviews traffic drop | `/blog/ai-overviews-traffic-drop/` | Matches the query; needs writing (see §9). |
| Get your business listed | `/directory/` on mapsnearme | Secondary monetisation for the reader who has no website at all. |

Rule: three internal links above the fold of the evidence table, no more. A tool page with twelve links reads like an ad.

---

## 7. Named outreach list

Each of these is named because the asset answers a question they are already covering, not because they are large.

| Who | Why they would care | What to send |
|---|---|---|
| **PPC Land — Luís Rijo** | Wrote the 17 Nov 2026 piece this build rides. A free tool that turns his article's −18.8 points into a per-business number is a natural follow-up citation. | One line: "the tool version of your AI Mode field-test piece", plus the sample output. |
| **Search Engine Land** | Runs the AI-search coverage beat and cites tools with a printable method. | The method paragraph and the weights table. |
| **Search Engine Roundtable — Barry Schwartz** | Covers crawler-access changes weekly; the robots.txt check is the first item in the tool. | The six-check list, one paragraph. |
| **eSEOspace** | Published the crawler-access study the page uses. A tool that operationalises their 12.2% figure is a citation they can use. | Their own number, used correctly, with a link back. |
| **Social Samosa** | Indian marketing trade press, writes for agency and in-house brand readers. | The India-specific angle: AI Mode is live in nine Indian languages, and local business sites are not ready. |
| **Storyboard18 / ET BrandEquity** | Cover Indian advertiser and search behaviour. | The click-loss arithmetic on a stated sample, not a claim about the market. |
| **YourStory / Inc42** | SMB and D2C readership; the tool is free and needs no signup. | The tool as a resource for their small-business readers. |
| **The Weekly SEO (Nitin Manchanda)** | Indian SEO newsletter, practitioner audience, will test the checks. | The method, and an invitation to disagree with the weights. |
| **r/IndianStartups, r/SEO, r/smallbusiness_india** | Communities where "my traffic dropped" threads appear weekly. | Answer one live thread with the tool and the sample output; never post it cold. |
| **Niche bloggers: local-marketing and dental/clinic-marketing sites** | Their readers are the exact audience: single-location businesses. | A white-label version of the six checks they can describe in their own words. |

Outreach rule: send the sample output, never a claim. The only number in the email is one the recipient can reproduce on their own site in two minutes.

---

## 8. The formula and the proof

**Score:**
$$\text{score} = \sum_{i=1}^{6} w_i \cdot p_i, \quad p_i \in \{0,1\}, \quad \sum w_i = 100$$

| Check | $$w_i$$ |
|---|---|
| AI search crawlers allowed in robots.txt | 25 |
| Copy present in the HTML without JavaScript | 20 |
| LocalBusiness / Organization schema with name, address, phone | 15 |
| Plain-text question-and-answer block | 15 |
| sitemap.xml present, lastmod within 90 days | 15 |
| /llms.txt present | 10 |

**Click exposure:**
$$\text{after} = \text{clicks} \times (1 - s \times \ell)$$
where $$s$$ is the share of the business's searches that show an AI answer (user-set, default 42%) and $$\ell = 0.398$$ is the click loss where one appears (Agarwal & Sen, SSRN, 3 Apr 2026).

**Worked sample — a single-location dental clinic in Lajpat Nagar, Delhi.** Answers: crawlers blocked, no (0 of 25); copy JS-rendered, no (0 of 20); LocalBusiness schema, yes (15 of 15); answer block, no (0 of 15); sitemap dated 12 Oct 2026, yes (15 of 15); llms.txt, no (0 of 10).

- score = 0 + 0 + 15 + 0 + 15 + 0 = **30 / 100** → band *Invisible* (0–39)
- clicks = 4,200 a month, s = 0.42, ℓ = 0.398
- $$s \times \ell = 0.42 \times 0.398 = 0.16716$$
- after = 4,200 × (1 − 0.16716) = 4,200 × 0.83284 = **3,497.93 → 3,498 clicks**
- lost = 4,200 − 3,498 = **702 clicks a month**, 16.7% of today's traffic

Both figures are printed on the page by the same code path that renders the dial, so the sample above and the default page state are the same computation.

---

## 9. Before this is promoted — routed work

| Job | Owner | What is missing |
|---|---|---|
| Real search demand | **Data Collector** | A Search Console pull for skmtools on the five keyword phrases, and/or a third-party volume estimate with its source and date. The page currently prints no volume figure. |
| Confirm the AI-answer share default (42%) | **Data Collector** | The 41–42% figure is the study's sample trigger rate, reported second-hand by Surfil (16 Sep 2026). Either confirm from the paper or change the default to a neutral 40% and label it an assumption. |
| Brand assets | **Design** | Logo strip, OG image (1200×630), favicon. The look is preserved in `designs/layouts/ai-visibility-check/`. |
| Publish into skmtools | **Dev** | Move to `skmtools.pages.dev/ai-visibility-check/`, drop `noindex`, add to sitemap and `llms.txt`, wire the CTA to the paid audit route, add the three JSON-LD blocks. |
| The two supporting posts | **Writer** | `ai-overviews-traffic-drop` and `aeo-vs-seo-for-indian-shops` (the second exists as a parked idea record). |

---

## 10. Risk line

Every figure on the page is a third-party estimate or a single-market experiment, and the page says so twice. The −39.8% study used 1,065 US desktop Chrome users recruited through a paid panel over five weeks; the −18.8-point study used 1,100 US users over one week and is an arXiv preprint, not peer reviewed. Neither measures Indian local businesses. The page never promises that an AI will cite a business, never states that a named business is invisible, and never publishes an enforcement or penalty figure. The weights are labelled a judgement, not a measurement.
