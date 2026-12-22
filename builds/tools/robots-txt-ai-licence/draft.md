# Robots.txt AI licence generator — publish-ready landing copy

**Target:** skmtools `/tools/robots-txt-ai-licence/`
**SEO title:** Robots.txt AI Licence Generator | Block Training, Keep AI Citations
**Meta description:** Write the robots.txt that refuses AI training and keeps the crawlers that cite you. Scores training exposure and citation reach across 14 documented paths.
**H1:** Your robots.txt is a licence now. Write the three clauses that refuse the training and keep the citation.

---

## The week the argument stopped being about firewalls

On 18 December 2026 Anthropic published *Expanding our safeguards on AI research*. From its next Opus model, it said, public users would be blocked from LLM pretraining research and released models' AI R&D capability would be capped, while its own internal research models stayed uncapped.

The reply arrived the next day, as a licence. `MITNC-1.0` — "MIT + NO CLAUDE" — was created on 19 December 2026 at 13:24 UTC and posted to Hacker News at 16:14 UTC, reaching 2,153 points and 534 comments (read 23 December 2026). It grants MIT-style terms to everyone except Anthropic, PBC, and reserves text-and-data-mining rights, citing EU DSM Directive Article 4(3).

A day later the argument arrived as a firewall. "Block Anthropic traffic from your websites" reached Hacker News on 20 December 2026 and drew 1,653 points and 654 comments. Its repository was wiped eight hours after posting, its README left reading "Removed".

Three artefacts, three days, one question. One reader noted Claude "is pretty good about using their claimed agent string, and they do honour robots.txt"; another noted the IP list "does not intercept Common Crawl or third-party datasets, shared cloud egress, or proxied connections". Several business owners said the thing that decides the design: *if you are a business, you cannot afford to be ignored by AI.*

Both are true at once — which is a distinction to write down, not a contradiction to resolve.

## The distinction nobody was writing down

Every one of the six major operators publishes **two different crawlers** — one that trains, one that answers — named separately on purpose.

OpenAI puts it plainly: "Each setting is independent." Disallowing `GPTBot` signals your content should not train its foundation models. Allowing `OAI-SearchBot` keeps you eligible for ChatGPT search answers, and OpenAI says its search systems adjust about 24 hours after a change.

Anthropic runs three robots. `ClaudeBot` is, in its own words, "our training crawler". `Claude-SearchBot` "navigates the web to improve search result quality for users". `Claude-User` fetches a page because a person asked. Disabling the first excludes future material from training; disabling the second reduces your visibility in search.

Google is the case most people get wrong. `Google-Extended` limits whether your content trains and grounds Gemini, and Google states it "doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal" — there is no Google-Extended crawler; Googlebot records the token's status as it crawls (Search Central, 24 November 2026). Keep Googlebot, refuse Google-Extended.

Then the trap that costs visibility silently. Apple's documentation (published 4 September 2026) says that if a robots.txt mentions Googlebot but not Applebot, **the Apple crawler follows the Googlebot instructions**. Write a careful file for Google, forget Apple, and Applebot reads your Googlebot lines as its own.

## What the standard is about to add

On 16 November 2026 the IETF published `draft-kelley-aipref-training-preference-signal-01` — Standards Track, authored by K. Kelley of Anthropic, expiring 20 May 2027. It adds no new syntax. It defines one policy token, `__usage_ai-training`, written as an ordinary group:

```
User-agent: __usage_ai-training
Disallow: /
Allow: /press-kit/
```

That reads as "no AI training, except under /press-kit/". Two details matter. A wildcard group (`User-agent: *`) **must not** be read as matching the policy token, so a bare `Disallow: /` does not express this preference. And specific expressions take precedence over general ones — which is why Anthropic says its `ClaudeBot` rules win over the token where both exist.

Three operators have moved. Anthropic has recognised the signal since 30 October 2026. OpenAI said on 30 October 2026 it will honour it "in the coming months". Google says it "intends to support" it in early 2027 (Search Central, updated 24 November 2026).

So a robots.txt that names only vendor tokens will be half-obsolete within a quarter. One that names the tokens *and* states the policy is not.

## The tool

Below is a generator, not an article about one. Pick the training paths to refuse and the citation paths to keep; it writes the file in the order that matters — token, refusals, allows — with an optional carve-out folder written as an `Allow:` line after each `Disallow:`.

It then scores what you wrote, because "I blocked the AI" is not a result you can check. Two numbers, out of 100: **training exposure**, the weighted share of the training surface still open, and **citation reach**, the weighted share of the answering surface still open. The weights are the page's own ranking of how much crawl surface each of the fourteen documented paths carries, printed in the ledger so you can disagree. The grade is read off the pair, never off one composite, so no input can raise an axis by quietly lowering the other.

**Allow everything: grade C. Refuse everything with one `Disallow: /` for every agent: grade D.** A blanket block is not a stronger version of a targeted one; here it is worse, because it closes the answering crawl without closing the training crawl any further than a named refusal does.

The file that grades A refuses six training crawlers by name, allows eight citation crawlers by name, and states the policy token for whichever operator adopts it next.

## What this file cannot do

A robots.txt is a **request**. RFC 9309 is voluntary; it binds a crawler that chooses to read it, and the six operators above each say theirs does. It does not bind a scraper that ignores it.

**User-initiated fetches skip it.** Perplexity says `Perplexity-User` "generally ignores robots.txt" because a person asked. Meta says `Meta-ExternalFetcher` may bypass it. A reader pasting your page into a chat is outside every instruction you can give.

**It is not retroactive.** A disallow governs future fetches and does not remove content already collected.

**And blocking CCBot has a second cost.** Common Crawl warns its dataset also feeds search-indexing uses, so a CCBot disallow can reduce discoverability in places you did not mean to close (Common Crawl, 13 February 2024).

Not legal advice: the IETF token is an Internet-Draft that expires on 20 May 2027.

## FAQ

**Does blocking Google-Extended hurt my Google rankings?**
No. Google states it does not impact a site's inclusion in Search and is not a ranking signal. Blocking Googlebot to keep content out of Gemini, on the other hand, would cost you Search.

**If I block GPTBot, will I disappear from ChatGPT?**
Not if `OAI-SearchBot` stays allowed. OpenAI documents the two settings as independent. Allow about 24 hours for a change.

**What are the three clauses?**
A policy-token group (`User-agent: __usage_ai-training` then `Disallow: /`), one `Disallow: /` per training crawler you refuse, and one `Allow: /` per citation crawler you keep.

**Why name Applebot separately?**
Because Apple's crawler follows Googlebot's rules when your file does not name Applebot.

**Does any of this actually stop AI training?**
It stops the operators that honour robots.txt — all six named here — for future crawls. It does not stop scrapers that ignore it, and it does not un-train anything.

---

*Copy the file, then check what the crawlers can still reach with the [robots.txt audit](/tools/ai-crawler-audit/). If you would rather someone else handled it, that is what the visibility audit is for.*

---

**Word count:** 1198 (body from the first H2 through the FAQ, excluding front matter and the closing CTA).
