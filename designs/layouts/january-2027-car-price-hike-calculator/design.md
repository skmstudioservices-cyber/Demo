# Price sticker

Frozen reference copy of the design used in the January 2027 car price hike calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/january-2027-car-price-hike-calculator/index.html` (built 28 December 2026)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that puts an announced **ceiling** on a price — a "was / becomes" number the reader turns into one personal figure. Any "the maker says up to X, what is that on my price" tool: a price hike, a fee revision, a fare change, a new tax slab. It also suits a ranked list of 15 sellers by the same delta.

It is a sibling of the warm paper-ink calculators, and deliberately louder: a black masthead band with an amber rule, condensed uppercase display, and a ruled baseline running through the ground so the page reads as a printed price sheet rather than an essay. The accent is **red for the increase** and **green for the lock** — the one colour decision the page makes.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#efebe0` | `#111009` | page ground; a 28px ruled baseline at 3.5% ink (light) / 3% white (dark) gives the price-sheet feel with no image |
| `--paper` | `#fffdf6` | `#1b1913` | input panel, table body, FAQ, sources |
| `--paper-2` | `#f6f2e5` | `#232019` | output panel, table head, alternate rows |
| `--ink` | `#17150e` | `#f0ebdd` | body text, the 2px section rule |
| `--dim` | `#6b6453` | `#9c9380` | labels, sub-labels, source dates |
| `--rule` / `--rule-2` | `#d8cfba` / `#b6aa8f` | `#2f2b20` / `#463f30` | hairlines, then the heavier panel outline |
| `--band` / `--band-ink` | `#15130d` / `#f3eddc` | `#0a0905` / `#f0e9d6` | the masthead band, with a 4px amber bottom rule |
| `--accent` | `#b3261e` | `#f07d70` | the increase — hero figure in the strip, delta chip, selected-row rule, links |
| `--accent-soft` | `#f7dfda` | `#3a1f1b` | delta chip fill, selected table row |
| `--save` | `#1c6a52` | `#74c3a1` | the December lock — the verdict line, the pass colour |
| `--amber` | `#d99f00` | `#e6b53a` | the band rule and the kicker only; never a number |

Two rules that make it work: **red is the increase and green is the lock** — the accent never colours a neutral number, and the amber is structural only; and **the strip's first two cells are red, the last two are ink**, because the first two are the hike and the last two are the context.

## Type

- **Display, H1 and section heads:** Franklin Gothic Medium falling back to Gill Sans MT, Trebuchet MS, Candara, sans-serif, uppercase with a small negative tracking. Condensed and loud — it is the price tag voice.
- **Body:** Georgia falling back to Iowan Old Style, Charter, Times New Roman.
- **Every figure, label, date and verdict:** ui-monospace, tabular-nums, 9.5–11px uppercase letter-spaced 0.08–0.18em. The hero ceiling is mono at 3.1rem so the digits do not jitter as the input changes.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A black masthead band with a 4px amber rule and the freshness stamps inside it.** On a page that is only true for four days, "announcements 14–26 Dec 2026 · 15 brands · ceilings only" is part of the promise, not a footer note.
2. **A four-cell fact strip welded to the band** (no gap, only rules). The first two cells carry the two extreme ceilings in red, the last two carry context and the live day count in ink.
3. **The calculator in a 1 : 1.14 split with the output wider and darker.** The output panel gets `--paper-2` and an ink border so the eye knows which side is the answer before reading either.
4. **The arithmetic printed as a workline under the answer.** `ceiling = P + cap = ₹8,00,000 + ₹30,000 = ₹8,30,000` sits in a dashed mono strip — never show a result without the substituted line above it.
5. **A three-cell ledger under the workline**: days left · the weight of your price in the delta (0.00 for a flat cap, 1.00 for a percentage) · delta as a share of ex-showroom. It turns one number into its three inputs without another paragraph.
6. **A 15-row table sorted by the rupee delta at the reader's own price**, with the selected brand marked by an inset left rule (`box-shadow: inset 3px 0 0 var(--accent)`) and the weight printed in the sub-label of every row.
7. **The self-check block sits in the open**, not behind a fold: 19 PASS lines in mono. On a page whose whole promise is arithmetic, the test output is a feature.
8. **The FAQ is six `<details>`** — no accordion JS, no dead buttons.

## What not to do

- Do not use the accent for the context numbers. Red is the hike; the brand count and the day count are ink.
- Do not drop the "ceilings only — no model-wise prices yet" line. It is the honest limit of every row and the reason the calculator exists.
- Do not put the 15-row table above the calculator. The reader who wants one brand should not scroll past fifteen.
- Do not let the percentage rows lose their weight label. The whole insight — a flat cap does not scale, a percentage does — lives in that 0.00 / 1.00.
- Do not show a "new price" without the word ceiling, and do not let a maker's average read as the actual increase.
- Do not animate the day count. A number that moves on its own reads as a marketing timer.
- Do not ship without the dated sources list — every figure on the page is someone else's published number and the reader must be able to check it in one click.
- Do not reuse this look for a tax or exam-deadline page: the black band and the red accent belong to a price, and a countdown page will feel like a sale.
