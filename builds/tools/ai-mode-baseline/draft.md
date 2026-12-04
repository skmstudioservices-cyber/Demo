# Search Console now separates AI Mode from web search. Here is your AI click share.

On 4 December 2026 Google began rolling out dedicated Search Console reporting for AI
Mode and AI Overviews — the first time AI-answer traffic can be separated from classic
blue-link traffic in a first-party tool. [Source: Google Search Console AI Insights,
Product Hunt launch, 4 December 2026.]

That matters because every AI-visibility audit until this week was inference: you asked a
model about your brand and read the answer. Now you can count.

## What the four numbers are

Search Console reports, per property and per query:

- **All impressions** — everything the property appeared in.
- **AI Mode impressions and clicks** — the conversational, follow-up-capable search surface.
- **AI Overviews impressions and clicks** — the summarised answer above classic results.
- **Classic web clicks** — the ordinary result.

Classic impressions are what is left: all impressions minus the two AI lines.

## The arithmetic, in full

$$
\text{AI click share} = \frac{\text{AI Mode clicks} + \text{AI Overviews clicks}}{\text{all clicks}} \times 100
$$

$$
\text{Classic CTR} = \frac{\text{classic clicks}}{\text{all impressions} - \text{AI Mode impressions} - \text{AI Overviews impressions}} \times 100
$$

$$
\text{AI CTR} = \frac{\text{AI Mode clicks} + \text{AI Overviews clicks}}{\text{AI Mode impressions} + \text{AI Overviews impressions}} \times 100
$$

$$
\text{CTR ratio} = \frac{\text{AI CTR}}{\text{Classic CTR}}
$$

## A worked example

Take a sample property with 100,000 impressions in the month.

- Classic clicks: 2,400
- AI Mode: 18,000 impressions, 396 clicks
- AI Overviews: 22,000 impressions, 264 clicks

Then:

- All clicks = 2,400 + 396 + 264 = **3,060**
- AI click share = 660 ÷ 3,060 × 100 = **21.6%**
- Classic impressions = 100,000 − 18,000 − 22,000 = **60,000**
- Classic CTR = 2,400 ÷ 60,000 × 100 = **4.00%**
- AI Mode CTR = 396 ÷ 18,000 × 100 = **2.20%**
- AI Overviews CTR = 264 ÷ 22,000 × 100 = **1.20%**
- Blended AI CTR = 660 ÷ 40,000 × 100 = **1.65%**
- CTR ratio = 1.65 ÷ 4.00 = **0.41**

Read that last number plainly: on this property, an AI-surface impression is worth about
41% of a classic impression. One in five clicks now arrives inside an answer.

## Why a near-me site should care more than a blog

A local query is the one shape AI Mode answers confidently — it has the map, the hours and
the phone number. If your page's job is "nearest X to me", an AI answer can satisfy the
query without a click. The near-me network's own Search Console window (1 November – 2
December 2026) shows restareanearme at 1,502 impressions and 22 clicks on "rest area near
me", a 1.46% CTR against a 0.39% network average — good, and still 98.5% of impressions
that never clicked.

## What to do with the number

1. Pull the four fields for your property. If AI Mode does not appear yet, the rollout has
   not reached you and the honest answer is "not yet measurable".
2. Compute AI click share. Above 15% means a fifth of your traffic is decided inside an
   answer.
3. Compare AI CTR against classic CTR. A ratio below 0.5 says your snippet is not the
   thing being quoted.
4. Fix the quotable facts first — hours, price, distance, a dated number — because those
   are what an answer lifts.

## FAQ

**Is AI Mode traffic included in my normal clicks?** As reported by Search Console, the
AI lines are separate. Whether they are additive is exactly what this page is for: compare
the four numbers against your pre-rollout baseline.

**Does this work for a small local site?** Yes, if the property has enough impressions for
the split to be non-zero. Below a few thousand impressions a month the percentages are noise.

**Why is classic impressions a subtraction and not a field?** Because Search Console
reports the AI lines as their own rows; the remainder is the classic surface.

**Can I see which queries went to AI Mode?** The report is at property level first. Query-
level AI splits are partial at launch.

**Is this a Google ranking factor?** No. It is a measurement, not a lever.

**What is a good AI click share?** There is no published benchmark. Google has not issued
one, and any figure you see quoted as an industry average should be treated as an estimate.

## The tool

The calculator below runs entirely in your browser. Nothing is sent anywhere. Change any
of the four inputs and every output recomputes.

*Sources: Google Search Console AI Insights launch (Product Hunt, 4 December 2026);
owner's Search Console export, 1 November – 2 December 2026; 30 November 2026 network audit.*
