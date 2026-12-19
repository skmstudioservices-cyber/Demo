# PM Surya Ghar stopped taking new applications. Your old one is still on a clock.

*Publish-ready draft · target: skmtools, `/tools/surya-ghar-archive-clock/` · written 20 December 2026*

---

On 18 December 2026 the Ministry of New and Renewable Energy confirmed what thousands of households had already guessed from a dashboard that would not move: no new non-ULA applications are being accepted. The press release put the active non-ULA queue at 72 lakh applications and the households already sanctioned under the ULA model at about 28 lakh, against a target of one crore households by 31 March 2027. (MNRE press release, PIB, 18 December 2026.)

Two numbers from the same week make the queue easier to picture. As of 17 December 2026, 62.9 lakh rooftop installations had been facilitated, against more than 93 lakh applications showing on the dashboard. (The Hindu, 18 December 2026.) Subtract one from the other and roughly 30.1 lakh applications are sitting behind an installation that has not happened yet. That subtraction is ours; the two figures are theirs.

The market read the news immediately — solar module stocks fell, in some cases by around 10% on the day, on the expectation that a stopped pipeline means a stopped order book. That is a market story and it belongs to the market pages.

The household story is narrower and more urgent. If you have already applied, nothing has been cancelled. But something has started ticking, and almost nobody with an application in the queue knows it exists.

## The rule most applicants have not read

MNRE issued an Office Memorandum on 23 November 2026 setting out when an application becomes eligible for archiving. It contains two conditions, and only one of them is ever running on your file. (Office Memorandum, 23 November 2026, as reported by Livemint, 19 December 2026.)

**Fifteen days, if no vendor has been selected.** Your submission date starts the clock. If a vendor is not selected within fifteen days, the application becomes archivable.

**Forty-five days, if a vendor has been selected.** The clock moves. It now runs from the date the vendor was selected, and if the installation is not completed within forty-five days of that selection, the application becomes archivable.

The detail that catches people is the word *replaces*. Naming a vendor does not pause the fifteen days and it does not add to them. It swaps the rule. A household that names a vendor on the fifteenth day gets forty-five days from that day — not sixty from submission, and not forty-five from submission.

The memorandum also states the consequence, and it is the sentence worth reading twice: an archived applicant loses the original application date. Archiving rounds ran on 30 November 2026 and were scheduled for 10, 20 and 30 December 2026. (Livemint, 19 December 2026.)

## What the page computes, and what it refuses to

We built a clock, not a status page. You enter the date you submitted, whether a vendor has been selected, and the date the vendor was selected if one was. It returns three things: the date your application becomes archivable, how many days remain from today, and which of the announced rounds is the first one on or after that date.

The arithmetic is one line, and we print it on the page so you can do it by hand:

> **archive_date = submission × w₁ + vendor_date × w₂ + 15 × w₃ + 45 × w₄**
>
> where the weights are (1, 0, 1, 0) if no vendor has been selected and (0, 1, 0, 1) if one has.

Four weights, exactly two of them ever non-zero, because an application is in one lane or the other and never in both. Nothing is averaged, nothing is estimated, and no figure is smoothed to look plausible.

A worked example, so you can check it against your own file. Submitted 1 December 2026, vendor selected 5 December 2026, counting from 20 December 2026. Vendor lane is active, so the weights are (0, 1, 0, 1): 5 December plus 45 days is **19 January 2027**. That is **30 days** from 20 December. Grace used is 15 of 45 days, or **33.3%**. And no archiving round is named after 30 December 2026, so this date currently falls outside every announced round — which is a fact about the published calendar, not a promise about what happens next.

A second example, the other lane. Submitted 2 December 2026, no vendor selected, counting from 20 December 2026: 2 December plus 15 days is **17 December 2026**, which is **3 days before** the count-from date. The condition is already met, and the first announced round on or after that date is **20 December 2026**.

Run your own dates before the next round. The page stores nothing, sends nothing, and makes no network request at all — it works with the wifi off.

## What we will not tell you

The page prints no reopening date, no slot count and no subsidy amount. Not because those things are uninteresting, but because the public record we built it from, dated 18 and 19 December 2026, does not contain them. MNRE's reported position is that slots will be notified on the national portal. Any site showing you a reopening date today is either quoting the portal or guessing, and it is usually guessing.

We also will not tell you whether your particular file has been archived. The calculator gives you the date the condition is met. The rounds are when archiving was scheduled to run. The gap between those two facts is exactly where a confident-sounding website becomes a liability.

And a note on the two derived figures in our table, because a derived number should never hide: 72 lakh plus 28 lakh is 1,00,00,000, which lands exactly on the one crore target; 93 lakh minus 62.9 lakh is 30.1 lakh. Both are arithmetic on figures published by MNRE and The Hindu in the week of 18 December 2026. Neither is a new measurement.

## FAQ

**Does a selected vendor reset the fifteen days?**
It replaces them. Once a vendor is named, the applicable condition in the 23 November 2026 memorandum is the forty-five-day installation clock measured from the selection date, not the fifteen-day unmatched clock.

**Is my application gone if it is archived?**
The one consequence the memorandum states is that an archived applicant loses the original application date. Whether a file can be revived, and whether a revived file keeps any priority, is not something we will assert.

**When do new applications open again?**
No confirmed reopening date exists in the public record we worked from. MNRE's reported position, as of 18 December 2026, is that slots will be notified on the national portal.

**Why does the calculator ask for a "count from" date?**
Because the answer changes as the calendar moves. Set it to 30 December 2026 and you see which files the last scheduled round of the year would catch. Set it to today and you see where you stand now.

---

*Every figure in this piece carries its publication and date. Sources: MNRE press release, PIB, 18 December 2026; The Hindu, 18 December 2026; Office Memorandum of 23 November 2026 as reported by Livemint, 19 December 2026. Two figures are this page's own arithmetic on those sources and are labelled as derived. No search-volume claim is made anywhere in this piece.*
