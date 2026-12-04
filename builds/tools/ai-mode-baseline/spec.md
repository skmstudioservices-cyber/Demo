# Build spec — AI Click Share, the Search Console baseline board

**Concept.** Google Search Console now reports AI Mode and AI Overviews as separate
performance lines. skmtools already sells an AI-visibility audit that could only guess.
This page turns the guess into a measured number.

**Site served.** skmtools (cluster 4, free browser tools that print their own arithmetic).
**Type.** Portfolio asset. **Tier.** T0. **Window.** 10 days of news life, then a permanent tool.
**Money page.** `/audit/` enquiry form.

---

## 1. Page structure

| # | Block | What it does |
|---|---|---|
| 1 | H1 + standfirst | "Search Console now tells you what AI Mode took. Here is your share." |
| 2 | The calculator | Four inputs, six outputs. Runs in the browser, no signup, no send. |
| 3 | The formula panel | Every output written as an equation, so the number is checkable. |
| 4 | Worked example | The 84-site sample row, computed line by line. |
| 5 | "What the four fields mean" | Definitions of AI Mode impressions/clicks, AI Overviews, classic. |
| 6 | The baseline table | 12 sample properties, sortable, labelled as sample. |
| 7 | FAQ (6 questions) | Long-tail capture. |
| 8 | CTA | "Want the 84-site number for your domain? Run the audit." |

## 2. The data table

| Column | Source | Refresh |
|---|---|---|
| Property | owner's Search Console property list | static |
| Impressions (all) | GSC API, `searchAppearance` split | weekly |
| Classic web clicks | GSC API, web search type | weekly |
| AI Mode impressions / clicks | GSC AI Mode report line | weekly |
| AI Overviews impressions / clicks | GSC AI Overviews report line | weekly |
| AI click share % | computed | — |
| Classic CTR % | computed | — |
| AI CTR % | computed | — |

**Definitions used on the page.** Classic impressions = all impressions minus AI Mode
minus AI Overviews impressions. AI click share = (AI Mode clicks + AI Overviews clicks)
÷ (all clicks) × 100.

## 3. Copy blocks

- **Headline.** `AI Click Share Calculator | See what AI Mode took from your traffic`
- **Subhead.** Search Console now separates AI Mode and AI Overviews from classic web
  results. Paste four numbers and see the share of your clicks that arrived inside an AI answer.
- **The quotable line.** "On a 100,000-impression sample, AI surfaces produced 21.6% of
  clicks at 41% of the classic click-through rate."
- **CTA.** `Run the 84-site audit on your domain →`

## 4. SEO

- **Title.** `AI Click Share Calculator | What AI Mode Took From Your Traffic`
- **Meta.** `Search Console now reports AI Mode and AI Overviews separately. Enter four numbers to see your AI click share, classic CTR and the gap between them.`
- **Schema.** `WebApplication` + `FAQPage` + `BreadcrumbList`.
- **Internal links.** `/audit/`, `/ai-visibility-check/`, the ten-check rubric.

## 5. Outreach list

1. **Search Engine Land** — covers every GSC reporting change within a day; wants a
   first-party number, not a summary.
2. **Search Engine Roundtable** — Barry Schwartz links tools that show a working example.
3. **Detailed.com (Glen Allsopp)** — publishes AI-referral studies; a free calculator is
   a natural citation.
4. **Aleyda Solis' SEOFOMO newsletter** — one tool slot a week.
5. **r/TechSEO** — the exact audience that will test the arithmetic and argue with it.
6. **Indian SMB communities (Local Search Forum, Indie Hackers India)** — the audience
   skmtools actually sells to.

## 6. Risks carried into the build

- Search Console's AI reporting is new and partial. Every number on the page is labelled
  "as reported by Search Console", never "AI answer share".
- Do not imply Google has published a national benchmark. The 84-site sample is the
  owner's own data and is labelled sample data until the pull is real.
