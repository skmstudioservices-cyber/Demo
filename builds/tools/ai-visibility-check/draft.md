# Google's AI answer is taking your clicks. Here is the six-check test for whether it can even read you.

*Publish-ready draft · target keyword: ai search visibility check · site: skmtools*

---

On 3 April 2026, two researchers posted a field experiment to SSRN that most small business owners never saw. Saharsh Agarwal of the Indian School of Business and Ananya Sen of Carnegie Mellon University had recruited 1,065 US desktop Chrome users, logged 68,089 of their searches between 7 January and 10 February 2026, and randomly switched Google's AI Overviews on and off. Where an AI Overview appeared, outbound organic clicks to websites fell 39.8%. Zero-click searches rose 34.5%. (Agarwal & Sen, SSRN 6513059, posted 3 April 2026, revised 8 July 2026.)

A second experiment, posted to arXiv on 18 August 2026 and reported by PPC Land on 17 November 2026, pushed 1,100 US users entirely into Google's AI Mode for a week. Their click-through to outside websites fell 18.8 percentage points against a control group, and they were 11.2 points more likely to go and search on Bing, DuckDuckGo or Yahoo. (Wang, Metaxa, Gleason, Wilson & Bart, arXiv:2608.18352, 18 August 2026. Preprint, not peer reviewed.)

Two randomised studies, two different designs, the same direction. That is the strongest evidence anyone has that the answer box is now where the click goes to die.

## What that means if you run one clinic, one salon, one coaching centre

The studies were run on American users and say nothing directly about a dentist in Lajpat Nagar. But the mechanism is not American: when Google answers the question on the results page, the searcher does not need your page. And AI Mode has been live in India since 24 June 2025, in English and Hindi for everyone since 8 September 2025, and in Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu since 8 October 2025 (Google India blog, three posts, those dates).

Nine languages, one country, and local business websites built for a different search engine. So the useful question is narrower than "how do I get my traffic back": **can an AI system read my site at all?**

## The mistake that costs more than the rest combined

Most advice about AI search starts with content. Write longer answers. Add FAQs. Publish more.

Start somewhere else. Start with `robots.txt`.

eSEOspace read the robots.txt of the 10,000 most popular websites on 17 November 2026, reaching 7,183 of them. 12.2% block OpenAI's GPTBot by name. 3.5% block OAI-SearchBot — the crawler that feeds ChatGPT's search answers rather than its training. 3.3% block Anthropic's Claude-SearchBot. And 12.5% publish a valid `llms.txt`. (eSEOspace, AI Crawler Access Study, scan of 17 November 2026.)

The blocking is a *choice*: someone was told that blocking AI protects their content, and the same rule that keeps a training crawler out can keep a search crawler out too.

If your robots.txt says `Disallow: /` under the wrong user-agent, nothing else on this list matters. You can write the best FAQ in Delhi and the crawler still sees a locked door. That one line outweighs the other five checks combined, and it takes ninety seconds to read.

## Six checks, one number

We turned that into a free tool: the **AI Search Visibility Check** at `/ai-visibility-check/`. No signup, no email. You answer six questions about your own site — all things you can see in a browser tab — and it returns a score out of 100, a fix list ranked by points recovered, and an estimate of the clicks the AI answer is already taking from you.

The six checks and their weights:

| Check | Points | Why that weight |
|---|---|---|
| AI search crawlers allowed in robots.txt | 25 | A blocked crawler sees nothing. This gates everything below it. |
| Copy present in the HTML, without JavaScript | 20 | Most AI fetchers read the raw response, not a rendered page. |
| LocalBusiness schema with name, address, phone | 15 | Tells the system which business and which city the page is about. |
| A plain-text question-and-answer block | 15 | The shape an AI answer copies from. |
| sitemap.xml present, last modified within 90 days | 15 | Says what exists and that it is current. |
| `/llms.txt` present | 10 | A short map of your key pages for AI systems. |

The weights are a judgement, not a measurement, and the page says so. The research sets the size of the prize; the weights are an argument about what blocks what.

The click-loss panel uses the sourced numbers instead of a guess:

$$\text{clicks after} = \text{clicks today} \times (1 - \text{share of searches with an AI answer} \times 0.398)$$

where 0.398 is the 39.8% from Agarwal and Sen and the share is yours to set. At 4,200 organic clicks a month and a 42% AI-answer share — the trigger rate in that study's sample — that is 3,498 clicks left and 702 gone every month. Set the share to 20% and the loss halves. The point is not the exact figure. The point is that the figure is arithmetic you can check, not a percentage someone quoted at you.

## What to do with your score

A worked example, because a score with no example is a horoscope. Take a single-location dental clinic: no crawler access, copy rendered by JavaScript, schema present, no answer block, sitemap dated 12 October 2026, no `llms.txt`.

Score: 0 + 0 + 15 + 0 + 15 + 0 = **30 out of 100** — "Invisible". The fix list is then mechanical: unblock the AI search crawlers (25 points), move the service copy into static HTML (20), write six real patient questions with two-sentence answers (15), publish `llms.txt` (10). That is 70 points from four changes, none needing a developer for more than an hour.

The fix list sorts by points, not by interest: crawler access first, every time.

## FAQ

**Can ChatGPT read my website?**
Only if the crawler is allowed in and the text is in the HTML. Blocking GPTBot or OAI-SearchBot stops it at the door; a page that renders its copy in the browser shows the crawler an empty shell. Both are visible in a browser tab in under two minutes.

**Why did my Google clicks drop when AI Overviews appeared?**
Because the answer on the results page answered the question. In the randomised experiment, outbound organic clicks fell 39.8% where an AI Overview appeared and zero-click searches rose 34.5% (Agarwal & Sen, SSRN, 3 April 2026). That was a causal design — the same searchers, randomly shown or not shown the Overview — not a before-and-after comparison.

**What is an llms.txt file and do I need one?**
A plain-text file at `/llms.txt` listing your key pages with a line about each. 12.5% of the top 10,000 sites published a valid one as of 17 November 2026 (eSEOspace). Cheap to add, worth 10 points here — but it is the last 10 points, not the first 25.

**Does blocking GPTBot stop Google from using my content?**
No. GPTBot is OpenAI's crawler; Google-Extended is a separate control token governing Google's use of content in Gemini training. Blocking every AI user-agent is a legitimate choice, but it is a choice about being cited — make it deliberately, not as a side effect of a security plugin's default.

**Will this get my business into ChatGPT's answers?**
Nobody can promise that, and any page that does is selling you something. This measures whether the door is open and the page legible — necessary, not sufficient.

---

*Every figure above carries its source and date. The 39.8% study used US desktop Chrome users recruited through a paid panel; the 18.8-point study used 1,100 US users over one week and is a preprint. Neither measures Indian local businesses — read them as the size of the effect, not a forecast.*

**Run the free check → `/ai-visibility-check/`**
**Want the competitor gap? The paid audit runs the same six checks on the three businesses above you.**
