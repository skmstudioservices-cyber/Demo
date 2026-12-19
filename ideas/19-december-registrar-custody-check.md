# Who actually controls your domain - the registrar custody check after Wix kept a customer's .com (skmtools)

**Verdict:** PARK · **Original score:** 29/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/43bd732a925f81a88388cddd79481ca7
**Source trend:** https://news.ycombinator.com/front (2026-12-19)

## Where it would live

skmtools, as a second audit tab beside the visibility checker. Not a standalone domain.

## What it is

On 19 December 2026 a Hacker News post that reached 485 points described a registrar refunding a .com transfer, locking the account, withholding the EPP code and then claiming ownership of the domain. That is the poster's account, not an established finding. The durable reader question underneath it is 'could this happen to my domain', and the answer is six things anyone can check in five minutes without trusting the registrar.

## How to build it

1) Six checks, each with the exact place to look: registrar lock status, registrant vs admin contact in WHOIS, whether the EPP/auth code is released on request, expiry date and auto-renew state, DNSSEC on or off, and whether the payment method is a card you control. 2) A 0-6 score with the same printed-weights treatment as the consent audit. 3) A dispute route: registrar escalation, then the ICANN complaint form, quoted not paraphrased. 4) One line on what a transfer lock does and does not protect. Four hours.

**Effort:** 4 hours.

## How it earns

skmtools audit enquiry, weakly. The natural buyer is an agency managing client domains, which is a different conversation from a walk-in business owner.

## Pros

The checks are stable for years, so the page does not rot. The query is genuine and the answer is short. Four hours, no data dependency, no third-party API.

## Cons

The story is a named-company allegation and the page has to either name Wix and risk reading as an accusation, or drop the name and lose the news hook. No purchase intent. skmtools' brand is visibility, not infrastructure custody.

## The fix

Drop the news framing entirely and publish the six checks as a permanent reference table. Use the story only as the reason the table exists, attributed and one line long, with the registrar unnamed.

## Reuse as

A free 'can your registrar take your domain' checklist - six rows, a score out of six, and the escalation route. Printable, no login, no API.

## Revisit after

2027-01-15

## Revival score

5 - the six checks are real, stable and free to publish (registrar lock, WHOIS registrant vs admin contact, EPP availability, expiry and auto-renew, DNSSEC, payment method on file), and the audience is a business that already owns a domain. It stays parked because the portfolio has no site whose standing is domain custody, so the forced-connection sentence needs a clause of justification. Revives the moment a second registrar story lands, or if skmtools ever adds an infrastructure-audit tab.

## Keywords

who owns my domain name; registrar holding my domain hostage; EPP code not provided; transfer domain away from registrar; domain locked after transfer refund; ICANN complaint registrar

## Data needed

The HN account (19 Dec 2026) as an attributed allegation; ICANN's published transfer policy and complaint route; the registrar's own terms. No figure is claimed.

## Risk

Named-company allegation. Attribute to the poster, state the registrar's position or omit the name. Defamation exposure is the whole reason this is parked rather than built.
