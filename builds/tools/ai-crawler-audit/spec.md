# Build spec — AI crawler audit (`ai-crawler-audit`)

**Target site:** skmtools · **Target path:** `/tools/ai-crawler-audit/`
**Concept:** The 52-site AI-crawler audit — what ClaudeBot, GPTBot and PerplexityBot can still reach on your near-me pages, and the one robots.txt line that splits training from search.
**Tier:** T1 (emerging) · **Window:** 30 days · **Publish by:** 2026-12-24 · **Hard stop:** 2027-01-20
**Source trend:** <https://news.ycombinator.com/item?id=50976255> — 20 December 2026, 12:37 UTC, 1,380 points, 598 comments (read 21 December 2026).

---

## 1. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | State the question and the three dated numbers | Kicker, H1, dek, three-fact strip (1,380 points / 34.9% / 14.7%). The strip is the linkable unit — a journalist can lift one cell. |
| 2 | The instrument | Take the input | `robots.txt` textarea, `llms.txt` toggle, Run / Load sample / Clear. Pre-filled with the sample so the page computes on first paint. |
| 3 | Score panel | Print the arithmetic | Big number, band label, four weighted bars (60/25/10/5). Each bar shows points earned over points available, so the reader can audit the tool. |
| 4 | The 13-crawler ledger | Answer "which one am I blocking" | One row per crawler: token, class, verdict on `/` (allowed / blocked / via `*`), matched rule, and what the operator says blocking costs. |
| 5 | The split block | Give away the answer | Generated `robots.txt` in two named groups plus sitemap. Copy button with a select fallback (works offline). |
| 6 | Three notes | Prevent the expensive mistake | Named-group precedence (RFC 9309), never `*` + `Disallow: /`, policy vs enforcement. |
| 7 | Method | Make the number checkable | The formula, the weight of each axis and why, then the dated source list. |
| 8 | What this does not see | Keep the claim honest | robots.txt only; no WAF, `X-Robots-Tag` or meta robots; no proof of what a crawler did. |
| 9 | Footer | Provenance | "Runs entirely in your browser. No request leaves the page." |

**Promotion shape on skmtools:** identical order. Replace the staging masthead with the site's own header, keep the three-fact strip above the fold, and keep the ledger table full-width — it is the scroll-stopper.

---

## 2. Data table

The ledger is the asset. Columns and their sources:

| Column | Values | Source | Date |
|---|---|---|---|
| Crawler token | 13 user-agent tokens | Cloudflare AI Crawl Control bot reference; OpenAI crawler docs; Anthropic Help Center | 4 Nov 2026 (Anthropic), undated living docs (OpenAI, Cloudflare) |
| Class | search / training | OpenAI docs (GPTBot trains, OAI-SearchBot searches); Anthropic Help Center (ClaudeBot / Claude-SearchBot / Claude-User) | 4 Nov 2026 |
| Verdict on `/` | allowed / blocked / via `*` | Computed by the tool from the pasted file, RFC 9309 group precedence | computed live |
| Matched rule | the winning path | Computed | computed live |
| What blocking costs | one line per crawler | Operator documentation; `PerplexityBot` deliberately left as "not documented in this run" | 4 Nov 2026 |
| Benchmark: sitewide blocks in the top 1,000 | 89–186 sites per crawler | incredible.one, "How websites distinguish AI training from search", CC BY 4.0 | 16 Dec 2026 |

Benchmark values, top 1,000 Tranco domains, sitewide `Disallow: /` (incredible.one, 16 Dec 2026): `CCBot` 186 · `Bytespider` 186 · `GPTBot` 174 · `ClaudeBot` 173 · `Meta-ExternalAgent` 152 · `Google-Extended` 143 · `Applebot-Extended` 142 · `Amazonbot` 138 · `anthropic-ai` 135 · `PerplexityBot` 131 · `ChatGPT-User` 105 · `Claude-SearchBot` 100 · `OAI-SearchBot` 89.

Derived shares, same source and date: 677 of 1,000 serve a valid `robots.txt`; 236 (34.9%) block at least one crawler sitewide (23.6% of the full sample); 85 domains block `GPTBot` while leaving `OAI-SearchBot` open; 73 do the same for the Anthropic pair; 63 do it for both; 147 of 1,000 (14.7%) publish a verified `llms.txt`, and 28 of those also block a crawler.

**Pending numbers (route to Data Collector):** the same audit run over the portfolio's own 84 Cloudflare zones — one row per zone per crawler, plus `robots.txt` and `llms.txt` presence. That table turns this from a checker into a published study, and it is the version journalists cite.

---

## 3. Copy blocks

**Headline (H1):** What the AI crawlers can still reach on your site

**Subhead (dek):** Paste your `robots.txt`. The audit reads it the way a crawler does — named group first, wildcard only if nothing names it — then scores your AI posture out of 100 and prints the block that splits training from search.

**The quotable line:** "The least-blocked AI crawler in the top 1,000 sites is the one that puts a page into ChatGPT's answers; the most-blocked are the two that feed training corpora."

**Second quotable line:** "A `robots.txt` rule is a published policy, not a wall. It binds the operators who say they honour it, and nothing else."

**Call to action (primary):** Run the audit — free, in your browser, nothing sent anywhere.
**Call to action (secondary, money path):** Want it fixed for you? We audit the whole property, zone by zone, and hand you the file.

**Microcopy under the score:** "Points earned over points available, so you can check the arithmetic yourself."

---

## 4. SEO

**Title (≤60 chars where possible):** `AI Crawler Audit | Check GPTBot, ClaudeBot Access`
Formula: `Target Keyword | Benefit or Searcher's Outcome`. Target keyword: *ai crawler audit*.

**H1 alternative for the promoted page:** AI crawler audit — what GPTBot, ClaudeBot and PerplexityBot can still reach

**Meta description (152 chars):** Paste your robots.txt and see which of 13 AI crawlers can still reach your pages. Score out of 100, per-bot verdict, and the block that splits training from search.

**Compact keywords targeted** (from the Notion card; no volume claim — no named source obtained on 21 December 2026):
`block claude from my website` · `block gptbot in robots.txt` · `ai crawler audit` · `robots.txt for ai bots` · `is my site being scraped by ai` · `llms.txt vs robots.txt`

**Demand evidence:** Hacker News, "Block Anthropic traffic from your websites", 1,380 points and 598 comments, submitted 20 December 2026 12:37 UTC (<https://news.ycombinator.com/item?id=50976255>).

---

## 5. Schema markup

`WebApplication` (the tool) + `FAQPage` (the five questions) + `BreadcrumbList`. Paste into the promoted page's `<head>`; adjust `url` to the live path.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "AI crawler audit",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any browser",
      "url": "https://skmtools.example/tools/ai-crawler-audit/",
      "description": "Paste a robots.txt file and see which of 13 AI crawlers can still fetch the homepage, with a 0-100 access score and the block that separates training crawlers from search crawlers.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "featureList": [
        "RFC 9309 group precedence, longest match, Allow wins a tie",
        "13 AI crawler user-agents across search and training classes",
        "Weighted score: search access 60, deliberate training control 25, sitemap 10, llms.txt 5"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Does blocking GPTBot remove me from ChatGPT?", "acceptedAnswer": { "@type": "Answer", "text": "No. OpenAI documents the two settings as independent: GPTBot is the training crawl, OAI-SearchBot decides whether a page appears in ChatGPT search answers." } },
        { "@type": "Question", "name": "Will blocking ClaudeBot cost me Claude citations?", "acceptedAnswer": { "@type": "Answer", "text": "Not by itself. Anthropic runs three agents: ClaudeBot for training, Claude-SearchBot for search indexing and Claude-User for pages a person asked about." } },
        { "@type": "Question", "name": "Does robots.txt actually stop a crawler?", "acceptedAnswer": { "@type": "Answer", "text": "It is a request defined by RFC 9309 that operators promise to honour. It is not authentication and not a firewall; enforcement belongs at the CDN or WAF." } },
        { "@type": "Question", "name": "What is llms.txt, and does it matter?", "acceptedAnswer": { "@type": "Answer", "text": "A Markdown file at the site root describing the site for language models. 147 of the top 1,000 domains published a verified one on 16 December 2026, or 14.7%." } },
        { "@type": "Question", "name": "Is a sitewide block ever the right answer?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for staging hosts, API endpoints and anything you do not want indexed by anyone. The mistake is applying it to a site you want customers to find." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Tools", "item": "https://skmtools.example/tools/" },
        { "@type": "ListItem", "position": 2, "name": "AI crawler audit", "item": "https://skmtools.example/tools/ai-crawler-audit/" }
      ]
    }
  ]
}
```

---

## 6. Internal links (money path)

| From | To | Anchor | Why |
|---|---|---|---|
| This page, under the score | `/tools/ai-visibility/` (AI visibility checker) | "Is your shop actually recommended by ChatGPT?" | The natural next question once you know you are crawlable. |
| This page, end of the split block | `/audit/` (skmtools business visibility audit) | "Get the whole property audited" | The conversion page. |
| This page, ledger table | `/tools/ai-visibility-error-bars/` | "How many prompts you need before a citation rate means anything" | Depth for the reader who arrived technical. |
| `/tools/ai-visibility/` | this page | "Check what the crawlers can reach first" | Return path. |
| skmtools home | this page | "AI crawler audit" | Freshness signal on the hub. |

**Click path to money:** audit result → "fix it for me" → skmtools visibility-audit enquiry form → paid audit. Nothing is gated: the score and the copy block are free, because the free answer is what earns the link.

---

## 7. Named outreach list

Each name below would care about a dated, checkable number about who blocks AI crawlers — not about an opinion on AI.

| Outlet / person | Why they would cite it | Angle to pitch |
|---|---|---|
| **incredible.one research** | Their 16 Dec 2026 snapshot is the benchmark this tool builds on | "We built the per-site version of your top-1,000 study; here is the checker that reads one file the way your crawler does" |
| **Search Engine Roundtable** (Barry Schwartz) | Covers every crawler-documentation change; ran the Anthropic bot-docs update on 25 Feb 2026 | The ClaudeBot-overrides-the-general-signal rule, dated 4 Nov 2026 |
| **Search Engine Land** | Runs technical SEO explainers with numbers | The 85-vs-89 split: sites blocking training while keeping search open |
| **Search Engine Journal** | Publishes AI-search measurement pieces | The scoring method as a repeatable audit |
| **Cloudflare blog / AI Crawl Control docs team** | Owns the bot-category taxonomy (AI Crawler / AI Search / AI Assistant) this tool uses | The category split as a robots.txt pattern |
| **TadadakCode** | Published the 20 Dec 2026 teardown of the robotic blocklist, including the nftables self-block trap | "Policy layer vs enforcement layer" — the two-tool answer |
| **DEV Community** (`frankchu`) | Measured 7,437 IPv4s in the Anthropic blocklist on 20 Dec 2026 | The static-list rot problem, with the robots.txt alternative |
| **Hacker News** (the 50976255 thread) | 598 comments, still live | A comment with the score formula and the 72.8 sample, no link spam |
| **r/TechSEO, r/bigseo** | Practitioners asking exactly "will blocking GPTBot hurt me" | Answer the question in-thread, link the checker only where it is the answer |
| **llms.txt community** (Answer.AI / Jeremy Howard's proposal threads) | The 14.7% adoption figure is theirs to argue with | Adoption measured, not asserted |
| **Small SEO bloggers**: *Aleyda Solis* (Crawling Mondays), *Dan Shure* (Experts on the Wire) | Both run crawler-behaviour episodes and cite tools | The RFC 9309 precedence demo — the "named group beats wildcard" test case |

Pitch rule: one dated number per email, no more. Every one of these audiences can check a claim in ten seconds, and will.

---

## 8. Risk line

Low. `robots.txt` is a voluntary request under RFC 9309 — the page says so in three places and never implies legal protection. Vendors are named factually with their own words quoted; no motive is imputed to any operator. The 16 December 2026 benchmark is a third-party snapshot, labelled as such, credited and linked. `PerplexityBot`'s consequence line is left as "not documented in this run" rather than guessed.

---

## 9. Promotion

Rebuild in skmtools' own stack at `/tools/ai-crawler-audit/` using the H1, dek, meta and JSON-LD above. Re-read the four operator pages (OpenAI, Anthropic, Cloudflare, Perplexity) and bump the "read on" date before publishing. Design source: `designs/layouts/ai-crawler-audit/`. Then set the card to Shipped — owner only.
