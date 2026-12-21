# The AI crawler audit: what GPTBot, ClaudeBot and PerplexityBot can still reach on your site

**Slug:** `ai-crawler-audit` · **Type:** tools · **Tier:** T1 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-21 · **Publish by:** 2026-12-24 · **Hard stop:** 2027-01-20
**Source trend:** <https://news.ycombinator.com/item?id=50976255> — 20 December 2026, 12:37 UTC

---

The thread reached 1,380 points and 598 comments by the morning of 21 December, and it is not really about Anthropic. It is the moment a site owner discovers that the file ignored since 2011 is now the only lever they hold over the machines reading their pages. That lever cuts both ways: the same `Disallow` that opts you out of training can delete you from the answer a customer is reading right now.

## What the top 1,000 sites are doing — and getting wrong

incredible.one fetched live `robots.txt` files for 13 AI crawlers across the top 1,000 reachable Tranco domains on 16 December 2026, published under CC BY 4.0. Of those domains, 677 serve a valid `robots.txt`, and 236 of the 677 — 34.9% — apply a sitewide `Disallow: /` to at least one AI crawler. That is 23.6% of the whole sample. (incredible.one, "How websites distinguish AI training from search", snapshot 16 December 2026.)

The interesting number is the split. Of the 174 domains that block `GPTBot`, the training crawler, 89 also block `OAI-SearchBot` — and 85 do not. Those 85 opted out of training while staying inside ChatGPT's search answers. The same shape holds for Anthropic: 173 sites block `ClaudeBot`, 100 also block `Claude-SearchBot`, leaving 73 that keep Claude's search crawler open. Sixty-three domains run the split on both pairs at once. (Same source, same date.)

The rest block everything and take the visibility hit with it. `CCBot` and `Bytespider` draw the widest blocks at 186 sites each, then `GPTBot` (174), `ClaudeBot` (173), `Meta-ExternalAgent` (152), `Google-Extended` (143), `Applebot-Extended` (142), `Amazonbot` (138), `anthropic-ai` (135), `PerplexityBot` (131), `ChatGPT-User` (105), `Claude-SearchBot` (100) and `OAI-SearchBot` (89). (Same source, 16 December 2026.)

Read that last row twice. The least-blocked crawler in the top 1,000 is the one that puts a page into ChatGPT's answers; the most-blocked are the two that feed training corpora. At scale the web makes the distinction. Most individual sites do not.

## Three classes, one sentence each

Vendors document the difference themselves.

**`ClaudeBot` collects content "that could potentially contribute to" training.** Anthropic says a restriction signals that future material should be excluded from its training datasets. `Claude-SearchBot` "navigates the web to improve search result quality", and blocking it "prevents our system from indexing your content for search optimization"; `Claude-User` fetches a page because a person asked. (Anthropic Help Center, page dated 4 November 2026.)

**`GPTBot` trains; `OAI-SearchBot` searches.** OpenAI states the two settings are independent, that a site can allow search while disallowing training, and that a `robots.txt` change takes about 24 hours to reflect in search. `ChatGPT-User` is a user-initiated fetch, and OpenAI warns that "`robots.txt` rules may not apply" to it. (OpenAI, "Overview of OpenAI Crawlers".)

**`Google-Extended` and `Applebot-Extended` are opt-outs bolted onto crawlers that already exist.** They withdraw content from generative training without touching Googlebot, AI Overviews, Siri or Spotlight.

One more detail. Since 30 October 2026 Anthropic also reads a general "no AI training" signal modelled on the IETF `aipref` work — but a rule naming `ClaudeBot` directly overrides it. And a `robots.txt` entry is a published policy under RFC 9309, not a wall: it binds the operators who say they honour it, and nobody else.

## The block that splits training from search

A crawler uses every group that names it, and falls back to `User-agent: *` only when no group does. So two named groups can hold opposite instructions without contradicting each other.

```robots
# --- training and scraping crawlers: opted out ---
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: anthropic-ai
User-agent: CCBot
User-agent: Bytespider
User-agent: Meta-ExternalAgent
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Amazonbot
Disallow: /

# --- search and user-fetch crawlers: kept visible ---
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: ChatGPT-User
Allow: /

Sitemap: https://example.com/sitemap.xml
```

And the one line not to write: `User-agent: *` followed by `Disallow: /`. It removes Googlebot, Bingbot and all four search crawlers above in one stroke — the commonest way a site that meant to opt out of training ends up invisible instead.

## The score, printed

The tool reads your file the way a crawler does — named group first, wildcard only as a fallback, longest match wins, `Allow` wins a tie — and returns a number out of 100:

$$score = 60 \times \frac{\text{search crawlers allowed}}{4} + 25 \times \frac{\text{training crawlers named}}{9} + 10 \times \text{sitemap} + 5 \times \text{llms.txt}$$

Search access carries 60 points because it costs you customers rather than content: 15 each for `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` and `ChatGPT-User`. Deliberate control carries 25 — 2.78 points per training crawler your file names, allow or block, because the axis measures whether you decided. A sitemap is 10 and a real `/llms.txt` is 5; only 147 of the top 1,000 domains publish one, 14.7%, and 28 of those also block a crawler. (incredible.one, 16 December 2026.)

Run against the sample file in the tool — `GPTBot` disallowed, everything else inherited from a `User-agent: *` group that only closes `/admin/`, one sitemap, no `llms.txt` — the arithmetic is 60 × (4/4) = 60.0, plus 25 × (1/9) = 2.8, plus 10, plus 0: **72.8 out of 100**. The split block above scores 95.0 on its own, and 100.0 with an `llms.txt` published.

## What a network-level block does that this does not

The thread's real subject was harder blocking: an nftables table and a Cloudflare WAF rule built from Anthropic's five registered ASNs and its published crawler addresses. One measurement on 20 December 2026 counted 7,437 IPv4 addresses across 17 prefixes and two `/48` IPv6 blocks — and found the trap. The blocklist covers `160.79.104.0/21`, which contains the address your own calls to `api.anthropic.com` return from, so loading it on a server that calls the Claude API drops its own replies unless an established-connection rule sits above the drops. (dev.to, "7,437 IPv4s: blocking Anthropic, measured", 20 December 2026.) Edge rules avoid that, but a static list rots: 13 of the 15 published crawler entries are single `/32` addresses inside Google Cloud ranges.

Policy and enforcement answer different questions: use `robots.txt` to state what you want, a WAF rule only for operators who will not read it.

## FAQ

**Does blocking GPTBot remove me from ChatGPT?**
No. The settings are independent: `GPTBot` is the training crawl, `OAI-SearchBot` decides whether you appear in ChatGPT search answers.

**Will blocking ClaudeBot cost me Claude citations?**
Not by itself. Anthropic runs three agents — `ClaudeBot` for training, `Claude-SearchBot` for search indexing, `Claude-User` for pages a person asked about. Block the first, keep the other two.

**Does robots.txt actually stop a crawler?**
It is a request defined by RFC 9309 that operators promise to honour — not authentication, not a firewall. Enforcement belongs at the CDN or WAF.

**What is llms.txt, and does it matter?**
A Markdown file at the site root describing the site for language models. Adoption is thin: 147 of the top 1,000 domains published a verified one, 14.7%, measured 16 December 2026. Worth 5 points here, not 50.

**Is a sitewide block ever right?**
Yes — for staging hosts, API endpoints and anything nobody should index. The mistake is applying it to a site you want customers to find.

---

**Run the audit on your own file** — paste your `robots.txt`, get the score, the per-crawler verdict and the block to copy. It runs in the browser and sends nothing anywhere.

*Every figure above carries its source and date. The 16 December 2026 benchmark is a third-party snapshot published under CC BY 4.0 by incredible.one.*
