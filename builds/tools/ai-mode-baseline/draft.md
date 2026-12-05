# Search Console now counts AI clicks. Here is the share of your traffic that came from an AI answer.

On 1 December 2026 Google added clicks and average click-through rate to the Generative AI performance report in Search Console. Until that morning the report only counted impressions: you could see how often your pages appeared inside AI Overviews and AI Mode, but not whether anyone arrived. From that morning, for sites worldwide, you can count both.

That single change makes one question answerable for the first time with first-party data rather than inference: **what share of my search traffic came from an AI answer, and what is an AI impression worth against a blue link?**

This page answers it from four numbers you can read off two screens in Search Console.

## What actually changed, and when

Three dates matter, and only one of them is the launch.

The report itself is older. Google's help page states the generative AI performance report was rolled out to all properties worldwide on 31 August 2026, with impressions only. (Source: Google Search Console Help, "Generative AI performance report (Search)", accessed 5 December 2026.)

The clicks arrived on 1 December 2026, announced the same day on the Google Search Central blog: "Starting today, we are adding clicks and average CTR to both reports." (Source: Google Search Central, "Deeper insights into your Search generative AI and property group performance in Search Console", 1 December 2026.) The same day, Google's product blog put numbers on the category: nearly a third of clicks from Search AI features go to a site the reader has not visited from Search in the past year, and among sites with daily impressions in those features, 50% see a higher CTR from them than from Search overall. (Source: blog.google, "New Google Search updates for audience and AI insights", 1 December 2026.)

The third date is the argument against treating any of this as settled. Search Engine Roundtable looked at more than ten sites with a combined 165 million impressions on 2 December 2026 and found AI click-through rates from 0.09% to 4.74% — a spread of roughly 53 times. (Source: Search Engine Roundtable, "Google AI Mode & AI Overview Click Through Rates Aren't All Bad", 2 December 2026.) There is no average to compare yourself against. There is only your own number, and whether it moves.

## The four numbers

You need two screens, one date range.

From **Performance → Search results**, filtered to web: total impressions and total clicks. From the **Generative AI performance report**, filtered to Search: impressions and clicks.

That is it. Four integers.

The trap is in how they relate. Google's help page says the Generative AI report "includes data from the Web search type in the Performance report". AI clicks are already inside your web clicks. AI impressions are already inside your web impressions. If you add the AI line to your web total you double-count, and every figure after that is wrong. You subtract.

## The arithmetic

AI click share is AI clicks over web clicks. Classic clicks are what remains. Classic impressions are what remains. The ratio is the only number that needs a judgement, and the judgement is arithmetic, not opinion.

With 100,000 web impressions, 2,400 web clicks, 40,000 AI impressions and 660 AI clicks:

- AI click share = 660 ÷ 2,400 × 100 = **27.50%**
- AI impression share = 40,000 ÷ 100,000 × 100 = **40.00%**
- AI CTR = 660 ÷ 40,000 × 100 = **1.65%**
- Classic clicks = 2,400 − 660 = **1,740**
- Classic impressions = 100,000 − 40,000 = **60,000**
- Classic CTR = 1,740 ÷ 60,000 × 100 = **2.90%**
- Ratio = 1.65 ÷ 2.90 = **0.57**
- Clicks at par = 40,000 × 0.0290 = **1,160**
- Shortfall = 1,160 − 660 = **500 clicks**

Read the ratio first. At 0.57, an impression inside an AI answer earned 57% of what a classic impression earned on that property. Read the shortfall second: the same 40,000 impressions would have produced 1,160 clicks at the classic rate, and produced 660. The gap is 500 clicks over the window.

No weight, no coefficient, no click-loss rate borrowed from a study. Every output is a ratio of the four numbers you pasted, each entering at 1.0, unscaled. If the arithmetic is wrong you can see where.

## Why this is a manual calculator and not a dashboard

Because the report has no API. The Generative AI performance report is not exposed through the Search Console API as of December 2026, which means the numbers have to be read from the UI or exported as CSV and pasted in. (Source: seoskill.dev, "Search Console Generative AI report: what it shows", updated 1 December 2026.)

That is a limit, not a complaint, and it explains why every "AI traffic dashboard" this month either wants a paid connection or quietly estimates. This page estimates nothing.

## What the report will not tell you

It will not split AI Overviews from AI Mode. It gives one combined line for Search. It will not tell you your position inside the AI answer. It will not give you the queries that triggered it, beyond topic-level impression bands in Insights. It counts Discover separately, in its own report that also gained clicks on 1 December 2026. All of this is on Google's help page, and all of it is why a single "AI visibility score" sold as a number should be read carefully.

## Frequently asked

**Why is my AI click share higher than my AI impression share?**
They measure different things. Impression share is how much of your visibility sits inside an AI answer; click share is how much of your traffic does. A property can be shown constantly and still take most clicks from blue links.

**The numbers do not add up to my Performance total.**
They should not. The AI figures are a subset of your web figures. Classic is the remainder after subtraction. Adding the two inflates both.

**Can I automate this with the API?**
Not as of December 2026. Read the UI or export CSV.

**Which date range?**
28 days, ending three days ago. The newest day is preliminary and moves as data settles.

**What is a good ratio?**
Google has published no benchmark. Treat your own ratio as the baseline and watch it move. Below 1.0, AI impressions convert worse than classic ones on your property; above 1.0, better.

**Does a high AI click share mean I am losing traffic?**
Not on its own. If total clicks are flat or rising while AI click share climbs, AI surfaces are adding clicks. The share only becomes a warning when total clicks fall and the classic pool shrinks faster than the AI pool grows.

**Why does an AI impression share look impossible, like 80%?**
Impressions are aggregated by property in the chart and by page in the table, so the two totals can differ. Google documents the discrepancy. Check both before trusting an extreme share.

---

Four numbers in, nine outputs out, nothing sent anywhere. If you would rather someone read those four numbers off your property and tell you what they mean, the visibility audit does it for twelve signals at once.
