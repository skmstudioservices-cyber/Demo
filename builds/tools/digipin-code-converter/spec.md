# Build spec — The DigiPIN converter: ten characters of latitude, not a PIN code with a suffix

**Concept:** DigiPIN converter — decode the ten characters back to a 3.8 m cell, and prove the PIN-code myth wrong
**Card:** Notion Newsjack Pipeline, score 36/45, Draft → In build, 9 Dec 2026 (PARK card `digipin-vs-pin-code-the-new-address-layer-explained`, revival 8, revisit 15 Dec 2026 — the fix line was "build the converter, not the essay")
**Site:** digipincode-india (the converter, on the `/digipin/` hub) → mapsnearme address-verification listings (the handoff)
**Archetype:** Converter / checker with a myth-check panel (`references/asset-patterns.md`)
**Type:** tools · **Tier:** T4 Structural, with T1 news spikes each time the department ships a phase (7 Mar 2025 launch, 27 May 2025 portal, 3 Sep 2026 press coverage, May 2026 revised standard)
**Hub:** https://skm-lab.pages.dev/builds/tools/digipin-code-converter/
**Window:** publish by 20 Dec 2026 · no hard stop (structural) · refresh on every department release
**Source trend:** https://www.indiapost.gov.in/documents/offerings/intiatives/DIGIPIN_Technical_document.pdf (Department of Posts technical document, final version, March 2025) — refreshed by https://transclew.com/stories/pin-code-digipin-india-post/ (7 Nov 2026)

## 1. Why this is the pick

The pipeline's high-scored December cards are built or past their date. This one is the highest-revival card left that has no expiry: the converter is arithmetic the Department of Posts has already published the specification for, and the site it feeds is the network's best converter — digipincode-india is the only property in the 7 December audit that beats 2% CTR (12 clicks, 302 impressions, **3.97% at average position 7.5**, 7 Nov – 4 Dec 2026). Its ceiling is indexation, not copy, and a tool page earns the internal link that 155,000 pincode pages cannot give themselves.

The myth is the hook. Every write-up since the September 2026 coverage describes the code as a PIN code plus four characters. The technical document says otherwise: the code is a pure function of latitude and longitude, and there is no PIN field in it. That correction is quotable in one sentence and it is checkable in ten seconds on this page.

## 2. Page structure, top to bottom

| # | Section | Job it does |
|---|---|---|
| 1 | Masthead strip | Tier label, the document it is checked against, today's date. Signals "current" in one line. |
| 2 | H1 + dek | States the correction (not PIN + 4) and the promise (computes it, offline, with the arithmetic shown). |
| 3 | Self-test strip | Runs India Post's own two published examples on load and prints match/mismatch. This is the trust anchor and the AI-quotable block. |
| 4 | Panel 01 — coordinate → DigiPIN | Two inputs, five preset Indian coordinates, the code in 3-4-3 display, the cell's centre and edges, and the ten-level prefix ladder with cell sizes at the reader's own latitude. |
| 5 | Panel 02 — DigiPIN → cell | Paste a code, get the centre, the edges, the cell size in metres at that latitude, and a plain statement that the six-character prefix is not a PIN code. |
| 6 | Panel 03 — the PIN-code myth | Two points, encoded live. Shows the first six characters splitting and states that no PIN code exists in either code. |
| 7 | What the ten characters encode | The 4 × 4 label grid as an SVG figure, the 16-symbol set, 16¹⁰ cells, the reason the symbols avoid I/O/0/1/S/B/G. |
| 8 | How much of the grid India needs | The one computed statistic: 22,506 crore cells needed against 1,09,951 crore available — 20.5% — with the method printed. |
| 9 | What a DigiPIN gives away | Privacy. Four metres is a door. DHRUVA draft as the proposed consent layer, labelled a draft. |
| 10 | FAQ | Six questions, in `<details>`, each answered in under 80 words. |
| 11 | Footer | Every source with its date, and the "no network requests" claim. |

## 3. The data table

The page has one table, and it is generated, not stored: the ten-level prefix ladder for whatever coordinate is typed. Columns and their sources:

| Column | What it holds | Source |
|---|---|---|
| Level | 1 to 10 | Department of Posts technical document, March 2025, §3.5 table 1 |
| Prefix | the first *n* characters of the code | computed in the browser |
| Cell width (degrees) | 36 ÷ 4ⁿ | computed; matches §3.5 table 1 (9°, 2.25°, 33.75′, 8.44′, 2.11′, 0.53′, 0.13′, 0.03′, 0.5″, 0.12″) |
| North–south metres | cell width × 111,320 | computed; this page's arithmetic, labelled as such |
| East–west metres | cell width × 111,320 × cos(latitude) | computed; this page's arithmetic, labelled as such |
| What it pins down | continent → door | this page's plain-language label, not an official one |

Static facts the page states, each with its source and date:

| Fact | Number | Source | Date |
|---|---|---|---|
| Grid cell at level 10 | ~3.8 m × 3.8 m | DoP technical document, §3.5 | Mar 2025 |
| Bounding box | 63.5–99.5° E, 2.5–38.5° N | DoP technical document, §3.1 | Mar 2025 |
| Symbol set | 16 symbols: 2 3 4 5 6 7 8 9 C F J K L M P T | DoP technical document, §3 | Mar 2025 |
| DIGIPIN launched | 7 March 2025 | PIB release PRID 2206480 | 19 Dec 2025 |
| "Know Your DIGIPIN" portal | launched 27 May 2025 | PIB release PRID 2206480 | 19 Dec 2025 |
| Standard revised | May 2026 | Transclew | 7 Nov 2026 |
| Speed Post pilot | ~30 users, five states | Onmanorama / Firstpost | 9 May 2026 |
| DHRUVA draft amendment | published for comment 1 Dec 2025 | PIB; The Hindu | 1 and 4 Dec 2025 |
| Test vectors | 13.11179621, 80.20264269 → 4T396F42L7; 4P3JK852C9 → 12.971601, 77.594584 | `INDIAPOST-gov/digipin` README | read 9 Dec 2026 |
| digipincode-india CTR | 3.97%, 12 clicks / 302 impressions, position 7.5 | weekly site audit, 7 Dec 2026, window 7 Nov – 4 Dec | 7 Dec 2026 |

## 4. Copy blocks

**H1.** Your DigiPIN is *not* your PIN code plus four characters.

**Subhead (dek).** It is ten characters of pure latitude and longitude on a fixed national grid. Type a coordinate and this page computes the code exactly as the Department of Posts does — then decodes it back and shows you the error in metres. Nothing leaves the browser.

**The quotable line.** *A DigiPIN is a path down a quad-tree — sixteen cells, ten times — and the PIN code never enters the arithmetic.*

**Second quotable line (privacy).** *A PIN code says which post office serves you. A DigiPIN says where your door is, to within four metres — and anyone holding the code can work that out without asking India Post.*

**CTA (primary).** Check your own DigiPIN → `/digipin/` hub, then "Find a pincode by address" → digipincode search.
**CTA (secondary, the money path).** "Need an address verified for a delivery, a KYC or a listing?" → mapsnearme address-verification category.

## 5. SEO

**Target keyword:** digipin converter
**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`DigiPIN Converter — Latitude to 10-Character Code | Checked Against India Post's Own Example` (81 chars; trim to `DigiPIN Converter — Lat/Long to 10-Character Code, Checked` for the 60-char display)
**Meta description (152 chars):**
`Convert latitude and longitude to an India Post DigiPIN and back. See the 3.8 m cell, the ten-level grid, and why the code is not your PIN code. Works offline.`

**Compact keywords** (purchase-intent phrasing, with demand evidence):
| Keyword | Evidence | Source |
|---|---|---|
| digipin converter | intent phrase; no portfolio Search Console data yet — digipincode's own `/digipin/` cluster is the measurement | portfolio demand note, 5 Dec 2026 |
| digipin code generator | intent phrase | as above |
| how to find digipin for my address | intent phrase; matches the "Know Your DIGIPIN" query family | as above |
| digipin vs pin code | the correction query this page owns | India Today, 4 Sep 2026 |
| digipin 10 digit code meaning | intent phrase | as above |
| digipin decoder | intent phrase; the reverse direction nobody publishes | as above |
| address verification service near me | commercial phrase, feeds mapsnearme | portfolio money page, cluster 2 |

No search-volume figure is claimed for any of these. Nothing in the portfolio's Search Console set has ever recorded a DigiPIN query, so these are intent phrases, not sized demand — and the page should be measured on its own impressions after 30 days, not on a forecast.

**Schema:** one `@graph` with `WebApplication` (name, applicationCategory `UtilitiesApplication`, operatingSystem `Any`, offers price 0, `isAccessibleForFree` true), `FAQPage` (the six questions), and `BreadcrumbList`. No `HowTo` — the page is a tool, not a procedure. No `Dataset`.

## 6. Internal links (money pages)

| Anchor | Destination | Why |
|---|---|---|
| "Find the PIN code for an address" | digipincode-india search | the parent intent; 155k pages behind it |
| "Every pincode in <district>" | digipincode district pages | passes authority into the indexable set |
| "Address verification for a delivery or a KYC" | mapsnearme address-verification category | the commercial handoff |
| "Check whether a website is visible in AI answers" | skmtools audit | cross-cluster link for the same small-business reader |
| "DigiPIN on a parcel: what the post office reads" | digipincode `/digipin/` hub article | keeps the tool inside a hub, not orphaned |

## 7. Named outreach list

| Who | Why they would cite it | How to approach |
|---|---|---|
| **Transclew** (Karthik Mudaliar) | wrote the deepest public piece on PIN vs DIGIPIN, 7 Nov 2026, and explicitly noted that anyone can work a DigiPIN back to a door — this page is that claim, executable | reply to the piece with the self-test output; offer the embed |
| **India Today Information desk** | ran "DIGIPIN vs PIN code" on 4 Sep 2026 with the PIN+4 framing this page corrects | correction note with the two official test vectors |
| **Onmanorama business desk** | reported the Speed Post pilot, 9 May 2026 | pitch: "here is the arithmetic behind the 4-metre claim" |
| **MediaNama** | covers DPI and the DHRUVA draft | pitch the consent-layer angle, not the tool |
| **Geospatial World** (India edition) | the only Indian trade publication that would care about a quad-tree implementation | short technical note, link to the decoder |
| **GitHub `INDIAPOST-gov/digipin`** | the department's own open-source repo; an independent, tested client is useful to its users | open a discussion, not a pull request |
| **Hacker News (Show HN)** | offline geo tools do well there; the self-test is the hook | "Show HN: DigiPIN encoder/decoder, checked against India Post's own vectors" |
| **r/developersIndia, r/gis** | implementation audience | one comment with the two test vectors, no link spam |
| **The Hindu** (national desk) | covered the DHRUVA draft amendment, 4 Dec 2025 | only if a phase is announced; keep the tool as the evidence |

## 8. Risk line

DigiPIN is a location attribute, and publishing a decoder makes the privacy point concrete rather than abstract. The page therefore states plainly what a code reveals and never encourages publishing one. It is not a replacement for the PIN code and the page says so with the department's own wording. No claim about rollout dates beyond what Onmanorama reported (9 May 2026). DHRUVA is described as a draft, with the PIB date. Nothing here is advice of any kind; it is arithmetic against a published specification.

## 9. Promotion

Copy `index.html` into digipincode-india as `/digipin/converter/`, drop the staging noindex, add the JSON-LD graph, link from the `/digipin/` hub and from the 12 largest district pages, and wire the mapsnearme handoff. Re-run the self-test after any department release; the test vectors are the regression suite.
