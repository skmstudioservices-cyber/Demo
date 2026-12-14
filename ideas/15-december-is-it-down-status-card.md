# Is it down or is it me - the outage-day status card (NO FIT)

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 2/10 · **Tier:** T0 · **Window:** 2 days
**Notion card:** https://app.notion.com/p/436d732a925f817f82cbf3f8578ab00a
**Source trend:** https://news.ycombinator.com/front?day=2026-12-14 (2026-12-14)

## Where it would live

Nowhere, and correctly so. Downdetector owns the query and the brand, and the portfolio has no status or uptime surface.

## What it is

A single page listing the major Indian-relevant services - WhatsApp, Microsoft 365, Azure, major bank apps - with current state and the time it changed, refreshed every few minutes. The traffic is enormous and arrives exactly when nothing else can be monetised.

## How to build it

1) Status feeds from each provider's own status page. 2) A cron that polls and stores state changes. 3) A page that shows what changed and when. 4) Nothing else - no article.

**Effort:** 10 hours.

## How it earns

None. Outage traffic has no purchase intent and no repeat visit.

## Pros

- On 14 December 2026 WhatsApp 'down' sat at a 200K+ Google Trends band, alongside a Microsoft 365 degradation and an Azure outage - the demand is real and repeated.

## Cons

- Downdetector already owns the query, the brand and the habit.
- The traffic peaks during the incident and is gone within hours - no compounding asset.
- Publishing on someone else's security incident (HCP Terraform suspended after unauthorised access, 14 Dec 2026) invites a correction at exactly the wrong moment.
- Building a polling cron across a dozen provider status pages is ten hours of maintenance for a page that earns nothing.

## The fix

Do not build it as a site. The only salvageable idea is the incident note: when a vendor you already depend on has a security incident, write down what you would need to know - and that belongs inside the existing cloud-spend and continuity cards, not on a new domain.

## Reuse

**reuse_as:** A short incident-log section inside the skmtools continuity checklist, listing the three outages of December 2026 with dates. No new site.

**revisit_after:** never

## Keywords

is whatsapp down | is it down right now | hashicorp terraform down | microsoft 365 outage today

## Data needed

HashiCorp bulletin HCSEC-2026-64 and status page (14 Dec 2026). Microsoft 365 service degradation (status.cloud.microsoft, 14 Dec 2026). WhatsApp down at a 200K+ Google Trends band (tallyrake mirror, 14 Dec 2026).

## Risk

Never amplify an unverified breach claim - use the vendor's own bulletin only and infer nothing about what was accessed. No traffic play on someone else's security incident.

## Revival score

**2/10** — 2, and never as a page: the demand is real but it is Downdetector's, the traffic cannot be monetised, and the asset does not compound. The only surviving fragment is a dated incident log inside an existing checklist.
