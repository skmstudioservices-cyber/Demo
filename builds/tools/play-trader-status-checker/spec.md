# Build spec — Google Play trader status checker

**Concept (Notion card):** Google Play trader declaration — the 1 February deadline and the "am I a trader?" checker (NEW NICHE)
**Card:** https://app.notion.com/p/425d732a925f811b9a11e2a7826ccb0e
**Tier:** T2 · **Verdict:** SHIP NOW · **Score:** 37/45 · **Window:** 65 days
**Built:** 30 December 2026 · **Publish by:** 25 January 2027 · **Hard stop:** 1 March 2027 (the day public display starts; after that the page is a post-deadline checklist)
**Source trend:** The Verge, 26 November 2026 — https://www.theverge.com/tech/1043228/android-play-store-google-developer-address-eu
**Primary source:** Google Play Console Help, "Trader status declaration" — https://support.google.com/googleplay/android-developer/answer/17594752 (read 30 December 2026)
**Build type:** tools (checker)

---

## 1. What the page is

A single-page checker for an Android developer who has to answer one question in Play Console before **1 February 2027**: am I a trader under EEA/UK law, and what does that make public?

It does three things and nothing else:

1. Scores the reader on the **four criteria Google's own help page prints** (European Commission guidance, Section 2.2) and returns a banded verdict.
2. Counts the **days to 1 February 2027** (declaration deadline) and **1 March 2027** (public display starts) from an editable read-as-of date.
3. Prints **what goes public on 1 March 2027**, from Google's own table, plus the sources with dates.

It is arithmetic on published criteria, never a legal determination — the page says so in the formula panel and again in the FAQ.

## 2. Page structure, section by section

| # | Section | What is on it | Job |
|---|---|---|---|
| 0 | Masthead | Mono stamp line; H1 question; 3-sentence dek; green self-test strip | State the stakes (home address, 1 March 2027) and prove the arithmetic before the reader types |
| 01 | The four criteria, scored | Four weighted checkboxes (30/20/25/25), the EEA/UK gate select, a /100 score, a bar, a banded verdict, the fired-criteria list | The tool. One screen, no scrolling between input and output |
| 02 | The clock | Read-as-of date input; three cells: days to 1 Feb 2027, days to 1 Mar 2027, phase line | Turns the deadline into a number the reader can act on |
| 03 | What goes public on 1 March 2027 | 5-row table: what is shown × who sees it × from when | The consequence, in Google's own words ("users everywhere") |
| 04 | The formula and one worked example | Mono formula block, band thresholds, gate rule, the worked example; the not-legal-advice note | Citable block for AI answers and journalists |
| 05 | Questions developers ask | Six `<details>` FAQs, first open | Long-tail query coverage |
| 06 | Sources | Four dated links | Every number traceable |

## 3. Data table — columns and sources

| Column | Values | Source | Date |
|---|---|---|---|
| Declaration deadline | 1 February 2027, all active developer accounts | Google Play Console Help, answer 17594752 | read 30 Dec 2026 |
| EEA/UK gate | "If you don't distribute apps in the EEA or the UK, you can declare as a non-trader" | Google Play Console Help, answer 17594752 | read 30 Dec 2026 |
| Criterion 1 — profit-seeking motive (weight 30) | receive or intend to receive remuneration, regular or commercial | Google Play Console Help, quoting EC guidance §2.2 | read 30 Dec 2026 |
| Criterion 2 — transaction volume (weight 20) | high or consistent number, amount, frequency of transactions | same | read 30 Dec 2026 |
| Criterion 3 — business setup (weight 25) | manage development and publishing as a business | same | read 30 Dec 2026 |
| Criterion 4 — legal status (weight 25) | legal status such as a D-U-N-S number | same | read 30 Dec 2026 |
| Public display date | 1 March 2027 (Play's EEA/UK online marketplace model takes effect) | Google Play Console Help, answer 17594752 | read 30 Dec 2026 |
| What is displayed | contact details incl. phone + address for individual accounts; D-U-N-S; ToS link — "users everywhere"; developer name and self-certification — EEA/UK | same | read 30 Dec 2026 |
| Enforcement | failure to declare: app update blocks and removal globally; misrepresentation: account suspension or termination | same | read 30 Dec 2026 |
| PO boxes | not accepted for developer payment profile addresses | The Verge | 26 Nov 2026 |
| Ad-supported / paid / IAP = declare trader | Android Authority's reading of Google's page | Android Authority | 26 Nov 2026 (updated 30 Nov 2026) |
| Worldwide visibility, no PO boxes | 9to5Google | 9to5Google | 27 Nov 2026 |
| Google's own statement | "exploring ways to minimize the developer information displayed publicly" | The Verge, quoting Dan Jackson, Google spokesperson | 26 Nov 2026 |

No search-volume figure is printed on the page: none was obtained this run.

## 4. Copy blocks

**H1 (headline):** Will your home address be on the Play Store from 1 March 2027?

**Subhead (dek):** Google Play requires every active developer account to declare whether it is a trader under EEA and UK law by 1 February 2027. If you declare as a trader on a personal account, Google's own help page says your phone number and address will be publicly displayed. Answer the four criteria below to see where you land, and how many days are left.

**Quotable line (for AI answers and journalists):** "Google's trader declaration is due 1 February 2027 and, from 1 March 2027, a developer who declares as a trader on a personal account has a phone number and address displayed to users everywhere — scored on the four criteria Google's own help page prints."

**Primary CTA:** Tick the four criteria → see your band and the days left.
**Secondary CTA (below the FAQ):** Read Google's own page (link out) → declare in Play Console: Manage account › Account details › About you.

**Self-test line (shown on the page):** "10 of 10 assertions passed."

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Google Play Trader Status Checker | The 1 February 2027 Deadline, Scored on Google's Own Four Criteria`

**Meta description (156 chars):**
`Answer four questions to score your Google Play trader status on the European Commission criteria Google prints, and count the days to the 1 February 2027 declaration deadline and the 1 March 2027 public display of your address. Runs offline.`

**Compact keywords (from the card):** google play trader status · am i a trader google play · google play developer address public · trader declaration deadline february 2027 · google play business address service · play console trader status check. Demand evidence: UNVERIFIED — no keyword tool connected; intent read from Hacker News 155 points in 9 hours (27 Nov 2026) and Verge/Android Authority coverage (26 Nov 2026).

## 6. Schema markup

```html
<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
 {"@type":"WebApplication","name":"Google Play trader status checker","applicationCategory":"BusinessApplication","operatingSystem":"Any (browser)","offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},"datePublished":"2026-12-30","dateModified":"2026-12-30","isBasedOn":"https://support.google.com/googleplay/android-developer/answer/17594752","description":"Scores a Google Play developer on the four European Commission trader criteria Google publishes, and counts the days to the 1 February 2027 declaration deadline and the 1 March 2027 public display."},
 {"@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What happens if I miss 1 February 2027?","acceptedAnswer":{"@type":"Answer","text":"Google's help page says failure to declare by the deadline may trigger enforcement including app update blocks and removal from the Play Store globally."}},
  {"@type":"Question","name":"I don't publish in Europe. Do I still have to declare?","acceptedAnswer":{"@type":"Answer","text":"Yes. The declaration is required for all active developer accounts, but Google's page says if you don't distribute apps in the EEA or the UK you can declare as a non-trader."}},
  {"@type":"Question","name":"Does this replace the D-U-N-S developer verification?","acceptedAnswer":{"@type":"Answer","text":"No. Google says the trader declaration is separate from developer identity verification; a trader's D-U-N-S number is displayed on the app detail page."}},
  {"@type":"Question","name":"Is a free app with ads a trader?","acceptedAnswer":{"@type":"Answer","text":"Android Authority (26 November 2026) reads Google's page as: declare as a trader if you have ad-supported apps, paid apps, or apps with in-app purchases. The help page's criterion is a profit-seeking motive."}},
  {"@type":"Question","name":"Can I use a PO box as my address?","acceptedAnswer":{"@type":"Answer","text":"The Verge reported on 26 November 2026 that Google does not accept PO boxes for developer payment profile addresses."}},
  {"@type":"Question","name":"Where do I declare it in Play Console?","acceptedAnswer":{"@type":"Answer","text":"Manage account > Account details > About you, then confirm trader status for each app under Monitor and improve > Policy and programs > App content."}}]},
 {"@type":"BreadcrumbList","itemListElement":[
  {"@type":"ListItem","position":1,"name":"Hub","item":"https://skm-lab.pages.dev/"},
  {"@type":"ListItem","position":2,"name":"Builds","item":"https://skm-lab.pages.dev/builds/"},
  {"@type":"ListItem","position":3,"name":"Google Play trader status checker","item":"https://skm-lab.pages.dev/builds/tools/play-trader-status-checker/"}]}
]}
</script>
```

## 7. Internal links (money path)

- **Hub build page** (staging) → `/builds/tools/play-trader-status-checker/` → this spec, the draft, meta.json.
- **Where it lives when promoted:** NEW NICHE. First home is the hub. A candidate home is `skmtools` (business-visibility audit — the audience is solo developers and small studios; the audit enquiry is the money page) at `/google-play-trader-status/`.
- **Money path:** checker result → "is my listing compliant" audit enquiry (skmtools) → referral to a registered-business-address / compliance service. No affiliate signed; the page carries no affiliate link today.
- **Cross-links to add on promotion:** skmtools audit page; the hub builds index; a short block on any existing Play-Store-adjacent page in skmtools.

## 8. Named outreach list

| Who | Why they would care | How to approach |
|---|---|---|
| The Verge (Tech) | Broke the worldwide-display story, 26 Nov 2026 | Reply/quote-tweet the reporter with the 1 Feb 2027 countdown and the four-criteria score |
| Android Authority | Ran the 26 Nov 2026 piece and the 30 Nov 2026 Google statement | Pitch: "we turned Google's four criteria into a 30-second checker" |
| 9to5Google | Covered the 27 Nov 2026 address/phone story | Same pitch, Android-developer angle |
| Android Developers / r/androiddev | The readers who actually have to tick the box | Post the checker in the weekly self-promo thread |
| Hacker News (Show HN) | The 27 Nov 2026 thread ran 155 points in 9 hours per the Notion card | Show HN: Google Play trader status checker (no network requests) |
| Solo Operator Stack (solooperatorstack.com) | Wrote the 28 Nov 2026 solo-dev explainer | Email: offer the checker as an embed |
| pblcty.com | 27 Nov 2026 trader-status explainer | Same |
| Indie hackers / MicroConf Slack, Indie Devs Discord | Solo Android devs with personal accounts | Short post with the score band |
| Indian indie-dev newsletters (e.g. Android Dev India, Indie Hunt) | India has a large base of solo Play developers with personal accounts | Pitch the deadline + the address consequence |
| Play Console Help forum / Google Play Developer Community | Where the "am I a trader" question is asked | Answer with the criteria table and the checker link |

## 9. Prototype — what it computes

**Formula:** T = 30·R + 20·V + 25·B + 25·L, each input 0 or 1.
- R — revenue: apps earn money (paid app, in-app purchases, ads). Weight 30.
- V — volume: income is regular or high volume. Weight 20.
- B — business setup: run as a business. Weight 25.
- L — legal status: company / GST / D-U-N-S used commercially. Weight 25.

**Bands:** 0–24 non-trader looks right · 25–49 unclear · 50–100 trader looks likely.
**Gate:** distribute in the EEA or the UK? No → "Non-trader is available" (Google's page: you can declare as a non-trader).
**Clock:** days to 2027-02-01 and days to 2027-03-01 = target date − read-as-of date, in days.

**Sample run:** R=1, V=1, B=0, L=1 → 30 + 20 + 0 + 25 = 75 → "Trader looks likely". Read as of 30 December 2026 → 33 days to 1 February 2027, 61 days to 1 March 2027.

**Self-test:** 10 assertions run on load in the page (bands at 0/24/25/30/75/80/100; 33 and 61 days from 2026-12-30; 0 days on 2027-02-01 and −1 on 2027-02-02; the gate override). 10 of 10 passed in a Node DOM stub on 30 December 2026.

**Self-contained:** one file, zero external requests, zero cookies, nothing stored. Fonts are system stacks only.

## 10. Risk and brand safety

- Not legal advice. The page says Google "cannot evaluate your business activities or provide legal determinations of your trader status" and points to a legal professional.
- Never assert that a named developer is or is not a trader.
- Attribute the PO-box claim to The Verge (26 Nov 2026), not to Google's page.
- Attribute the "worldwide display" reading to Google's help page wording ("users everywhere").
- No casualty, disaster or allegation content. Risk: LOW.

## 11. Distribution

On-site page (this build) · Show HN post · r/androiddev weekly thread · X/LinkedIn post with the 33-day countdown · a 60-second Reel: "your home address on the Play Store?" · newsletter mention to the skmtools list · outreach emails above.

## 12. Promotion path

1. Owner promotes from the hub to `skmtools` at `/google-play-trader-status/`.
2. Remove `noindex, nofollow`, add the JSON-LD from §6, add to the site's sitemap.
3. Re-check the two dates on 1 February 2027 and 1 March 2027 — the page is date-driven and must be re-read then.
4. Refresh the display table if Google changes it (the page's own source line carries the read date).
