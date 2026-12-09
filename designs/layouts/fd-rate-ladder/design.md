# FD rate ladder (passbook page)

Frozen reference copy of the design used in a build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/fd-rate-ladder/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

Any page that has to make a bank's small print legible: a rate change, a fee schedule, a penalty, a slab table. The reader arrives holding a number (their deposit, their loan, their bill) and wants to know what the bank's revision does to it. It also suits any "before and after" arithmetic where the two columns must be comparable at a glance.

It is not a marketing page. There is no hero image, no gradient, no card shadow. The whole design is ruled paper and one rubber stamp, which is exactly what a passbook is.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#e8ece2` | `#0f1512` | Page ground; pale green-grey, the colour of a bank passbook cover |
| `--page` | `#fbfcf5` | `#161d19` | Panels, tables, the calculator's input side |
| `--page-2` | `#f2f5ea` | `#1b241f` | Table headers, the result side of the hero |
| `--ink` | `#17251f` | `#e9efe6` | Body text; green-black, never pure black |
| `--ink-2` | `#384a41` | `#c2cec6` | Secondary prose |
| `--dim` | `#5e6d64` | `#93a29a` | Labels, captions, hints |
| `--rule` / `--rule-2` | `#d2dbcb` / `#b6c3b0` | `#2a352e` / `#3b4a41` | Hairlines and the page's ruled lines; two weights so structure reads without boxes |
| `--green` | `#14503c` | `#8fd3b4` | The bank's voice: hero number, the winning cell, focus ring |
| `--stamp` | `#a3311f` | `#e98f78` | Rubber-stamp red: kicker, section numbers, the rotated "repo" chip |
| `--gold` | `#8a6a1f` | `#d9b768` | The formula box and the outline on the row that matches the inputs |

The page background is a `repeating-linear-gradient` rule every 32px at `background-attachment:fixed` — the ruled page. It is the single decorative element and it must stay subtle: if the lines read before the content does, raise the rule's transparency.

## Type pairing

- **Display:** `"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` at 400 weight, tight tracking. Headline and every `h2`. A book serif, not a display serif — this is a ledger, not a poster.
- **Body:** `"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif` at 16px / 1.62. A form sans, because the page is a form.
- **Numbers and every label:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace`, with `font-variant-numeric: tabular-nums` on all money cells so columns align without a grid.

No webfonts, anywhere. The offline promise is the point: the page has to open on a phone with no signal in a bank queue.

## Structure that worked

1. **Masthead** — kicker, H1 with the second clause in italic green, lede carrying the date and the count (seven banks, five days), then a stamp row where one chip is rotated −1.2° in stamp red. That single rotated chip is what makes the row read as rubber-stamped rather than as badges.
2. **Hero verdict** — a two-column split with no gap: the big mono number on the left, the three sentences that explain it on the right, separated by one hairline. The reader has the answer before scrolling.
3. **Calculator** — inputs left, a passbook ledger right, divided by a single vertical rule and no card. The ledger's last row is the total, with the green number and a heavier top rule, exactly like the balance line in a passbook.
4. **Ladder table** — sticky `thead`, `nth-child(even)` tint at about 3% green, hover in gold. The row matching the calculator's tenure gets a gold outline, not a fill, so the table stays readable while the highlight moves.
5. **Bank table** — the "worth" column is the only coloured number, and rows with a move of 10 bps or less are dimmed to show they are noise.
6. **Formula box** — gold-tinted, monospace, `white-space:pre` so the equation keeps its shape. This is the block a journalist or an AI answer lifts.
7. **Sources** — a numbered list with the publisher and the exact time under each. The timestamp is part of the citation, not a footnote.
8. **FAQ** — native `<details>`, no JS, a monospace +/− marker on the right.

## Do not

- Do not put the calculator in a card. The inputs sit directly on the ruled paper; a card makes it a widget, and a widget is what every other rate page already has.
- Do not add a webfont or an icon font. The moment a font link goes in, the offline promise dies.
- Do not use pure white or pure black. The green-grey paper and the green-black ink are the whole personality.
- Do not fill the highlighted row in a table. An outline keeps a six-column table readable when the row already carries colour.
- Do not centre anything. The page is left-aligned throughout, like a form.
- Do not colour more than one number per table. The green column is the answer; if every column is green, none is.
- Do not use the stamp red for body text or links. It is a mark, not a voice — one rotated chip, the kicker, and the section numbers.
