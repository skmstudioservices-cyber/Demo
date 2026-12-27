# The golden-hour board

Frozen reference copy of the design used in the golden-hour board (`golden-hour-2026`). Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/golden-hour-2026/index.html` (built 2026-12-21, filed 2026-12-28)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **turn one published number into the reader's own amount and print the arithmetic** — a recovery rate, a share, a per-unit ratio from a single dated news story. The reader arrives with an amount and a timestamp in their hand and wants two things: where their case sits, and what the published ratio would mean in rupees.

It is a **one-case arithmetic board**, not a policy page and not a calculator that predicts an outcome. The whole page is built around one ratio (2.5 ÷ 92.5 = 2.70%) and one time band (<1 h, 1–24 h, >24 h), and it says so on the page.

It is not for a page that ranks options (use an index), nor for a page that scores a file (use `cuet-pg-2027-document-checker`, the application docket).

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f7f8fa` | `#12161c` | page ground — a cool paper, not cream |
| `--ink` | `#12161c` | `#e8eaee` | body text and the 3px rule under the header |
| `--muted` | `#5a6472` | `#9aa4b2` | labels, source lines, the printed working |
| `--line` | `#dfe3e9` | `#2c333d` | card borders, table rules, dashes |
| `--red` | `#b3261e` | `#b3261e` | **money gone** and the first-hour stage pill |
| `--amber` | `#9a6700` | `#9a6700` | the 1–24 h stage pill |
| `--green` | `#1c6b3f` | `#1c6b3f` | **money returned** and the >24 h stage pill |
| `--blue` | `#1f4e8c` | `#1f4e8c` | the share figure, links, the door accent bar |

One rule: **a colour means one state.** Red is what left; green is what came back; amber is the middle band; blue is the ratio and the links. Nothing is coloured for decoration.

## Type

- **Display:** `"Iowan Old Style","Palatino Linotype","Book Antiqua",Georgia,serif` at `clamp(28px,4.6vw,42px)`, line-height 1.1; H2 at 21px.
- **Body:** `"Avenir Next","Segoe UI","Helvetica Neue",Arial,sans-serif` at 16px/1.6.
- **Every figure, amount, percentage and the printed working:** `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` with `font-variant-numeric: tabular-nums` — the output lines and the working block are set in mono so the arithmetic reads as arithmetic.
- **No webfonts, no CDN, no external request at all.** The page opens offline, on a phone.

## Structure that worked

- **The three-stat strip** — ₹92.5 cr gone (red), ₹2.5 cr returned (green), 2.70% returned (blue) — each with its source and date under the number. The answer is above the fold.
- **The two-input clock card** — a `datetime-local` for the debit and an amount field; the date defaults to six hours before load so the page shows a worked example immediately instead of an empty state.
- **A stage pill in three colours** — <1 h, 1–24 h, >24 h — that changes the sentence under the output, never the numbers.
- **A printed working line** — `₹50,000 × 9 ÷ 92.5 = ₹4,865 traced | ₹50,000 × 2.5 ÷ 92.5 = ₹1,351 returned` — under the output, so the reader can check the arithmetic without a calculator.
- **The case ledger table** — date, what happened, amount, attributed to — four rows, every row dated and attributed to Pune Police or to the outlet that reported it.
- **The three doors** — 1930, cybercrime.gov.in, the bank in writing — as three cards with a blue left rule, names and links only, no invented deadlines.
- **The "arithmetic, not advice" note** in an amber box, placed between the tool and the ledger, not buried in the footer.
- **FAQ as `<details>`** — five questions, each answered from the ledger and dated.
- **A self-check line that runs on load** — 9 ÷ 92.5 = 9.73%, 2.5 ÷ 92.5 = 2.70%, ₹50,000 → ₹4,865 / ₹1,351 — printed in mono, green for PASS, red for FAIL.

## What not to do

- Do not turn 2.70% into "India's cyber-fraud recovery rate". It is one case, one week, one police briefing, and the page says so in a note and in the FAQ.
- Do not add advice. The page names the three doors; it does not say what will happen, what to claim, or who is liable.
- Do not add a fourth state colour, and do not colour the stage pill by "severity" — it is a time band, not a verdict.
- Do not hide the formula. If the working line is removed, the page becomes a calculator that asks for trust.
- Do not let the tool claim to predict. Its output is the published ratio applied to the reader's amount, nothing more.
- Do not drop the attribution column from the ledger, and do not restate a figure without its date.
