# Your banner says Reject all. Your tags did not hear it.

*Publish-ready draft · skmtools · 19 December 2026 · ~980 words*

---

A privacy research project called OpenDingo published an audit of 40,215 websites visited from the European Union and reported that 42% of them still loaded trackers after the visitor clicked "Reject all". The same audit looked at tracking that fires before consent, at stale JavaScript, and at weak transport settings. Those numbers are the study's own. They have not been independently re-verified for this piece, and the study measured sites reached from the EU, not from India.

The number is worth a moment because of what it is not. It is not a claim that banners are useless, and it is not a story about a villain. It is a measurement of the gap between a promise and a tag manager. A visitor clicks the button that means no. Requests leave the page anyway.

If you run a business website in India, the useful question is not whether 42% is the right figure. It is whether your own site is inside that 42% — and almost nobody can answer that, because the tools that would tell you are the tools selling you the banner.

So here is a way to check, in about four minutes, with nothing installed.

## The four-minute test

Open your site in a private window. Open the browser's developer tools and switch to the Network tab. Clear it. Click Reject all on your own banner. Reload the page. Now look at the list of requests that arrive after your refusal.

Sort by domain. Every request to an analytics endpoint, an advertising network, a session-replay vendor, or a social pixel is a request your banner did not stop. If the count is zero, you are in better shape than most of the sample. If it is not, you now know something about your own site that you could not have learned from the banner's settings screen.

Two details make the difference between a real test and a comforting one. First, click Reject all — not "Manage preferences" and then toggle things off, because a visitor will not do that. Second, reload after rejecting, because plenty of tag containers fire on the load that follows the choice rather than the one before it.

## What we score, and why these weights

We built a nine-check audit around that test and printed every weight, so the ranking can be argued with rather than trusted.

Six checks are about tags that still fire: analytics, advertising, session replay, social pixels, third-party calls, and embedded players. Five are about the mechanism: whether Reject sits on the first layer, whether refusing costs more clicks than accepting, whether scripts are gated until consent resolves, whether you can export a dated consent record, and whether the visitor is asked again when your tag list changes.

The weights follow harm, not frequency. An advertising network that fires after a refusal carries the heaviest penalty of the tag checks, because it is the request a regulator, a journalist or a competitor will open first, and because it is the one that turns a policy promise into an audience you did not collect. Session replay is next heaviest: it captures what people type into forms, which is the highest-harm data a small site holds. Analytics is common and embarrassing but lower-harm than either.

On the mechanism side the heaviest weight sits on a hidden Reject button. A banner that offers "Accept all" on the first layer and puts refusal behind "Manage preferences" is not a consent mechanism; it is a funnel. Unequal click counts and ungated scripts follow. A missing exportable consent log is a small penalty in this audit and a large problem in a dispute, which is why it is scored but not overstated.

The two sub-scores add to a total out of 100, and the bands are: 90 to 100 clean, 70 to 89 leaky, 45 to 69 broken, and below 45 the honest description is that consent was not actually given.

## The arithmetic, so you can check it by hand

Tags score 60 minus the sum of the tag penalties, floored at zero. Mechanism scores 40 minus the sum of the mechanism penalties, floored at zero. Total is the sum, out of 100.

Take a site with GA4 still firing and a Meta Pixel still firing after reject, a Reject button hidden behind Manage preferences, refusal needing three clicks against one to accept, and scripts that are not gated. Tags come to 60 minus 14 minus 18, which is 28. Mechanism comes to 40 minus 14 minus 10 minus 10, which is 6. Total 34, in the bottom band.

Take a better site: GA4 only, Reject on the first layer, equal click counts, scripts gated, but no exportable consent record. Tags 60 minus 14 is 46. Mechanism 40 minus 4 is 36. Total 82, which is leaky rather than clean — the missing log is the whole difference between a pass and a near-miss.

Those two runs are computed by the page's own script, not typed in by hand, and the formula is printed above the table so anyone can reproduce them.

## What to do with a bad score

The fixes are boring and they are mostly one afternoon of work.

Gate the tags instead of disabling them. Load nothing until consent resolves, then inject the container. A tag that loads and is switched off afterwards has already made its request.

Put Reject beside Accept, at the same size, on the first layer. Keep "Manage preferences" for people who want it. Count the clicks both ways; they should match.

Self-host the font. Swap embedded players for a click-to-load placeholder with the thumbnail served from your own domain.

Then write the log. Who, when, what they were shown, what they chose. If you cannot export that, you cannot prove a visitor ever said no, which is the only thing the banner was for.

## What this audit is not

It is not a legal opinion. It reports what your site does; it does not tell you what any law requires of you, in India or anywhere else. It is a self-audit with weights we chose and published.

Run it on your own site before you run it on a competitor's. The score that matters is the one you can fix this week.

---

## FAQ

**What does "still loads trackers after Reject all" actually mean?**
It means network requests to third-party tracking endpoints arrive after the visitor has declined, usually on the next page load, because the tag container was never gated behind the consent state.

**Is a bad score illegal?**
This audit does not answer that. It measures behaviour. Whether a given behaviour breaches an obligation depends on your jurisdiction and your contracts, and needs a lawyer rather than a tool.

**Why are the weights not equal?**
Because the harms are not equal. Advertising after a refusal and session replay of form input cause more damage than a third-party font call, and the audit ranks them that way, in the open.

**How long does the test take?**
About four minutes per site: private window, Network tab, reject, reload, count the vendor requests.
