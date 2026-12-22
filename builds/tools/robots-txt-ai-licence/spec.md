# Build spec — Robots.txt AI licence generator

**Slug:** `robots-txt-ai-licence` · **Type:** `tools` (a generator: it writes a file and scores it)
**Target site:** skmtools → `/tools/robots-txt-ai-licence/`
**Tier:** T1 (emerging) · **Score:** 40/45 · **Verdict:** BUILD NEXT → shipped to staging 23 Dec 2026
**Publish by:** 26 Dec 2026 · **Hard stop:** 11 Jan 2027 (window closes; next news hook is Google switching the token on in "early 2027")
**Source trend:** Hacker News, "Block Anthropic traffic from your websites", 20 Dec 2026 — https://news.ycombinator.com/item?id=50976255 · companion: "MIT + NO CLAUDE License (MITNC-1.0)", 19 Dec 2026 — https://news.ycombinator.com/item?id=50966598

---

## 1. Why this page and not another article

Between 18 and 21 December 2026 three things happened in order, and each one moved the argument a step away from "essay" and toward "file":

1. **18 Dec 2026** — Anthropic announced *Expanding our safeguards on AI research*: from its next Opus model it will block public users from LLM pretraining research and cap released models' AI R&D capability. Reported in the HN thread of 20 Dec 2026.
2. **19 Dec 2026, 13:24 UTC** — `MITNC-1.0` ("MIT + NO CLAUDE") was created and posted to Hacker News at 16:14 UTC, reaching 2,153 points and 534 comments. It grants MIT-style terms to everyone except Anthropic, PBC and reserves text-and-data-mining rights, citing EU DSM Directive Art. 4(3). (github.com/the-shop/mitnc; HN item 50966598, read 23 Dec 2026.)
3. **20 Dec 2026, 12:38 UTC** — "Block Anthropic traffic from your websites" (github.com/lexuge/robotic) reached 1,653 points and 654 comments. The repo was created at 11:23 UTC and its history was replaced at 19:26 UTC by a parentless commit whose README reads "Removed". Forks preserve an nftables table, a Cloudflare WAF rule matching five ASNs (4167, 60808, 399358, 400243, 401551) and 19 prefixes. (HN item 50976255; repo fate per traictory.com, 21 Dec 2026.)

The reaction split on one technical point, and it is the point this page answers. Several business owners in the thread said they want AI to find them. Others said Claude is "pretty good about using their claimed agent string, and they do honour robots.txt". Another noted the IP blocklist "does not intercept Common Crawl or third-party datasets, shared cloud egress, or proxied connections". That is a licensing question, not a firewall question: *which* crawler, for *which* purpose.

So the asset is not an essay about the drama. It is **the file those threads were arguing about, plus a number that says what the file buys.**

**Differentiation from the sibling build.** `builds/tools/ai-crawler-audit/` (shipped 21 Dec 2026) *reads* a robots.txt and tells you what the crawlers can still reach. This build *writes* one and scores it. Different input, different output, different job. The auditor answers "what did I do?"; this answers "what should I paste?" Link them to each other; do not merge them.

---

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Masthead | Establish it is an instrument, not a blog post | Kicker `LICENCE INSTRUMENT · REV. 2026-12-23`; H1; dek; a byline naming the seven operator documents and the read date |
| 2 | Four-fact strip | The only liftable paragraph on the page | 2,153 points (19 Dec) · 1,653 points (20 Dec) · 14 documented paths · "early 2027" for Google's token support (24 Nov) |
| 3 | Builder | The tool | Presets, six training checkboxes, eight citation checkboxes, a carve-out percentage, a sitemap toggle; generated file on the right with Copy and Download |
| 4 | The arithmetic | Prove it computes | Four KPIs (training exposure, citation reach, net licence, grade), two bars, a substituted formula block, a plain-English verdict |
| 5 | The ledger | The reference table, and the citation magnet | 14 rows: side, token, operator, what the operator says it is for, weight, source |
| 6 | Four limits | Pre-empt the "this doesn't work" reply | robots.txt is a request; user-initiated fetches skip it; not retroactive; CCBot has a second cost |
| 7 | Self-test | Make the arithmetic visible | 13 assertions re-run through the page's own `compute()` on load, PASS/FAIL with a tally |
| 8 | Footer | Method + the not-legal-advice line | Full formula, grade thresholds, draft status of the IETF token |

**Above the fold on a phone:** masthead, the four-fact strip, and the first two preset buttons. The tool must be reachable within one thumb-scroll.

---

## 3. The data table

Weights are **this page's own ranking of how much of the crawl surface each path carries, 1–5**. They are not a measurement and the page says so in the ledger lede. Every other cell is the operator's own statement.

### Training side — weight total 24

| Token | Operator | Weight | What the operator says | Source (read 23 Dec 2026) |
|---|---|---|---|---|
| `GPTBot` | OpenAI | 5 | Crawls content that may be used to train its generative AI foundation models | developers.openai.com/api/docs/bots |
| `Google-Extended` | Google | 5 | Limits training and non-Search grounding; does not affect Search inclusion or ranking; has no crawler of its own | developers.google.com/crawling/docs/google-extended (last updated 24 Nov 2026) |
| `ClaudeBot` | Anthropic | 4 | "our training crawler"; collects content that could contribute to training | support.claude.com/en/articles/8896518 (updated 4 Nov 2026) |
| `CCBot` | Common Crawl | 4 | Builds the public corpus many models train on | commoncrawl.org/ccbot |
| `meta-externalagent` | Meta | 3 | Crawls for uses such as training foundation AI models | developers.facebook.com/documentation/sharing/webmasters/web-crawlers |
| `Applebot-Extended` | Apple | 3 | Opts a site out of Apple foundation-model training; fetches nothing itself | support.apple.com/en-us/119829 (published 4 Sep 2026) |

### Citation side — weight total 26

| Token | Operator | Weight | What the operator says | Source (read 23 Dec 2026) |
|---|---|---|---|---|
| `Googlebot` | Google | 5 | Fetches for Search, including AI Overviews and AI Mode | developers.google.com/search/docs/fundamentals/gen-ai-controls (updated 24 Nov 2026) |
| `OAI-SearchBot` | OpenAI | 5 | Surfaces sites in ChatGPT search; opting out removes the site from search answers | developers.openai.com/api/docs/bots |
| `Claude-SearchBot` | Anthropic | 4 | Navigates the web to improve search result quality | support.claude.com/en/articles/8896518 |
| `Claude-User` | Anthropic | 3 | Fetches a page when a Claude user asks about it | support.claude.com/en/articles/8896518 |
| `PerplexityBot` | Perplexity | 3 | Indexes and links sites; not used for foundation-model training | docs.perplexity.ai/docs/resources/perplexity-crawlers |
| `Perplexity-User` | Perplexity | 2 | Fetches on a user's question; "generally ignores robots.txt" | docs.perplexity.ai (help centre last modified 14 Sep 2026) |
| `Meta-WebIndexer` | Meta | 2 | Indexes content so Meta's AI products can cite and link to it | developers.facebook.com/.../web-crawlers |
| `Applebot` | Apple | 2 | Crawls for Spotlight, Siri and Safari | support.apple.com/en-us/119829 |

### The policy token

| Item | Value | Source |
|---|---|---|
| Token | `__usage_ai-training` | draft-kelley-aipref-training-preference-signal-01, IETF datatracker |
| Published | 16 Nov 2026, Standards Track, expires 20 May 2027 | same |
| Author | K. Kelley, Anthropic | same |
| Wildcard rule | `User-agent: *` MUST NOT be read as matching the policy token | §4.2 of the draft |
| Precedence | Specific expressions SHOULD take precedence over general ones | §4.5 of the draft |
| Anthropic | Recognising it since 30 Oct 2026; ClaudeBot rules take priority over the general signal | support.claude.com/en/articles/8896518 |
| OpenAI | Said on 30 Oct 2026 it will honour the shared IETF signal "in the coming months"; per-bot settings stay independent; ~24 h to adjust | developers.openai.com/api/docs/bots |
| Google | "Intends to support" the `__usage_ai-training` signal in early 2027 | developers.google.com (updated 24 Nov 2026) |

---

## 4. Copy blocks

**SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`)

> Robots.txt AI Licence Generator | Block Training, Keep AI Citations

**Meta description** (154 characters)

> Write the robots.txt that refuses AI training and keeps the crawlers that cite you. Scores training exposure and citation reach across 14 documented paths.

**H1**

> Your robots.txt is a licence now. Write the three clauses that refuse the training and keep the citation.

**Subhead / dek**

> Between 18 and 21 December 2026 the argument moved from firewall rules to licensing terms. This page writes the file: a policy token, a refusal list, an allow list. It also scores the result, because "block the AI" and "block the AI that cites me" are different instructions and most sites issue the wrong one.

**The quotable line** (the sentence a journalist lifts)

> Blocking everything and allowing everything score the same on a naive balance — so the tool grades the pair instead: a full Disallow: / for every agent grades D, a fully open file grades C, and the split file that refuses six training crawlers while naming eight citation crawlers grades A.

**Call to action**

> Copy the file, paste it at your root, then check what the crawlers can still reach with the [robots.txt audit](/tools/ai-crawler-audit/). If you would rather someone else did it, the visibility audit is the paid version.

**Compact keywords** (purchase-intent phrases, in the searcher's own words)

| Phrase | Demand evidence |
|---|---|
| block claude bot | None on file. No Search Console impressions for any of these phrases in the portfolio window 1 Nov – 2 Dec 2026. No third-party volume purchased. |
| robots.txt ai crawler | Same — no data on file. |
| block gptbot robots.txt | Same. |
| ai crawler blocklist | Same. |
| claude bot robots.txt | Same. |
| allow chatgpt search but block training | Derived intent from the OpenAI docs' own "each setting is independent" wording; no volume data. |

The honest position: this is a **zero-measured-demand build**. It is priced on the story and on the existing AI-visibility cluster at skmtools, not on query volume. Track it in Search Console for 14 days before deciding whether it becomes a page or a lead magnet on the audit page.

---

## 5. Schema markup

Two blocks. `SoftwareApplication` for the tool, `FAQPage` for the six questions in the draft. Emit `dateModified` and keep the "read on" date in the description current — the whole asset ages on operator documentation.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Robots.txt AI licence generator",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Any (browser)",
      "isAccessibleForFree": true,
      "description": "Generates a robots.txt that refuses AI training crawlers while allowing search and citation crawlers, and scores training exposure and citation reach across 14 documented crawler paths.",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "dateModified": "2026-12-23"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Does blocking Google-Extended hurt my Google rankings?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. Google states that Google-Extended does not impact a site's inclusion in Google Search and is not used as a ranking signal, and that there is no separate Google-Extended crawler — Googlebot records the token's status as it crawls. Blocking Googlebot to keep content out of Gemini would cost you Search."}},
        {"@type": "Question", "name": "If I block GPTBot, will I disappear from ChatGPT?",
         "acceptedAnswer": {"@type": "Answer", "text": "Not if you leave OAI-SearchBot allowed. OpenAI documents the two settings as independent: disallowing GPTBot signals content should not train its foundation models, while allowing OAI-SearchBot keeps the site eligible to appear in ChatGPT search answers. OpenAI says search systems adjust about 24 hours after a robots.txt change."}},
        {"@type": "Question", "name": "What are the three lines?",
         "acceptedAnswer": {"@type": "Answer", "text": "A policy-token group — User-agent: __usage_ai-training followed by Disallow: / — then one Disallow: / per training crawler you refuse, then one Allow: / per citation crawler you keep. The IETF draft that defines the token was published 16 November 2026."}},
        {"@type": "Question", "name": "Does a robots.txt actually stop AI training?",
         "acceptedAnswer": {"@type": "Answer", "text": "It is a request, not a block. RFC 9309 is a voluntary exclusion protocol, and Anthropic, OpenAI, Google, Apple, Meta and Common Crawl each state that their crawlers honour it. It does not bind a scraper that ignores it, and it does not remove content already collected."}},
        {"@type": "Question", "name": "Why does blocking CCBot cost more than blocking GPTBot?",
         "acceptedAnswer": {"@type": "Answer", "text": "Common Crawl warns that its dataset is also used for search-indexing purposes, so a CCBot disallow can reduce discoverability in places you did not mean to close. The generator still counts CCBot as a training path, because that is what it mostly is."}},
        {"@type": "Question", "name": "When will Google read the shared training token?",
         "acceptedAnswer": {"@type": "Answer", "text": "Google says it intends to support the shared machine-readable training preference signal, user-agent: __usage_ai-training, in early 2027. Anthropic has recognised it since 30 October 2026 and OpenAI said on 30 October 2026 that it will."}}
      ]
    }
  ]
}
```

---

## 6. Internal links (money path first)

| Link | Why it is on the page |
|---|---|
| `/tools/ai-crawler-audit/` | The read-side sibling. Primary CTA — "now check what they can still reach" |
| `/tools/ai-crawler-edge-checker/` | Next step for the same reader: does the edge block what robots.txt allows |
| `/tools/aeo-readiness-index/` | The "am I citable at all" question, for readers who arrive without a robots.txt |
| `/tools/ai-visibility-check/` | The free visibility check that feeds the paid audit |
| `/tools/consent-audit/` | Adjacent compliance question, same buyer |
| `/tools/near-me-ai-proof/` | Proof-of-concept page in the same cluster; useful for the outreach pitch |
| `/tools/ai-quote-integrity-check/` | Downstream: are the citations you keep actually accurate |
| **Audit enquiry** (`skmtools` contact) | The money page. Two touchpoints: the CTA under the tool, and the footer line |

---

## 7. Named outreach list

Each of these would care about *this* asset for a stated reason. Send the tool URL plus the one-line finding, not a press release.

| Who | Why they care | The angle to lead with |
|---|---|---|
| **Hacker News** (Show HN) | The argument started there; the blocklist thread had 654 comments and no one posted a generator | "Show HN: a robots.txt generator that scores what your file actually buys" — lead with the grade paradox, not the drama |
| **Search Engine Land** (Barry Schwartz) | Covered Anthropic's crawler clarification (Feb 2026) and Google's user-agent documentation updates | The Applebot inheritance gotcha: if your file names Googlebot but not Applebot, Apple follows the Googlebot rules |
| **Search Engine Journal** | Ran "11 Common Robots.txt Issues" on 20 Dec 2026, including the Google-Extended/AI-Overviews confusion | The one-number answer to issue #9 in their own list |
| **Search Engine Roundtable** | Tracks the token rollout day by day | Pitch a follow-up for the day Google ships `__usage_ai-training` support |
| **llmsdocs.com** | Publishes an AI-crawler token table read from operator docs (updated 5 Dec 2026) | A generator that consumes their table and prints a file — natural cross-link |
| **datapacts.com** | Per-crawler reference pages for GPTBot and ClaudeBot | Their "goal → lines → what keeps running" tables are the same shape as the ledger |
| **crawlerpolicy.com** | Logs operator policy changes as events | The 30 Oct 2026 double commitment (Anthropic recognising, OpenAI promising) is an event they have not framed as a pair |
| **ai.robots.txt** (GitHub) | The community blocklist most people paste wholesale | A generator that lets you take half of it — the half that keeps you citable |
| **Aleyda Solis — SEOFOMO** | AI-search practitioner newsletter, tool-friendly | "Free tool: does your robots.txt keep the citation?" |
| **Tiny Helpers** (tiny-helpers.dev) | Directory of small single-purpose web tools; a durable link | Submit as a robots.txt generator; no pitch needed |
| **Product Hunt** | Launch surface for free tools | Ship as "Robots.txt AI Licence Generator" with the grade paradox as the tagline |

Two rules for the outreach: never characterise Anthropic's motive, and never repeat a Hacker News commenter's allegation as fact. The 18 Dec 2026 decision is reported as Anthropic's own announcement, dated.

---

## 8. The money layer

- **Click path:** story → tool → "check what the crawlers can still reach" (`/tools/ai-crawler-audit/`) → "get the audit" (paid). The tool is free and ungated; the email capture sits *after* the generated file, not before it. A generator that asks for an email before it prints the file does not get shared.
- **Offer:** the crawl-and-fix service — read the robots.txt, read the WAF, fix the split, verify with logs. The tool is the qualification step: a reader who has already chosen six refusals and eight allows is a reader who has decided they care.
- **Sponsor/affiliate:** none. An affiliate link next to a legal-ish instrument destroys the reason anyone links to it.
- **Two adjacent paid products:** (1) a quarterly "AI crawler policy change" brief for agencies, built from the same 14-row ledger; (2) a paid bulk version — 50 domains in, 50 robots.txt files out — for agencies running client portfolios. Both are the same data with a different wrapper.
- **Follow-ups that keep it alive after the trend:** (a) refresh the ledger the day Google ships `__usage_ai-training` support (early 2027 per Google); (b) an annual "what changed in crawler policy" page each December; (c) a diff page — paste your current robots.txt, get the minimal edit that reaches grade A.

---

## 9. Build notes

- Single self-contained file, no external requests, no webfonts, works offline from `file://`.
- Palette and type are captured in `designs/layouts/robots-txt-ai-licence/`.
- The self-test block re-runs 13 assertions through the page's own `compute()` on load. It caught a wrong expectation during this build: an early draft of the sample run said training exposure was 15.3 because it treated a blocked crawler as closed on 92% of pages instead of open on the 8% carve-out. The correct figure is 23.3.
- Nothing on the page claims a crawler obeys anything. Every compliance claim is quoted to the operator that made it, with a date.
