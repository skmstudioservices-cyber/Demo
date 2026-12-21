# Did my deploy actually land? Cloudflare's 15 December Workers and Pages upload failure — a checklist with no audience to sell it to (skmtools)

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 3/10 · **Tier:** T1 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/43dd732a925f81d5851ae9880b5c7290
**Source trend:** https://losclouds.com/status/cloudflarepages/incidents/13144 (2026-12-15)

## Where it would live

Nowhere public. It belongs inside the deploy routine for the Demo hub and the roughly fifty `*nearme.pages.dev` sites, as a two-line check before a push is called done. Not skmtools, which has no developer audience.

## What it is

On 15 December 2026 Cloudflare logged increased errors on the Workers API and on Workers configuration in the dashboard, from 18:34 to 18:47 UTC — thirteen minutes — with longer waits specifically on deploying a script. Workers already running in production were unaffected, and Cloudflare published no cause. That is the exact failure shape that matters here: the site is up, the push looked like it worked, and the new version never landed. The same status page carried Workers and Pages upload errors on 9 December, resolved at 21:29 UTC, and Durable Objects errors in Paris from 00:27 to 00:48 UTC that day.

## How to build it

1) Before a deploy, read the Cloudflare status page rather than assuming a quiet build means a quiet platform. 2) After a deploy, open the live URL and confirm the commit hash that the build stamped, not just a 200 response — a stale worker answers 200 perfectly well. 3) If the status page shows an upload incident in the last hour, re-run the deploy rather than debugging the code. Three checks, ten minutes to write into the runbook.

**Effort:** 1 hour, as a runbook edit.

## How it earns

It does not. There is no money page behind a deploy checker, and skmtools' audit enquiry is aimed at small businesses wanting a visibility number, not at developers wanting a status check.

## Pros

Real operational risk on a portfolio that deploys constantly through exactly the component that failed. The check is cheap and it prevents the worst kind of silent failure — a fix that was pushed, reported as shipped, and never served.

## Cons

No audience, no keyword with buying intent behind it, and the incident lasted thirteen minutes. A public page about it would be read by nobody and rank for nothing. It also dates within a week.

## The fix

Do not publish it. Put the commit-hash check into the deploy runbook and stop. If a page is ever wanted, it is a single line inside an existing internal ops note, not a URL.

## Reuse as

A one-screen internal "deploy verified" card in the Demo hub's `/builds/` index: commit hash, deploy time, status-page state at deploy time. That is reusable for every future deploy and needs no reader.

## Revisit after

never — the value is operational, not editorial, and it is captured the moment the runbook line is added. Re-proposing it as a page would be re-arguing a settled kill.

## Keywords

cloudflare workers deploy failed | cloudflare pages upload error | did my cloudflare deploy go through | cloudflare status today. No volume figure claimed: no named volume source was obtained on 21 December 2026.

## Data needed

The Cloudflare status-page incident record for 15 December 2026 (Workers API and dashboard configuration, 18:34–18:47 UTC, resolved in 13 minutes, running Workers unaffected) and the 9–10 December Workers/Pages upload errors. Read from the status page each time, never from memory.

## Risk

Low brand risk, near-zero commercial value. The "Cloudflare was breached by AI" posts of 8–9 December were unverified social-media allegations: Cloudflare said it was not aware of any widespread severe incident and published no forensic report, and its status page logged only routine operational events. If those claims ever appear anywhere in the portfolio they stay attributed to the accounts that made them and are never repeated as fact.
