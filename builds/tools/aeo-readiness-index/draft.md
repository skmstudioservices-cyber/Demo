# Will an AI answer name your shop — or the shop next door?

*Draft landing-page copy for skmtools · `/ai-citation-index/` · 21 December 2026 · every figure carries its source and date where it appears.*

---

## The trend, in one paragraph

Local searches returning a Google AI Overview went from 38% to 90% over 2026, across 35,280 searches, 49 business types and 24 US cities (Complete SEO, 15 December 2026). Meanwhile the assistants began answering the question that used to belong to a map: *who is the best dentist near me*. In the largest study of that — 13,516 Maps listings, 200 US markets, four assistants — **84.2% of listings were never named by any AI assistant** (FoundByName, *State of AI Local Search*, ed. 2, 1 December 2026). A separate run over 16,885 plumbing businesses in the Maps top 20 found **65.1% invisible across ChatGPT, Gemini, AI Overviews and AI Mode** (Local Falcon, via Contractor Magazine, 8 December 2026).

If your shop is one of those, nothing is broken — the page is there and the phone rings. It is simply not the thing an answer engine reaches for.

## Why the good shops get skipped

The studies are unusually specific about what separates the named from the unnamed, which is why this page can exist at all. Among 7,219 readable home pages, those stating **the trade, the city and a service** were 17 to 23 percentage points more likely to be named. A listing with a website was 8.7 points likelier than one without. Twice as many Google reviews, same city and trade, was worth 3.5 points. One star higher at the same review count was worth 8.0 points — an effect the researchers predicted would not exist, and the data rejected (all FoundByName, 1 December 2026).

Then the part nobody expected. Of 4,541 citations across 711 Gemini and Claude answers, **49.2% went to the business's own website** and **0.04% — two citations — to a Google Maps or Business Profile page** (Webvello, 9 December 2026). The profile does not do the citing. The page does, and only when the two agree.

The engines also disagree: of 4,685 businesses named in the plumbing study, 67.6% were named by only one tool and 3.6% by all four (Contractor Magazine, 8 December 2026), and Perplexity cites about 19.3 sites per answer against ChatGPT's 2.7 (Nimza, *Local AI Visibility Index*, December 2026 edition). One missing listing decides a ChatGPT answer; it barely moves a Perplexity one.

## What to do about it, in the order that pays

Twelve things decide whether an AI answer can name and cite a shop. This page scores all twelve, weights each by the evidence above rather than by habit, and ranks the fixes by points per hour so a shop with one free evening knows what to do first. The score is out of 100 and the formula is printed on the page:

`index = 100 × (Σ pass_i × w_i) ÷ 30`

Each check carries a weight between 1 and 4, summing to 30. A check that passes contributes its full weight; one that fails contributes nothing. The largest weight — 4 — goes to the check the studies measured most strongly: is the trade, the city and a service stated in the first 100 words? The crawler checks carry 3, because a blocked GPTBot or PerplexityBot turns every other check to zero. The star-rating check carries 3, because +8.0 points at equal review count surprised the people who measured it. `llms.txt` carries 1: 147 of the top 1,000 domains published a verified one on 16 December 2026, or 14.7% (incredible.one) — worth having, not yet worth much.

A worked example. A Delhi dental practice has GPTBot open, schema in place, the city in its H1, one dated statistic and ten-plus reviews; it blocks PerplexityBot, never says "dentist in Delhi" up front, publishes no price and no FAQ, has an inconsistent phone number and sits at 4.1 stars. It scores **12 of 30 weighted points — 40 out of 100**, which the page calls *Readable*: an engine can read the site and will mention the trade, not the business. Its fastest fix is a 20-minute robots.txt edit worth 10.0 points, or 30.0 points per hour; its biggest single fix is 45 minutes of page copy worth 13.33 points, or 17.78 points per hour.

## What the index is not

It is not a ranking and not a promise. AI answers are not reproducible — ask twice, get different businesses. A high score guarantees nothing: 84.2% of the largest sample were never named, many of them good shops.

It is also not an Indian dataset. Every study behind these weights ran in the United States, except one preprint on 4 Malaysian cities which found 90.5% of an answer engine's links pointing at Google Maps search URLs rather than business sites (Zenodo 10.5281/zenodo.24961118, 8 December 2026). What travels is the shape of the finding: a stated trade and city helps, a readable page helps, a matching identity helps. The percentages do not.

## The part that costs money

Twelve checks tell you what is missing, not what your three closest competitors have. The paid audit runs the same twelve against the shops you lose to, in your city, and reports which of them an assistant names today — with the date, the model version and the exact question on every line, because without those three the result is a rumour. You do not need it to use the index, which is free, ungated, and runs with the network off.

---

## FAQ

**Does a low score mean ChatGPT will never name my shop?**
No. It means the page you control is not giving an answer engine the three things it uses most: a readable page, a stated trade with a city and a service, and an identity that matches across sources. The studies are observational — they count what happened, they do not prove a cause. A high score guarantees nothing either: 84.2% of 13,516 listings were never named by any assistant (FoundByName, 1 December 2026).

**Is the weight of 4 for "trade, city and service in the first 100 words" too high?**
Because it is the largest measured coefficient in the set: pages stating all three were 17 to 23 percentage points more likely to be named (FoundByName, 1 December 2026, 7,219 home pages). Part of that gap comes from listings in another trade entirely, which the authors say plainly. We keep the weight and the caveat.

**Do these numbers apply to an Indian shop?**
Not the numbers. FoundByName ran 200 US markets, Local Falcon 100 US cities, Webvello 12 US metros, Nimza 563 cities; the one Asian preprint covered 4 Malaysian cities (8 December 2026). Treat the index as a ranking of inputs, not a forecast of your odds.

**Which single fix is fastest?**
In the default example, the 20-minute robots.txt change unblocking PerplexityBot: 3 weight, 10.0 points, 30.0 points per hour. The largest single gain is the 45-minute page-content fix: 4 weight, 13.33 points, 17.78 points per hour. First tonight, second this week.

**Does this page send my answers anywhere?**
No form, no fetch, no analytics, no external font. One file; open it offline and every number still computes. Nothing is stored; reloading resets it.

---

*SKM Studio, 21 December 2026. Staging prototype, not for indexing until promoted. No affiliation with OpenAI, Google, Anthropic or Perplexity.*
