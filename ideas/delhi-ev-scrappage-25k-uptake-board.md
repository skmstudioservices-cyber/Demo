# The Rs 25,000 nobody claimed — Delhi's scrappage uptake board

- **Verdict:** WEAK · **Original score:** 22/45 · **Revival:** 3/10
- **Tier:** T3 · **Window:** 120 days · **Revisit:** 2027-06-30
- **Site:** EVchargersnearme — would sit inside /delhi/cng-auto-registration-2027/ rather than on its own URL
- **Notion:** https://app.notion.com/p/42bd732a925f81159da4f48ff141c6a9
- **Source trend:** https://indianexpress.com/article/cities/delhi/delhi-ev-policy-electric-auto-subsidy-applications-pollution-control-10977181/

## What it is

A single-number page: how many applications Delhi has received for the Rs 25,000 scrappage incentive for conventional three-wheelers, and the Rs 50,000 e-auto purchase incentive, month by month. The Indian Express reported on 24 November 2026 that both stood at zero, five months into the policy. The problem is that the number is a headline, not a page: there is nothing to compute, nothing to compare and no query shape behind it.

## Where it would live

EVchargersnearme — would sit inside /delhi/cng-auto-registration-2027/ rather than on its own URL

## How to build it

3 hours, but only if the Transport Department publishes monthly uptake. It does not. The figure arrives through RTI or a newspaper, roughly monthly, which makes it a news item rather than a tracker.

## How it earns

None of its own. It would earn a link from a policy desk and route no buyer anywhere.

## Pros

- A zero in a subsidy scheme is a genuinely quotable fact and it is already sourced and dated
- Cheap to state: one line, one source, no chart

## Cons

- No search demand: nobody types 'scrappage incentive applications received'
- No computation, so it is not a tool, and no comparison, so it is not a tracker — it is a statistic
- The data does not exist monthly from any public source, so the page would go stale and stay stale

## The fix

Do not build it as a page. It already ships as a paragraph inside builds/tools/delhi-cng-auto-cutoff and that is where it belongs — the zero is the hook for the calculator, not a destination.

## Reuse as

One row in a subsidy-uptake table across Delhi's EV policy segments (two-wheelers, three-wheelers, goods carriers), if such a table is ever worth building

## Keywords

delhi ev subsidy not claimed · delhi scrappage incentive 25000 auto · delhi ev policy uptake

## Data needed

Monthly application counts per incentive category (Delhi Transport Department; only available via RTI or press reporting)

## Risk

Low. The zero is a press-reported figure from 24 Nov 2026 and must carry that date — it may have changed.
