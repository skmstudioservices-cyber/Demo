# Passbook rules

Frozen reference copy of the design used in the RBI failed-payment compensation clock build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/rbi-failed-payment-compensation-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page where the reader's own dates decide a number, and the authority is a printed table rather than an opinion — a statutory deadline, a penalty clock, a turnaround-time calculator, a refund window. The look is a bank passbook: pale ledger-blue stock, a fixed 34px ruling, an Iowan serif headline, and every figure in tabular monospace because the reader is checking arithmetic against a published row.

It is a sibling of the paper-ink calculators and deliberately not the same. Those are warm cream and informal. This one is cool, ruled and official, because the subject is a Reserve Bank direction and the reader is deciding whether the bank owes them ₹300.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#e7edf4` | `#0d141c` | page ground; a fixed 34px horizontal rule at 4.5% ink gives the passbook ruling with no image |
| `--sheet` | `#fbfcfe` | `#141d28` | the input column, the verdict band, the workline, the table body |
| `--sheet-2` | `#edf2f9` | `#1b2634` | the output panel and alternate table rows |
| `--sheet-3` | `#dde5f0` | `#243244` | the form controls, so a field reads as a field before you focus it |
| `--ink` | `#131f2d` | `#e7eef6` | body text and the 3px masthead rule |
| `--dim` | `#5a6a7d` | `#93a4b6` | labels, secondary lines, the "not stated" note |
| `--rule` / `--rule-strong` | `#c8d4e2` / `#9cb0c6` | `#233040` / `#36495d` | hairlines, then the heavier rule that outlines every panel |
| `--accent` | `#0f5b8c` | `#6fb0dd` | bank blue — the kicker, the focus ring, the T+5 column, the `+` on an FAQ summary. Never carries a verdict |
| `--owed` | `#8a1f2e` | `#e59099` | oxblood — compensation payable, the T+1 column, the hero figure when it is owed |
| `--clear` | `#1c6b46` | `#7fd0a3` | green — within the deadline, nothing payable |

Two rules make it work: **the accent never carries a verdict** — owed and clear own their own colours so the bank blue stays a pointer; and **the two TAT speeds have their own colours** (T+1 oxblood, T+5 blue) so the table can be scanned for the row that matters without reading it.

## Type

- **Display, headline and hero numbers:** Iowan Old Style falling back to Palatino Linotype, Palatino, Book Antiqua, Georgia. The rupee figure is set at up to 3.6rem with `font-variant-numeric: tabular-nums` so it does not jitter while a date is being typed. A serif on a ruled sheet is the one deliberate mismatch: it makes the page read as a document rather than a dashboard.
- **Body:** IBM Plex Sans, falling back to Segoe UI, Helvetica Neue, Arial.
- **Every measurement, date, label, workline and verdict tag:** ui-monospace, uppercase, letter-spaced 0.10–0.20em at 9.5–11px.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A 3px masthead rule with a right-aligned freshness stamp.** "Table 1 checked 25 Dec 2026, 12:40 IST · Directions dated 24 Dec 2026" sits in the masthead grid, not the footer. On a page whose every number comes from a document, the date of the document is part of the promise.
2. **A four-cell fact strip with no gaps, only rules.** ₹100 / T+1 or T+5 / Suo moto / No cap stated. `border-right` on each cell and `:last-child{border-right:0}` so the strip reads as one instrument, not four cards. Each cell carries a number, a mono label and one explanatory line, because the number alone is not the finding.
3. **The calculator in a 1 : 1.08 split with the output wider than the input.** The answer is longer than the question. The output panel gets the darker surface so the eye knows which side is output before reading either.
4. **The arithmetic printed as a workline under the answer.** `compensation = ₹100 × max(0, R − (T + TAT))` followed by the substituted line and then the answer. This is the pattern worth stealing: never show a result without the substituted line above it.
5. **A three-cell ledger under the workline** — deadline / days beyond / rate — which turns one number into its three inputs without another paragraph.
6. **A day-by-day accrual strip of ₹100 cells, capped at 14 with the remainder folded into a last cell.** The strip makes "₹100 a day" a fact you can see instead of a sentence you read.
7. **A "not reversed yet" checkbox that greys the R field instead of hiding it.** Hiding a field makes the reader wonder what they lost.
8. **Table 1 last, with the T+1 and T+5 columns coloured** so a reader can find their row by colour before they read a word.
9. **The "what this deliberately does not do" list before the sources**, not after. On a page that computes a penalty, the exclusions are the difference between arithmetic and a promise.
10. **A self-check line that fails red.** It re-counts the table (7 + 5 + 1 = 13) and re-runs the stated sample on every load.

## What not to do

- Do not colour the accent by verdict. One pointer colour, two reading colours.
- Do not animate the rupee figure or the accrual strip. A number that moves on its own reads as a marketing timer; this is a central-bank direction.
- Do not put the table above the calculator. The reader who wants one row should not scroll through thirteen to find the input.
- Do not drop the "what this does not model" list, and do not soften it. "It is not financial or legal advice" belongs on the page, not only in the footer.
- Do not add a bank logo, a bank name field or a "your bank owes you" headline. The page prints arithmetic; the claim is the reader's to make.
- Do not ship without the dated sources table. Every figure is someone else's published number and the reader must be able to check it in one click.
- Do not use this look for a price or premium calculator. Warm paper and a payable amount belong together; a cool ruled sheet under a rupee total reads as a bank notice.
- Do not let the four-cell fact strip collapse to one column above 720px; two columns is the mobile shape and it keeps the strip horizontal.
