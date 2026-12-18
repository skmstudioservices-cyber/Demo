# Build spec — Apple self-repair vs the shop

**Slug:** `apple-self-repair-cost`
**Type:** `tools` (a calculator)
**Concept:** Apple now sells you the parts — the ₹ price table that decides self-repair vs your neighbourhood shop (`mobilerepairnearme`)
**Tier:** T0 breaking · **Window:** 12 days · **Publish by:** 2026-12-21 · **Hard stop:** 2027-01-31
**Score:** 42/45 · **Verdict:** SHIP NOW
**Source trend:** Apple Newsroom India, *Apple launches new repair options in India*, 17 December 2026 — https://www.apple.com/in/newsroom/2026/12/apple-launches-new-repair-options-in-india/

---

## 1. What the page is for

A searcher who has just read that Apple now sells parts in India wants one answer: **do I save money doing this myself?** The published coverage answers the first half — the part prices — and stops. Every outlet printed the same six-row table and then wrote prose about "tools can quickly wipe out any savings". None of them printed the arithmetic.

This page prints the arithmetic. It adds the four costs the price list omits — tools spread over the jobs you will actually do, shipping, your own hours, and a buffer for a repair that fails — and puts the total next to Apple's counter and a neighbourhood shop.

The answer the arithmetic gives is uncomfortable and therefore linkable: **in all nine published model-and-repair pairs, the genuine part costs the same as, or ₹100 more than, Apple's own fitted repair. Not one pair makes the part cheaper than the finished job.**

## 2. Purchase intent and the money page

| Compact keyword | Who types it | Demand evidence |
|---|---|---|
| apple self service repair india | someone who read the launch story today | Google Trends IN, band 100+, 18 Dec 2026, via in.trend-calendar.com — third-party aggregator, not an absolute volume |
| iphone battery replacement price india | someone pricing a job before deciding | no figure obtained this run |
| iphone screen replacement cost near me | someone ready to book | no figure obtained this run |
| mobile repair near me | the same person, one step later | no figure obtained this run |
| apple self repair vs local shop | comparison-stage, highest intent | no figure obtained this run |
| iphone 17 display price india | someone checking a quote they were given | no figure obtained this run |

**Money page:** `mobilerepairnearme` city pages — the "repair shops near me, open now" list.
**Click path:** price table row → *shops near you that do this repair* → city page → call or lead form to a listed shop.
**Secondary:** affiliate on parts and tools, if a parts affiliate programme is ever confirmed. Do not place one until it is.

## 3. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| 0 | Staging strip | three facts: staging, prices read 17 Dec 2026 at 12:45–15:17 IST, no affiliation | A price page that does not declare its read time is a liability. |
| 1 | Masthead | headline, standfirst, byline carrying the method | The headline states the finding, not the topic. |
| 2 | Verdict box | the finding in one paragraph, then what the page does | Answers the query before any input. Required for the AI-answer surface. |
| 3 | The nine price pairs | the news payload as a table, with a **Part − fitted** column and a reads-as tag | The column no outlet printed. Part − fitted is the whole story in one number. |
| 4 | Self-test, run on load | recomputes the claim across all nine rows and prints 6 + 3 + 0 = 9 | The page checks its own claim against the table before the reader types anything. |
| 5 | Calculator | nine inputs, five presets, live output | The reason to stay and the reason to link. |
| 6 | Hero output | DIY premium (or saving) in rupees, with the % over the fitted price | One number, large. |
| 7 | Four KPIs | DIY total · Apple fitted · break-even jobs · genuine floor | Break-even and floor are the two derived numbers nobody else has. |
| 8 | Where the money goes | five weight bars, each with rupees and a share of the total | This is the "weights" claim made visible, not asserted. |
| 9 | Working strip | every substitution reprinted as monospace text, copyable | An arithmetic page that shows its working is quotable; one that hides it is not. |
| 10 | Break-even note | N\* in jobs, or "never" with the reason | The single most useful line for a shop owner. |
| 11 | Floor note | fires when a shop quote drops below the part price | Converts the page from comparison to a check the reader can run on a quote. |
| 12 | Three-way comparison | DIY vs Apple vs shop, cheapest highlighted | The purchase decision, made explicit. |
| 13 | FAQ, six items | first item open | Schema-matching, answers the questions the price list raises. |
| 14 | Sources | six entries, each dated | Every number on the page traceable. |
| 15 | Footer | staging, noindex, no affiliation, not advice | Risk line, on the page. |

## 4. The formula

$$
E = P + \frac{T}{N} + S + (H \times W) + (f \times P)
$$

| Input | Meaning | Weight in the total |
|---|---|---|
| $$P$$ | genuine part price, rupees | 1 (the base) |
| $$T$$ | tool spend, rupees | 1⁄N — divided by the number of jobs the tools will do |
| $$N$$ | jobs the tools last | divides T; 1 for a first repair |
| $$S$$ | shipping and handling, rupees | 1 |
| $$H$$ | your hours on the repair | multiplies W |
| $$W$$ | what your hour is worth, rupees | multiplies H |
| $$f$$ | your own estimate of the chance you ruin the part | multiplies P — the buffer is f × P, a second part you might have to buy |

Derived outputs:

- **DIY premium** $$= E - D$$ where $$D$$ is Apple's fitted price. Negative means DIY saves.
- **Break-even jobs** $$N^* = \dfrac{T}{D - P - S - HW - fP}$$, printed as *never* when the denominator is ≤ 0.
- **Genuine-part floor** $$= P$$. A shop quoting below it is not fitting the part Servify sells at that price.

**Nothing in the formula is a measured behavioural statistic.** Only $$P$$, $$D$$ and the three tool presets carry published figures. $$H$$, $$W$$, $$N$$, $$S$$ and $$f$$ are the reader's own, and the page says so under each field. $$f$$ defaults to 15% and is labelled a starting assumption wherever it appears.

### Worked sample, as the page prints it

iPhone 17 display, top-five tool preset, one job, no shipping, two hours at ₹500, 15% buffer:

- $$P = 37{,}000$$, $$T = 1{,}16{,}100$$, $$N = 1 \Rightarrow T/N = 1{,}16{,}100$$
- $$S = 0$$, $$H \times W = 2 \times 500 = 1{,}000$$, $$f \times P = 0.15 \times 37{,}000 = 5{,}550$$
- $$E = 37{,}000 + 1{,}16{,}100 + 0 + 1{,}000 + 5{,}550 = \mathbf{1{,}59{,}650}$$
- Against $$D = 36{,}900$$: **premium ₹1,22,750**, i.e. +332.7% on the fitted price
- Break-even: $$36{,}900 - 37{,}000 - 0 - 1{,}000 - 5{,}550 = -6{,}650$$ → **never**
- Weights: part 23.18% · tools 72.72% · shipping 0.00% · labour 0.63% · buffer 3.48% (sums to 100.00%)

## 5. Data table

Nine rows, the union of the three published tables. Every row read on 17 December 2026.

| Model | Repair | Part only (₹) | Apple fitted (₹) | Part − fitted | Published by |
|---|---|---|---|---|---|
| iPhone 13 | Battery | 9,900 | 9,900 | 0 | Geekman, 17 Dec 2026 |
| iPhone 15 | Battery | 11,000 | 10,900 | +100 | Geekman, 17 Dec 2026 |
| iPhone 16 | Battery | 11,000 | 10,900 | +100 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |
| iPhone 16 Pro | Battery | 12,900 | 12,900 | 0 | Geekman, 17 Dec 2026 |
| iPhone 17 | Battery | 11,000 | 10,900 | +100 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |
| iPhone 17 Pro | Battery | 12,900 | 12,900 | 0 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |
| iPhone 16 | Display | 28,000 | 27,900 | +100 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |
| iPhone 17 | Display | 37,000 | 36,900 | +100 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |
| iPhone 17 Pro | Display | 37,000 | 36,900 | +100 | Gadgets Now, Beebom, Geekman, all 17 Dec 2026 |

**Tool presets — all three published, none invented:**

| Preset | ₹ | Composition and source |
|---|---|---|
| You already own the tools | 0 | the reader's own claim, not a published figure |
| Display fixtures | 94,400 | heated display pocket ₹42,300 + display removal fixture ₹27,700 + UV display press ₹24,400 (Gadgets Now, 17 Dec 2026, 12:45 IST) |
| Top five tools on the battery job | 1,16,100 | the five most expensive of the 23 tools the iPhone 17 battery job lists (Beebom, 17 Dec 2026, 15:17 IST) |

**Context figures carried in copy, each dated:**

| Figure | Source and date |
|---|---|
| 34 iPhone models in the India catalogue, iPhone 11 to iPhone 18 Pro and the foldable iPhone Duo | Gadgets Now, 17 Dec 2026 |
| iPhone 17 battery job lists 23 tools | Gadgets Now and Beebom, both 17 Dec 2026 |
| iPhone 15 battery page lists 24 tools, torque drivers ₹10,400–₹13,000, battery fixture ₹13,000 | Geekman, 17 Dec 2026 |
| Servify offers a seven-day return and warranty window on ordered parts; Apple's 90-day service warranty does not apply | India Today, 17 Dec 2026 |
| Both programmes run through Servify at trustedspareparts.com | Apple Newsroom India, 17 Dec 2026 |
| Some returned parts earn a credit, amount not shown upfront | Geekman, 17 Dec 2026 |

**Not obtained, and therefore not printed:** any search volume; any local shop quote; any returned-part credit figure; Apple's estimator prices for models outside the nine rows; whether prices include GST on every row (Gadgets Now says the chart is from Servify and Apple, Geekman says prices include taxes, Beebom says tax may apply to Apple's estimates — the page carries all three readings rather than choosing one).

## 6. Copy blocks

**Headline:** The genuine part costs *more* than the whole repair

**Standfirst:** On 17 December 2026 Apple opened Self Service Repair in India through Servify. The parts are real, the tools are professional, and the arithmetic is against you: in all nine model-and-repair pairs published that day, the part alone cost the same as, or ₹100 more than, Apple's own fitted repair — labour included. This page prices the gap.

**The quotable line, for a journalist:**
> Apple sells an iPhone 17 display as a part for ₹37,000 and fits the same display for ₹36,900. The part is ₹100 dearer than the finished job, and the battery repair needs 23 tools.

**Second quotable line:**
> Spread the ₹1,16,100 of top-five tools over one repair and a DIY iPhone 17 display change costs ₹1,59,650 against Apple's ₹36,900 — a 4.3× premium, and there is no number of jobs at which it breaks even.

**Call to action (primary):** Find a repair shop near you that does this job → `mobilerepairnearme` city pages
**Call to action (secondary):** Copy the working — one button, plain text, pasteable into a shop's WhatsApp thread.

## 7. SEO

**SEO title (53 characters):**
`Apple Self Repair Cost India | Part vs Fitted, Priced`

**Meta description (154 characters):**
`Apple's genuine iPhone parts cost the same as, or ₹100 more than, Apple's fitted repair. Price the tools, your hours and the failure risk against your local shop.`

**H1:** The genuine part costs more than the whole repair
**H2s:** the five numbered section heads, each carrying a keyword without stuffing — *the nine published price pairs*, *price your own repair*, *three ways to get the same phone fixed*, *questions the price list does not answer*, *sources*.

**Canonical target:** `https://mobilerepairnearme.pages.dev/apple-repair-cost/` (provisional — Dev to confirm the live host pattern before publishing).

## 8. Schema markup

Three JSON-LD blocks, all `@graph`-safe, no `[cite:...]` markers, no invented ratings.

1. **`WebApplication`** — name, `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, `isAccessibleForFree: true`, `offers` at price 0 INR, `datePublished: 2026-12-18`, `dateModified`, `isBasedOn` the Apple Newsroom URL.
2. **`FAQPage`** — the six FAQ items, verbatim question and answer text from the page.
3. **`BreadcrumbList`** — Home → Repair cost → Apple self-repair vs the shop.

Do **not** add `AggregateRating` or `Review`. The page has no ratings and inventing them is a manual-action risk.

## 9. Internal links

| Link | Anchor text | Why |
|---|---|---|
| `mobilerepairnearme` city pages | "repair shops near you that do this job" | the money page |
| `mobilerepairnearme` iPhone-specific city page | "iPhone repair shops in [city]" | second hop, higher intent |
| `builds/tools/lpg-cylinder-cost-calculator/` (hub) | "the same arithmetic on an LPG cylinder" | shows the house method |
| `mobilerepairnearme` battery page | "what a battery swap costs near you" | adjacency |
| Hub `/builds/` | "more builds" | gallery loop |

## 10. Outreach list

Named, with the reason each one would care. Verify the current editor before sending — bylines move.

| Who | Why they would link | The one line to send |
|---|---|---|
| **Gadgets Now** — Sahil Mohan Gupta, who published the six-row chart at 12:45 IST on 17 Dec 2026 | Their chart is the spine of this page. The tool is the next step their own prose promised ("tools can quickly wipe out any savings") without computing. | "You wrote that tools can wipe out the savings. Here is the arithmetic that does it, on your own six rows." |
| **Beebom** — Sagnik Das Gupta, who published the ₹1,16,100 five-tool figure | Their figure is the largest single input in the calculator and is credited as such. | "Your ₹1,16,100 five-tool total, run to its conclusion: a ₹1,59,650 display change." |
| **Geekman** — Mayur Dudharejiya, who built the six-row comparison with taxes | Only outlet that stated prices include taxes; the page carries that reading. | "You had the widest table. This adds the break-even, which is 'never' on every row." |
| **India Today** tech desk | Their warranty finding — seven-day parts window, no 90-day cover — is the reason the failure buffer is not zero. | "The warranty gap you reported is what the 15% buffer on this page prices." |
| **The Hindu** science and technology desk | Covered the launch straight, 17 Dec 2026. | A straight-news desk will cite a calculator that only prints arithmetic. |
| **MacRumors** | Covered the India expansion for a global audience; India pricing is the missing detail. | "India is the first market where the part is dearer than the fitted job. Here are the nine pairs." |
| **iGeeksBlog** | Already lists the India part prices for the iPhone 17 line. | Their price list plus this break-even is a complete answer. |
| **Xarkas blog** | Published its own checked table on 17 Dec 2026. | Independent verification of the same nine rows. |
| **r/india** and **r/apple** — India-repair threads | High-volume discussion the week of a launch; a calculator answers the recurring "is it worth it" question. | Post the finding, not the link. |
| **Servify / Trusted Spare Parts** | They run the store and would answer a public break-even honestly or not at all. | Ask for the returned-part credit schedule, which is the one figure that could change the answer. |

Do not pitch The Hindu or India Today with a link request; pitch them the finding and let them decide. Do not email Servify with a demand — ask for the credit schedule, which is a genuine gap in their published data.

## 11. AI visibility plan

- **The quotable statistic:** "In all nine model-and-repair pairs published on 17 December 2026, the genuine part cost the same as, or ₹100 more than, Apple's fitted repair." One sentence, checkable against three named outlets, and the page proves it on load.
- **The method paragraph** is section 4 of this spec, reproduced on the page as the working strip — an AI answer can quote the substitution chain.
- **The table** is a real `<table>` with `<caption>` naming the sources and the read time, so a crawler takes the rows and the provenance together.
- **Schema:** `FAQPage` plus `WebApplication` gives an answer engine the six questions in the page's own words.
- **`llms.txt`:** `mobilerepairnearme` has none. This page alone does not justify one; add it when three or more tools live on the site.
- **Do not** print a rupee figure without the read date beside it. An AI answer that quotes a stale price is worse than no answer.

## 12. Risk line

A price comparison, not a criticism of Apple. Every price is attributed to Servify or Apple with the date and time read, and the page says prices change without notice. The page never calls a repair "safe" or "risky" — it prices a failure buffer the reader sets. Apple's own page says the programme is for people with repair experience and for out-of-warranty devices; that is quoted, not paraphrased into advice. No medical, legal or financial advice. No allegation against any named person or company. The "below the genuine-part floor" note is framed as an arithmetic test on a quote, not an accusation against a shop.

## 13. Promote

1. Dev rebuilds the calculator in `mobilerepairnearme`'s own Astro stack at `/apple-repair-cost/`, keeping the arithmetic and the read-date discipline.
2. Add the three JSON-LD blocks from §8.
3. Link reciprocally from the iPhone city pages.
4. Re-read Servify and Apple's estimator before publishing; if any of the nine rows has moved, update the row and the self-test together.
5. Flip `status` to `promoted` in `meta.json` with the live URL. The owner does this, not the agent.
