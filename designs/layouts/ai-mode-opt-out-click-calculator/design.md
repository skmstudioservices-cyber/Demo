# The chalkboard notice — a green board masthead, a cream notice sheet, red for the clicks lost and green for the clicks returned

Frozen reference copy of the design used in the AI Mode opt-out click calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-mode-opt-out-click-calculator/index.html` (built 28 December 2026)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that has to **publish a rule and then price its effect**. It suits anything where an authority has handed a switch to a named group and the reader wants to know whether that switch reaches them: an opt-out, an exemption, a waiver, a cap, a new control. The two-beat shape — a list of who qualifies, then a calculator on the reader's own number — is the reusable part.

It is the sibling of the warm paper-ink calculators but cooler and more official: a deep green board band with a faint vertical rule like a ruled board, cream notice paper below, and one colour decision — **red for what the AI answer takes, green for what the opt-out returns**. The list is the page's title; the calculator is its payoff.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#e9e4d4` | `#111814` | page ground; a 24px ruled baseline at 2.8% ink (2.5% white in dark) gives the notice-sheet feel with no image |
| `--paper` | `#fcf9ef` | `#18221c` | input panel, tables, FAQ, sources |
| `--paper-2` | `#f3eede` | `#1f2b24` | output panel, table head, alternate rows |
| `--ink` | `#17231d` | `#eceee5` | body text, the 2px section rule |
| `--dim` | `#5c6b62` | `#9aa89f` | labels, sub-labels, source dates |
| `--rule` / `--rule-2` | `#cfc9b6` / `#a9a48f` | `#2c3a32` / `#44564b` | hairlines, then the heavier panel outline |
| `--band` / `--band-ink` | `#1c3b31` / `#eef3ec` | `#0c1713` / `#e6ece3` | the green board masthead, with a 4px amber bottom rule and a 46px vertical board rule |
| `--accent` | `#a8322a` | `#f0857a` | the clicks the AI answer takes — ledger cell 2, the "still lost" verdict, the lost-share figure, the "no opt-out" tag |
| `--accent-soft` | `#f4dcd8` | `#3a1d19` | the delta chip and the "no" tag fill |
| `--save` | `#1c6a4f` | `#6fc79d` | the clicks the opt-out returns — the hero figure, links, the "pass" self-check colour |
| `--save-soft` | `#d9ede4` | `#123226` | the "yes / settlement term" tag fill |
| `--amber` | `#c99a1e` | `#e0b64a` | the band rule, the kicker, and the "coming months" tag outline only; never a number |

Two rules that make it work: **red is what is lost, green is what comes back** — neither colour ever colours a neutral count; and **amber is structural only** — it marks "not live yet", not a figure.

## Type

- **Display, H1 and section heads:** Rockwell falling back to Rockwell Nova, Roboto Slab, Georgia — a slab serif with the weight of a printed notice. H1 is large, sentence case, with the payoff clause in amber.
- **Body:** Optima falling back to Candara, Segoe UI, system-ui.
- **Every figure, label, date, tag and verdict:** ui-monospace, tabular-nums, 9.5–11px uppercase letter-spaced 0.07–0.18em. The hero "returned" figure is mono at 3.1rem so the digits do not jitter as the input changes.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A green board masthead with a 4px amber rule, four dashed chalk stamps inside it.** On a page that reports an announcement with no date attached, "settlement 16 Dec 2026 · in the coming months — not live yet" is part of the promise, not a footer note.
2. **A four-cell fact strip welded to the band** (no gap, only rules): $1bn, 18.8pp, 36%, 24.72 crore — the last one is the India hook and it is the only cell in ink.
3. **The opt-out list as a real `<table>`, one row per eligible group, ending with a row for the reader.** The last row — *a business, or an ordinary adult account → nothing* — is the row that earns the page. It is red-tagged `no opt-out`.
4. **A one-paragraph attributed note on the allegation immediately under the table.** It says what the FTC alleged, that Google admitted no wrongdoing, and that the page takes no view. Do not move it into a footnote.
5. **The calculator in a 1 : 1.12 split with the output wider and darker.** The output panel gets `--paper-2` and an ink border so the eye knows which side is the answer before reading either.
6. **The arithmetic printed as a workline under the answer.** `returned = C × s × d × p = 2,000 × 0.36 × 0.42 × 0.020 = 6.05` sits in a dashed mono strip — never show a result without the substituted line above it.
7. **A three-cell ledger under the workline**: exposed · lost · still lost, with the lost cell in red. It turns one number into its three inputs without another paragraph.
8. **Weights written as elasticities, with a zero where a zero belongs** — `d → 0.00 on exposed`, `p → 0.00 on exposed and lost`, `p → −p/(1−p) on still_lost`. The zero is the insight: the opt-out never touches the loss.
9. **A scenario table at the reader's own click count** (p = 1…50%) that ends in a note telling the reader the opt-out is not a fix. The page argues against its own subject and keeps its credibility.
10. **The self-check block sits in the open**, not behind a fold: 22 PASS lines in mono. On a page whose whole promise is arithmetic, the test output is a feature.
11. **The FAQ is seven `<details>`** — no accordion JS, no dead buttons.

## What not to do

- Do not lead with the FTC settlement. Lead with the switch: who can reach it, and what it returns. The settlement is the second paragraph.
- Do not drop the "no opt-out for a business" row. It is the whole reason an Indian shop reads past the headline.
- Do not let the page imply the opt-out will fix a shop's traffic. The 6-of-302 line is the honest verdict; keep it in the output panel, not only in the FAQ.
- Do not use the red accent for a neutral count. Red is the click loss; the exposed count and the India student count are ink.
- Do not print a search-volume figure. None was obtained; say so or say nothing.
- Do not restate the complaint's content allegations. The page is about a search-product change; a story about children's privacy stays on the product.
- Do not put the scenario table above the calculator. The reader who wants one number should not scroll past six.
- Do not show the default 2% pool share without the "this is your estimate, not a measurement" note beside it.
- Do not reuse this look for a price-hike or a deadline page: the green board and the red/green split belong to a loss-and-recovery pair, and a countdown will feel like a school notice with no school.
