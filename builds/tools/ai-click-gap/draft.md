# On 1 December, Google put AI clicks in your Search Console. Here is how to read them.

*Publish-ready draft for skmtools → /ai-click-gap/. 1,050 words.*

---

If you own a website and you opened Search Console on Tuesday, the numbers probably looked the same as they always did. They are not. Google added a new layer to that screen on 1 December 2026, and it is the first honest accounting of what AI answers have been taking from you.

From this week, Search Console reports **clicks and click-through rate from Google's AI features** — AI Overviews and AI Mode — alongside impressions, for publishers worldwide. It also adds Query Groups, which show the broader topics your site appeared for inside an AI answer, and your share of impressions within them. Google's stated reason for the global push is a 3 December deadline set by the UK's Competition and Markets Authority.

That data is useful. It is also, on its own, almost meaningless. Knowing that 4% of your clicks came from AI features tells you nothing about what you lost. To answer that you need a baseline, and Google is not going to give you one.

## The number nobody publishes

Two pieces of published research get you most of the way there.

In a randomised controlled trial, Saharsh Agarwal and Ananya Sen gave US desktop Chrome users an extension that either hid AI Overviews or left Google as normal, then watched two weeks of real searches in January and February 2026. On searches that would have shown an Overview, the group that saw them averaged **0.37 clicks to an outside website per search, against 0.62 for the group that did not.** That is a 39.8% reduction, and it is the strongest kind of evidence available: an experiment, not a correlation.

Pew Research Center found a similar shape a different way. People clicked a regular result on **8% of searches that showed an AI summary, against 15% that did not**, and clicked a link inside the summary only 1% of the time.

Take the 39.8% figure and apply it to your own numbers. If 45% of the searches you appear in now return an AI answer, the arithmetic is:

- factor = 0.45 × 0.398 = **0.1791**
- clicks without AI answers = your clicks ÷ (1 − 0.1791)
- clicks lost = that figure − your clicks

A site with 120,000 impressions and 2,400 clicks in 28 days — a 2.00% CTR — would have had **2,924 clicks** if no AI answer stood in front of the result. It lost **524 of them, 17.9%**. At ₹18 a click, that is **₹9,425 a month and ₹1,13,102 a year.**

The calculator at `/ai-click-gap/` runs exactly this, on your numbers, in your browser. Nothing is sent anywhere.

## Why your own AI-answer share is the one number you must find

Every other input is in Search Console. The share is not, and Google does not publish it per site. Any tool that hands you a blanket "AI answers now appear on 60% of searches" figure is quoting a US keyword sample, not your traffic.

Find yours in twenty minutes. Take your top twenty queries by impressions. Search each one in the same country and language you rank in, in a logged-out browser. Count how many return an AI Overview or an AI Mode answer above or beside the organic results. That count, over twenty, is your share. Run it monthly; it moves.

This matters more for some sites than others. The Agarwal and Sen trial was statistically significant on **informational** searches. Its local and transactional samples were too small to settle anything. If your traffic comes from people typing "toilet near me" or "CNG pump near me", the 39.8% is an upper bound, not a forecast — the AI answer still has to beat a map pack, and a map pack is harder to summarise than a paragraph.

## What the new Search Console column actually tells you

Read it in this order.

**First, the ratio.** Clicks from AI features divided by impressions in AI features is your AI-feature CTR. Compare it with your site-wide CTR. Google says that among sites getting daily impressions in AI features, half see a higher CTR from those features than from search overall — a claim worth testing on your own data rather than believing.

**Second, the new visitors.** Google says nearly a third of clicks in AI search features go to a site the user has not visited in the past year. If that holds for you, the AI answer is not purely a thief; it is also a discovery surface that sends strangers.

**Third, the Query Groups.** These show what Google thinks your site is about when it cites you. If a group you rank well for organically never appears, you are not in the AI answer for your own topic, and the problem is eligibility, not click-through. That is a different fix, and it is what `/ai-visibility-check/` measures.

## The four caveats that stop this becoming a false claim

**It is not a Google figure.** The constant comes from an academic working paper and a Pew study. Google disputes the scale of the loss and says total clicks from Search have been relatively stable year on year. Both can be true: the total holds while the clicks that remain are worth less.

**Some clicks come back.** A person who reads an AI summary and then searches your brand name by name arrives as a direct visit, which Search Console will never attribute to the query that started it. The calculator measures clicks that moved, not clicks that died.

**It is a 28-day snapshot.** Seasonality is real, especially on a near-me site where a cold snap or a festival moves the whole curve. Run it against the same 28 days last year before you believe the trend.

**A high number is not a reason to panic.** A 15% loss on 300 clicks is 45 clicks. The figure that should change your behaviour is the money one, and only if the click was worth something to begin with.

## What to do with the answer

Three things, in order of return.

**Fix eligibility before you fix click-through.** If your page cannot be quoted — JavaScript-only copy, no plain-text answer, no structured data — the click was never yours to lose. That is a one-day job and it compounds.

**Move the money off the click.** If 18% of your clicks were going to become leads, the lead form is now doing 18% less work for the same traffic. A phone number, a WhatsApp link, a saved address and a map pin all survive an AI answer; a page that only earns on the click does not.

**Measure quarterly, not weekly.** This is a structural shift, not an event. The number that matters is the direction over four quarters.

Search Console's new column is the first time Google has admitted, in a product, that AI answers have a cost. The calculator is how you put a rupee figure on it.

---

**Sources**
- TechCrunch, "Google expands its tools for publishers as search traffic dries up", 1 December 2026 — https://techcrunch.com/2026/12/01/google-expands-its-tools-for-publishers-as-search-traffic-dries-up/
- Digiday, "Google expands AI search click data to publishers globally", 1 December 2026 — https://digiday.com/media/google-expands-ai-search-click-data-to-publishers-globally/
- Saharsh Agarwal and Ananya Sen, randomised controlled trial on AI Overviews, working paper, April 2026 (39.8% click reduction; 0.37 against 0.62 clicks per search)
- Pew Research Center, click behaviour on searches with and without an AI summary, 2025 (8% against 15%)
- DataForSEO keyword tracking, November 2026 (Overviews on more than half of tracked US keywords)
