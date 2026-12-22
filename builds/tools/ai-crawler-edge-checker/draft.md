# Is Cloudflare blocking ChatGPT from your site? Score the settings, not the label

*Publish-ready draft · target 800–1,200 words · every figure carries a source and a date · landing-page copy, so the tool sits above the fold on the built page*

---

On 5 December 2026, on a live site running Cloudflare's free plan, someone switched **Search** to Block and then ran Bing's own live URL test. Bingbot got HTTP 403. Googlebot, under the same conditions, was not affected by any AI setting at all. The test was published on 17 December 2026 ([dev.to, Yunus Ertürk](https://dev.to/yunuserturk/cloudflares-ai-crawler-settings-tested-what-blocks-chatgpt-and-what-quietly-blocks-bing-b7f)).

That is the shape of this problem: the setting that sounds most protective hits a search engine, and the one that sounds most protective of your content does not stop ChatGPT reading your page.

## What actually blocks whom

Cloudflare sorts AI traffic into three behaviours ([Cloudflare docs](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)): **Search** (crawlers that index your content to answer questions later), **Agents** (activity acting in real time for a person, such as chat fetch bots) and **Training** (crawlers taking your content to train or fine-tune a model). Each takes Block, Block on pages with ads, Allow, or — Training only — Disallow, which writes the refusal into `robots.txt` and, with Bot Preference Sync on, blocks at the edge. New domains default to Allow on all three (same docs, read 22 December 2026).

Two measured consequences matter more than the labels.

**Blocking training is free.** With only GPTBot blocked in AI Crawl Control, ChatGPT still fetched a fresh URL and read the page title, because it uses a different fetcher when a person asks about your page ([dev.to, 5 December 2026](https://dev.to/yunuserturk/cloudflares-ai-crawler-settings-tested-what-blocks-chatgpt-and-what-quietly-blocks-bing-b7f)). You can opt out of the training corpus without losing a single AI surface. That is the cheapest decision on the board and most sites have not made it deliberately.

**The edge does not always agree with your `robots.txt`.** On 26 November 2026, a site whose `robots.txt` said `Allow` for PerplexityBot was refused with a 403 on every page, in both runs ([twopeas.my](https://twopeas.my/blog/cloudflare-ai-crawl-control/)). The reverse happens too: three crawlers named in `Disallow` in that same file were served normally.

The scale of that gap is the number worth quoting. On 12 December 2026, a scan of 1,000 small-business sites found 247 behind Cloudflare that answered a normal browser. Of those, **35 refused at least one of four AI crawlers**, nearly always with a 403 — ClaudeBot 33 times, GPTBot 27, PerplexityBot 22, OAI-SearchBot once. Of the 22 refusing PerplexityBot, **exactly one said so in its own `robots.txt`** ([maruostudio.com](https://maruostudio.com/en/blog/cloudflare-blocking-ai-crawlers/), corrected 19 December 2026).

Twenty-one sites were blocking an AI search crawler with a rule nobody had written down, and 22 of the 35 refused the same three names while letting ChatGPT's search crawler through — a pattern that looks like a policy and is more likely a copied rule.

## Why the `curl` test is not enough

The standard advice is to send each bot's user agent with `curl` and read the status code. It is half a test: a real crawler is also checked by IP, so a `200` proves the user agent is no longer refused, not that the crawler has ever visited ([amdsaad.com, 3 December 2026](https://amdsaad.com/lab/cloudflare-blocks-ai-training-crawlers)).

One site's own Cloudflare dashboard, on 12 December 2026, counted 154 AI crawler requests in 24 hours: ClaudeBot made 4 and none succeeded, GPTBot 2 and none succeeded, while ChatGPT-User — the fetcher that runs when a person asks ChatGPT to read a page — was allowed 10 and was unsuccessful on 8 ([shariarbijoy.dev](https://www.shariarbijoy.dev/blog/cloudflare-blocking-chatgpt-claude-perplexity-ai-crawlers)). Your edge refuses traffic your policy says you welcome, and only the dashboard shows it.

## The part nobody has built

Every article on this subject tells you how to test. None answers the question you have after reading your settings: **given the three policies I chose, which AI surfaces can read me, and what is the cheapest change that recovers the most?** So we built the instrument. [The AI crawler edge checker](https://skm-lab.pages.dev/builds/tools/ai-crawler-edge-checker/) takes your six Cloudflare settings, applies a fixed rule table to them, and prints a reachability score out of 100 across six surfaces — ChatGPT search, ChatGPT reading a page, Perplexity, Claude, Bing and Copilot, and Google. Every point is shown as `weight × status`, so you can audit the arithmetic instead of trusting it.

The weights are 25 / 20 / 20 / 15 / 10 / 10 — an editorial ordering, not measured traffic, and the page says so. Take the setting most sites in that scan appear to be running: Search on Block, Training on Disallow, Agents on Allow.

- ChatGPT search needs OAI-SearchBot, which is Search-class: 25 × 0 = **0**
- ChatGPT reading a page needs ChatGPT-User, Agent-class: 20 × 1 = **20**
- Perplexity needs PerplexityBot and Perplexity-User; the weakest link is Search: 20 × 0 = **0**
- Claude needs Claude-SearchBot and Claude-User: 15 × 0 = **0**
- Bing and Copilot need Bingbot, which follows the Search policy: 10 × 0 = **0**
- Google needs Googlebot, unaffected by any AI setting: 10 × 1 = **10**

Total: **30.0 out of 100**. Four surfaces dark, one of them a conventional search engine. And the fix ladder names one dropdown: set Search to Allow, recover 70 points, score 100 — while the training opt-out stays exactly where it is, because it never cost anything.

The tool also counts contradictions between your `robots.txt` and your edge, usually the more useful output: a managed block left over from a policy you removed, `Content-Signal: search=yes` above a Search policy set to Block, or a `403` to `curl` that no policy explains — meaning a WAF rule, Bot Fight Mode or a per-crawler switch is blocking and nothing records it.

## What to do this week

Open the tool, set your six values, read the score. Then read the contradiction list before the score — a contradiction is a bug, a low score may be a choice. Take the top fix: one dropdown, with the new score printed before you touch anything. Re-test with the real bots rather than `curl` — ChatGPT logged out asking for a fresh URL, Bing Webmaster Tools' live URL test — and use a new query string each time so no cache can answer for you. If a surface is still dark after the change, the block is in the WAF, which is a different job.

Cloudflare serves managed `robots.txt` directives on more than 3.8 million domains, defaulting to `search=yes, ai-train=no` with no `ai-input` signal ([Cloudflare blog, 24 September 2025](https://blog.cloudflare.com/content-signals-policy/)). They appear only when Sync is on and a policy is not Allow ([Cloudflare docs](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)). A file that grants search while your edge refuses it is not a policy; it is a contradiction with a timestamp.

## FAQ

**Does blocking AI training stop ChatGPT reading my site?**
No. In the 5 December 2026 test, with only GPTBot blocked, ChatGPT still opened a fresh URL and read its title, because it uses a different fetcher when a person asks about a page. Blocking training costs you nothing in reachability.

**Does Cloudflare's Search policy affect Bing?**
It did in that test: Search set to Block produced HTTP 403 on Bing's live URL test on the free plan, while Googlebot was unaffected by any AI setting. Check your own zone rather than assuming the result carries.

**Why does my `robots.txt` say Allow when crawlers get a 403?**
`robots.txt` expresses a preference and blocks nobody on its own. The refusal comes from the edge — an AI policy, an AI Crawl Control switch, a WAF rule or Bot Fight Mode. Of 22 sites refusing PerplexityBot in the 12 December 2026 scan, one said so in its file.

**Is a `200` to `curl` proof that ChatGPT can read me?**
No. A real crawler is also checked by IP. A `200` proves the user agent is not refused; it does not prove a visit.

**Where are these settings now?**
Security → Settings → filter by Bot traffic → AI Crawler and Agent access policies, as of 22 December 2026. Cloudflare renamed this menu in November 2026 and will again; the docs link is the durable reference.

**Does this tool send my settings anywhere?**
No. It runs entirely in the browser, opens offline, and makes no network request.

---

*Sources: dev.to (17 December 2026, tests 5 December 2026); maruostudio.com (scan 12 December 2026, corrected 19 December 2026); twopeas.my (tested 26 November 2026); shariarbijoy.dev (12 December 2026); amdsaad.com (3 December 2026); Cloudflare blog (24 September 2025); Cloudflare bot-solutions docs (read 22 December 2026). Model weights are SKM Studio's editorial judgement, 22 December 2026.*
