# Build spec — Google's deleted paragraph

**Slug:** `google-deleted-paragraph`
**Build type:** tools (a checker)
**Target site:** skmtools → `/google-deleted-paragraph/`
**Tier:** T1 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Publish by:** 2026-12-27 · **Hard stop:** 2027-01-31 (refresh the ledger; do not rebuild)
**Source trend:** TechCrunch, 21 December 2026 — https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/
**Status:** staging, noindex

---

## 1. What this page is

A dated statement ledger plus a citation checker. Google Cloud published a blog post on 15 December 2026 saying AI answer engines mean "far fewer people click through to see the source". The post was gone by 21 December 2026. The page holds the sentences verbatim with their dates, the other dated positions Google has taken on click volume, and a small calculator that scores how safe any one of those sentences is to quote on the day you publish.

The trend is the news peg. The asset is the ledger and the score. The product is the skmtools AI-visibility audit.

**The forced-connection sentence:** skmtools already sells an AI-visibility audit and has four AI-search builds in the hub; Google's own withdrawn paragraph is the single most quotable proof that AI answers cut clicks, so the audit page can cite a dated sentence from Google instead of a study.

---

## 2. Page structure, section by section

| # | Section | What it holds | Job |
|---|---|---|---|
| 0 | Masthead | Kicker, H1, subhead, a rotated "REMOVED 21 DEC 2026" stamp, and a four-cell strip (15 Dec / 6 days / 47/100 / 4 dated positions) | State the news peg in four numbers before the first scroll |
| 01 | What the post said | Three verbatim excerpts from the deleted post + the Google spokesperson's reply, each with published date, removal date, days lived, and a Withdrawn / Standing badge | The evidence. Quotable verbatim, dated, attributed |
| 02 | The citation score | Statement selector + publish-date field → score /100, four weighted parts, a substituted working line, a plain verdict | The thing that computes. This is the linkable asset |
| 03 | What Google has said about clicks, in date order | Six-row table: date, who, what was said, where it can be read | Turns a one-post story into a ledger a journalist can cite |
| 04 | The method | Formula, the four weights as a definition grid, what the score does not do, a 2×2 limits grid | Credibility. A sceptic can redo the sum |
| 05 | FAQ | Five questions in `<details>` | Captures "did google admit", "what is google zero", "is the post still up" |
| 06 | If this is your problem | CTA to the skmtools AI-visibility audit + four internal links | The money step |
| Footer | Sources | Both articles with author, date and URL; a plain statement that the page is not legal or SEO advice | Attribution hygiene |

---

## 3. The data table

### 3.1 The quote ledger (rendered in section 01)

| Field | Row A — the post | Row B — the reply |
|---|---|---|
| Quote | "For twenty-five years, the contract between websites and crawlers was simple… That was SEO." / "That contract is breaking." / "Far fewer people click through to see the source… You're just absent." | "This post was written by our Cloud Networking team for customers focused on specific AI agent crawling use cases, but it was framed too broadly and didn't reflect Google Search's guidance… We removed the post to avoid confusion, and we're sorry for the editorial lapse." |
| Who | Google Cloud blog, bylined Vinod Muralidhar and Mike Hansen | Google spokesperson |
| Published | 15 Dec 2026 | 21 Dec 2026 |
| Withdrawn | 21 Dec 2026 | not withdrawn |
| Days lived | 6 | — |
| Outlets carrying it (n, capped at 3) | 3 — Search Engine Roundtable (20 Dec), TechCrunch (21 Dec), The Verge (22 Dec) | 2 — TechCrunch (21 Dec), The Verge (22 Dec) |
| Primary readable (P) | 0.5 — original page gone, text reproduced by The Verge | 1.0 — a direct statement to both outlets |
| Source URL | https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites | https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/ |

### 3.2 The position ledger (rendered in section 03)

| Date | Who | What was said | Where | Read at source? |
|---|---|---|---|---|
| Jul 2025 | Google | Disputed Pew Research Center's methodology in a study finding users less likely to click links when results included AI Overviews | TechCrunch, 21 Dec 2026 | no — press report |
| Aug 2025 | Liz Reid, VP and head of Google Search | Organic click volume "relatively stable year-over-year" | TechCrunch, 21 Dec 2026 | no — press report |
| Oct 2026 | Google, Q3 2026 earnings call | Search ad revenue growth slowing; will scale ads in AI Overviews and AI Mode, and in international markets | TechCrunch, 21 Dec 2026 | no — press report |
| Nov 2026 | Sundar Pichai, CEO | "very much" disagrees Google Zero is real; "it hasn't happened in the last many years" | The Verge, 22 Dec 2026 (Decoder interview) | no — press report |
| 15 Dec 2026 | Google Cloud blog | "Far fewer people click through to see the source." | The Verge, 22 Dec 2026 | removed 21 Dec |
| 21 Dec 2026 | Google spokesperson | "framed too broadly and didn't reflect Google Search's guidance… sorry for the editorial lapse" | TechCrunch 21 Dec; The Verge 22 Dec | yes |
| 30 Sep 2026 | Judge Amit Mehta (dismissing Penske Media v Google) | No crawl-for-traffic contract exists; Penske appealing | TechCrunch, 21 Dec 2026 | no — press report |

**Collector note:** every row above is read from the two articles, not from Google's own pages. The one thing Data Collector should add is an archive URL for the deleted post (Wayback or an equivalent capture) so the primary-readable value can move from 0.5 to 1.0. Until that capture exists the page must keep saying the original page is gone.

---

## 4. The computation

```
CRS = 40·W + 20·(min(n,3)/3) + 20·P + 20·max(0, 1 − age/60)
```

| Term | Weight | Definition |
|---|---|---|
| W | 40 | 1 if the statement is still standing, 0 if withdrawn or removed |
| n | 20 | Independent outlets carrying the statement, capped at 3, divided by 3 |
| P | 20 | 1 if readable at source (a direct statement or the speaker's own page), 0.5 if only through a press report or archive, 0 if no readable copy survives |
| age | 20 | Days from the statement's own date to the publish date; the term falls linearly to zero at 60 days |

Verdict bands: 80–100 quote it with the date and the speaker; 60–79.9 quote it dated and attributed, note it is contested; 40–59.9 quote only if you also say it was withdrawn; under 40 do not lead with it.

**Worked sample (also in meta.json):** statement = "Far fewer people click through to see the source." (15 Dec 2026), publish date 24 Dec 2026, age 9 days.
CRS = 40×0 + 20×(3/3) + 20×0.5 + 20×max(0, 1−9/60) = 0 + 20 + 10 + 17.0 = **47.0 / 100** → "Quote only if you also say it was withdrawn."

---

## 5. Copy blocks

**H1:** Google said far fewer people click through. Then it deleted the post.

**Subhead:** A Google Cloud blog post published on 15 December 2026 said AI answer engines mean "far fewer people click through to see the source". The post was gone by 21 December 2026. Here are the sentences, the dates, and the other things Google has said about click volume — plus a score you can run on any sentence before you quote it.

**The quotable line (for the outreach email and any syndication):** "Google Cloud published the sentence on 15 December 2026 and deleted it on 21 December 2026: 'Far fewer people click through to see the source.'"

**The sentence the page must carry near the top:** the post was removed, Google says it was framed too broadly, and Google's Search arm says click volume is relatively stable. All three are attributed, none is presented as settled.

**CTA block:** "Is your site readable by the crawlers that write the answer? The audit checks the same things the deleted post was selling: whether an AI crawler can parse your pages, and whether an answer engine can quote you." → `skmtools.pages.dev/ai-visibility-audit/?src=deleted-paragraph`

**What not to publish:** the words "Google admitted" without the removal date in the same sentence. The words "Google Zero" as Google's own term — it is The Verge's framing. Any claim about Google's intent.

---

## 6. SEO

**Title (≤60 chars):** Google deleted its own AI-search admission | What it means for your site's clicks

**Meta description (155 chars):** On 15 December 2026 Google Cloud said "far fewer people click through to see the source". On 21 December the post was gone. The dated ledger, and a citation score.

**URL:** `skmtools.pages.dev/google-deleted-paragraph/`

**Compact keywords this page targets** (from the card; no third-party volume figure was obtained, so none is printed):

- ai overviews reduce traffic
- google zero
- does ai search reduce clicks
- google ai search traffic decline
- is your website ai crawler ready
- does llms.txt help ai visibility
- ai visibility audit india

**Schema:** `Article` (headline, datePublished 2026-12-24, dateModified, author/publisher SKM Studio, `about`) + `FAQPage` on the three questions in the FAQ. On promotion add `Quotation` markup to the four quotes and set `dateModified` on every ledger refresh. Do not mark up the withdrawn quote as a Google statement of current policy.

---

## 7. Internal links

Outbound from this page (all in the hub today):

| Link | Why |
|---|---|
| `/builds/tools/ai-search-click-loss/` | The eight-study click-loss register — the quantitative partner to this ledger |
| `/builds/tools/ai-click-haircut/` | The calculator that turns a click-loss rate into rupees |
| `/builds/tools/local-search-click-share/` | Local vs non-local exposure, for the near-me half of the portfolio |
| `/builds/tools/aeo-readiness-index/` | The free checker a reader runs next |
| skmtools AI-visibility audit | The money page |

Inbound to add on promotion: from the audit page, from `/ai-search-click-loss/` and from `/ai-click-haircut/`, each with the anchor "Google's own deleted paragraph".

---

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Search Engine Roundtable (Barry Schwartz) | Reported the post first, before its removal (per TechCrunch, 21 Dec 2026) | The dated ledger with the 6-day life and the removal date; offer the quote table as a screenshot |
| Search Engine Land | Covered the removal on 21 Dec 2026 and the llms.txt conflict | The position table — six dated Google statements in one place |
| Search Engine Watch | Covered the removal on 21 Dec 2026 | The 47/100 citation score and the method |
| TechCrunch (Sarah Perez) | Wrote the 21 Dec 2026 report and carries Google's statement | The spokesperson-statement row scoring 92.3/100 against the withdrawn quote at 47.0 |
| The Verge (Jess Weatherbed) | Published the verbatim post text on 22 Dec 2026 | The ledger as a citable record of what survived and what did not |
| 9to5Google | Covered the removal on 22 Dec 2026 | Same, shorter |
| Hacker News | The story hit the front page on 23 Dec 2026 | Post the ledger as a link with the method in the first comment, not the CTA |
| r/SEO, r/IndiaTech | Practitioners arguing about whether AI answers cut clicks | A plain answer with the dates; no link drop in the first comment |
| Quora: "do AI Overviews reduce traffic" | Standing question, evergreen | A dated answer citing the ledger |
| Indian SEO newsletters and small niche SEO bloggers (e.g. Indian SEO practitioner newsletters) | They need one dated source for the claim | The quotable line plus the score |

---

## 9. Money layer

- **Money page:** skmtools AI-visibility audit. Click path: ledger → CTA → audit page with `?src=deleted-paragraph` → enquiry.
- **Gating:** the ledger and the checker are free. The audit is the gate; no email wall on the tool (an email wall on a checker kills the link).
- **Adjacent offers:** (1) a paid "AI crawler readiness report" for a site with more than 500 URLs; (2) a quarterly "Google statement ledger" newsletter that keeps the page alive as a subscription.
- **Follow-ups:** refresh the ledger on 1 January 2027 and 1 April 2027 (the two GST-style dates do not apply here — the relevant refresh points are the next Google Search guidance post and the Penske appeal); add a Wayback capture to move P from 0.5 to 1.0; add a second statement set when the next Google position lands.

---

## 10. Risk line

Quote exactly and attribute: the post's authors (Vinod Muralidhar and Mike Hansen, per The Verge) and the Google spokesperson. Never write "Google admitted" without the removal date in the same sentence. Do not call the post an admission of "Google Zero" — that is The Verge's framing, not Google's. State plainly that Google removed the post and why Google says it did. No claim about Google's intent. No legal or SEO advice framing; the checker scores quotability, not truth.
