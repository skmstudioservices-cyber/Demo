# Vultr left a production server down for three days and kept billing — the 'my host is down' checklist, and the page the portfolio has no site for (skmtools, WEAK)

**Verdict given:** WEAK · **Notion score:** 25/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 3 days

## Where it would live

skmtools — a free-tool site, so a checklist fits its shape, but there is no click path from a hosting outage to the audit.

## What it is

A two-part checklist: what to do in hour one of a host outage (status page, traceroute, DNS TTL, snapshot, support ticket with a timestamp), and how to leave a host cleanly in hour two (backups off-provider, mail records, staged cutover).

## How it builds

Write the checklist and the ticket template. 3 hours. No data feed.

**Effort:** about 3 hours.

## How it makes money

None direct. skmtools business visibility audit has no natural path from a hosting outage.

## Pros

- C
- h
- e
- a
- p
-  
- t
- o
-  
- w
- r
- i
- t
- e
- ;
-  
- e
- v
- e
- r
- g
- r
- e
- e
- n
- ;
-  
- t
- h
- e
-  
- t
- i
- c
- k
- e
- t
- -
- t
- e
- m
- p
- l
- a
- t
- e
-  
- h
- a
- l
- f
-  
- i
- s
-  
- t
- h
- e
-  
- p
- a
- r
- t
-  
- n
- o
-  
- c
- o
- m
- p
- e
- t
- i
- t
- o
- r
-  
- s
- h
- i
- p
- s
- .

## Cons

- A
- n
- g
- l
- e
-  
- f
- i
- t
-  
- 2
- /
- 5
- ,
-  
- l
- i
- n
- k
-  
- m
- a
- g
- n
- e
- t
-  
- 2
- /
- 5
-  
- —
-  
- o
- n
- e
-  
- c
- u
- s
- t
- o
- m
- e
- r
- '
- s
-  
- a
- c
- c
- o
- u
- n
- t
- ,
-  
- a
- n
- d
-  
- t
- h
- e
-  
- H
- N
-  
- t
- h
- r
- e
- a
- d
-  
- i
- s
-  
- t
- h
- e
-  
- w
- h
- o
- l
- e
-  
- e
- v
- i
- d
- e
- n
- c
- e
-  
- b
- a
- s
- e
- .
-  
- T
- h
- i
- r
- d
-  
- i
- n
- f
- r
- a
- -
- v
- e
- n
- d
- o
- r
-  
- c
- a
- r
- d
-  
- i
- n
-  
- a
-  
- m
- o
- n
- t
- h
-  
- w
- i
- t
- h
-  
- n
- o
-  
- h
- o
- s
- t
- .

## The fix — what would make it worth building

Do not build as a page. Fold the hour-one checklist into an existing skmtools tool page as a short section, not a standalone article.

## As a reusable asset

A 'my host is down' checklist and support-ticket template, embeddable on any skmtools tool page.

**Reusable as:** A 'my host is down' checklist and support-ticket template, embeddable on any skmtools tool page.

**Revisit after:** 2027-06-30 — or sooner if skmtools ships an uptime or infrastructure section

## Revival score

4 — the third hosting-vendor complaint card in a month (Contabo breach, the $76K Google Cloud bill, now Vultr). The checklist is cheap and reusable; the reason it stays low is that a hosting outage has no buyer behind it and no click path to the skmtools audit. It becomes worth building as a tool page the day skmtools adds an uptime or infrastructure section.

## Carried from the Notion card

- **Compact keywords:** vultr down | vps provider down support not responding | how to migrate off a vps | hosting sla credit claim | uptime monitor for small sites. Demand evidence: none obtained from a named source this run — no volume figure is printed.
- **Data needed:** Hacker News front page, 24 Dec 2026: 'Warn HN: Vultr server down for 3 days, support unreachable', 208 points, 118 comments (news.ycombinator.com/front?day=2026-12-24). Vultr's status page; the provider's published SLA and credit terms; the standard exit checklist — DNS TTL, off-provider backups, snapshot, mail records.
- **Risk line:** One customer's account posted to Hacker News. At the time of the front page Vultr had not responded in the thread. Attribute, and do not generalise into 'Vultr is down'. Make no billing claim beyond what the poster states.
- **Source trend:** https://news.ycombinator.com/front?day=2026-12-24
- **Notion card:** https://app.notion.com/p/440d732a925f8166b1a3d3d0f43f9c23

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
