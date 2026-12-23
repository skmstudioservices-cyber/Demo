# Eight studies measured AI click loss. Not one of them used the same yardstick.

*Published on skmtools · 23 December 2026 · Publish by 24 December 2026*

On 15 December 2026, a Google Cloud blog post said the quiet part out loud. "Far fewer people click through to see the source," it read, because AI answer engines "ingest page content directly, summarise it, and hand the user one answer" (The Verge, 22 December 2026). Google deleted the post and called it an "editorial lapse" that "didn't reflect Google Search's guidance" (TechCrunch, 21 December 2026; Press Gazette, 22 December 2026).

Both halves belong in the same paragraph. Google's Search team has spent eighteen months calling organic click volume "relatively stable" while its Cloud team wrote the opposite to sell CDN capacity. The useful move is not to take a side but to read the measurements together.

There are eight. They were published in nineteen days, almost nobody has read them side by side, and they disagree by a factor of two — mostly about the yardstick.

## What the eight studies measured

| Study | Sample | Window | Finding |
|---|---|---|---|
| Siege Media (Search Engine Land, 4 Dec 2026) | 143 sites | to 29 Nov 2026 | AI clicks +1%, traditional search clicks −14% |
| Search Engine Land analysis (7 Dec 2026) | 52 sites | 2026 | AI 16.6% of impressions, 14.0% of clicks; AI CTR 1.46% vs 1.79% |
| Define Media Group (3 Dec 2026) | 72 publishers | Jun–Nov 2026 | est. 44 million clicks lost in six months |
| Kevin Indig (7 Dec 2026) | 9 sites | 18 May – 29 Nov 2026 | total clicks −14.6%, replacement rate ≈ 4% |
| Franz Enzenhofer (3 Dec 2026) | 20 sites | 71 days to 30 Nov 2026 | −16.2% across 19 comparable sites |
| Orbit Media (9 Dec 2026) | 101 B2B sites | 1 Sep – 30 Nov 2026 | CTR of links inside AI features, by industry |
| Usermaven (9 Dec 2026) | 554 sites | 6 autumn weeks 2024 vs 2026 | median −28% |
| Google Cloud blog (15 Dec 2026, deleted) | — | — | "far fewer people click through to see the source" |

Read the third column, not the fourth. Usermaven's 28% covers 730 days. Enzenhofer's 16.2% covers 71. A site owner who reads "28% down" and plans for a 28% annual hole is planning for roughly twice the loss the data shows.

Two caveats the table cannot show. Usermaven's figure is a median across 514 sites: 71% lost visits, 34% lost half or more, so the middle is not the whole distribution. And Google disputed Kevin Indig's methodology on 11 December 2026 — a dispute that belongs on his row, not in a footnote.

## The part that is reassuring

Almost every study that asked the replacement question got the same small answer. Indig measured AI clicks up 6.8% while non-AI clicks fell 16.7% — about 4% replacement. Usermaven counted 2 AI visits gained per 100 search visits lost. Orbit Media found the click-through rate of links inside AI features varies sharply by industry.

So the honest summary is not "AI is killing websites". It is: clicks per search are falling, the fall runs between roughly 1.3% and 7.2% a month depending on whose sample you trust, and AI traffic replaces a few percent of it at best.

## What it costs you, in rupees

That range is useless until it lands on your own numbers. Three inputs — monthly organic clicks, the value of one click, and how much of the loss to credit as recovered — and it prices the loss.

The composite is a weighted average of the three studies that published both a rate and a window: Indig (9 sites, 195 days), Enzenhofer (20 sites, 71 days), Usermaven (554 sites, 730 days). Each is normalised to a monthly rate, then weighted by the square root of its sample so one 554-site study cannot swamp a 9-site one.

Worked example, all defaults: 50,000 monthly clicks, ₹10 a click, 4% recovery credit.

- Monthly rates: 2.3988% (Indig), 7.1957% (Enzenhofer), 1.3409% (Usermaven).
- Weights: 9.67%, 14.42%, 75.90% (Σ√n = 31.009341).
- Composite: 2.2877% a month, 24.25% annualised.
- Clicks lost: 1,143.83 a month gross, 1,098.08 after the credit.
- Value: ₹10,980.78 a month, **₹1,31,769 a year**.
- To stand still you need 2.25% more clicks from everywhere that is not an AI answer.

Change the click value to ₹50 and the annual figure becomes ₹6,58,847. Cut the credit to zero and it becomes ₹1,37,260. Every substitution is printed as you type.

## What to do with the number

**Measure your own gap first.** Search Console now reports clicks from AI features, and 28 days of your own data beats any benchmark. Smaller loss than the composite means you have time; larger means you have a budget problem.

**Recover what is recoverable.** The clicks still there are on buying-intent queries. A page answering "EMI on a ₹40 lakh loan at 6.00%" gets clicked; a page answering "what is a repo rate" gets summarised.

**Own the answer surface.** If the click is not coming, the citation has to. That means the statistic on the page, the method paragraph under it, a table a model can lift, and structured data saying what the page is. The free ten-point AI-visibility check on skmtools runs that audit on your own domain in about three minutes.

## FAQ

**How much traffic have AI Overviews actually taken?**
No single figure covers every site. The comparable numbers are −14.6% total clicks over 195 days at 9 sites (Indig, 7 Dec 2026), −16.2% over 71 days at 19 sites (Enzenhofer, 3 Dec 2026) and a median −28% over two years at 514 measurable sites (Usermaven, 9 Dec 2026).

**Is the 28% figure annual?**
No. Six autumn weeks of 2024 against the same six weeks of 2026 — a 730-day window.

**Why do the studies disagree?**
Different windows, different denominators (clicks, sessions, impressions), different site mixes, different measurement sources. Two were disputed; Google challenged Indig's method on 11 December 2026.

**Does Google agree that clicks are falling?**
Google's Search team says organic click volume has been relatively stable year on year. Google's own Cloud blog said "far fewer people click through to see the source" on 15 December 2026, then called the post an editorial lapse.

**Can I quote the composite figure?**
Yes, described correctly: a weighted average of three published studies, normalised to a monthly rate by skmtools, not a finding of any one study. Print the three sources beside it.

**What is the recovery credit?**
The share of the loss that returns as traffic from AI assistants. Indig measured about 4%; Usermaven about 2 visits per 100 search visits lost. Set it to zero for the worst case.

---

*Every figure carries its publication date and sample size. The full register, the normalisation and the calculator are at skmtools /ai-search-click-loss/. Not investment, legal or medical advice — this is arithmetic on published studies, named so you can disagree with them individually.*
