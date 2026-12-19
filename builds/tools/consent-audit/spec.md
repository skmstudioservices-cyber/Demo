# Build spec — Reject-All Audit

**Concept:** The reject-all audit — what your site still loads after the banner says no
**Site:** skmtools.pages.dev (business visibility audit; companion placement on SKM-Studio's tools page)
**Type:** tool — a nine-check self-audit that scores 0–100
**Tier:** T4 structural, pegged to a T0 study · **Window:** 21 days of news lift, then permanent
**Verdict:** BUILD NEXT · **Score:** 31/45 · **Built:** 19 December 2026
**Source trend:** OpenDingo audit of 40,215 EU-visited websites, reported on Hacker News 19 December 2026, 322 points, 157 comments — https://news.ycombinator.com/front

---

## 1. What the page has to do

The study is the hook, not the product. OpenDingo measured 40,215 websites and reported that 42% of those whose visitors clicked "Reject all" still loaded trackers afterwards, alongside pre-consent tracking, stale JavaScript and weak transport settings. That number is the study's own and is not independently re-verified here.

The owner's angle is narrower and better: **an Indian small business cannot check whether its own site behaves that way.** There is no free, self-serve, no-signup page that says "here is what your site loads after a visitor declines, and here is the score". Every consent tool on the market is a paid CMP that wants to sell you the banner. skmtools already sells the idea of a business being *visible and legible* online; consent behaviour is the same audit from the other side.

The page is therefore a **nine-check self-audit** with printed weights and arithmetic that runs in the browser. Not a news rewrite, not a legal explainer.

The one sentence a journalist or newsletter can quote: *"A 40,215-site study found 42% of sites still track visitors who clicked Reject all — this free audit scores your own site out of 100 in about four minutes."*

---

## 2. Page structure, section by section

1. **Masthead** — kicker (`skmtools · self-audit · 19 December 2026`), the headline "Your banner says Reject all. Your tags did not hear it.", the dek, and a three-item stamp strip carrying the study's two numbers and the source date.
2. **§01 The finding** — four sentences, attribution first. Name OpenDingo, name the sample size, name the date, and say plainly that the figure is the study's own and unverified here. Do not extrapolate to India; the study measured EU-visited sites.
3. **§02 The audit** — the tool. Two fieldsets: **A — tags still firing (60 points)**, six checkboxes; **B — the mechanism (40 points)**, five checkboxes. Each row prints its own penalty on the right so the weights are visible before the visitor ticks anything. The sticky score panel shows total, both sub-scores, the total penalty, a band, a live fix list, and one CTA.
4. **§03 The arithmetic** — the formula block, in monospace, with the weights written out and both worked samples. This is the section that earns the citation and the section a reader uses to check the page is not lying.
5. **Footer** — sources with dates, an explicit line that the weights are ours and can be argued with, and the staging note.

**Bands:** 90–100 Clean · 70–89 Leaky · 45–69 Broken · 0–44 Consent not actually given.

**The data table** (section 2, rendered as the checkbox rows):

| # | Check | Group | Penalty | Where the evidence comes from |
|---|---|---|---|---|
| t1 | GA4 still fires after reject | tags | 14 | DevTools → Network, filter `collect` |
| t2 | Ad network still fires | tags | 18 | DevTools → Network, filter the vendor domain |
| t3 | Session replay still records | tags | 12 | DevTools → Network, vendor domain |
| t4 | Social pixel still fires | tags | 7 | DevTools → Network |
| t5 | Third-party font/script/CDN remains | tags | 5 | DevTools → Network, third-party column |
| t6 | Embedded player loads on open | tags | 4 | View source: iframe present before click |
| m1 | Reject not on the first layer | mechanism | 14 | Open the site in a private window |
| m2 | Reject costs more clicks than Accept | mechanism | 10 | Count the clicks, both ways |
| m3 | Scripts not gated until consent | mechanism | 10 | Network panel on a cold load |
| m4 | No exportable dated consent record | mechanism | 4 | Ask the CMP or the tag manager |
| m5 | Consent not re-asked on tag-list change | mechanism | 2 | Version history of the tag container |

Weight rationale, so the ranking can be defended: an ad network after a reject is the worst single fault because it is the one a regulator or a journalist opens first (18). Session replay is next because it captures form input (12). GA4 is common and embarrassing but lower-harm than either (14 sits above replay because it is present on far more sites). Mechanism faults are weighted by how hard they are for a visitor to see: a hidden reject (14) is worse than an unequal click count (10).

**Copy blocks**

- *SEO title (≤60):* `Reject-All Audit: What Your Site Still Loads | 9-Check Test`
- *Meta description (≤155):* `A 40,215-site study found 42% still track after Reject all. Score your own site out of 100 in four minutes. Weights printed, arithmetic in the page.`
- *H1:* Your banner says Reject all. Your tags did not hear it.
- *Quotable line:* the sentence in §1 above.
- *CTA:* `Run the visibility audit too` → `/builds/tools/ai-visibility-check/` on the hub, and on production → the skmtools audit enquiry form.
- *Secondary CTA (production only):* email capture for the one-page PDF of the eleven fixes.

**Schema markup:** `SoftwareApplication` (name, applicationCategory `BusinessApplication`, offers price 0, `featureList` = the eleven checks) plus `FAQPage` with four questions:
1. What does "still loads trackers after Reject all" mean?
2. Is this a legal compliance test? (No — it reports behaviour, not obligations.)
3. Why these weights?
4. How do I check my own site in four minutes? (Private window → DevTools → Network → reject → reload → count vendor requests.)

**Internal links:** the skmtools audit enquiry page; the AI-visibility checker (same audience, same "is my site legible" question); SKM-Studio's tools index; the pincode/maps clusters do not link here — wrong audience.

**Outreach list, with why each would care**

| Who | Why they would link |
|---|---|
| OpenDingo (opendingo.com) | They published the study; a free public instrument that operationalises their number is the kind of citation researchers add to a follow-up post. |
| Hacker News, as a Show HN | The 19 Dec thread had 157 comments on exactly this; a free checker is a legitimate Show HN rather than a comment-drop. |
| Indian privacy and product newsletters (e.g. MediaNama's weekly, The Internet Protocol) | Both cover consent mechanics for an Indian audience and have no local tool to point at. |
| Small Indian SEO and WordPress agencies | They can run the audit on a client site and screenshot the score; the fix list is their upsell. |
| GDPR/DPDP compliance consultants on LinkedIn | The eleven fixes are a lead magnet they can hand to a prospect without building anything. |

---

## 3. The formula

```
tag_score       = max(0, 60 − Σ w(tag) for each tag family still firing)
mechanism_score = max(0, 40 − Σ w(check) for each mechanism fault present)
total           = tag_score + mechanism_score            // 0–100
```

Weights: GA4 14, ads 18, replay 12, social 7, third-party call 5, embed 4 (sum 60); no first-layer reject 14, reject harder 10, not gated 10, no log 4, no re-ask 2 (sum 40).

**Sample runs, computed by running the page's own script in Node against a stubbed DOM:**

| State ticked | Tags | Mechanism | Total | Band |
|---|---|---|---|---|
| t1, t2, m1, m2, m3 | 60−32 = 28 | 40−34 = 6 | **34** | Consent not actually given |
| t1, m4 | 60−14 = 46 | 40−4 = 36 | **82** | Leaky |
| all eleven | 60−60 = 0 | 40−40 = 0 | **0** | Consent not actually given |

---

## 4. What is deliberately not on the page

- **No volume figure.** No keyword tool was queried for this run and Search Console holds no query data for skmtools on these terms. The page therefore claims no search demand and quotes no estimate. The demand evidence it does carry is the HN thread's 322 points and 157 comments on 19 December 2026.
- **No legal claim.** No mention of the DPDP Act's obligations, no mention of a consent-manager deadline, because none was sourced this run. The page says what the site does, not what the law requires.
- **No India extrapolation.** The study measured EU-visited sites; the page says so in the same paragraph as the number.
