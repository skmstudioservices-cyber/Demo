# What an AI answer takes off your click — and why the FTC settlement finally makes it measurable

*Publish-ready draft · skmtools · `/tools/ai-click-haircut/`*

---

On 16 December 2026, Google agreed to pay $1 billion and to let schools and parents use its search engine without AI Mode. Under the settlement with the US Federal Trade Commission, Google will let them switch to a web-search mode with no AI Overviews and no AI Mode, and parents can disable Gemini (Reuters, 16 Dec 2026). The FTC called it the largest penalty ever obtained under the Children's Online Privacy Protection Rule (CBS News, 17 Dec 2026). Google admitted no wrongdoing and called the deal voluntary (ABC News, 16 Dec 2026).

Read past the privacy headline and there is a second story, and it belongs to anyone who owns a website. Google's own post the same day is explicit: in the coming months K-12 administrators globally can choose a Search with no AI Overviews, AI Mode or Lens — only the Web, Images, Videos, News and Books tabs — and parents can do the same for a child's account through Family Link (Google, 16 Dec 2026).

That is the first time Google has confirmed, under a regulator's eye, that the AI layer above the links can be switched off per account.

It has never said the same for you: there is no publisher switch, no setting for a shop in Coimbatore, a clinic in Indore or a pincode site in Bihar. But the settlement settles an eighteen-month argument. The AI answer is not weather. It is a configuration, and a configuration can be measured.

## What the measurement actually says

Three studies, three methods, three numbers. None of them should be quoted alone.

Ahrefs took 300,000 keywords — 150,000 that trigger an AI Overview, 150,000 informational keywords that do not — and compared aggregated Search Console desktop click-through rates between December 2023 and December 2025. An AI Overview now correlates with a 58% lower click-through rate for the top-ranking page (Ahrefs, 4 Feb 2026); the same method a year earlier found 34.5% (Ahrefs, 17 Apr 2025).

Pew Research Center followed 900 US adults who shared their browsing: 68,879 Google searches in March 2025, 12,593 of which produced an AI summary. Users who saw a summary clicked a traditional result on 8% of visits; users who did not, on 15%. A link inside the summary was clicked on 1% of visits, and the session ended on 26% of visits with a summary against 16% without (Pew Research Center, 22 Jul 2025).

Amsive, across 700,000 client keywords, found an average CTR drop of 15.49%, worse where an AI Overview sat with a featured snippet (Search Engine Land, 21 Apr 2025).

Those numbers do not conflict: they count a click per keyword, per search visit, per impression. Blending them into one sentence — "AI Overviews cut clicks by X%" — is how most coverage of this story goes wrong.

## The figure that matters to you is in none of them

No study knows your position, your query mix or what one enquiry is worth. The useful shape is a haircut: if a fraction of your impressions carry an AI answer, and the effect at your position is known, the share of clicks that disappears is the two multiplied.

```
haircut = share of impressions with an AI answer × position effect
clicks lost = impressions × share × baseline CTR × position effect
```

At position 1, with every impression carrying an AI answer and a 7.6% baseline CTR — the December 2023 position-1 figure for informational keywords, before the rollout (Ahrefs, 4 Feb 2026) — a page earning 10,000 impressions a month loses 441 clicks, keeping 319 of the 760 it would have had. At 3% conversion and ₹5,000 an enquiry: 13.2 enquiries, ₹66,120 a month, ₹7,93,440 a year.

The recovery number is the one that should change a plan. To win those clicks back on click-through alone, the same page needs 13,810 impressions instead of 10,000 — 138% more — or a CTR of 18.1% instead of 7.6%. "Publish more pages" does not close a gap like that.

## The calculator

The AI click haircut (skmtools, free, no signup) does exactly this arithmetic and shows its working, line by line, under the result.

Six inputs, all editable: impressions, position, the share of impressions showing an AI answer, baseline CTR, click-to-enquiry rate, value per enquiry. Eight outputs, including clicks lost, rupees a year, the extra impressions needed and clicks lost per 1,000 impressions — the single weight to remember.

Two inputs carry study defaults, and the page says which: the 7.6% baseline and the position table. Three are placeholders to overwrite. No published figure exists for how much of Indian search shows an AI Overview, so the page prints none; it defaults that input to 100%, the worst case, and labels it an assumption.

The position ladder underneath is the part a journalist can quote: every rank from 1 to 10 with the published effect unchanged — −58.0% at 1, −50.8% at 2, −46.4% at 3, falling to −19.4% at 10 (Ahrefs, 4 Feb 2026). Your own row highlights and the click column recalculates.

## What to do with the number

Three moves, in order of cost.

First, replace the two defaults you can replace today: Search Console knows your impressions and your per-position CTR, and once they are in, the study figures stop mattering.

Second, measure the share honestly. Search Console began reporting AI Mode traffic on 4 December 2026; a spot check of your top twenty queries — does a summary appear, yes or no — beats any borrowed percentage.

Third, decide what the loss is worth defending. Sometimes it is a better snippet. For a local business it is usually a different surface: the map pack, the directory listing, the page that answers "open now, free, nearest" — queries a summary cannot satisfy, because the answer is a place, not a paragraph.

That is the honest read of the settlement. Schools got a switch. Publishers got proof that one exists.

---

## FAQ

**Does the FTC settlement help an Indian business?**
Not directly. The controls are for K-12 administrators and for parents on a child's account. What it establishes is that the AI layer is a per-account setting — which makes the traffic question measurable rather than mysterious.

**Is 58% the right figure to use?**
It is the right starting figure if you rank first for informational queries and your traffic is US-heavy, because that is the sample. If you rank fifth for "plumber near me" on a phone in Pune, change the position and enter your own CTR; the study numbers then stop mattering.

**What if only a fifth of my queries show an AI answer?**
Set the share to 20%. The haircut scales linearly: 20% × 58% = 11.6% of clicks, and the rupee loss falls to a fifth.

---

*Sources: Reuters, 16 Dec 2026 · Google blog, 16 Dec 2026 · ABC News, 16 Dec 2026 · CBS News, 17 Dec 2026 · Ahrefs, 4 Feb 2026 and 17 Apr 2025 · Pew Research Center, 22 Jul 2025 · Search Engine Land (Amsive), 21 Apr 2025. The FTC's allegations are the FTC's; Google denies wrongdoing and the settlement records no admission. Arithmetic only, not marketing advice.*
