# Exam-paper ledger

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/neet-2027-mode-clock/index.html` (12 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A question that has a **status** and a **date** but no answer yet: a decision due, a rule not notified, a date not printed. The reader arrives anxious and wants two things in this order — *is it decided* and *when will it be* — and only then the number. Use it where the honest answer is "not yet", and where the page has to keep working after the answer arrives.

Do not use it for evergreen explainers, for anything with a price, or where the countdown is decorative. The clock chip is the whole point; a page without a real deadline wears it as costume.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f5ef` | `#0f1417` | page; exam-hall cream, never white |
| `--card` | `#fffefb` | `#161c20` | panels, tables, answer box |
| `--ink` | `#16222c` | `#e8e3d7` | body |
| `--dim` | `#5d6b73` | `#93a0a8` | deks, hints, source dates |
| `--rule` / `--rule-2` | `#dcd7c9` / `#bdb6a2` | `#2a333a` / `#3d484f` | hairlines, then the doubled masthead rule |
| `--seal` | `#b3261e` | `#e8796c` | the deadline: countdown chip, section numbers, the gap, the red squares |
| `--ink-blue` | `#1b4a6b` | `#8fbcd8` | the answer figure and the links |
| `--pass` | `#2c6b4f` | `#84c2a3` | state only — "fits inside the paper network" |

Two accents, and they never trade places: seal red always means *time or capacity is running out*, blue always means *this is the answer*. Green is a state, never decoration. Adding a fourth colour turns the ledger into a dashboard.

## Type

- **Display: Iowan Old Style → Palatino → Georgia.** `clamp(1.85rem, 4.8vw, 3rem)`, weight 600, line-height 1.04. One serif headline, nothing else in serif except section headings and the answer box — that is what makes the answer read like a written answer and the rest read like a form.
- **Body: Segoe UI → Noto Sans → system-ui**, 16.5px/1.62. No webfont is loaded anywhere: the page opens from `file://` in a tunnel and looks the same.
- **Every figure: system mono**, `font-variant-numeric: tabular-nums`. Rupee-free, so the mono does the work of alignment: the ledger, the tiles, the table cells, the clock. A number set in the body face is a number nobody checks.

## Structure that worked

1. **Status in the kicker, deadline in the chip.** The eyebrow reads the literal status ("mode of examination: yet to be announced") and the chip computes days-to-deadline from the reader's own clock. The two together answer the reader's real question before the headline has been read.
2. **Answer box before the tool.** A single left-bordered block carrying the whole quotable sentence, then four tiles. A screenshot of that block is a complete story.
3. **Inputs left, sticky output right, ledger underneath.** The ledger is the element to reuse: every line of the division printed label-left, figure-right, dotted separators, and the rounded result in bold as the last line. It makes a computation auditable instead of magic.
4. **One flag, two states.** Red when the computed count exceeds the baseline, green when it fits — and the flag's sentence is written with the reader's own inputs substituted, so it is always true.
5. **The count drawn as squares.** One square per 25 centres, grey for the network that exists, red for the rooms the answer adds. It is a count, not a chart, and the caption says so — which is what stops it being read as a map.
6. **Status table with four tags** (not notified / dated window / published / considered only). The tags are the honesty device: they let the page carry six claims without asserting any of them.
7. **`<details>` FAQ, first one open.** No JS, prints open, keeps the page short above the fold.

## What not to do

- **Don't load a webfont for the serif.** The Palatino stack is the design. A page about a date has to open in three seconds on a cheap phone on exam-result day.
- **Don't animate the countdown or the flag.** A pulsing deadline reads as an advertisement, and this page's credibility is its only asset.
- **Don't turn the centre field into a map.** It is a count of rooms. A map invites "which centre will I get", which no one can answer and which the page must not imply.
- **Don't let the calculator guess.** Every default has to be traceable to a published figure, and the derived one (198 seats) has to say it is derived, on the input's own hint line.
- **Don't move the date when it slips.** The clock is built to say "the window has slipped". Rolling a deadline forward is the one thing that would make the page worthless.
- **Don't drop the "not advice" footer.** Education is a sensitive niche; the page does arithmetic and says so once, plainly, at the foot.
- **Don't reuse the red for anything but time and capacity.** It is the only signal that the reader should hurry, and it stops working the moment it decorates.
