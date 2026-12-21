# Drafting sheet

Frozen reference copy of the design used in the Winter Session bill runway build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/winter-session-bill-runway/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A board whose answer is **a queue position, not a price** — a session calendar, a runway, a backlog, a countdown against a fixed number of turns. The page has to make two things legible at once: a small integer that decides everything (sittings left) and a long table of things competing for it. The drafting-sheet treatment exists to say "this is a measurement, not a story".

It is a sibling of the paper-ink calculators, and deliberately not the same. Those are warm, cream, informal. This one is cool, gridded and technical, because the subject is a parliamentary calendar and the reader is checking arithmetic against a clerk's list.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#e9edf2` | `#0d1620` | page ground; a two-layer CSS grid at 96px and 16px gives the drafting-paper feel with no image |
| `--sheet` | `#f8fafc` | `#131f2b` | cards, table body, panels — the sheet laid on the ground |
| `--sheet-2` | `#eef2f7` | `#182634` | input column, output panel, table head, alternate rows |
| `--ink` | `#15202c` | `#e8eef5` | body text, the 2px masthead rule |
| `--dim` | `#5b6a79` | `#93a3b4` | labels, secondary rows, off days |
| `--rule` / `--rule-2` | `#c6d1dd` / `#a9b8c8` | `#25333f` / `#33465a` | hairlines, then the heavier rule that outlines every panel |
| `--accent` | `#a8631c` | `#d99a4e` | ochre — the section number, the focus ring, the "pick" left rule, the selected row tint. Never used for a verdict |
| `--ok` | `#2c6349` | `#7fb597` | comfortable |
| `--warn` | `#8a6a17` | `#d9b45e` | tight |
| `--stop` | `#8a2f39` | `#d98891` | does not fit as listed |

Two rules that make it work: **the accent never carries a verdict** — the three readings own their own colours, so the ochre stays a pointer; and **the off days are dimmed, not coloured**, because a non-sitting day is absence, not a warning.

## Type

- **Display, headline and hero numbers:** Newsreader falling back to Iowan Old Style, Charter, Georgia. The slack figure is set at 3.5rem with `font-variant-numeric: tabular-nums`, so it does not jitter as the input changes. A serif on a technical sheet is the one deliberate mismatch: it makes the page read as a document rather than a dashboard.
- **Body:** IBM Plex Sans, falling back to Segoe UI and Candara.
- **Every measurement, label, date and verdict:** IBM Plex Mono, uppercase, letter-spaced 0.10–0.20em at 8.5–11px. All counts are mono and tabular.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A 2px masthead rule with a right-aligned freshness stamp.** "Session data checked 21 Dec 2026, 12:30 IST" sits in the masthead grid, not the footer. On a page that is only true for nine days, the date is part of the promise.
2. **A four-cell fact strip with no gaps, only rules.** `border-right` on each cell and `:last-child{border-right:0}` — the strip reads as one instrument, not four cards. Each cell carries a number, a mono label and one explanatory line, because the number alone is not the finding.
3. **The calculator in a 1 : 1.06 split with the output wider than the input.** The answer is longer than the question. The output panel gets the darker surface so the eye knows which side is output before reading either.
4. **The arithmetic printed as a workline under the answer.** `F = 7 − 5 − 3 = −1` sits in a bordered mono strip. This is the pattern worth stealing: never show a result without the substituted line above it.
5. **A three-cell ledger under the workline.** Sittings left / queue / needed. It turns one number into its three inputs without another paragraph.
6. **The last-start line pinned with `margin-top:auto`.** The panel is a flex column, so it always ends on the same note regardless of how the other fields wrap.
7. **A ten-cell calendar strip that dims past days rather than hiding them.** Keeping the elapsed days visible is what makes "seven sittings in ten days" a fact you can see instead of a sentence you read.
8. **The board table last, with the selected row marked by an inset left rule.** `box-shadow: inset 3px 0 0 var(--accent)` marks the row without shifting any cell.

## What not to do

- Do not colour the accent by verdict. One pointer colour, three reading colours.
- Do not animate the countdown or the calendar. A number that moves on its own reads as a marketing timer; this is a parliamentary calendar.
- Do not put the table above the calculator. The reader who wants one row should not scroll through eight to find the input.
- Do not drop the "what this deliberately does not model" list. On a page that computes a political calendar, the list of exclusions is the difference between arithmetic and a prediction.
- Do not let the calendar strip wrap to two rows on desktop; ten cells across is the whole point. `repeat(10,1fr)` with a 5-column breakpoint at 680px handles it.
- Do not ship without the sources table. Every figure on the page is someone else's published number and the reader must be able to check it in one click.
- Do not use this look for a price calculator. Warm paper and a payable amount belong together; a cool grid under a rupee total reads as a bill from an office.
