# Build spec — The 30-result wall (skmtools)

**Concept.** Google now makes you log in after 30 results — the referral cliff nobody has measured yet.
**Target site.** skmtools. **Path.** `/depth-wall/`. **Tier.** T0. **Score.** 38/45. **Verdict.** SHIP NOW.
**Publish by.** 12 January 2027 (card due date). **Hard stop.** 19 January 2027.
**Built.** 18 December 2026. **Refreshed.** 26 December 2026 — vendor status, FAQ block, JSON-LD and the staging noindex meta.

---

## 1. Page structure, section by section

1. **Headline block.** H1, subhead, and the stamp: "Wall began 16 December 2026 · free tool · runs in this page."
2. **The freeze clock.** Four stat tiles: wall start date, days since the wall (computed live), what is still fresh (results 1–30), what is now stale (31–100).
3. **Your own split.** A paste box taking `query, impressions, average position`, three buttons (Split / Load the sample / Clear), and the four output stats: queries parsed, queries behind the wall, impressions frozen, still measurable. Then a table of the frozen queries, biggest first, capped at 50 rows with a count of the rest.
4. **How the split is computed.** The formula, printed as code, with the weights stated as 1.0 and a paragraph on why the query share and the impression share disagree.
5. **What the vendors said, and when.** A six-row table: AccuRanker, DataForSEO, Semrush, Keyword.com, Nightwatch's own collector data, and Google's confirmation to Android Authority. Each with a date.
6. **What to do about it.** Four actions, in order: stop buying depth, move measurement to Search Console, watch the long tail by impressions, re-baseline once today.
7. **Footer.** Sample-data disclosure, date, "not affiliated with Google".

No newsletter gate. No email capture on the tool itself — the CTA sits under the table and points at `/audit/`.

## 2. The data table

| Column | What it holds | Where it comes from |
|---|---|---|
| Query | the searcher's phrase, exactly as typed | the visitor's own Search Console export (Queries tab) |
| Impressions | times the page appeared | same export |
| Average position | mean position in the window | same export |
| Frozen / measurable | derived: position > 30 or ≤ 30 | computed in the page |

The page ships with **ten labelled sample rows**, drawn from real Search Console values on the owner's own near-me sites for the window 18 November – 17 December 2026, so the first paint shows a working result. The sample is labelled as sample data in the footer and in section 3.

## 3. Copy blocks

- **H1.** Google stops showing results past 30 unless you sign in. Here is what that does to your rank data.
- **Subhead.** Paste a Search Console export. The page splits your queries at the wall and prints the arithmetic.
- **The quotable line.** *"A third of a long-tail site's queries can sit behind Google's new sign-in wall while less than one per cent of its impressions do — the rank you lose is depth, not traffic."*
- **Method paragraph (must stay verbatim).** Every input enters at weight 1.0. Nothing is modelled, no click-through curve is assumed, and no forecast is made. The output is a split of the numbers you pasted.
- **CTA.** "Want the same split run across all 83 properties? Book the visibility audit." → `/audit/`.

## 4. SEO

- **Title.** `Google's 30-Result Wall | Check How Much of Your Rank Data Is Still Measurable`
- **Meta description.** `Google now asks signed-out searchers to sign in past result 30. Paste your Search Console export and see how many of your queries just went dark. Free, in-browser.`
- **H1 keyword.** 30-result wall / Google sign-in wall.
- **Secondary targets.** google search login wall, rank tracking after 30 results, google search results require sign in, serp depth 2026, google 30 results limit seo.

## 5. Schema markup

- `WebApplication` — name, applicationCategory `BusinessApplication`, operatingSystem `Any`, offers price 0, `isAccessibleForFree: true`.
- `FAQPage` with four questions: Why does Google ask me to sign in past page 3? · Does this affect mobile search? · Do rank trackers still work? · Can I still measure positions below 30?
- `BreadcrumbList` — Home › Tools › Depth wall.
- `Dataset` is **not** appropriate: the page does not publish a dataset, it splits the visitor's own.

## 6. Internal links

- → `/audit/` (the money page), twice: once under the results table, once in the closing block.
- → `/ai-mode-baseline/` (the shipped AI Click Share board) — "the wall makes first-party Search Console the only clean measure; here is how to baseline AI clicks."
- → `/ai-visibility-check/` — "the same argument, one layer up: whether AI answers cite you at all."
- → SKM-Studio `/tools/` index.

## 7. Outreach list

| Who | Why they would care |
|---|---|
| Search Engine Roundtable (Barry Schwartz) | broke the story on 16 December; a calculator that quantifies the depth loss is the follow-up they have not written. |
| Search Engine Journal | ran the vendor statements on 17 December; the measured split is the missing half. |
| Nightwatch blog | published the only collector-level measurement; a tool that applies their finding to a site owner's own data is a natural citation. |
| Search Engine Land | covers SEO tooling economics; the "stop buying depth" argument is an op-ed they would take. |
| Detail-oriented small SEO newsletters (Aleyda Solis' SEOFOMO, Dan Smilovits' SEO Notebook) | each has a tools-of-the-week slot and a readership that owns long-tail sites. |
| r/SEO and r/bigseo | the wall is being argued there daily; the tool answers the argument with a number instead of an opinion. |
| Indian SEO and small-business communities (Indian SEO group on LinkedIn, r/IndianStartups) | the owner's own network is Indian long-tail sites, which is exactly the population the wall hurts. |

## 8. Risk

No named person's conduct is described. The vendor statements are paraphrased and attributed with dates, and Google's reason is given as Google's own words to Android Authority. The page must not state that any vendor's data is wrong — only that it is reconstructed after 16 December 2026.


---

## 9. Refresh log

| Date | What changed | Source |
|---|---|---|
| 18 Dec 2026 | First build. Vendor table as at 16–17 December; no FAQ block; no JSON-LD; no robots meta. | searchenginejournal.com (17 Dec 2026), seroundtable.com (16 Dec 2026), nightwatch.io (Dec 2026), androidauthority.com (17 Dec 2026) |
| 26 Dec 2026 | Vendor table gains a fourth column, "Where it stands, 21 Dec 2026". AccuRanker and DataForSEO restored deeper fetching on 17 December; Keyword.com still stops at 30 and from 21 December offers top 50/100 on request through a workaround it does not recommend; Semrush says paid plans still collect the top 100; Ranktracker's "usual depth" claim added as a company claim; a 19 December test still got the sign-in page for start=30 and start=40. Mobile line rewritten as a contested fact. FAQ block added (4 questions, matching the FAQPage schema). JSON-LD added. `<meta name="robots" content="noindex, nofollow">` added for staging. | redditmarketingjournal.com/articles/google-sign-in-wall-rank-trackers.html (updated 21 Dec 2026); keyword.com/blog/google-sign-in-wall-search-results/ (updated 21 Dec 2026); scraping.club/p/scraping-google-search-results-after-page-3 (20 Dec 2026); theverge.com/tech/1057988 (17 Dec 2026) |

**What the refresh did not change.** The formula, the ten sample rows, the arithmetic, and the headline claim. The wall is still in place as of 19 December 2026 tests, and Search Console is still the unaffected first-party measure.
