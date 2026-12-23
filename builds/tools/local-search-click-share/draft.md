# Local search click share: how much of your traffic still ends at a place

*Draft for mapsnearme `/local-search-click-share/`. Every figure carries a publisher and a date. Publish by 27 December 2026.*

---

On 15 December 2026, a Google Cloud Networking team blog post said the quiet part out loud: with AI answers, "far fewer people" click through to see the source. Google deleted the post, and on 21 December called it an editorial lapse that "didn't reflect Google Search's guidance" (TechCrunch, 21 December 2026; Press Gazette, 22 December 2026; The Verge, 22 December 2026).

The post was withdrawn. The measurement was not.

Between 3 and 11 December 2026, five separate studies put the click loss on AI-exposed search traffic between 14% and 28%: 9 sites at −14.6% total clicks (Kevin Indig, 7 December 2026), 143 sites at −14% traditional clicks (Siege Media, via Search Engine Land, 4 December 2026), 19 comparable sites at −16.2% year on year (Franz Enzenhofer, 3 December 2026), 52 sites where AI features carried 16.6% of impressions and 14.0% of clicks (Search Engine Land, 7 December 2026), and 554 sites at a median −28% (Usermaven, published 9 December 2026). Google disputes at least one method. None of the five numbers has been retracted.

So the question for anyone who owns a local search surface is not whether AI answers take clicks. It is **which of your queries it can answer at all** — because the answer is not uniform, and the difference is worth more than any optimisation.

## The one query type that behaves differently

A search for "how much does a dental crown cost" is a question with a written answer. A search for "dentist near me" is a request for a place: an address, an opening time, a phone number. The first can be answered on the results page. The second cannot, because the answer is somewhere you have to go.

The measurements show that difference, even where they disagree on its size.

- **0 of 23** local-intent keywords returned an AI Overview, against **56.5%** of the other 294 commercial keywords, in a study of 317 US keywords across 11 industries; 95.7% of those local queries returned a local pack instead (Indexed, published 19 September 2026, SERPs observed 31 July – 19 September 2026).
- **7.9%** of local searches showed an AI Overview, against 22.8% of non-local ones, across 146 million desktop SERPs (Ahrefs, published 10 November 2025).
- **0%** of "near me" query variants triggered an AI Overview and **100%** triggered a map pack, across 739 SERPs in four verticals (DAC, 2025).
- **22%** of 160 "near me" checks showed an AI Overview, against 97% of 32 cost and how-to questions (Make It Loud, 512 metro-Atlanta searches, published 19 November 2026).
- **24.7%** of local-intent searches against 40.1% of general ones, across 116,918 Australian SERPs in 18 industries (DNHQ, 2026).

Read those five rows together and the honest conclusion is uncomfortable for both sides of the argument. Local intent does not make a site immune to AI answers. It reduces the rate — by a third in the largest sample, by all of it in the smallest — and the spread between the extremes is 24.7 percentage points.

Anyone who tells you "near me" is AI-proof is quoting a 23-keyword sample from September and ignoring the November measurement. Anyone who tells you local search is finished is quoting a 554-site median that never isolated a local query.

## The band is the finding

Put the two halves together and you get a single number you can actually use: **the share of your impressions that sit on a query an AI answer can reach.**

For a site whose impressions are 60% local-intent, at Ahrefs' 7.9% local rate and Indexed's 56.5% non-local rate, that share is **27.3%** — 0.60 × 0.079 + 0.40 × 0.565. Change the local rate to Indexed's 0% and it falls to 22.6%. Change it to DNHQ's 24.7% and it rises to 37.4%.

Now apply the click-loss rate. The three studies that publish both a rate and a window — Indig, Enzenhofer, Usermaven — convert to 2.40%, 7.20% and 1.34% a month respectively. Weighted by the square root of their sample sizes (9.71%, 14.11% and 76.18%), the composite is **2.27% a month, or 24.08% annualised**.

On 100,000 monthly impressions and 3,000 clicks, that is **18.6 clicks a month at risk, about 223 a year**, and **7.20% erosion** over twelve months if nothing changes. To hold the same traffic you would need **0.62% more clicks** from somewhere else — a small number that compounds, which is exactly why it is easy to miss.

## Run it on your own numbers

The calculator below does that arithmetic on your Search Console figures. You need three things:

1. **Impressions and clicks** for the last 28 days, from Performance in Search Console.
2. **Your local-intent share**: filter the Queries tab to "near me", a locality name, or an "in <area>" phrasing, and divide those impressions by the total.
3. **A local AI Overview rate** to work from. Pick one of the five published rates, and note which you picked, because the answer moves 15 points across them.

It prints the exposure band, the clicks at risk per month and per year, the twelve-month erosion and the extra clicks you would need to stand still. It also prints the formula and the weight of every input, so the number can be checked rather than believed.

## What it means if you run a local directory

Every study above measured content sites. Not one measured a local directory, and this page will not pretend otherwise. What the evidence does say is narrower and more useful: the queries a directory competes for — "petrol pump near me", "chemist open now", "toilet on this highway" — are the queries where Google still serves a map pack rather than a written answer.

That makes the map the product. A listing with correct hours, a phone number and a location in the first screenful is doing the work that an AI answer cannot do, because the answer is a place. A 1,200-word article about the same topic is the shape an answer engine replaces.

The exposure is real and it is growing: the local AI Overview rate went from 0% in one September sample to 22% in a November one. The direction is one-way. The defence is not to write more; it is to be the thing the map has to point at.

---

## FAQ

**Are "near me" searches really free of AI Overviews?**
No. One 23-keyword sample found none (Indexed, 19 September 2026), and that finding has not held: Ahrefs measured 7.9% of local searches with an AI Overview (10 November 2025, 146 million SERPs) and Make It Loud measured 22% of 160 "near me" checks (19 November 2026). Local intent reduces the rate sharply. It does not remove it.

**Why is the click-loss rate so much lower than the 28% headline?**
Because the headline is not monthly. Usermaven's −28% is a median across 730 days, which is 1.34% a month. Indig's −14.6% over 195 days is 2.40% a month; Enzenhofer's −16.2% over 71 days is 7.20%. Weighted by sample size, the composite is 2.27% a month.

**Does this apply to a directory rather than a publisher?**
Unknown, and the page says so. Every weighted study measured content sites. None measured a local directory. The local-intent evidence is about which SERP features appear, not about who gets the click.

**What if I only know my total traffic?**
Use impressions and clicks from Search Console's Performance report for the last 28 days, then estimate the local-intent share from the Queries tab. Two minutes with a filter beats a guess.

**Is 56.5% the right rate for non-local queries in India?**
It is the only published rate with a printed sample and a date, and it is a US figure (Indexed, 19 September 2026, 294 keywords) used here as a placeholder. No India-specific local-AI measurement exists. The field is editable.

**Will this number be wrong in six months?**
Probably, in one direction. Re-run it every 90 days; the movement matters more than the level.

---

### Sources

Indexed, *AI Overviews by industry*, 19 September 2026 — joinindexed.com/studies/ai-overview-by-industry-2026 · Ahrefs, *What triggers AI Overviews*, 10 November 2025 — ahrefs.com/blog/ai-overview-triggers/ · DAC, *AI Overviews vs the Maps Pack*, 2025 — dacgroup.com · Make It Loud, *AI Overviews and local search*, 19 November 2026 — makeitloud.net/research · DNHQ, *State of AI Search Australia*, 2026 — digitalnomadshq.com.au/state-of-ai-search/local-search/ · Kevin Indig, 7 December 2026 · Franz Enzenhofer, 3 December 2026 — joho-todai.com · Usermaven, 9 December 2026 — usermaven.com/research/organic-search-traffic-benchmark · Siege Media via Search Engine Land, 4 December 2026 · Search Engine Land, 7 December 2026 · The Verge, 22 December 2026 · TechCrunch, 21 December 2026 · Press Gazette, 22 December 2026.

*No search-volume figures appear in this article: no keyword-volume tool was used in its preparation.*
