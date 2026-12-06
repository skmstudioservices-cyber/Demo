# Build spec — The AI click gap: what AI Overviews cost your site, in rupees

**Site:** skmtools (skmtools.pages.dev) · **Archetype:** calculator + benchmark table
**Concept card:** https://app.notion.com/p/42bd732a925f8140a3e5eebb1f6f1705
**Source trend:** Search Engine Land, 4 December 2026 (Siege Media study) · Google Search Central, 1 December 2026
**Window:** 30 days to publish, then it becomes a standing tracker.

## The one-line pitch

Google's own AI features now carry 13.6% of a typical site's search clicks at a CTR 27% lower than traditional results — this page puts your own numbers through that and prints the rupee loss.

## Page structure

1. **Headline** — "Your Google traffic fell 28%. Here is the part that is AI, in rupees."
2. **Subhead** — one sentence naming the two sources and their dates.
3. **The calculator** (above the fold, no email gate)
   - Monthly Google Search clicks (number input, default 20,000)
   - Share of those clicks now coming from AI features (default 13.6%)
   - CTR gap: AI features vs traditional results (default 26.7%)
   - Value of one visit in ₹ (default 9)
   - Outputs: AI clicks/month, traditional-equivalent clicks, clicks lost/month, ₹ lost/month, ₹ lost/year
4. **The arithmetic, printed** — every step shown as a formula with the user's own numbers substituted. This is the trust block and the thing AI answers quote.
5. **The benchmark table** — the Siege Media medians against the portfolio's own baseline (one column "typical site", one "your numbers").
6. **What to do in the next 7 days** — three actions, each one a link into the existing skmtools audit.
7. **FAQ** — 5 questions, each answered in 40 words or fewer, marked up as FAQPage schema.
8. **CTA** — skmtools /audit/ enquiry form.

## Data table

| Column | Value | Source | Date |
|---|---|---|---|
| AI share of a typical site's Google clicks | 13.6% | Siege Media via Search Engine Land | 4 Dec 2026 |
| Change vs previous three months | +1.9 pp | same | 4 Dec 2026 |
| Median CTR, AI features | 1.07% | same | 4 Dec 2026 |
| Median CTR, traditional results | 1.46% | same | 4 Dec 2026 |
| CTR gap | 26.7% (1 − 1.07/1.46) | computed | — |
| Share of sites with higher AI CTR | 43% | same | 4 Dec 2026 |
| Google web search clicks, YoY | −28% | same | 4 Dec 2026 |
| Clicks from AI features, 143 sites, Sep–Nov | 15.9 million | same | 4 Dec 2026 |
| AI Mode query length vs traditional | 3× | Google Search Central | 1 Dec 2026 |

## Copy blocks

**Quotable line:** "A site taking 20,000 Google clicks a month at ₹9 a visit is losing about ₹8,917 a month — ₹1.07 lakh a year — to the CTR gap alone."

**Method paragraph (must sit under the calculator):** "We do not model Google's ranking. We take three published medians — AI share of clicks, AI CTR, traditional CTR — and apply them to your own click count and your own value per visit. The loss is the difference between the clicks your AI impressions would have earned as ordinary blue links and the clicks they earn today. It is an estimate of the gap, not a forecast of your traffic."

**SEO title:** `AI Overviews Traffic Loss Calculator | What AI Search Costs Your Site in Rupees`
**Meta description:** `Enter your monthly Google clicks. See how much the AI-vs-traditional CTR gap costs you per month and per year, using the Siege Media medians of 4 December 2026.`

## Schema

- `WebApplication` on the calculator (name, applicationCategory: BusinessApplication, offers: price 0)
- `FAQPage` on the FAQ block
- `Dataset` on the benchmark table, with `dateModified` and a `citation` to both sources

## Internal links

- → skmtools /audit/ (primary money page)
- → skmtools /ai-visibility-check/ (the ten-check instrument)
- → the "AI Click Share" Search Console baseline board (sibling asset)

## Outreach list

| Who | Why they would cite it |
|---|---|
| Search Engine Land | Ran the study; the calculator is the reader-facing version of its own numbers |
| Search Engine Roundtable | Covers every GSC change; the rupee translation is new |
| Aleyda Solis, Search News You Can Use | Newsletter that cites tools, not opinions |
| Detailed.com, Ahrefs blog, Semrush blog | All three have written "AI Overviews traffic" posts with no calculator |
| Indian SMB newsletters (Growth Hackers India, SaaSBOOMi) | The ₹ framing is the local hook no US tool has |
| r/SEO, r/bigseo | The calculator is a linkable answer to a weekly question |
