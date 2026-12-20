# meet.hn mapped HN readers by city — and a business directory has no "who is here" column (mapsnearme)

**Verdict:** WEAK · **Original score:** 25/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/43cd732a925f81beac35cbc675233032
**Source trend:** https://meet.hn (Hacker News front page, 19 December 2026, 845 points, 291 comments)

## Where it would live

mapsnearme, as a "communities near you" column beside the business listings — or, more honestly, nowhere. The directory lists businesses that want to be found; meet.hn lists people who opted into a map to find a meetup.

## What it is

meet.hn reached 845 points on Hacker News on 19 December 2026 (HN front page for 2026-12-19). It maps HN users by city so they can organise real-world meetups. The thread's own debate — excitement about local meetups, scepticism about long-term turnout — is the same doubt any directory has about its empty rows.

The forced connection fails on the second clause. mapsnearme is a JustDial-style business directory; its money page is a listing enquiry. "HN readers in Bengaluru" is not a listing, cannot be sold as one, and the people on the map did not ask to be in a business directory.

## How to build it

If built anyway: a city page block that lists recurring tech meetups, the venue, the cadence and the last-confirmed date, scraped from the meetup's own page rather than from meet.hn. 6 hours for 15 cities. The meet.hn data itself is a one-off snapshot and would be stale within a month.

**Effort:** 6 hours.

## How it earns

It does not. A meetup listing has no lead value to a local business and no affiliate path. The only route is sponsorship of the listing block by a co-working chain, which needs an audience mapsnearme does not yet have.

## Pros

845 points says the appetite for local discovery is real; the block is cheap; a "what is on in your city this month" line on a city page does improve time-on-page.

## Cons

Wrong audience entirely — HN readers are a global tech crowd, the near-me audience is a phone user looking for an address; the data is a snapshot with no refresh path; no money page; the listing has no owner to sell it to.

## The fix

Do not build the HN version. If local community listings are wanted, they belong on the city-wiki block (see `20-december-citywiki-new-niche`) as a "recurring events in this city" line sourced from the venue, not on a business directory. Revisit only if mapsnearme ships a real events section.

## Reuse as

Nothing worth reusing as a tool. The nearest reusable idea is the city-wiki "recurring events" line, which is a column in a table rather than an asset.

## Revisit after

never — the audience mismatch is structural. A directory of businesses and a map of conference attendees are not the same product, and no amount of new HN traffic changes that.

## Keywords

tech meetup near me (no evidence obtained) | hacker meetup bangalore (no evidence obtained) | business directory near me (no evidence obtained) | near me (Search Console footprint: mapsnearme has none recorded in the 1 Nov–2 Dec 2026 pull)

## Data needed

Recurring meetup name, venue, city, cadence and last-confirmed date from each meetup's own page; a refresh path or the block goes stale.

## Risk

Low on brand safety. Privacy is the real risk: meet.hn publishes a map of individuals by city, and republishing that on a directory would move personal data into a commercial surface without consent. Use only venue-organised public events.
