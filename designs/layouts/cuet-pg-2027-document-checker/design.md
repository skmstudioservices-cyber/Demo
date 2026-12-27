# The application docket

Frozen reference copy of the design used in the CUET-PG 2027 document checker. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/cuet-pg-2027-document-checker/index.html` (built 2026-12-27)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **score a file before a deadline** — a checklist, an application, a set of documents, a pre-flight. The reader arrives holding a half-built file and wants one number and one list of what is missing. The look is a form on cream paper: a stamp strip, a clock, ten ruled rows with a three-state control, and a verdict band that answers before the reader scrolls.

It is not for a page that strikes items off a list (use `cuet-pg-2027-paper-checker`, the ruled register) or that prints a receipt (use `nifty-2026-sip-board`). Here the answer is a **score out of 100**, and the arithmetic is printed so the reader can argue with it.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f4efe4` | `#14181c` | page ground; a 22px dot grid at low contrast gives it the feel of a printed form |
| `--surface` | `#fffdf8` | `#1c2127` | panels, checklist rows, tables |
| `--surface-2` | `#ece5d5` | `#252c34` | table heads, the printed working, the verdict band ground |
| `--surface-3` | `#e2d9c5` | `#2e3741` | reserved — hover and pressed states |
| `--ink` | `#1c2733` | `#e8e6df` | body text, the 3px rule under the header and above the footer |
| `--dim` | `#5d6570` | `#9aa1aa` | labels, hints, method prose, sources |
| `--rule` / `--rule-strong` | `#d8cfbd` / `#b9ac93` | `#2f3941` / `#46525c` | hairlines, then the panel border and the 3px offset shadow |
| `--stamp` | `#b23a2f` | `#e88376` | **missing blocker / closed window** — the verdict band, the `· blocker` tag, a failed file |
| `--stamp-soft` | `#f7ddd8` | `#3a1f1c` | the bad verdict band and a missing checklist row |
| `--ok` | `#1c6b4a` | `#6fd09a` | **ready** — the open phase badge, a passing file, the self-check line |
| `--ok-soft` | `#dbeade` | `#16281f` | the ok verdict band and the phase badge |
| `--amber` | `#8a5a10` | `#d9a24e` | **partial** — the late window, "almost ready", the no-advice note |
| `--amber-soft` | `#f3e3c4` | `#2c2113` | the warn verdict band |
| `--navy` | `#1d3f6e` | `#8fb4e0` | links and focus rings only |

One rule: **a colour means one state, and a colour is never used for decoration.** Red is "this stops you", green is "this is fine", amber is "this is close or time-limited". The moment amber also colours a link, it stops meaning "partial".

## Type

- **Display:** `"Iowan Old Style","Palatino Linotype","Book Antiqua",Georgia,serif` at `clamp(2rem,5.4vw,3.2rem)`, line-height 1.04; the words "step one" sit in `--stamp`.
- **Body:** `"Avenir Next","Segoe UI","Helvetica Neue",sans-serif` at 16px/1.6.
- **Every number, weight, date, fee and label:** `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` with `font-variant-numeric: tabular-nums`. A date or a fee is never set in the proportional face.
- **No webfonts, no CDN, no external request at all.** The page must open offline, on a phone, on a train.
- **No gradients, no glow, no animation.** Depth is a flat `3px 3px 0 var(--rule)` offset on panels.

## Structure that worked

- **The dot-grid ground.** `radial-gradient(circle at 1px 1px, var(--rule) 1px, transparent 0)` at 22px, fixed. It costs nothing and reads as a form, not a dashboard.
- **The seven-fact stamp strip under the H1** — six dates plus the live day count, the last one in red. It answers "when does this close" before anything else.
- **A one-number clock with a phase badge.** The badge changes text and colour across four phases (Regular / Late +₹500 / Correction / Closed) and the clock retargets to the next date as each one passes.
- **The three-state segmented control** — Have / Missing / N/A — instead of checkboxes. A checkbox has two states and this model needs three: the category certificate and the UDID certificate must be able to leave the denominator, or a General candidate can never score 100.
- **Weights printed on every row.** "weight 20" in mono under the label, and `· blocker` in red on the two that stop the form. The reader can see why their score is what it is without opening anything.
- **The verdict band is a `role="status"` live region.** Colour, tag, score and sentence all change with the state. A missing blocker forces "Will fail at step 1" whatever the score — that is the whole thesis of the page.
- **A printed working block** under the verdict, in mono, three lines: the formula, the substituted numbers, and the applicable weight with the count of N/A items. A page that prints its own arithmetic gets cited.
- **The fee panel re-uses the same phase logic as the clock**, so the ₹500 late fee appears on the day the window flips and the calculator and the clock can never disagree.
- **The file-size validator** takes a number in KB and returns pass / too small / too large, with the pixel and DPI band as a caveat underneath.
- **Two dated source tables** — dates and documents — each row carrying its source and the date of the source.
- **A self-check line that runs on load** — weights total 100, General + 3 papers = ₹2,100, 21 Dec → 11 Jan = 21 whole days, 10 items — and turns red if any of them fails.
- **FAQ as `<details>`**, so the FAQPage schema has a visible twin.

## What not to do

- Do not drop the two conditional items to a yes/no. Without N/A, a General candidate's maximum score is 90.
- Do not remove the "NTA calls these dates tentative" line. The page prints official dates that NTA itself labels tentative; saying so is what keeps it honest.
- Do not add a fifth state colour. Red, green, amber and navy each mean one thing.
- Do not put the fee above the dates. The trend is the deadline; the fee is the third question the reader asks.
- Do not add an eligibility verdict. The page computes documents and fees; eligibility belongs to the university.
