# The Business Hub funnel decoder — mentions to clicks to sign-ups, with the step-through rates (skmtools)

**Verdict:** PARK · **Original score:** 28/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 60 days
**Notion card:** created 15 December 2026 (Draft, Big Boss)
**Source trend:** https://writesonic.com/blog/introducing-ai-search-console (2026-12-10)

## Where it would live

skmtools, as a small calculator under the AI-visibility audit. It answers the question the error-bars page deliberately leaves alone: not "is this number precise" but "what does it turn into".

## What it is

ChatGPT's Business Hub, in beta since 10 November 2026, reports how often ChatGPT links to a site and how often people click (PR Newswire, 10 December 2026). Writesonic's own worked example shows 38,194 ChatGPT mentions against 933 clicks over 28 days — a 2.44% click-through — and 861 organic visits in GA4, of which 74 were sign-ups (Writesonic, 10 December 2026, illustrative figures).

The tool takes your own four numbers and prints the three step-through rates, then sets each against that published example so the reader can see whether they are above or below a benchmark that at least has a date on it.

## How to build it

1) Four inputs: mentions, clicks, visits, conversions.
2) Three ratios: click-through, visit capture, conversion rate — each with the arithmetic shown.
3) A comparison column against the 2.44% / 92.3% / 8.6% chain from the Writesonic example.
4) An interval on each ratio, using the error-bars method, so a 900-click sample is not compared to a 9-click one as if they were equal.

**Effort:** 4 hours, most of it the interval maths and the "this is an illustrative example, not a benchmark" framing.

## How it earns

It sits directly above the audit enquiry: a reader who discovers their click-through is a fifth of the published example has a reason to ask why. Same click path as the error-bars page.

## Pros

- Four inputs, three outputs, and a real dated comparison point.
- The interval angle is what stops it being another vanity dashboard.
- Cheap: the arithmetic is the same code as the error-bars build.

## Cons

- The only public numbers are one vendor's illustrative example, not a benchmark.
- The reader's Business Hub data requires a claimed business, so many visitors cannot fill the form.
- Two calculators on the same query set risks the cannibalisation the price index already warns about.

## The fix

Wait until there is a second dated example — a published case study or a Business Hub figure in a vendor's own report — so the comparison column is not a single row. Then build it, or fold it in as a second panel on the error-bars page rather than a new URL.

## Reuse

**reuse_as:** A fourth panel inside the error-bars page: "what your mention count turns into" — no new URL, no new page to rank, one more reason to stay.

**revisit_after:** 2027-02-01 — by then Business Hub has three months of public examples and the benchmark column has more than one row.

## Keywords

chatgpt business hub clicks · chatgpt mentions to clicks rate · ai referral conversion rate · how many clicks from chatgpt · chatgpt traffic to signups

## Data needed

The reader's own Business Hub mentions and clicks, GA4 visits and conversions; the published example (38,194 mentions, 933 clicks, 861 visits, 74 sign-ups over 28 days — Writesonic, 10 Dec 2026) as a dated reference point only, labelled illustrative.

## Risk

Low. One vendor's illustrative figures must be labelled as illustrative and dated, never presented as a benchmark. No claim about any brand's performance.

## Revival score

**5/10** — the arithmetic is ready and the money path is clean, but one illustrative example is not a benchmark and the form is unfillable for most readers. It becomes a 7 with a second dated example, and it may never need its own URL.
