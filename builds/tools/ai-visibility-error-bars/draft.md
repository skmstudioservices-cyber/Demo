# AI visibility tool error bars: what your citation rate can actually resolve

*Publish-ready copy. Landing-page length. Every figure carries its source and its date in the sentence that uses it.*

---

## Six tools now sell the same number, and none of them prints its error bar

On 1 December 2026, Google Search Console started reporting clicks and average click-through rate for its generative AI features, not just impressions, and added impression share per query group (Google Search Central, 1 December 2026). Nine days later, Writesonic launched an "AI Search Console" that pulls ChatGPT's own numbers into the same view and follows the clicks into Google Analytics (Writesonic, 10 December 2026). It took third place on Product Hunt that day with 223 upvotes (hunted.space, 10 December 2026).

Between those two events, five paid tools were already selling the same promise: a percentage telling you how often AI answers mention your brand. Their entry plans range from $29 a month to $250 a month, with one enterprise tier that quotes on request (About Martech, published 23 November 2026, prices read 12 November 2026).

Every one of those dashboards shows you a number with one or two decimal places. Not one of them shows you the count it was divided by, or the interval around it. That omission is the whole decision.

## What a citation rate actually is

A citation rate is a proportion. You take a set of prompts, run each of them on each engine, and count how many answers mention you. Divide mentions by answers and you have your number.

Because it is a proportion measured on a sample, it has a standard error: the square root of $$p(1-p)/n$$, where $$p$$ is the rate and $$n$$ is the number of answers. The 95% interval is 1.96 times that.

Take a plan that tracks 50 prompts across 3 models daily. That is 50 × 3 × 30 = 4,500 answers a month. If your citation rate is 34%, your standard error is √(0.34 × 0.66 ÷ 4,500) = 0.007062, and your 95% interval is ±1.38 percentage points. Your 34% is really somewhere between 32.62% and 35.38%.

Now the question that decides whether the plan is worth buying: what is the smallest move you could detect? At 80% power, it is 2.80 × √(2 × 0.2244 ÷ 4,500) = 2.80 percentage points. If a page rewrite lifts you from 34% to 36%, the dashboard will show a gain and the maths will say you have measured nothing.

## The plan's small print is a sampling budget

Two plans can advertise the same 50 prompts and differ by a factor of ten in precision, because precision is set by the answer count, not the prompt count.

Peec AI's Starter plan publishes 50 prompts, 3 models and 4,500 AI answers a month at $95 (About Martech, 23 November 2026). Those numbers reconcile exactly: 50 × 3 × 30 = 4,500. The plan's allowance is its daily grid and not a rupee more. Switch on a fourth model — sold as an add-on — and you are sampling beyond the cap.

Scrunch's Core plan publishes 125 prompts across 4 LLMs with 5,000 responses a month at $250 (same source). The daily grid for that is 125 × 4 × 30 = 15,000 answers. Core samples a third of the grid it advertises, which means the 125 prompts are really about 41 prompts a day.

Otterly.AI's Lite tier is $29 for 2,000 credits, which works out at roughly 20 prompts on three of seven engines (same source). Twenty prompts on three engines daily is 1,800 answers, giving a ±2.19 point interval at a 34% rate. Lite cannot buy extra credits to sharpen it.

None of this is misconduct. It is arithmetic that the pricing page does not do for you, and the dashboard does not either.

## The other half of the problem: Google's bands are 20 points wide

Google's own data has the opposite limitation. It covers every query you have, free, first-party — and it resolves almost nothing.

Search Console's generative AI performance report has been live worldwide since 31 August 2026 (Google Search Central, 3 June 2026). The 1 December 2026 update added clicks and CTR, and it added impression share per query group. But that impression share is displayed as a five-segment range — 0–20%, 20–40%, 40–60%, 60–80%, 80–100% — and only for query groups above 100 impressions (Google Search Central, 1 December 2026).

That is a 20-point instrument. A brand that moves from 4.5% to 7.3% of AI answers — a 62% relative gain — stays inside the 0–20% band. Google's report shows nothing changed. Search Console also excludes the Gemini app and other non-Search Google products (Search Console Help, accessed 15 December 2026), so the biggest Google surface of all is not in the number.

## What to do with this

Two numbers, two resolutions, and neither is wrong. Use them for different jobs.

**Use Search Console for direction and clicks.** It is free, it is first-party, and it covers queries you never thought to track. Read it for whether AI surfaces are growing at all, and read the click count, which is a real event rather than a sampled one.

**Use a panel for magnitude, and ask for the answer count first.** Before you compare two plans, divide the published monthly answer cap by (prompts × engines × 30). If the answer is below 1, the plan is quietly selling you fewer prompts than the headline. Then take your expected rate and compute the interval. If the interval is wider than the change you are trying to detect, you are buying a dashboard, not a measurement.

**Treat first-party AI click data as a separate instrument.** OpenAI's ChatGPT Business Hub, in beta since 10 November 2026, reports how often ChatGPT links to your site and how often people click (PR Newswire, 10 December 2026). In Writesonic's own worked example, 38,194 ChatGPT mentions produced 933 clicks over 28 days — a 2.44% click-through (Writesonic, 10 December 2026, vendor figure). It is the best click data available for one engine and a poor visibility instrument for the rest.

## The page that does the arithmetic

This build is a calculator, not an article. Load any of the five published plans, or type your own prompts, engines, cadence, answer cap and citation rate. It prints the interval, the smallest detectable lift, the share of the advertised grid you are actually sampling, and how many times finer your panel is than Google's 20-point band — then shows every substitution it made.

A citation rate without an answer count is a rumour with a decimal point. Ask for the count.

**Run the free 10-point AI-visibility check on your own domain →**

---

## FAQ

**Is a ±1.38 point margin of error actually good?**
It depends on what you are trying to detect. At 4,500 answers, a monthly move of 2.8 points or more is real at 80% power; anything smaller is indistinguishable from sampling noise. For a brand at 34%, that is roughly the difference between being cited in one answer in three and one in 2.7.

**Why does the answer count matter more than the prompt count?**
Because the standard error is computed on answers. Fifty prompts asked once is 50 observations. Fifty prompts on three engines daily for a month is 4,500. Two plans advertising the same 50 prompts can differ tenfold in precision depending on cadence and engines, which is why the response cap in the small print is the first number to read.

**Can I use Search Console instead and skip the subscription?**
For Google surfaces, yes, and it is free and first-party. The limit is resolution: impression share arrives in 20-point bands, so it will confirm you are visible and will not confirm that a fix worked. Use it for direction and clicks, and use a panel for magnitude.

**Does ChatGPT Business Hub replace a panel?**
No. It is first-party and free with a claimed business, but it counts links and clicks from one engine only, and it shows neither the prompts nor the competitors behind them.

**Why is the interval wider in real life than this page says?**
Because answers are not independent trials. Prompts inside a set overlap, and the same prompt asked twice in a day usually returns the same answer, so the effective sample is smaller than the raw count. Treat the published figure as the floor of your uncertainty, and cluster the standard error by prompt if you need a number you can defend.

---

### Sources

1. Google Search Central, "Deeper insights into your Search generative AI and property group performance in Search Console", 1 December 2026. https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
2. Google Search Console Help, "Generative AI performance report (Search)", accessed 15 December 2026. https://support.google.com/webmasters/answer/16984139
3. Google Search Central, "Introducing Search Generative AI performance reports in Search Console", 3 June 2026; worldwide rollout completed 31 August 2026. https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
4. Search Engine Land, "Google Search Console adds AI click data, query groups, impression share & more", 1 December 2026. https://searchengineland.com/google-search-console-adds-ai-click-data-query-groups-impression-share-more-503204
5. About Martech, "AI Visibility Tool Pricing 2026: 10 Trackers Compared", published 23 November 2026, vendor prices read 12 November 2026. https://aboutmartech.com/blog/ai-visibility-tool-pricing/
6. Writesonic, "Introducing AI Search Console", 10 December 2026. https://writesonic.com/blog/introducing-ai-search-console
7. PR Newswire, "As ChatGPT Opens Its Numbers to Brands, Writesonic Unifies Them in AI Search Console", 10 December 2026. https://www.prnewswire.com/news-releases/as-chatgpt-opens-its-numbers-to-brands-writesonic-unifies-them-in-ai-search-console-302963617.html
8. hunted.space, "AI Search Console by Writesonic — Product Hunt launch overview", 10 December 2026. https://hunted.space/product/writesonic-2

*Prices are third-party compilations of vendor pricing pages read on 12 November 2026 and may have changed. No vendor was asked to confirm these figures. Corrections are welcome and will be dated.*
