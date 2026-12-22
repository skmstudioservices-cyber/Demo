# Build spec — AI crawler edge checker (`ai-crawler-edge-checker`)

**Target site:** skmtools · **Target path:** `/tools/ai-crawler-edge-checker/`
**Concept:** Is Cloudflare blocking ChatGPT from your site — the AI crawler access checker (skmtools)
**Build type:** `tools` (a checker)
**Tier:** T0 (breaking) · **Window:** 30 days · **Publish by:** 2026-12-24 · **Hard stop:** 2027-01-16
**Source trend:** <https://dev.to/yunuserturk/cloudflares-ai-crawler-settings-tested-what-blocks-chatgpt-and-what-quietly-blocks-bing-b7f> — published 17 December 2026, tests run 5 December 2026 (read 22 December 2026).
**Hub build:** <https://skm-lab.pages.dev/builds/tools/ai-crawler-edge-checker/>
**Score:** 41/45 · **Verdict:** SHIP NOW

---

## 1. Why this page exists

Every existing article on this subject answers *"is my site blocking AI crawlers"* by telling the reader to run `curl` with a bot user agent. That test answers the wrong question, and four separate people published evidence of it in the last six weeks:

- A site's `robots.txt` said `Allow` for PerplexityBot and Cloudflare's edge returned 403 on every page, twice (twopeas.my, tested 26 Nov 2026).
- Of 22 sites refusing PerplexityBot in a 1,000-site scan, exactly 1 said so in its own `robots.txt` (maruostudio.com, 12 Dec 2026, corrected 19 Dec 2026).
- Setting **Search: Block** also refused Bingbot — HTTP 403 on Bing's own live URL test (dev.to, 5 Dec 2026).
- `curl` proves the user agent is not refused; a real crawler is also checked by IP (amdsaad.com, 3 Dec 2026).

So the gap is not "how do I test", it is **"given the policies I have set, which of the six AI surfaces can actually read me, and what is the cheapest single change that recovers the most"**. That is a scoring problem, and this page is the scoring engine. The sibling build `builds/tools/ai-crawler-audit/` parses `robots.txt`; this one models the edge. They link to each other and must not be merged.

## 2. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | Name the conflict in the H1 | Kicker, H1 ("Cloudflare says ChatGPT is blocked. Your robots.txt says it isn't."), dek, then a three-fact strip: **35 of 247** · **22 of 22** · **1 dropdown**. The strip is the linkable unit — a journalist lifts one cell. |
| 2 | Instrument | Take the input in under 30 seconds | Six selects (Search / Agents / Training / Bot Preference Sync / Content-Signal search / Content-Signal ai-train), two checkboxes (managed block present, GPTBot blocked by hand), then Run / Load sample / Copy fix list. No account, no URL entry, no network call. |
| 3 | Observed layer | Let a measurement beat a label | Eight crawler rows, each `not tested / 200 / 403 / challenge`. An observed answer overrides the derived one for that crawler and is labelled "observed". This is what makes the page an instrument rather than a quiz. |
| 4 | Score panel | Print the arithmetic | Big number out of 100, band label, six weighted bars, each printing `weight × status = points`. |
| 5 | Training opt-out panel | Separate the two goals | States the opt-out state and that its reachability cost is 0.0 points, with the reason. This is the page's most quotable claim. |
| 6 | Contradiction list | Catch the expensive mistake | Up to 9 rule-based contradictions between `robots.txt` and the edge, each in plain English. |
| 7 | Surface table | Show the working | One row per surface: what it needs, weight, status, points, and the sentence that resolved it. |
| 8 | Fix ladder | Give away the answer | Ranked by points recovered, attributed to the first failing fetcher so no point is counted twice, with the new score printed. |
| 9 | Evidence table | Make every number checkable | 16 rows: what was measured, the number, the source link, the date. |
| 10 | Method | Publish the formula and admit the weights | Formula block in monospace, weights declared as editorial judgement, then what is deliberately excluded from the score. |
| 11 | Footer | Scope and freshness | Not affiliated with Cloudflare, OpenAI, Anthropic, Perplexity, Microsoft or Google. Newest test on the page dated 12 Dec 2026. |

## 3. The model

```
reachability = Σ ( weight_surface × status_surface )

status_surface = min over every fetcher the surface needs
status_fetcher = observed answer, if supplied     (200 → 1.0 · 403 → 0.0 · challenge → 0.5)
             = otherwise, from the policy class:
                 Search class → Search = Block 0.0 · Block on pages with ads 0.5 · Allow 1.0
                 Agent class  → Agents = Block 0.0 · Block on pages with ads 0.5 · Allow 1.0
                 Bingbot      → follows the Search policy (measured 5 Dec 2026)
                 Googlebot    → 1.0 unless observed otherwise (unaffected by AI settings)
```

| Surface | Fetchers it needs | Weight |
|---|---|---|
| ChatGPT search & answers | `OAI-SearchBot` | 25 |
| ChatGPT reading a page on request | `ChatGPT-User` | 20 |
| Perplexity answers | `PerplexityBot`, `Perplexity-User` | 20 |
| Claude search & reading | `Claude-SearchBot`, `Claude-User` | 15 |
| Bing & Copilot | `Bingbot` | 10 |
| Google Search & AI Overviews | `Googlebot` | 10 |

Weights sum to 100, so the score reads as "percentage of AI surfaces reached". They are an **editorial ordering, not measured traffic** — say so on the page, in the spec, and in any outreach email.

**Bands:** 90–100 readable on every surface · 70–89 one surface dark · 45–69 mostly dark · under 45 AI-invisible.

**Contradiction rules (9):** stale managed block; `search=yes` vs Search: Block; `search=no` vs Search: Allow; `ai-train=no` vs Training: Allow; `ai-train=yes` vs Training blocked; a blocking policy with Bot Preference Sync off; a managed block with Sync off; an unexplained observed 403; GPTBot blocked by hand while Training is Allow.

## 4. The data table, and where each number comes from

| Column | Values used | Source | Date |
|---|---|---|---|
| Sites scanned / behind Cloudflare / refusing ≥1 crawler | 1,000 / 247 / 35 | <https://maruostudio.com/en/blog/cloudflare-blocking-ai-crawlers/> | scan 12 Dec 2026; page 22 Nov 2026; correction 19 Dec 2026 |
| Refusals by crawler | ClaudeBot 33 · GPTBot 27 · PerplexityBot 22 · OAI-SearchBot 1 | maruostudio.com | 12 Dec 2026 |
| Refusing PerplexityBot and saying so in robots.txt | 1 of 22 | maruostudio.com | corrected 19 Dec 2026 |
| Same three names refused, ChatGPT search crawler let in | 22 of 35 | maruostudio.com | 12 Dec 2026 |
| Search: Block → Bingbot live test | HTTP 403 | <https://dev.to/yunuserturk/...> | tested 5 Dec 2026, published 17 Dec 2026 |
| GPTBot blocked alone → ChatGPT asked to read a fresh URL | opened the page | dev.to | 5 Dec 2026 |
| Googlebot under every AI setting | crawled fine | dev.to | 5 Dec 2026 |
| Training: Block in `curl` | GPTBot, ClaudeBot refused; PerplexityBot not | dev.to | 5 Dec 2026 |
| AI crawler requests in 24 h | 154; ClaudeBot 4/0, GPTBot 2/0, PerplexityBot 1/0, ChatGPT-User 10 allowed / 8 unsuccessful | <https://www.shariarbijoy.dev/blog/cloudflare-blocking-chatgpt-claude-perplexity-ai-crawlers> | 12 Dec 2026 |
| robots.txt `Allow` vs edge 403 | 403 on every page, both runs | <https://twopeas.my/blog/cloudflare-ai-crawl-control/> | tested 26 Nov 2026, published 6 Nov 2026 |
| Managed robots.txt reach | over 3.8 million domains | <https://blog.cloudflare.com/content-signals-policy/> | 24 Sep 2025 |
| Managed default signal line | `search=yes, ai-train=no`, no `ai-input` | Cloudflare blog | 24 Sep 2025 |
| When managed directives are prepended | Sync on + at least one policy not Allow | <https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/> | read 22 Dec 2026 |
| Defaults for a new domain | all three Allow | <https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/> | read 22 Dec 2026 |
| What `curl` proves | user agent only; real crawlers also checked by IP | <https://amdsaad.com/lab/cloudflare-blocks-ai-training-crawlers> | 3 Dec 2026 |

**Never add a search-volume figure without naming the tool and its date, and labelling it a third-party estimate.**

## 5. Copy blocks

**SEO title (formula: Target Keyword | Searcher's Outcome):**
`Is Cloudflare Blocking ChatGPT? Score Your AI Crawler Access | 30 seconds, no login`

**H1:** Cloudflare says ChatGPT is blocked. Your robots.txt says it isn't.

**Subhead (dek):** Set the three Cloudflare AI crawler policies you actually have, and this page prints a weighted reachability score out of 100 across six AI surfaces, every point of it shown. Then it names the contradictions between what your `robots.txt` claims and what your edge does, and the single dropdown that recovers the most points.

**The quotable line (for journalists and for AI answers):**
> Blocking AI training costs 0 of 100 reachability points, because ChatGPT uses a different fetcher when a person asks it to read a page. Setting **Search** to Block is the setting that hurts — it refused Bingbot with HTTP 403 in a test run on 5 December 2026.

**Second quotable line:**
> Of 22 sites in a 1,000-site scan that refused PerplexityBot, exactly one said so in its own `robots.txt`. The other 21 were blocked by an edge rule nobody had written down.

**Call to action:** `Score my settings` (primary, above the fold) → `Copy the fix list` → `Run the robots.txt audit` (the sibling tool) → `Get the AI visibility audit` (money page).

**Meta description (154 chars):**
`Set your Cloudflare AI crawler policies and see which of six AI surfaces can read you. Weighted score out of 100, every point shown, no login.`

## 6. Schema

`WebApplication` + `FAQPage`, plus `HowTo` on the promote version.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "AI crawler edge checker",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any browser",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "featureList": "Weighted AI reachability score across six surfaces, robots.txt contradiction detection, ranked fix list",
      "isAccessibleForFree": true,
      "publisher": { "@type": "Organization", "name": "SKM Studio" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Does blocking AI training stop ChatGPT reading my site?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. In a test on 5 December 2026, with only GPTBot blocked in AI Crawl Control, ChatGPT still fetched a fresh URL and read the page title, because it uses a different fetcher when a person asks about a page." } },
        { "@type": "Question", "name": "Does Cloudflare's Search policy affect Bing?",
          "acceptedAnswer": { "@type": "Answer", "text": "It did on the free plan in a test on 5 December 2026: with Search set to Block, Bing's own live URL test returned HTTP 403. Googlebot was not affected by any AI setting." } },
        { "@type": "Question", "name": "Why does my robots.txt say Allow when crawlers get a 403?",
          "acceptedAnswer": { "@type": "Answer", "text": "robots.txt expresses a preference and blocks nobody on its own. The refusal comes from an edge rule, a WAF rule, Bot Fight Mode or a per-crawler block in AI Crawl Control. In a 1,000-site scan on 12 December 2026, only 1 of 22 sites refusing PerplexityBot said so in robots.txt." } }
      ]
    }
  ]
}
```

## 7. Internal links (money path)

| Link | Anchor | Why it is there |
|---|---|---|
| `/tools/ai-crawler-audit/` | Run the robots.txt audit | The sibling instrument: this page models the edge, that one parses the file. Two tools, one question. |
| `/ai-baseline-benchmark/` | Your AI click rate against four studies | Converts "am I reachable" into "what is a click worth". |
| `/ai-visibility-check/` | Check your AI visibility | The free diagnostic that precedes a paid audit. |
| `/ai-click-gap/` | The AI click gap | Same audience, one step later. |
| `/` (SKM Studio) | SKM Studio builds these tools | Brand surface, and where the audit enquiry starts. |
| Money page | **Get the AI visibility audit** | skmtools audit enquiry. Click path: score → fix ladder → "still dark after the fix? the block is in the WAF" → audit enquiry. |

## 8. Named outreach list

Each entry: who, and the one sentence that earns the link.

**Already published a test on this exact question — send the calculator, not a pitch:**

| Who | Why they will care |
|---|---|
| Yunus Ertürk, dev.to (<https://dev.to/yunuserturk/...>) | Ran the 5 December test on a live free-plan site and found the Bingbot trap. Offer: your seven-row result table becomes the sample run in a scoring engine. Ask him to check the Bingbot rule — he is the only person who has measured it. |
| twopeas.my (<https://twopeas.my/blog/cloudflare-ai-crawl-control/>) | Their 17-crawler table is the cleanest robots.txt-vs-edge disagreement published. Their PerplexityBot row is the page's opening example. |
| Maru Ohashi Studio, maruostudio.com | Ran the 1,000-site scan; the 22-of-22 robots.txt finding is the single most quotable number in this space. Offer the score as the follow-up instrument for the 35 sites they found. |
| Shariar Bijoy, shariarbijoy.dev | Published a before/after 403→200 with 24-hour Cloudflare counts. Their ChatGPT-User "10 allowed, 8 unsuccessful" row is the reason the page separates Agents from Search. |
| Ahmed Saad, amdsaad.com | Made the IP-vs-user-agent point that keeps this page honest. Quote him in the method section; send the tool with that quote in place. |

**Publications and newsletters:**

| Who | Angle |
|---|---|
| Search Engine Land | News peg: Cloudflare's policy rename and the Bingbot side effect. Offer the 1,000-site scan re-cut by country. |
| Search Engine Journal | Practical angle: "the setting that quietly deindexes you from Bing". |
| The Search Engine Roundtable (Barry Schwartz) | Short, sourced, one-number items. Lead with 35 of 247. |
| SEOFOMO (Aleyda Solis) | Newsletter slot; the 0-point training opt-out is the shareable line. |
| Techmeme | Only if a Cloudflare-side change lands in the same week; the tool is the supporting link, not the story. |

**Communities:** Hacker News (Show HN — "I scored Cloudflare's AI crawler settings out of 100"), r/TechSEO, r/bigseo, r/SEO, Cloudflare Community forum, WP Tavern comments.

**Rule for every email:** one paragraph, the reader's own number quoted back, the tool link, no ask beyond "check my arithmetic".

## 9. Promotion into skmtools

1. Rebuild in skmtools' own stack at `/tools/ai-crawler-edge-checker/` from this page's markup.
2. Re-read the Cloudflare docs page for menu names and the OpenAI/Anthropic/Perplexity crawler pages; bump the "read on" date in the footer. Cloudflare renamed this menu in November 2026 and will rename it again.
3. Keep the three-fact strip above the fold and the surface table full width.
4. Ship the JSON-LD from section 6.
5. Add the reciprocal link from `/tools/ai-crawler-audit/`.
6. Design source: `designs/layouts/ai-crawler-edge-checker/`.

## 10. Risks

- **Not advice, arithmetic.** The page must never say "you should allow AI crawlers". It prints points; the owner chooses. Keep the training panel neutral in both directions.
- **Cloudflare menu names drift.** Every UI reference carries "as of 22 December 2026" and links the docs page.
- **Weights are editorial.** Stated in three places: method, meta description of the model, and the outreach email. If a reader disputes a weight, the formula lets them change it.
- **No accusation.** Nothing on the page alleges intent by Cloudflare. The Bingbot effect is reported as a measured outcome of one test on one plan, attributed by name and date.
- **Brand safety:** no death, disaster, politics, or named individual's alleged wrongdoing. Clear on every axis in `config/brand-safety.md`.
