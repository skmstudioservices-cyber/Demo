# Two outages, one morning — the Indian status-page directory (skmtools)

**Verdict:** WEAK · **Original score:** 29/45 · **Revival:** 4/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/436d732a925f815ca1b7c80aa347359f
**Source trend:** https://www.business-standard.com/technology/tech-news/microsoft-azure-outage-meta-apps-down-what-happened-what-s-working-now-126121400332_1.html (Business Standard, 14 December 2026)

## Where it would live

skmtools, as a free reference page beside the visibility audit. Not on any near-me site: "is WhatsApp down" is not a place question, and forcing it onto atmsnearme or banksnearme would break the template those sites live by.

## What it is

On the morning of 14 December 2026 four unrelated things failed within hours of each other and the internet treated them as one event. Microsoft Azure Storage ran from 10:50 pm IST on 13 December to 10:00 am IST on 14 December (incident YG6T-SK8), caused by the Host Agent, RDAgent, terminating or failing to start, with indications of memory corruption; 97.8% of affected storage nodes were restored by 5:58 am and Microsoft said its initial investigation found no evidence of a cyberattack (Business Standard, 14 December 2026). Downdetector logged 12,790 WhatsApp reports, 6,665 Instagram reports and 723 Facebook reports in the same window, plus complaints against Kotak Mahindra Bank, UPI, Jio and Airtel. India Today reported that Meta runs its own infrastructure and does not depend on Azure — so the single-cause story that circulated on X has no support in either company's account.

The page that would exist is one table: every major Indian digital service, its official status page, and a last-checked timestamp. Twenty rows. A person asking "is it me or them" gets an answer in thirty seconds instead of reading four news stories.

## How to build it

1) Write the 20 rows: Meta status, Microsoft Azure status, Google Workspace, NPCI/UPI, Jio, Airtel, Vi, and ten bank status pages, each with its canonical URL. 2) One cron that fetches each page and records the HTTP state and any incident banner text. 3) A single table with a search box, a last-checked clock and a colour state per row. 4) A short paragraph on how to read Downdetector: it counts submitted reports, not affected users. 5) A dated incident log so the page has history on day one.

**Effort:** 5 hours, most of it finding the ten bank status pages that actually exist.

## How it earns

It does not, directly. There is no buyer for a status directory and no affiliate attached to an outage. The only path is as a lead magnet for the skmtools audit, and a person checking whether WhatsApp is down is not buying an audit.

## Pros

Cheap. Evergreen. Spikes on exactly the days everyone is searching. The 14 December morning proves the demand exists and that no Indian site owns the table. Screenshot-friendly, so it travels on X without a paid push.

## Cons

No money page. Downdetector is the only third-party signal and it is a count of complaints, which makes any "how bad is it" claim weak. Status pages themselves are frequently the last thing to update, so the directory can be slower than a user's own eyes.

## The fix

Attach it to a surface with a buyer. Two options: a "what an outage costs a small merchant" calculator — lost UPI takings per hour against the merchant's own daily average — or fold the table into the existing bank-branch and ATM pages as an outage banner, so the traffic lands where the money already is. Without one of those, it stays a public utility.

## Reuse as

A free reference table: **"Is it down? The 20 Indian status pages"** — one page, no trend needed, refreshed by cron, worth having on the hub even if it never earns a rupee.

## Revisit after

2027-03-01 — re-score after the next big outage morning, or immediately if a merchant-side cost calculator ships on skmtools.

## Keywords

whatsapp down (no evidence obtained) | is upi down (none) | jio outage today (none) | kotak bank server down (none) | azure status page (none) | why is instagram not loading (none) — all unmeasured in the owner's Search Console

## Data needed

20 official status pages with URL and last-checked timestamp; Downdetector India report counts, labelled as submitted reports; Microsoft incident YG6T-SK8 timeline (10:50 pm IST 13 Dec to 10:00 am IST 14 Dec, 97.8% restored at 5:58 am); the India Today line that Meta does not run on Azure.

## Risk

Downdetector counts are reports, not users — say so on every row that cites them. Attribute the Azure cause to Microsoft's own incident record. Do not link Meta's outage to Azure: India Today's reporting says the two are likely separate, and the causal story is exactly the kind of claim that ages badly.

## Update — 23 December 2026

Third proposal, third ignore. A reported Bank of Maharashtra cyberattack and a CNN piece on banks racing to stop AI-powered attacks both trended in India on 23 December 2026. Revival moved 4 → 2. If it ever ships it is a dated, attributed outage log with no inference about cause and no bank named that has not disclosed an incident.
