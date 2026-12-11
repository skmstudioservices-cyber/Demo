# On 1 December, Google put AI clicks in your Search Console. Here is how to read them.

*Publish-ready draft for skmtools → /ai-click-gap/.*

---

If you own a website and opened Search Console this week, the numbers looked the same as they always did. They are not. Google added a layer to that screen on 1 December 2026, and it is the first honest accounting of what AI answers take from you.

From this week, Search Console reports **clicks and click-through rate from Google's AI features** — AI Overviews and AI Mode — alongside impressions, worldwide. It also adds Query Groups, which show the topics your site appeared for inside an AI answer. Google's stated reason for the global push is a 3 December deadline set by the UK's Competition and Markets Authority.

That data is useful and, alone, almost meaningless: knowing 4% of your clicks came from AI features says nothing about what you lost. You need a baseline, and Google will not give you one.

## The number nobody publishes

Two pieces of published research get you most of the way there.

In a randomised controlled trial, Saharsh Agarwal and Ananya Sen gave US desktop Chrome users an extension that either hid AI Overviews or left Google as normal, then watched two weeks of real searches in January and February 2026. On searches that would have shown an Overview, the group that saw them averaged **0.37 clicks to an outside website per search, against 0.62 for the group that did not.** That is a 39.8% reduction, and it is the strongest evidence available: an experiment, not a correlation.

Pew Research Center found a similar shape another way. People clicked a regular result on **8% of searches that showed an AI summary, against 15% that did not**, and clicked a link inside the summary 1% of the time.

Apply the 39.8% to your own numbers. If 45% of the searches you appear in return an AI answer, the arithmetic is:

- factor = 0.45 × 0.398 = **0.1791**
- clicks without AI answers = your clicks ÷ (1 − 0.1791)
- clicks lost = that figure − your clicks

A site with 120,000 impressions and 2,400 clicks in 28 days — a 2.00% CTR — would have had **2,924 clicks** with no AI answer in front of the result. It lost **524 of them, 17.9%**. At ₹18 a click that is **₹9,425 a month and ₹1,13,102 a year.**

The calculator at `/ai-click-gap/` runs exactly this, on your numbers, in your browser. Nothing is sent anywhere.

## Why your own AI-answer share is the one number you must find

Every other input is in Search Console; the share is not, and Google does not publish it per site.

Find yours in twenty minutes. Take your top twenty queries by impressions and search each in a logged-out browser, in the country and language you rank in. Count how many return an AI Overview or an AI Mode answer. That count over twenty is your share; run it monthly.

It matters more for some sites than others. The trial was significant on **informational** searches; its local and transactional samples were too small to settle anything. If your traffic comes from "toilet near me", the 39.8% is an upper bound — the AI answer still has to beat a map pack, which is harder to summarise than a paragraph.

## What the new Search Console column actually tells you

Read it in this order. **The ratio:** clicks from AI features ÷ impressions in AI features is your AI-feature CTR; compare it with your site-wide CTR. **The new visitors:** Google says nearly a third of AI-feature clicks go to a site the user has not visited in the past year, so the answer also sends strangers. **The Query Groups:** if a group you rank well for organically never appears, you are not in the AI answer for your own topic — an eligibility problem, not a click-through one. That is what `/ai-visibility-check/` measures.

## The four caveats that stop this becoming a false claim

**It is not a Google figure.** The constant comes from an academic working paper and a Pew study. Google disputes the scale of the loss and says total Search clicks have been relatively stable year on year. Both can be true: the total holds while the clicks that remain are worth less.

**Some clicks come back.** Someone who reads a summary and then searches your brand arrives as a direct visit, which Search Console never attributes to the query that started it. This measures clicks that moved, not clicks that died.

**It is a 28-day snapshot.** Seasonality is real, especially on a near-me site where a cold snap or a festival moves the curve. Compare the same 28 days last year before believing the trend.

**A high percentage is not a reason to panic.** A 15% loss on 300 clicks is 45 clicks. The figure that should change your behaviour is the money one — and only if the click was worth something.

## What to do with the answer

**Fix eligibility before you fix click-through.** If your page cannot be quoted — JavaScript-only copy, no plain-text answer, no structured data — the click was never yours to lose. One day's work, and it compounds.

**Move the money off the click.** If 18% of your clicks became leads, the lead form now does 18% less work for the same traffic. A phone number, a WhatsApp link, a saved address and a map pin survive an AI answer; a page that earns only on the click does not.

**Measure quarterly, not weekly.** This is a structural shift, not an event. Four quarters, one direction.

Search Console's new column is the first time Google has admitted in a product that AI answers cost you something. The calculator puts a rupee figure on it.

## Questions people ask before they trust the number

**Where does the 39.8% come from?** A randomised controlled trial by Saharsh Agarwal and Ananya Sen, working paper, April 2026: US desktop Chrome users randomised to see or not see AI Overviews, 0.37 clicks per search against 0.62. An experiment, not a correlation.

**Can I use this outside the US?** The constant is from a US sample: a shape, not a law. Your own AI-answer share is measured in your own market and carries most of the error either way.

**Does Search Console already tell me this?** It tells you what came from AI features. It does not tell you what you would have had without them. That gap is the entire page.

**What is a click worth if I run AdSense?** Revenue per click, from the AdSense dashboard. If you sell a service, use cost per lead × conversion rate. If you sell nothing, the click is worth zero and the honest answer is that you lost traffic, not money.

**Is Google's position different?** Yes. Google says total Search clicks have been relatively stable year on year and disputes the scale of the loss. Both can hold: the total is stable while the clicks that remain convert worse.

---

**Sources**
- TechCrunch, "Google expands its tools for publishers as search traffic dries up", 1 December 2026 — https://techcrunch.com/2026/12/01/google-expands-its-tools-for-publishers-as-search-traffic-dries-up/
- Digiday, "Google expands AI search click data to publishers globally", 1 December 2026 — https://digiday.com/media/google-expands-ai-search-click-data-to-publishers-globally/
- Saharsh Agarwal and Ananya Sen, randomised controlled trial on AI Overviews, working paper, April 2026 (39.8% click reduction; 0.37 against 0.62 clicks per search)
- Pew Research Center, click behaviour on searches with and without an AI summary, 2025 (8% against 15%)
- DataForSEO keyword tracking, November 2026 (Overviews on more than half of tracked US keywords)
