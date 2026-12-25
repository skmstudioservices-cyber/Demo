# Lot slip

Frozen reference copy of the design used in the SME IPO minimum-application build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/sme-ipo-minimum-application/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page where two numbers the reader already has are set against a published threshold, and the answer is a rupee amount — a minimum-application floor, a lot-size rule, a fee threshold, an eligibility gate. The look is a **bid slip**: warm newsprint ground under a faint 34px ruling, a Rockwell slab headline, and every figure in tabular monospace because the reader is checking a number against a form.

It is the warm sibling of the passbook look and deliberately not the same. That one is cool ledger blue and official; this one is newsprint and a printed form — the reader is holding an application form, not a bank statement.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#efece3` | `#111310` | page ground; a repeating 34px horizontal rule at 5% ink gives the slip ruling with no image |
| `--sheet` | `#fffdf7` | `#191c18` | the input pane, the ledger, the table body |
| `--sheet-2` | `#f7f3e8` | `#20241f` | the output pane, alternate table rows, table head |
| `--sheet-3` | `#eae4d4` | `#2a2f28` | form controls and the workline, so a field reads as a field before focus |
| `--ink` | `#1a1f26` | `#ece7db` | body text and the 3px masthead rule |
| `--dim` | `#6b6459` | `#a09a8c` | labels, hints, the freshness stamp |
| `--rule` / `--rule-strong` | `#d8d1c0` / `#b6ac95` | `#2f342c` / `#48503f` | hairlines, then the heavier rule that outlines every panel |
| `--accent` | `#1b3a5c` | `#8fb4d8` | navy — the kicker, the section number, the workline's left rule, the `+` on a FAQ summary. Never carries a verdict |
| `--old` | `#8a1f2e` | `#e59aa2` | crimson — the old floor, the old table column, a failed budget tag |
| `--new` | `#1c6b46` | `#7fd0a3` | green — the new floor, the hero saving figure, the new table column, the self-check when it passes |
| `--gold` | `#8a6a00` | `#d9b64a` | the "approved, not notified" notice bar only — status, never a number |

Three rules make it work: **the accent never carries a verdict** — old and new own their own colours so navy stays a pointer; **gold means status only** — it appears on exactly one element, the not-yet-notified bar, so a reader who has seen the page once knows what gold means; **the hero figure is green only because the saving is good news** — if a future build uses this look for a cost increase, flip the hero to `--old`.

## Type

- **Display, headline and hero numbers:** Rockwell falling back to Roboto Slab, Bookman Old Style, Georgia. A slab serif on a ruled form is the one deliberate mismatch: it makes the page read as a printed slip rather than a dashboard.
- **Body:** Charter falling back to Bitstream Charter, Sitka Text, Georgia.
- **Every measurement, date, label, workline and verdict tag:** ui-monospace, uppercase, letter-spaced 0.10–0.20em at 9.5–11px, with `font-variant-numeric: tabular-nums` on every figure so the number does not jitter while a field is being typed.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

- **A status bar above the fold, not a footnote.** The gold notice is the second thing on the page after the H1, because the whole page is "approved, not notified".
- **A four-cell fact strip welded with rules** — new minimum, old minimum, minimum allottees, transition days. It answers the story before the calculator.
- **A 1 : 1.08 input/output split with the answer pane wider than the question pane**, and the answer pane filled in this order: hero figure → three-cell ledger → printed workline → budget tags. The workline is `white-space: pre-wrap` monospace, one line per operation, so the arithmetic can be read aloud.
- **Every input carries its own hint saying what one unit of it does** ("every ₹1 you add here moves one lot by the lot size"). That is where the weight of an input belongs — next to the field, not in a footnote.
- **Sample chips as the fastest demo.** Four `<button>` chips set both fields at once, so a visitor sees the tool work before typing.
- **A second, smaller classifier under the calculator** (the platform gate) reusing the same rule table — one board meeting, two tools, one page.
- **Old-vs-new as a four-column table with the old value in crimson mono and the new value in green mono**, so the change is scannable without reading the words.
- **A six-bullet "what this page deliberately does not do"** list before the sources. It is the difference between arithmetic and a promise.
- **A self-check line that runs on load** — four fixed arithmetic cases, four gate boundaries and a row count — and turns red if any of them drifts. It is the cheapest QA a static page can carry.

## What not to do

- Do not let the accent colour carry a verdict. Old and new have their own colours; navy points only.
- Do not put the "approved, not notified" caveat in the footer. It is above the fold or the page is wrong.
- Do not print a lot size the page cannot source. The calculator takes the lot size as an input from the reader; it does not hold a list of live issues.
- Do not add a newsletter gate to the calculator. The link is the asset and a gate kills the link.
- Do not reuse the hero-green for a cost increase. Flip it to `--old` if the number is bad news.
- Do not load a webfont. The fallback stack is the design.
