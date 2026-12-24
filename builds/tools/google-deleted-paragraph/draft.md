# Google said far fewer people click through. Then it deleted the post.

*Publish-ready draft · skmtools · target keyword: "does ai search reduce clicks" · 24 December 2026*

On 15 December 2026, Google's Cloud blog published a post about AI crawlers. In it, two Google Cloud employees wrote a sentence that the rest of the web had spent two years asking Google to say out loud: **"Far fewer people click through to see the source."**

Six days later, the post was gone.

TechCrunch reported the removal on 21 December 2026 and carried Google's explanation. A Google spokesperson said the post "was framed too broadly and didn't reflect Google Search's guidance", and added: "We removed the post to avoid confusion, and we're sorry for the editorial lapse." The Verge published the same statement on 22 December 2026, alongside the full text of the passage that had been removed.

## What the post actually said

The passage, as The Verge reproduced it on 22 December 2026:

> "For twenty-five years, the contract between websites and crawlers was simple: a bot indexes your HTML, ranks it against competitors, and hands a human ten blue links to click. That was SEO.
>
> That contract is breaking. AI answer engines … don't crawl to build an index of links. They ingest page content directly, summarize it, and hand the user one answer. Far fewer people click through to see the source. If those crawlers can't parse your page, your product or your content doesn't make it into the response. There's no ranking penalty to notice. You're just absent."

The post was written by Vinod Muralidhar and Mike Hansen of Google Cloud, per The Verge, and was first spotted by Search Engine Roundtable before it came down (TechCrunch, 21 December 2026).

## The other side of the ledger

Google's Search arm has said something different, repeatedly, and each of those statements has a date too.

In August 2025, Liz Reid, Google's vice president and head of Search, said total organic click volume from Google Search to websites had been "relatively stable year-over-year" (reported by TechCrunch, 21 December 2026). In July 2025, Google disputed Pew Research Center's methodology in a study that found users were less likely to click a link when their results included AI Overviews (same source).

Then, in October 2026, on its third-quarter earnings call, Google said its Search ad revenue growth was slowing, and that it would scale ads in AI Overviews and AI Mode to more users and queries, and bring them to international markets (TechCrunch, 21 December 2026).

And in a Decoder interview in November 2026, Google CEO Sundar Pichai said he "very much" disagrees that Google Zero is real, and that "it hasn't happened in the last many years" (The Verge, 22 December 2026).

One date sits underneath all of this. On 30 September 2026, Judge Amit Mehta dismissed Penske Media Corporation's case against Google, ruling that no crawl-for-traffic contract exists between Google and publishers; Penske is appealing (TechCrunch, 21 December 2026). The deleted post called that contract "simple" and then said it was "breaking".

## Why it matters to a small site in India

If you run a site that earns its traffic from search, the question you actually have is not who is right. It is whether the sentence is safe to repeat, and for how long.

That is a question with an answer you can compute, so we built one. The **citation score** takes a statement and your publish date and returns a number out of 100:

**CRS = 40·W + 20·(min(n,3)/3) + 20·P + 20·max(0, 1 − age/60)**

- **W — 40 points.** Is the statement still standing? A withdrawn statement scores zero on the heaviest term.
- **n — 20 points.** How many independent outlets carry it, capped at three.
- **P — 20 points.** Can you read it at the source, or only through a press report?
- **age — 20 points.** Days since the statement's date. The term falls to zero at 60 days.

Run the deleted sentence on 24 December 2026 and it scores **47.0**: zero for the withdrawal, 20 for three outlets, 10 because the original page is gone and you can only read it in The Verge's reproduction, and 17 because it is nine days old. The verdict that comes back: quote it only if you also say it was withdrawn.

Run Google's own reply to TechCrunch the same day and it scores **92.3**: still standing (40), two outlets (13.3), a direct statement you can attribute (20), three days old (19.0).

Same company, same week, two very different numbers. That gap is the reason the tool exists.

## What to do with it

Nothing on this page tells you what to do about your own site, and none of it is advice. But the practical question underneath the news is a technical one: can the crawlers that feed AI answers actually read your pages? That is the question the deleted post was selling an answer to, and it is the question the skmtools AI-visibility audit checks — whether an AI crawler can parse your site, and whether an answer engine can quote it.

If you want to check that today, [run the free AI-visibility audit](https://skmtools.pages.dev/ai-visibility-audit/?src=deleted-paragraph). One page, your own numbers, no email wall.

If you want the numbers behind the other half of the argument, the [AI search click-loss register](/builds/tools/ai-search-click-loss/) collects eight studies with their sample sizes, and the [AI click haircut](/builds/tools/ai-click-haircut/) turns a click-loss rate into rupees.

## FAQ

**Did Google admit that AI search reduces clicks?**
A Google Cloud blog post published on 15 December 2026 said that with AI answer engines "far fewer people click through to see the source". Google removed the post on 21 December 2026 and said it "was framed too broadly and didn't reflect Google Search's guidance". A Google team published the sentence; Google then withdrew it. Quote it with both dates.

**What is Google Zero?**
The term for a future in which AI Overviews, AI Mode and Gemini replace the click-through traffic websites depend on. Google's CEO said in November 2026 that he "very much" disagrees it is real (The Verge, 22 December 2026). The deleted post did not use the term.

**Can I still read the deleted post?**
Not at the original URL. The full quoted passage is reproduced in The Verge's report of 22 December 2026, and TechCrunch reported the removal on 21 December 2026.

**How long does a statement stay quotable?**
On the ledger's arithmetic, the recency term is gone at 60 days and the withdrawal term never comes back. A withdrawn sentence keeps its zero on the heaviest weight for as long as it is withdrawn, however many outlets carried it.

**Does this mean my traffic is falling?**
This page does not measure your traffic. It records what Google has said, with dates, and scores how safe each statement is to quote. Your own numbers come from your own analytics.

---

*Sources: TechCrunch, Sarah Perez, 21 December 2026 — techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/ · The Verge, Jess Weatherbed, 22 December 2026 — theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites. Quotes are reproduced as those outlets published them. This is a dated record of what was said, not legal or SEO advice.*
