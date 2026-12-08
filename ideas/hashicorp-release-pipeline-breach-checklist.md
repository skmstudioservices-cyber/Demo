# HashiCorp halted releases - the vendor release-pipeline breach checklist (skmtools)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/430d732a925f814988bfcd3fde7d21ba
**Source trend:** https://zeli.app/digest/2026-12-08 (2026-12-08)

## Where it would live

skmtools, wrongly. A visibility audit for small businesses is not a supply-chain security surface. Angle fit 2/5.

## What it is

HashiCorp confirmed on 8 December 2026 that it detected malicious activity in its continuous integration systems on 5 December 2026 and restricted new software releases as a precaution (Hacker News digest, 8 December 2026). The same week carried a CVSS 10.0 TeamViewer vulnerability chain and a reported 273.9 million-email DoorDash exposure. The asset would be a five-question test for whether the release you are about to install can be trusted, with a dated table of the week's three incidents.

## How to build it

1) Five questions, each answerable from public data. 2) The week's incident table with dated advisories. 3) A one-page PDF for procurement teams. 4 hours.

**Effort:** 4 hours.

## How it earns

None. skmtools sells a visibility audit; a security checklist does not route to it.

## Pros

- Three dated incidents in one week gives the page a spine
- The checklist format is reusable every quarter
- High topicality and easy to write

## Cons

- No host site with standing in security
- No buyer: the reader is an engineer, the seller sells to a shop owner
- Seven-day window, so it cannot rank
- The page would sit next to a visibility audit and confuse both

## The fix

Do not build it as a page. Fold the five questions into the skmtools audit as one extra line item ('vendor release provenance') and let the audit carry it.

## Reuse as

One line inside the existing skmtools audit report - 'your key vendors' release provenance, checked today' - rather than a standalone page.

## Revisit after

2027-06-01 - or never as a page; only as an audit line item

## Keywords

is my vendor release compromised; hashicorp breach; software supply chain checklist; vendor security questionnaire template - no volume figure obtained this run, so none is printed

## Data needed

HashiCorp's own advisory and release status; the TeamViewer TV-2026-1017 advisory; the DoorDash exposure report; CISA/NCSC supply-chain guidance.

## Risk

Low legal, high topicality. Report every claim as attributed fact with its date. Name no individual, and never imply a breach that the vendor has not confirmed.

## Revival score

3/10 — A three-source security week is real heat, but the portfolio has no security surface and a checklist with no list to magnetise earns nothing. Held at 3 because the same shape will recur every quarter and the owner may eventually own a dev-tools site.
