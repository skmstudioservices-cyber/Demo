# Google will let schools switch AI Mode off. What does that return to your clicks?

*Draft for skmtools / SKM-Studio · 28 December 2026 · ~1,100 words*

---

On 16 December 2026 Google agreed to pay the US Federal Trade Commission $1 billion and to let K-12 school administrators and parents choose a version of Google Search with no AI Overviews, no AI Mode and no Lens. The version they get keeps the Web, Images, Videos, News and Books tabs. Google's own education blog, written by Chris Phillips, VP and General Manager for Education, says school administrators can make the change in their admin settings and that it arrives "in the coming months" (Google, 16 December 2026).

It is the first time any group has been handed a switch that turns AI answers off at source.

Read it carefully, though, because the switch is narrower than the headline. The two groups named are K-12 school administrators, globally, and parents using Family Link for their children's accounts (Google, 16 December 2026). A business does not get one. An ordinary adult account does not get one. If you run a shop, a clinic or a services firm in India, the opt-out is not for you — but it does change the arithmetic of the traffic you are already losing.

## Who can actually flip the switch

| Who | What they can switch off | Where | When |
|---|---|---|---|
| K-12 school administrators (globally) | AI Overviews, AI Mode, Lens — Search keeps Web, Images, Videos, News, Books | Admin settings | "In the coming months" |
| Parents, for their children's accounts | The same no-AI Search version | Family Link | "In the coming months" |
| Parents | Gemini — can be disabled for a child | Family Link | Settlement term |
| Schools, per student group | Which Search experience each group gets, e.g. by grade level | Admin settings | With the rollout |
| Schools | Gemini — off by default | Admin settings | Already announced |
| A business, or an ordinary adult account | Nothing. No switch is offered | — | — |

Sources: Google blog, 16 December 2026; Reuters, 16 December 2026.

The background, stated as the FTC put it: the agency's complaint, filed on 16 December 2026 in federal court in California, alleged that Google had "deceptively and unfairly" integrated AI features into Search for children without giving parents a way to turn them off (Associated Press, 16 December 2026). Google admitted no wrongdoing and described the deal as a voluntary settlement (Los Angeles Times, 16 December 2026). The FTC called it the largest penalty obtained under the child internet privacy rule (NBC News, 16 December 2026). The change that matters for a website owner is the product one, not the complaint.

## What the opt-out is worth to a site: the arithmetic

This is the part nobody has published a number for, so here is one, with the working shown.

A preregistered field experiment with 1,100 participants found that when searches were forced into AI Mode, click-through to external sites fell 18.8 percentage points — 95% CI 22.2 to 15.3 points, p < 0.001. When AI Overviews were hidden, click-through rose 8.8 points — 95% CI 2.3 to 15.3 points, p = 0.008 (arXiv 2608.18352, 18 August 2026). The same paper reports that 36% of searches triggered an AI Overview during its baseline period, and that participants averaged 9.2 searches and 4.1 clicks a day.

That last pair converts the headline: 4.1 clicks per 9.2 searches is 44.6 clicks per 100 searches, so an 18.8-point drop is about 42% of the clicks. (That conversion is our arithmetic on the paper's averages, not a figure the authors report.)

Now put it on a real site. Take a shop with 2,000 Google organic clicks a month, the default in the calculator we have built:

- **Exposed clicks** — 2,000 × 0.36 = **720** clicks on searches that show an AI answer.
- **Lost to the AI answer** — 720 × 0.42 = **302** clicks a month, 15.12% of the site's Google clicks.
- **Returned by the opt-out** — 302.4 × 0.02 = **6** clicks a month, at a 2% opt-out pool.
- **Still lost** — 302.4 × 0.98 = **296** clicks a month.

At ₹5 a click that is ₹30 a month returned against ₹1,482 a month still lost.

The opt-out is a real switch and it is not a fix. Its pool is schools and Family Link children's accounts, not customers. To get back half of the 302 lost clicks, half of your Google searchers would have to be sitting inside an opt-out pool. India has 14.67 lakh schools and 24.72 crore students (UDISE+ 2025–26, reported by ETEducation, 26 December 2026), and the opt-out is global — so Indian schools are in scope. A school's pupils are still not a shop's buyers.

The bigger number on this page is the 302. That is the click loss an AI answer already causes, and the opt-out does not touch it. It sits on top of a decline that is not new: Chartbeat's data, reported by Axios on 17 March 2026, found search referral traffic down 60% over two years for small publishers (47% for medium, 22% for large), with page views from Google Search down 34% between December 2024 and December 2025, and chatbot referrals growing fast but still under 1% of publisher referrals.

## Run it on your own click count

We built a calculator for this. It takes five inputs — your monthly Google organic clicks, the share of your searches showing an AI answer, the share of clicks an AI answer takes, the share of your audience inside an opt-out pool, and the value of one click — and prints the exposed clicks, the lost clicks, the clicks returned, the clicks still lost, and the rupees on both sides. It prints the substituted arithmetic line under every answer, and it runs 22 self-checks on load. Nothing leaves your browser.

The two defaults are sourced, not invented: 36% of searches showing an AI answer, from arXiv 2608.18352's baseline, and a 42% click drop, from the same paper's 18.8-point effect against its 44.6% baseline. The one input nobody can supply for you is the opt-out pool share — that is your estimate, and the calculator says so.

**Run the AI Mode opt-out click calculator →**

If the number that comes back is the 302 rather than the 6, the next step is the AI-visibility audit: which of your pages an AI answer is citing, which ones it is skipping, and what that is worth a month.

## FAQ

**Who can turn AI Overviews and AI Mode off in Google Search?**
K-12 school administrators globally, through their admin settings, and parents, for their children's accounts through Family Link (Google blog, 16 December 2026).

**Can a business turn AI Mode off for its own site's visitors?**
No. The announcement names two groups only — K-12 school administrators and Family Link parents.

**How much did Google pay, and for what?**
$1 billion, to settle FTC claims under the Children's Online Privacy Protection Act (Reuters, 16 December 2026). Google admitted no wrongdoing (Los Angeles Times, 16 December 2026).

**How many clicks does an AI answer actually take?**
Click-through to external sites fell 18.8 percentage points in AI Mode and rose 8.8 points when AI Overviews were hidden (arXiv 2608.18352, 18 August 2026).

**Is the opt-out live today?**
Not yet. Google says "in the coming months" and has published no date.

**Does the calculator use my Search Console data?**
No. Everything runs in your browser from the numbers you type.

---

### Sources

1. Google, "Providing schools and parents controls for AI products", Chris Phillips, 16 December 2026 — https://blog.google/products-and-platforms/products/education/ai-products-controls/
2. Reuters, "Google to pay $1 billion, let schools opt out of AI mode in FTC settlement", 16 December 2026 — https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/
3. Associated Press, 16 December 2026 — https://apnews.com/article/google-artificial-intelligence-education-students-39f1e77e7fe235b8b00e10af06ef8b27
4. NBC News, 16 December 2026 — https://www.nbcnews.com/tech/tech-news/google-ai-search-student-devices-schools-can-disable-features-1b-ftc-s-rcna614970
5. Los Angeles Times, 16 December 2026 — https://www.latimes.com/california/story/2026-12-16/google-ai-search-ftc-settlement
6. Wang, Gleason, Bart, Wilson, Metaxa, arXiv 2608.18352, 18 August 2026 — https://arxiv.org/abs/2608.18352
7. Axios (Chartbeat data), 17 March 2026 — https://www.axios.com/2026/03/17/chartbeat-search-traffic-ai-chatbots
8. ETEducation (UDISE+ 2025–26), 26 December 2026 — https://education.economictimes.indiatimes.com/news/school-education/one-lakh-single-teacher-schools-ai-enabled-classrooms-indias-contrasting-education-realities-in-2026/137040136
