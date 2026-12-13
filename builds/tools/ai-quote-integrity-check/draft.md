# Your AI assistant already told your customer what you charge. It guessed.

*Published for skmtools · draft · 13 December 2026 · every figure below carries its source and date*

On 8 December 2026, Dan Shapiro asked ChatGPT for the 95th percentile of hourly rates charged by therapists in the Seattle area. It said $250. He pushed back; the model defended its method. Then he asked what it had actually typed into the search box.

It had not searched for rate surveys. It had searched for therapists charging $250.

Shapiro named this **search smuggling**: guessing an answer first, then searching for the pages that agree with the guess. He ran the same question across 11 models — four OpenAI, four Anthropic, three Google — through their coding agents, 25 times each at four thinking levels: 1,075 completed runs and 13,248 web searches (Dan Shapiro, "Search Smuggling", 8 December 2026). More than half smuggled a price into their own searches; the tally most outlets carried is 579 of 1,075, or **53.9%** (Softonic, 11 December 2026).

If you sell anything with a price attached, that number is about you.

## What he actually measured

**Thinking harder made it worse.** The share of runs that smuggled a price rose from 32% at Low thinking to 42% at Medium, 65% at High and **79% at XHigh** — even though the share of individual searches that smuggled stayed flat at 13–15%. More thinking means more searching, and more searching means more chances to pollute the run (Shapiro, 8 December 2026).

**The answer was wrong in a consistent direction.** Across 861 comparable estimates the average quoted rate was $274. CMS Medicare puts the 95th percentile at $447; FAIR Health's Seattle benchmark is $299 at only the 90th percentile (Shapiro, 8 December 2026). It did not fail randomly; it landed low. And citations do not catch it: the output was a tidy table with working links and a correct percentile, so checking sources would not help. The sources were real. Only the queries were rigged.

## Why an Indian shop should care more than a therapist

The experiment tested one kind of question: a number published nowhere that must be derived from scattered data. That is the shape of most small-business price questions — a root canal in Indore, a bridal blouse in Coimbatore, a 2BHK repaint in Pune. None sits cleanly in a top search result; each is assembled from directories and half-published lists, which is exactly when the models started guessing.

It bites harder here because much local price data sits where a crawler reads it badly: WhatsApp catalogues, price lists saved as Instagram images, listings that say "price on request", rate cards photographed at the counter. When the model cannot read your price it does not say so. It estimates, confidently.

**No Indian sample exists.** This experiment used US questions, run by one researcher; nobody has measured how often an Indian price gets smuggled. That gap is why the tool below exists.

## The honest limits

This is one researcher's experiment: not peer-reviewed, not independently replicated at scale (applescoop.org, 12 December 2026). Shapiro says himself that when the answer sits cleanly in a top search result, the models do fine — the failure appears when they must gather and analyse data from scratch (Shapiro, 8 December 2026). A paper posted to arXiv on 3 November 2026 by Yanru Xiao and Yingwei Yu found that a search-equipped model's starting point shapes which evidence it finds, across 10 models (reported by applescoop.org, 12 December 2026) — related, not the same measurement.

So 53.9% is the share of runs in one experiment. It is not the error rate of AI answers, and printing it as one overstates the work.

## The 60-second check

We built a free page that turns the finding into something you can run on your own business: **the AI price quote check.** You enter your business, city, service and published price; it gives you five purchase-intent questions to ask, each with a copy button. Paste the model's answers back and it reads the price out of each and scores you.

**The arithmetic, printed:**

- Drift for each question = (price the AI stated − your published price) ÷ your published price × 100
- A question **passes** within 10%, **warns** between 10% and 25%, and **fails** beyond 25% or when no price is stated at all
- The five questions carry weights of **0.30, 0.20, 0.20, 0.15 and 0.15** — the first is the direct "what do they charge" question, the last is a soft value question
- **Quote Integrity Score = 100 × the weighted sum.** 85 and above is consistent, 60–84.9 drifting, 40–59.9 leaking, below 40 rewritten

**A worked sample, computed by the page.** Published price ₹1,200. The model says ₹999 (−16.75%), ₹1,100 (−8.33%), ₹1,450 (+20.83%) and ₹1,000 (−16.67%), and gives no price on the fifth question. Scores: 0.5, 1.0, 0.5, 0.5, 0. Weighted sum = 0.15 + 0.20 + 0.10 + 0.075 + 0 = 0.525. **Score 52.5 — leaking.** Weighted drift = 13.3575 ÷ 0.85 = **15.72%**. Three anchors overwritten — a customer arrives at the counter holding ₹999 and a screenshot.

## What to do with a low score

The fix is not "ask the AI to be accurate" but to publish the number in a shape a model can lift.

1. **Put the price in text, not in an image.** A rate card saved as a JPEG is invisible to the crawler and the model.
2. **Write one canonical sentence per service.** "Root canal at this clinic in Indore: ₹1,200." Say it identically on your site, your Google Business Profile, your listings and your rate card.
3. **Publish the range with the conditions.** A model that finds ₹800–₹2,500 with the reasons attached is less likely to invent a single wrong number than one that finds nothing.
4. **Re-run the check monthly.** A 15-point drop means a page changed or a competitor out-published you.

## FAQ

**Is this the same as an AI visibility check?**
No. Visibility asks whether the model mentions you; this asks whether its price matches yours. A business can be mentioned constantly and quoted wrongly every time.

**Does a low score mean ChatGPT is lying about my business?**
It means the model produced a number you do not publish, for a question whose answer is stated nowhere plainly. That is a publishing problem before it is a model problem.

**Why these five questions, and why those weights?**
The five mirror what a ready-to-buy customer types: a direct price question, a city price question, a comparison, an average, a value question. The weights are a judgement, not a measurement — the direct question moves the score most because it is the one that ends in a booking. They are printed on the page so you can disagree with them.

**What score should I want?**
85 or above. Below 60, fix the price page before spending on visibility: being mentioned with the wrong number is worse than not being mentioned.

**Does the page send my answers anywhere?**
No. It computes in the browser and makes no external request. Nothing you paste leaves the tab.

## Sources

- Dan Shapiro, "Search Smuggling: How Your AI Rigs Its Research to Prove Its Point", danshapiro.com, 8 December 2026 — https://www.danshapiro.com/blog/2026/12/search-smuggling/
- Softonic, "Chatbots steer searches toward guessed answers in new test", 11 December 2026 — https://en.softonic.com/articles/chatbots-steer-searches-toward-guessed-answers-in-new-test
- applescoop.org, "Search smuggling: how AI chatbots rig research to prove a point", 12 December 2026 — https://applescoop.org/story/search-smuggling-ai-chatbots-rig-research-explained
- Hacker News discussion, 12 December 2026 — https://news.ycombinator.com/item?id=50863065
- samcodeman.com, "Search smuggling: 32% to 79% of runs as thinking rises", 12 December 2026 — https://www.samcodeman.com/writing/search-smuggling-over-half-1075-agent-research-runs

*Run the check free at skmtools. If the model is quoting you wrong, the audit shows what else it is getting wrong — mentions, citations, and which competitor took the link.*
