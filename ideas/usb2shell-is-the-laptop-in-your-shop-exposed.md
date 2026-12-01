# usb2shell - is the laptop in your shop exposed

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 1/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 2 days

## Where it would live

skmtools

## What it is

A plain-language 'am I affected' checker for CVE-2026-98232, a Linux kernel SCSI CDL bug that lets a malicious USB device run root commands.

## How to build it

Version detection page plus the patch list. 3 hours - but skmtools audits search visibility, so the page has no honest home.

**Effort:** about 3 hours.

## How it makes money

skmtools audit funnel - but skmtools audits search visibility, not device security. No honest path.

## Pros

- High Hacker News heat on the day
- A genuinely serious bug with a clear fix

## Cons

- The audience is Linux kernel developers, not Indian shop owners
- skmtools has no standing on device security
- A wrong 'you are safe' line is worse than silence

## The fix — what would make it worth building

Do not build. Keep it as a monitoring note: if a CVE ever hits Windows point-of-sale terminals used by Indian retailers, that is a different story with a real audience.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** nothing - wrong audience, wrong site, and the fix is a kernel patch

**Revisit after:** never - do not revisit unless a POS-terminal CVE creates a retail audience

## Carried from the Notion card

- **Compact keywords:** usb2shell cve-2026-98232; linux usb root exploit; is my laptop affected usb2shell. Demand evidence: no first-party rows; no third-party volume figure obtained - none printed. Signal is Hacker News only (255 points, 1 Dec 2026).
- **Data needed:** 1) usb2shell disclosure page (CVE-2026-98232): Linux kernel SCSI CDL stack, malicious USB device to root. 2) Affected kernel versions and the fix commit. 3) Hacker News thread, 1 Dec 2026.
- **Risk line:** Medium-high. Security guidance must be exactly right and must never include exploit steps.
- **Source trend:** https://usb2shell.com
- **Notion card:** https://app.notion.com/429d732a925f81179d47d189452ee8dc

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
