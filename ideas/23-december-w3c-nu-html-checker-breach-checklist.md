# The Nu HTML Checker hole — 32 hours inside W3C, and the vnu-jar your CI is still running (skmtools, WEAK)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/43fd732a925f81efb9f8e102dab49393
**Source trend:** https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/ (W3C, 21 December 2026)

## Where it would live

skmtools, weakly. It is the only surface in the portfolio with a developer audience, and even there the page would sit next to a small-business visibility audit rather than feed it.

## What it is

On 19 and 20 December 2026 an attacker used a vulnerability in W3C's Nu HTML Checker — the code behind the public HTML validator — to run commands on W3C's servers, then spent 32 hours moving through internal systems using SSH keys and system passwords found along the way. W3C detected it on 20 December from an access token it had not created, cut access the same day, and has seen no activity since 16:40 UTC. The advisory is GHSA-h42g-x9f9-rgvr, CVSS 9.8, no CVE, patched in version 26.12.22.

The asset is not the news — it is the exposure table, because the same checker ships as a library that people self-host and run in CI.

## How to build it

1) One row per deployment mode, copied from the advisory and dated: `vnu.jar` / `vnu.war` / npm `vnu-jar` / Docker image = command execution; Maven artifact with Saxon-HE = file read only; command-line checker = unaffected unless a wrapper passes untrusted schema URLs. 2) The version test: "you are exposed if your pinned version is below 26.12.22". 3) The post-upgrade check from the advisory verbatim: grep access logs for `schema` or `preset` values that are not in the presets file, and rotate every credential the checker's account could read. 4) One line on what W3C has not disclosed.

**Effort:** 3 hours.

## How it earns

Nothing direct. No money page follows a developer incident checklist in this portfolio.

## Pros

A primary source with hard numbers (CVSS 9.8, 32 hours, patch 26.12.22) and a genuinely counter-intuitive finding — the CLI is safe, the web service is not. Anyone running a static-site pipeline with an HTML validation step has a real, checkable question. Short, honest, and cheap.

## Cons

Angle fit 2/5 — skmtools is a small-business visibility tool, not a security site. Purchase intent 1/5. The competitive set is The Hacker News, Bleeping Computer and every security newsletter, all of which had the exposure table within a day. No portfolio site self-hosts the checker, so the portfolio has no standing to be the one explaining it.

## The fix

Not a page. Add it to the existing internal checklist the portfolio runs against its own Astro builds — "is any CI step pinned to a `vnu-jar` below 26.12.22" — and fix it in the repos. If a public artefact is wanted, it is one paragraph inside a broader "our build pipeline" page, not a standalone post.

## Reuse as

A one-screen internal checklist: **"dependencies in our build pipeline that run as a network service"** — a recurring audit that catches the next one of these before it is a news story.

## Revisit after

never — as a page. The window is 14 days, the portfolio has no host and no audience for it, and the advisory itself is the reference anyone will cite. Recorded so the next run does not re-propose it.

## Keywords

ghsa-h42g-x9f9-rgvr | vnu-jar vulnerability fix | nu html checker upgrade 26.12.22 | w3c validator offline alternative. No volume source was obtained on 23 December 2026 and no figure is printed. These are developer-incident queries, not purchase-intent queries.

## Data needed

W3C incident report, 21 December 2026: intrusion 19–20 December, detected 20 December, attacker activity ended 20 December 16:40 UTC, validators including HTML, CSS, Feed, RDF and Link Checker suspended. Advisory GHSA-h42g-x9f9-rgvr: CVSS 9.8, no CVE, patch 26.12.22. Exposure-by-deployment table from The Hacker News, 22 December 2026. W3C has not disclosed how many accounts or mailboxes were affected.

## Risk

Accuracy risk, not legal risk. The CVSS, the patch number and the exposure table must each carry the advisory as their source, because a wrong version number here is actionable in the worst way. Do not speculate on who attacked W3C or on the number of leaked accounts — W3C has explicitly not said. Never imply a reader's site is compromised; the log check is theirs to run.
