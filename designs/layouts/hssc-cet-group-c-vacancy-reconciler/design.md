# Newsprint notice board

Frozen reference copy of the design used in the HSSC CET Group C vacancy reconciler. Kept so the look survives after the build moves to examstatus.

- **Source build:** `builds/tools/hssc-cet-group-c-vacancy-reconciler/index.html` (built 2027-01-01)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a number the sources disagree about**. The reader has seen three or four totals on four sites and wants to know which is right. Use it when the asset is a reconciler — tick the parts, print the sum, print the gap — and when the authority is a set of dated advertisements rather than an opinion.

It sits beside `paper-ink-calculator` and `brass-ledger` in the library but does a different job: this one is set like a **government advertisement in a newspaper** — a double rule under the masthead, mono advertisement numbers, a red-oxide stamp colour — because that is the object the reader is trying to read correctly.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#efeadd` | `#14130f` | page background — newsprint cream, no gradient, no grid |
| `--paper` | `#fffdf6` | `#1c1a15` | the tool card, tables, `<details>` |
| `--paper-2` | `#e6dfcd` | `#252219` | the result column, table headers, the disclaimer block — the tinted surface tells the eye which side is output |
| `--paper-3` | `#d9d0b8` | `#2f2b20` | spare tint for bars and empty states |
| `--ink` | `#1c1b16` | `#ece5d5` | body text, the masthead rule |
| `--dim` | `#5f5a4d` | `#a29a86` | labels, ledes, the dateline |
| `--rule` / `--rule-2` | `#d7cfb8` / `#b9ae93` | `#332f25` / `#4a4433` | hairlines, then the heavier rule for borders and inputs |
| `--oxide` | `#9a2d18` | `#e0704f` | the single structural accent: kicker, advertisement numbers, the H1 italic, the 3px top border on the ladder steps, the arithmetic panel's left rule, links |
| `--oxide-soft` | `#f2ded4` | `#33201a` | the failed self-test strip only |
| `--ledger` | `#2f5b4a` | `#8fc4a8` | a total that **matches** a published figure; the passing self-test strip |
| `--ledger-soft` | `#dcebe2` | `#1b2a22` | the matching gap tag |
| `--amber` | `#8a5a12` | `#d9a441` | a gap that is **not** zero |
| `--amber-soft` | `#f3e6cc` | `#2f2712` | the off gap tag |

Three rules that make the palette work. **Red is the stamp, green is agreement, amber is disagreement** — a gap tag never uses red, because a difference between two publishers is not an error. **Green appears only when the reader's total equals a published total**, so a green panel is a reconciled panel. **The masthead rule is the only decoration**: a 3px ink rule over a 1px ink rule with a 7px gap between them, exactly as a newspaper advertisement carries.

## Type

- **Display:** Iowan Old Style → Palatino → Georgia, weight 400, `clamp(2rem,5.2vw,3.4rem)`, line-height 1.02, one italic clause in oxide. The italic is where the page's attitude lives ("*three other totals*").
- **Body:** Segoe UI → Candara → Optima → system sans, 16px / 1.62.
- **Labels, advertisement numbers, every number:** ui-monospace, uppercase, letter-spaced 0.10–0.20em at 10–11px, `font-variant-numeric: tabular-nums` on every figure so the totals do not jump as the reader ticks boxes.
- **No web fonts are required** and none are loaded — the stack degrades to Georgia and the system mono, so the page keeps its character offline, in a printout, and inside a hub iframe.

## Structure that worked

1. **A double masthead rule with the kicker above it.** `ADVT 01 · 02 · 03 …` in the tool bar's right corner updates as the reader ticks — the page looks like it is reading the same advertisement they are.
2. **A three-fact strip that is a set of wrong beliefs**, numbered in mono (`01 — the eight`, `02 — the window`, `03 — the gap`). The gap fact (1,844 posts apart) is the whole story in one line and it is the thing a journalist screenshots.
3. **A dateline under the subhead, not a footer.** "Advertisements dated 1 January 2027 · figures read 1 January 2027" — on a rules page the date of verification is part of the promise.
4. **The checklist is the advertisement list itself**: checkbox, mono advertisement number, post group, the largest posts inside it, and the vacancy count right-aligned in mono. The ninth advertisement is **dashed and unticked** — the visual difference between "one of the eight" and "the extra one someone else counted" is the entire argument, and it needs no sentence to explain it.
5. **The result column always ends in the same order**: your total → shortlist seats → four gap rows → the clock. A fixed column order means the reader learns the panel once.
6. **Gap rows carry a tag, not a colour wash**: `MATCHES YOUR TOTAL`, `+1,470 vs you`, `−374 vs you`. The signed number is the message.
7. **An arithmetic panel below the tool** that substitutes the reader's own numbers into the same three lines the self-test asserts. It is the trust event.
8. **Reference tables after the tool**, each behind a 2px ink rule and a serif H2: the four published totals, the advertisement table, the date ladder.
9. **`<details>` for the FAQ, first item open** — the open one is the contested-total question, which is the only one a stranger arrives with.
10. **A self-test strip that prints its own result**, green on pass, with the sample run written into the strip text.

## What not to do

- **Do not pick a winning total.** The page's value is that it prints all four and names who printed each. A page that says "the real number is 10,983" is just a fifth opinion.
- **Do not put the total in a rounded badge or a hero gradient.** It is a serif figure at `clamp(2.4rem,6vw,3.3rem)` with a mono label above it, and that is the largest type on the page after the H1.
- **Do not colour the gap red.** Amber for "off", green for "matches". Red is the stamp and the failure state only.
- **Do not drop the dashed border on the ninth advertisement.** Without it the reader cannot see why the totals differ, and the whole build collapses to a table.
- **Do not state an exam date.** HSSC has not published one; the ladder's last step reads "To be announced" and prints "no date published".
- **Do not put an advertisement, a login or a centre finder above the reconciler.** The free answer is the trust event.
- **Do not use the word "official".** This is a reconciler of published figures; the disclaimer block sits directly above the sources where a reader looking for the fine print lands.
- **Do not remove the `×10` arithmetic** even though it is a reported rule, not a quoted order — label it as reported (Adda247's summary of the CET Policy dated 31 December 2024, amended 11 July 2025) and keep the multiplication visible.
- **Do not animate the result panel.** No count-up on the total: it makes a reconciled figure look like a marketing meter.
- **Do not let the three-fact strip collapse to one column above 820px** — three across is the point of the section; `repeat(auto-fit,minmax(230px,1fr))` handles the rest.
