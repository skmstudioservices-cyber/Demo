# सावधि जमा in Hindi - a term-deposit page for the query that was actually #1, on a site that does not exist

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/43ad732a925f816cbbeafb94bd1241c4
**Source trend:** https://trends.google.com/trends/explore?geo=IN&q=%E0%A4%B8%E0%A4%BE%E0%A4%B5%E0%A4%A7%E0%A4%BF%20%E0%A4%9C%E0%A4%AE%E0%A4%BE (2026-12-18)
**Filed:** 18 December 2026, while `builds/tools/fd-hike-windfall/` shipped from the same trend.

## Where it would live

NEW NICHE, or a हिंदी layer on banksnearme. No site in the portfolio publishes in Hindi today: the near-me cluster, digipincode and banksnearme are all English templates.

## What it is

On 18 December 2026 'सावधि जमा' - term deposit - was India's most searched phrase, at the 10,000+ band, read off Google Trends through the aggregator glyphsignal.com (a third-party estimate). The English rate tables that answer it are plentiful; a Hindi page that explains the same ten-row rate card, the tenor names a bank's own Hindi page uses, and what a basis point is worth in rupees is not. The shipped English calculator at /fd-hike-windfall/ is the source of every number.

## How to build it

1) Take the shipped calculator's ten-row rate card. 2) Translate the tenor bands using the wording on SBI's and HDFC Bank's own Hindi pages, not a machine translation. 3) Keep the arithmetic identical - the numbers do not translate. 4) Publish at /hindi/savdhi-jama/ if a Hindi layer exists, otherwise do not publish. 3 hours, most of it translation checking.

**Effort:** 3 hours.

## How it earns

None of its own. If a Hindi layer is ever built, it feeds the same banksnearme city pages and the same savings-account affiliate path.

## Pros

The single strongest demand signal of the run: #1 in the country, 10,000+ band, measured on the day of the build. Nobody in the portfolio can currently serve it. A Hindi surface would also unlock every other Hindi money query, not just this one.

## Cons

Angle fit is 2/5 - banksnearme can claim the rate table but not the language, and a lone Hindi page on an English domain splits the query set instead of owning it. Translation risk on money figures is real. The owner has no Hindi editorial process, so the page would rot after the first rate revision.

## The fix

Do not build a lone Hindi page. Build the bilingual rate-card component - the same table with a language toggle - and drop it into the English calculator. That serves the Hindi searcher without a second site, and it is one component instead of one page per revision.

## Reuse as

A bilingual rate-card component with a language toggle, reusable on every bank page and on the digipincode cluster. That is the version worth building, and it is a component rather than a page.

## Revisit after

2027-06-30

## Revival reason

5/10 - the demand is the best measured signal in the run, but the portfolio has no Hindi surface and building one page will not create one. Revives only if a Hindi layer is actually commissioned; the bilingual component is the version that can ship without it.

## Keywords

सावधि जमा; सावधि जमा ब्याज दर; एफडी दर 2026; सावधि जमा क्या है. Demand evidence: 'सावधि जमा' was #1 in India on 18 Dec 2026 at the 10,000+ band, Google Trends India read through glyphsignal.com - a third-party estimate. No Search Console figure exists for any of these queries on any owned property.

## Data needed

The ten-row rate card already on file from the 15-16 Dec 2026 revisions (SBI and HDFC Bank, each with its effective date), plus the Hindi tenor wording from each bank's own Hindi rate page. No new numbers.

## Risk

No brand-safety issue. The risk is translation: a mistranslated tenor band or effective date misleads a reader about money. Every row must be checked against the bank's own Hindi page, and the page must carry the same 'verify before you deposit' line as the English version.
