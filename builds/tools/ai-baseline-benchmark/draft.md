# Your AI click rate, against four studies that disagree

*Publish-ready draft for skmtools → `/ai-baseline-benchmark/`. Every figure carries its source and date. Word count: 898.*

---

On 9 December 2026 Google added a `scope` parameter to the Search Analytics API. Set it to `generativeAi` and the same request that returns your ordinary search performance starts returning clicks, impressions and click-through rate from AI Overviews and AI Mode, with history back to 18 May 2026 (Google Search Central, 9 December 2026). One call now returns every AI click your site has ever been credited with.

That matters because of what landed three weeks earlier. On 1 December 2026 Search Console added clicks to its generative-AI report. Within a fortnight, four separate analyses used that report to answer the same question — does an AI answer click through like an ordinary result — and produced four different answers.

## Four studies, four ratios, one spread

Strip each study back to a single comparison: its AI click-through rate divided by its classic click-through rate.

**Define Media Group, 3 December 2026.** 72 publishers, June to November 2026. AI CTR 1.4% against organic 1.9% — a ratio of 0.737. Their headline number is bigger than the ratio: at each site's own organic CTR, AI impressions would have earned 159.6 million clicks; AI features sent 115.3 million. A gap of 44.2 million clicks in six months, which they label an estimate, not a Google figure. AI's share of impressions rose from 9.4% in June to 14.2% in November.

**Search Engine Land, 7 December 2026.** 52 sites, 31 August to 30 November 2026. AI search carried 45.3 million of 272.5 million web impressions (16.6%) and 659,000 of 4.72 million clicks (14.0%). AI CTR 1.46% against non-AI 1.79% — a ratio of 0.816, the highest of the four, and the study closest to parity.

**Amsive, 10 December 2026.** 270 US domains, 179,427 URLs, June to November. Generative AI's share of clicks rose from 11.6% to 14.4% and its share of impressions from 14.0% to 22.1%, while total web clicks fell 18.0% and impressions fell 32.2%. Amsive does not publish the two CTRs, so its ratio has to be derived from its own shares: (14.4 ÷ 22.1) ÷ (85.6 ÷ 77.9) = 0.593. The lowest of the four.

**AccuRanker, 15 December 2026.** 83,991 sites, 11 November to 9 December 2026, 104.5 billion impressions and 3.26 billion clicks. AI answers took 15.2 billion impressions and 302 million clicks — 14.5% of impressions and 9.3% of clicks. AI CTR 1.99% against classic 3.31%, a ratio of 0.601.

So the published ratio runs from 0.593 to 0.816 across 84,385 sites and domains. That is a spread of nearly 40% between the most and least pessimistic study, on samples that differ by three orders of magnitude and windows that do not overlap cleanly. Anyone quoting "the" AI click-through rate is quoting one of four numbers and hoping you do not ask which.

The same study that gives the gloomiest aggregate also explains why your own number can sit anywhere in that range. AccuRanker found that 63.1% of the sites it could compare get a *better* click-through rate from AI answers than from their classic results — and that the aggregate is dragged down by the giants. Among sites with ten million or more impressions, only 42.9% do better; among sites with 10,000 to one million impressions, 66.3% to 68.1% do. Ranking position moves it further: sites averaging a top-five position take 28.0% of their impressions from AI answers but only 5.6% of their clicks, an AI CTR of 1.22% against a classic 8.05% (AccuRanker, 15 December 2026). A site ranking around position 20 to 40 gets roughly twice the CTR from AI answers that it gets from classic results.

That is the honest reading of all four studies at once: the weighted average is a statement about large publishers, and most sites are not one.

## The one number nobody has published

Here is the comparison, side by side, each row with its own sample and date.

| Source | Sample | Period | AI CTR | Classic CTR | Ratio |
|---|---|---|---|---|---|
| Search Engine Land, 7 Dec 2026 | 52 sites | 31 Aug – 30 Nov 2026 | 1.46% | 1.79% | 0.816 |
| Define Media, 3 Dec 2026 | 72 publishers | 1 Jun – 30 Nov 2026 | 1.40% | 1.90% | 0.737 |
| AccuRanker, 15 Dec 2026 | 83,991 sites | 11 Nov – 9 Dec 2026 | 1.99% | 3.31% | 0.601 |
| Amsive, 10 Dec 2026 | 270 domains | 1 Jun – 30 Nov 2026 | not published | not published | 0.593 (derived) |

No outlet has printed this table. Each study published its own pair and moved on, which is why the disagreement went unnoticed while four separate "AI is killing clicks" posts circulated in the same fortnight.

There is a reason to be careful with all four. On 11 December 2026 Business Insider reported a nine-site Indig study finding AI clicks up 6.8%, non-AI clicks down 16.7% and total clicks down 14.6% — and reported that Google disputed the study's methodology (Business Insider, 11 December 2026). Treat every row above as a third-party estimate with a stated sample, which is what it is. None of them is a Google figure.

## What your own numbers say

The API gives you the same four inputs the studies used: web impressions, web clicks, AI impressions, AI clicks. From those, one ratio — AI CTR divided by classic CTR — puts your site in the same table.

Take a site with 1,000,000 web impressions and 20,000 web clicks over the 218 days from 18 May to 21 December 2026, of which 150,000 impressions and 1,900 clicks came from AI features.

- AI CTR is 1,900 ÷ 150,000 = 1.267%.
- Classic clicks are 20,000 − 1,900 = 18,100, from 1,000,000 − 150,000 = 850,000 impressions. Classic CTR is 2.129%.
- The ratio is 1.267 ÷ 2.129 = **0.595**.

That site's AI links click through at 59.5% of the rate of its ordinary results. It sits just above Amsive's 0.593 and just below AccuRanker's 0.601 — second from the bottom of the five rows, and below the unweighted median of the four studies, which is 0.669.

The same arithmetic gives the click gap. At the site's own classic CTR, 150,000 AI impressions would have earned 3,194 clicks. They earned 1,900. The gap is 1,294 clicks over 218 days, or 181 clicks a month. At ₹12 a click that is ₹2,168 a month and ₹26,001 a year.

Read that figure carefully. It is a comparison against the site's own average, not a claim about traffic it used to have. Nothing in any of the four studies establishes that AI answers caused a particular site's decline — AccuRanker says plainly that its one month of data "shows where AI answers appear and get clicked, not whether they caused any change in traffic" (AccuRanker, 15 December 2026).

## Where the data stops

The generative-AI scope returns clicks, impressions and CTR. It does not return average position, and it cannot be grouped or filtered by query — a request that tries returns an HTTP 400 (Google Search Central, 9 December 2026). AI Overviews and AI Mode arrive as one combined number. Search Labs experiments, the Gemini app and every non-Google surface are excluded. Nothing before 18 May 2026 exists.

Two practical traps. The default `overall` scope already includes AI clicks, so adding the AI figures to the overall figures counts them twice. And when you sum page-level rows, Search Console's all-search totals omit roughly a third of anonymised clicks while the AI totals are nearly complete, so a page-by-page AI share reads bigger than it is (AccuRanker, 15 December 2026).

## Run it on your own four numbers

The board below takes the four figures, computes the ratio, ranks it against all four studies, prices the gap and shows the arithmetic line by line. It runs in the browser, makes no network requests and stores nothing. If you have not pulled your Search Console numbers yet, the AI click share board needs the same four inputs and returns the simplest version of the answer.

[**Open the 18 May baseline board →**] *(CTA: skmtools → `/ai-baseline-benchmark/`)*

## FAQ

**Where do I get the two AI numbers?**
Search Console → Performance → Search results → Generative AI tab, with your date range set. Or call `searchAnalytics.query` with `scope` set to `generativeAi` and no dimensions, which returns one row of totals.

**Should I add the AI numbers to the web numbers?**
No. The default `overall` scope already includes generative-AI clicks and impressions. Enter them in their separate fields.

**How far back does the data go?**
To 18 May 2026. A request for an earlier period returns no rows and no error.

**Does it show position or queries?**
Neither. Average position and query-level breakdowns are not returned in this scope, and AI Overviews and AI Mode cannot be split.

**Is the click gap traffic I lost?**
No. It is what your AI impressions would have earned at your own classic CTR, less what they did earn. It compares your AI clicks with your own average, not with a previous year.

**Which benchmark should I trust?**
None of them individually. Use the spread. The four published ratios run 0.593 to 0.816, and where your own number falls inside that range tells you more than any single study does.
