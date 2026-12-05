# Build spec — AI Click Share, the Search Console baseline board

**Slug.** `ai-mode-baseline` · **Type.** tools · **Site.** skmtools → `/ai-mode-baseline/`
**Tier.** T0 (breaking) with a T4 shelf life · **Window.** 10 days of news life, then an evergreen tool
**Score.** 41/45 · **Verdict.** SHIP NOW · **Publish by.** 8 December 2026 · **Hard stop.** 15 December 2026
**Source trend.** https://developers.google.com/search/blog/2026/12/search-generative-ai-insights (1 Dec 2026); category signal https://hunted.space/top-products/weekly/2026/W49 (Week 49, 2026)

**Forced connection.** skmtools already ships an AI-visibility checker that could only infer AI traffic; Google has just handed it a first-party measurement, and the calculator is the shortest path from that measurement to a number the owner can quote.

---

## 1. What this page is, in one line

Four numbers pasted from Search Console become an AI click share, a classic CTR, a ratio and a click shortfall — computed in the browser, with the arithmetic printed under the result.

**Correction carried into this build.** The Notion card assumed Search Console reports AI Mode and AI Overviews as two separate lines from 4 December. It does not. Google added **clicks and CTR to one combined Generative AI performance report on 1 December 2026**, and the report does not split the two surfaces. The 4 December date is when the tooling trended on Product Hunt, not when the data arrived. The build is shaped around the real shape of the report, which is one AI line, not two.

## 2. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| 1 | Header + provenance | H1, standfirst, the Google blog link and its date, the no-send promise | A reader arriving from a news story needs to know this is about a change they can act on today |
| 2 | Three-fact strip | 1 Dec 2026 / Combined / No API | The three facts that decide whether the tool is usable for them |
| 3 | Calculator | 4 inputs, 9 outputs, share bar | The thing itself, above the fold on a laptop |
| 4 | Live formula panel | Every output written as an equation with their numbers substituted | The method paragraph that earns citations, generated rather than written |
| 5 | Worked example | The default inputs computed line by line | Proof the page computes what it claims |
| 6 | Report capability table | 7 rows: what the report gives and withholds | Prevents the number being over-claimed; the honest half of the asset |
| 7 | Sample baseline table | 12 sample properties, every column computed by the same formula | The shape the real 84-property pull fills; labelled sample |
| 8 | FAQ | 7 questions | Long-tail capture and objection handling |
| 9 | CTA | Visibility audit | The money page |
| 10 | Footer | Sources, dates, "as reported by Search Console" | Attribution discipline |

## 3. The data table

**Inputs the page asks for (4).**

| Field | Where the reader gets it | Why it is asked |
|---|---|---|
| Web impressions | Performance → Search results, web, chosen date range | Denominator for impression share and for classic impressions |
| Web clicks | Same screen | Denominator for AI click share; already contains AI clicks |
| AI impressions | Generative AI performance report → Search → impressions | Numerator for impression share |
| AI clicks | Same report → clicks | Numerator for AI click share |

**Outputs computed (9).** AI click share, AI impression share, AI CTR, classic clicks, classic impressions, classic CTR, CTR ratio, clicks at par, click shortfall.

**Reference table the page carries (sample, not measurement).**

| Column | Source | Status |
|---|---|---|
| Property | owner's Search Console property list | sample placeholder |
| Web impressions / clicks | Performance report, 28 days | sample placeholder |
| AI impressions / clicks | Generative AI report, 28 days | sample placeholder |
| AI click share, classic CTR, ratio | computed in-page | derived |

**Facts the page states, each with a source and a date.**

| Claim | Source | Date |
|---|---|---|
| Clicks and average CTR added to the Generative AI performance reports for Search and Discover | Google Search Central blog, developers.google.com/search/blog/2026/12/search-generative-ai-insights | 1 Dec 2026 |
| Report rolled out to all properties worldwide, impressions only, before that | Google Search Console Help, "Generative AI performance report (Search)" | 31 Aug 2026 (stated on the help page) |
| Nearly a third of clicks from Search AI features go to a site not visited from Search in the past year; 50% of sites with daily AI impressions see a higher CTR from those features than from Search overall | blog.google, "New Google Search updates for audience and AI insights" | 1 Dec 2026 |
| AI CTR across 10+ sites, 165M combined impressions: 0.09% to 4.74%, ~53× spread, 5 of 10 below 1% | Search Engine Roundtable | 2 Dec 2026 |
| Report data does not reach the Search Console API | seoskill.dev, "Search Console Generative AI report: what it shows" (updated) | 1 Dec 2026 |
| Report does not split AI Overviews from AI Mode; no position, no per-query attribution | Google Search Console Help, same page | accessed 5 Dec 2026 |

## 4. Copy blocks

**SEO title.** `AI Click Share Calculator | What AI Answers Took From Your Search Traffic`

**Meta description.** Search Console now reports clicks from AI Overviews and AI Mode. Paste four numbers from your property and get your AI click share, classic CTR and the ratio between them. Nothing leaves the page. (172 chars — trim to 158 in the CMS: "Search Console now reports AI clicks. Paste four numbers and get your AI click share, classic CTR and the ratio between them. Nothing leaves the page.")

**H1.** Search Console now counts AI clicks. What share of yours came from an AI answer?

**Subhead.** Since 1 December 2026 the Generative AI performance report in Search Console shows clicks and CTR for AI Overviews and AI Mode, not just impressions. Paste four numbers from your own property and this page gives you your AI click share, your classic CTR, and what an AI impression is worth against a blue link.

**The quotable line** (the sentence a journalist can lift):
> Google added clicks and CTR to Search Console's combined AI Overviews and AI Mode report on 1 December 2026 — and because those clicks sit inside your normal web clicks, the only honest AI click share is AI clicks divided by total web clicks, not AI clicks added to them.

**Second quotable line** (the tool's output):
> On a property with 100,000 web impressions, 2,400 web clicks, 40,000 AI impressions and 660 AI clicks, AI accounts for 27.5% of clicks on 40% of impressions — an AI impression earning 57% of what a classic impression earns.

**Call to action.** `Run the visibility audit on your domain →`
**CTA sub-line.** Free check, 12 signals, no account. It reads your live pages, not your Search Console.

## 5. Schema markup

`WebApplication` + `FAQPage` + `BreadcrumbList`. No `AggregateRating` — there are no ratings, and inventing them is a penalty risk.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "AI Click Share Calculator",
      "url": "https://skmtools.pages.dev/ai-mode-baseline/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any browser",
      "isAccessibleForFree": true,
      "description": "Converts four Search Console figures — web impressions, web clicks, AI impressions, AI clicks — into an AI click share, a classic CTR and the ratio between them.",
      "featureList": [
        "AI click share from Search Console's generative AI performance report",
        "Classic CTR after subtracting AI impressions and clicks",
        "AI-to-classic CTR ratio",
        "Click shortfall against the classic rate"
      ],
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "isBasedOn": {
        "@type": "TechArticle",
        "headline": "Deeper insights into your Search generative AI and property group performance in Search Console",
        "datePublished": "2026-12-01",
        "publisher": { "@type": "Organization", "name": "Google Search Central" }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Why is my AI click share higher than my AI impression share?",
          "acceptedAnswer": { "@type": "Answer", "text": "They measure different things. Impression share is how much of your visibility sits inside an AI answer; click share is how much of your traffic does." } },
        { "@type": "Question", "name": "Do the AI figures add to my Performance report total?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The Generative AI report is a subset of the Web search type, so AI clicks are already inside web clicks. Classic figures are the remainder after subtraction." } },
        { "@type": "Question", "name": "Can I get the AI clicks from the Search Console API?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not as of December 2026. The Generative AI performance report is not exposed through the Search Console API; read it in the UI or export CSV." } },
        { "@type": "Question", "name": "Which date range should I use?",
          "acceptedAnswer": { "@type": "Answer", "text": "28 days ending three days before today. The newest day is preliminary and can move." } },
        { "@type": "Question", "name": "What is a good AI CTR ratio?",
          "acceptedAnswer": { "@type": "Answer", "text": "Google has published no benchmark. Treat your own ratio as the baseline. Below 1.0, AI impressions convert worse than classic ones on your property." } },
        { "@type": "Question", "name": "Does a high AI click share mean I am losing traffic?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not on its own. If total clicks are flat or rising while AI click share climbs, AI surfaces are adding clicks. It is a warning only when total clicks fall." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "skmtools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://skmtools.pages.dev/tools/" },
        { "@type": "ListItem", "position": 3, "name": "AI Click Share" }
      ]
    }
  ]
}
```

## 6. Internal links

| From | To | Anchor | Why |
|---|---|---|---|
| This page, body | `/ai-visibility-check/` | "AI visibility checker" | The existing tool this one upgrades from inference to measurement |
| This page, CTA | `/audit/` | "Run the visibility audit on your domain" | The money page |
| This page, footer | `/ai-click-gap/` | "the AI click gap" | Sibling build; the two answer different halves of one question |
| `/ai-visibility-check/` | this page | "what AI Mode actually took from your clicks" | Route existing authority in on day one |
| `/audit/` result screen | this page | "measure it yourself in Search Console" | Catches the visitor who will not buy yet |
| skmtools home tools grid | this page | "AI Click Share calculator" | Standard discovery path |

## 7. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| Search Engine Roundtable (Barry Schwartz) | Published the 10-site, 165M-impression CTR spread on 2 Dec 2026 — the obvious follow-up is a calculator others can run on their own numbers | "You measured the spread across ten sites; here is a free calculator that lets any site owner measure their own AI click share in 30 seconds, with the arithmetic on the page." |
| Search Engine Journal | Ran the launch story on 1 Dec 2026 | "The launch story is written. This is the follow-up: what the numbers mean once you have them." |
| Search Engine Land | Same beat, adds analysis pieces | "A tool for the 'so what do I do with this report' question." |
| Detailed.com (Glen Allsopp) | Publishes data-led SEO teardowns; would use the ratio | "Run it on three of your case-study sites and publish the ratios — the tool is free and needs no login." |
| SEOFOMO (Aleyda Solis) newsletter | Weekly tool roundup, international audience | One-line submission with the calculator URL and the 1 Dec date. |
| r/TechSEO | Where the launch thread will be argued over; invites people to check arithmetic | Post the method, not the link, and answer in the comments. |
| Women in Technical SEO / SEO Signals Lab Slack communities | Practitioners who will paste their own numbers | Share as a utility, no pitch. |
| Aleyda Solis' Crawling Mondays | Video-first explainer of Search Console changes | Offer the worked example as a screen-share. |

## 8. Prototype

`index.html`, single file, no external requests, no fonts loaded from a CDN, works offline from `file://`. Computes on input, prints its own formula with the reader's numbers substituted, and generates the 12-row sample table with the same function so the table and the calculator can never disagree.

## 9. Promote

Copy `index.html` to `skmtools.pages.dev/ai-mode-baseline/`, drop the `noindex` meta, add the JSON-LD from section 5, add the URL to `sitemap.xml` and `llms.txt`, point the CTA at `/audit/`, and add the internal links from section 6 in the same commit. Then re-run the calculator against the real 84-property pull and replace the sample table with measured rows, labelled with the pull date.
