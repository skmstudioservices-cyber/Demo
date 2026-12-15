# An iOS zero-day published because Apple went quiet — the patch-build checker for every iPhone in the house

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/437d732a925f81959d86c3374e89a2e2
**Source trend:** https://news.ycombinator.com/front?day=2026-12-15 (2026-12-15)

## Where it would live

skmtools, as a small free checker. The link strains: skmtools sells a business-visibility audit to Indian small businesses, and an iPhone patch level is a consumer-security question with no buyer behind it.

## What it is

On 15 December 2026 a researcher published an iOS zero-day exploit after getting no response from Apple; the thread reached 1,347 points in about five hours on Hacker News (news.ycombinator.com, 15 Dec 2026). The page that would exist is not an explainer — every security site writes that — but a checker: the installed iOS build read from the browser, set against the range the advisory says is affected, with the Settings path printed beside the answer.

## How to build it

6 hours: 2 to read the advisory and fix the affected build range, 2 to build the build-string reader and the affected-range table, 2 for the copy and the Settings path per device generation. No backend.

**Effort:** 6 hours.

## How it earns

skmtools audit enquiry — and it does not convert. A person checking an iPhone patch level is not buying a local-visibility audit. The honest money is zero.

## Pros

- The story is real, dated and large — 1,347 points in five hours is a front-page story, not a niche one
- A build-string reader is a ten-line job, so the cheapest version ships in an afternoon
- Patch-level checkers keep a small but permanent search tail after the news dies

## Cons

- Angle fit 2/5: no security surface anywhere in the portfolio
- The audience is global, the portfolio's audience is Indian and local
- Apple's advisory is the authoritative answer and will outrank any new domain within days
- Publishing a vulnerability page invites comments that turn into exploit requests

## The fix

Do not build a page. Build the build-string reader as one panel inside the skmtools AI-visibility checker and label it 'what your browser reports', which is honest, permanent and needs no advisory. If the security angle ever matters, it is a separate domain.

## Reuse

**reuse_as:** A one-panel 'what your browser reports about this device' readout inside an existing skmtools tool — user agent, build string, and the Settings path to find the real version. No vulnerability content at all.

**revisit_after:** 2026-12-30

## Keywords

ios zero day december 2026 | is my iphone vulnerable | ios security update which version | apple zero day no response — demand: no Search Console evidence. The thread reached 1,347 points in five hours on 15 Dec 2026 (Hacker News front page), which is developer attention, not Indian consumer search.

## Data needed

The researcher's advisory at github.com/lostfnm (15 Dec 2026) and Apple's security releases page: affected build range, fixed build, device generations covered. Then the Settings path that shows the installed build on each current iOS generation.

## Risk

Publishing exploit detail is off-limits. Link to the researcher's advisory and Apple's own security page; never reproduce working exploit code, never call an unpatched device safe, and never name a reader's device as compromised.

## Revival score

**4/10** — 4/10 — the reader is ten lines of code and the search tail is permanent, so the panel is worth building. The page is not: the portfolio has no security standing and Apple's advisory wins the query.
