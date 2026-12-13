# Second-Saturday board (printed notice / ledger)

Frozen reference copy of the design used in a build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/ration-camp-board/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A recurring civic-service page: a date that returns every month, a rule the reader can re-derive, and one hard number that reframes the whole announcement. It reads as a government notice reproduced well — paper, ink, a stamp — rather than as a dashboard. Also fits any monthly or annual compliance calendar where the reader arrives asking "when is it" and leaves needing "how much".

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f4efe3` | `#12141d` | Page ground; warm paper, with a 32px ruled line behind it |
| `--paper-2` | `#e9e1cd` | `#1a1d29` | Table header, the date stamp block, the formula box |
| `--card` | `#fbf7ec` | `#1d212e` | Panels and the district table |
| `--ink` | `#161a2b` | `#ece7d9` | Body text and the two rules that frame the page |
| `--dim` | `#5d5c52` | `#a09d90` | Labels, captions, hints |
| `--rule` / `--rule-hard` | `#cfc4a9` / `#b3a687` | `#2f3444` / `#454b5e` | Hairlines and boxes; two weights so structure reads without shadows |
| `--indigo` | `#26356e` | `#9fb0e8` | Primary accent: the big date, links, the readout panel |
| `--saffron` | `#b1650f` | `#e2a95f` | The live number: days to go, the next-camp cell, the "today" outline |
| `--green` | `#2c5d45` | `#8fc0a2` | Reserved; used only if a comfortable verdict is ever added |

Two accents, two jobs, no third colour. Indigo carries structure and identity; saffron carries the running number and nothing else, so the eye lands on the countdown before anything else.

## Type pairing

- **Display:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` at 400 weight, `-0.025em` tracking. The H1 runs to 3.3rem with the second clause in italic indigo — the one flourish on the page.
- **Body:** the same serif at 17px / 1.62. A serif body is what makes it read as a notice rather than a form.
- **Every number and every label:** `"IBM Plex Mono", "JetBrains Mono", ui-monospace, Menlo, monospace`, 9.5–13px, `0.11–0.22em` letter-spacing, uppercase for labels. `font-variant-numeric: tabular-nums` on the table so 39 rows align without a grid.

No webfonts. The page must open offline on a 3G phone outside a taluk office.

## Structure that worked

1. **Masthead** — kicker, a question-shaped H1 with the second clause italic, a dek that states the rule and the two big numbers, then six bordered chips carrying the facts a reader needs before scrolling (hours, fee, 19 zones, 318 taluks, 2.29 crore cards).
2. **Split hero clock** — a two-cell grid with a dashed divider: the date in a stamp block on the left, the days-to-go number at 4.2rem in saffron on the right, and under it one computed sentence. The reader gets the answer before the first scroll and cannot mistake it for a headline.
3. **Calculator as margin note** — inputs in a narrow left column, results on the right behind a single 2px saffron rule and no card, so the results read as annotation against the inputs rather than as a second box.
4. **Calendar strip** — twelve equal cells at 1px gaps over a rule-coloured grid; the next camp filled in saffron, past camps struck through. It converts a page into something worth returning to.
5. **Wide table in a scroller** — sticky `thead`, 2.2% ink tint on even rows, saffron hover, the selected district in indigo-soft. 39 rows without a paging control.
6. **Formula block** — monospace on `--paper-2` with a hard border, equations left-aligned and the worked example indented under them. This is the block a journalist or an AI answer quotes.
7. **FAQ** — native `<details>`, no JS, a monospace `+` that becomes `–`.
8. **Sources** — one row per number, publisher in the left cell, date right-aligned in dim mono. The date is part of the layout, not a footnote.

## Do not

- Do not fill the next-camp cell with the accent colour **and** the days number with it. One saffron object per screen; two and the page reads as an alert.
- Do not put the calculator results in a card. The left rule is the whole point; a card turns a notice into a dashboard.
- Do not add a third accent for "warning". The OTP note uses `--saffron` borders on `--saffron-soft` and reads as a stamped paragraph, not a banner.
- Do not shrink the body below 16px to fit the 39-row table. The table scrolls; the prose does not shrink.
- Do not mark a recurring date up as a fixed `Event`. A computed monthly date marked up as an event is wrong eleven months out of twelve.
- Do not use a webfont, an icon set, or a shadow anywhere. Every edge on this page is a 1px rule or a 2px rule.
