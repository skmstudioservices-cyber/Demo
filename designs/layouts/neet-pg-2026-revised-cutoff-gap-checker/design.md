# The mark sheet

Frozen reference copy of the design used in the NEET-PG 2026 revised cut-off gap checker. Kept so the look survives after the build moves to examstatus.

- **Source build:** `builds/tools/neet-pg-2026-revised-cutoff-gap-checker/index.html` (built 2027-01-02)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a threshold a reader has to be measured against** — a cut-off, a limit, a qualifying line — where the reader arrives with their own number and wants to know which side of the line they are on. The whole page is a form: a printed mark sheet with a stamp on it.

It is the sibling of `eighth-cpc-arrears-calculator` (a pay slip: two scenarios side by side) and of `hssc-cet-group-c-vacancy-reconciler` (a newsprint advertisement). This one is **a carbon-copy form** — buff paper, a typewriter figure, a rotated rubber stamp, and one red margin rule.

## Palette

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `--paper` | `#efe6d2` | `#12161a` | the desk; a 56px two-direction form grid in `--rule` at 55% sits on top of it |
| `--sheet` | `#fbf7ec` | `#1a2026` | the mark sheet, table bodies, the self-test box |
| `--sheet-2` | `#f4eeda` | `#222a31` | the sheet header, table heads, the result panel |
| `--ink` | `#1c2a33` | `#e8e2d4` | body text |
| `--dim` | `#6c6350` | `#a09680` | labels, notes, sources |
| `--rule` / `--rule-2` | `#d3c5a6` / `#ab9a76` | `#333c44` / `#4b575f` | hairlines, then the heavier form rule for borders and inputs |
| `--navy` | `#16304d` | `#8fb6d8` | the one structural accent: the numbers in the H1, the 4px top rule of the sheet, the big margin figure when it is "newly qualified", links |
| `--stamp` | `#a8281f` | `#e58a7d` | the rubber stamp, the left rule of the result panel when the reader is below the line, the kicker, the "today" marker on the ladder |
| `--ok` | `#2f6b4f` | `#7fc0a0` | the "qualified before too" stamp and the passed self-test only |
| `--flag` | `#8a6410` | `#d6ab5c` | the honesty note, and the tinted rows that are this page's own arithmetic |
| `--navy-soft` | `#dfe6ee` | `#1d2a36` | table row hover |
| `--stamp-soft` / `--ok-soft` / `--flag-soft` | `#f3ded9` / `#dee9e1` / `#f6ecd2` | `#33201d` / `#1b2b23` / `#2c2517` | the three tinted grounds |

Three rules make it work. **The stamp colour is the verdict, not decoration** — red for below the line, green for already qualified, navy for newly qualified. **The flag amber means only "this is the page's own arithmetic"** — the derived table columns and the honesty note. **The grid is the only texture** — no shadows, no gradients; a form has neither.

## Type

- **Display:** Rockwell → Bookman Old Style → Georgia, serif. H1 at `clamp(1.95rem,5vw,3rem)`, line-height 1.06, letter-spacing −0.02em.
- **Body:** Avenir Next → Segoe UI → Candara → Gill Sans.
- **Labels, numbers, table heads:** Courier New → Courier → ui-monospace. The big margin figure is the typewriter face at `clamp(2.6rem,8vw,3.6rem)` with tabular numerals; every label is uppercase and letter-spaced 0.13–0.2em at 9.5–10.5px.
- **Zero web fonts, zero external requests.** The page opens offline and prints on a buff form.

## Structure that worked

1. **A notice band, not a header** — the site name on the left, the date of the governing document on the right, over a 3px double rule. It says "this page is a reading of a notice" before the H1 says anything.
2. **The three numbers in the H1 itself** (226 · 209 · 191), with the size of the cut as the only coloured figure. A searcher who never scrolls gets the answer and the date.
3. **A three-cell ledger with the source inside the label** — every figure carries its own date in the cell, so no number is ever orphaned.
4. **A sheet with a header row** — "Mark sheet · NEET-PG 2026" left, "Out of 720" right, a 4px navy top rule. It is a form, and the reader knows where to type.
5. **Two inputs only** — marks and a three-option select, plus four preset chips that load the three cut-off values and the old General line. Presets are the fastest way to make a reader see the answer for the boundary case.
6. **A result panel that is a stamp** — the rotated rubber stamp is the verdict at a glance; the margin in marks is the figure; the sentence under it explains; the five-row readout gives the components.
7. **The substituted arithmetic, printed** — six monospace lines under the panel, `margin = 240 − 226 = +14 marks`. The reader can check it with a calculator.
8. **The honesty note directly under the calculator**, in flag amber, before the reader is allowed to leave. Provisional candidature, Face ID, not a closing rank.
9. **The published table and the derived table separated by tint** — the last two columns are tinted amber and labelled "this page's own arithmetic" in the paragraph under it.
10. **A three-band table** (already qualified / newly qualified / still below) in marks — the question the notice does not answer in words.
11. **A dated ladder with status tags** — done / today, the registration close in bold. A deadline is the conversion driver and a ladder is the only honest way to show one.
12. **A 17-assertion self-test strip** printed on the page, each line PASS or FAIL in the verdict colours.
13. **A footer that says what the page is not**, and when MCC's schedule can change again.

## What not to do

- Do not put the answer in a modal or behind an email field. The checker is the lead magnet; gate the alert, not the answer.
- Do not colour the stamp by "good news / bad news". Colour it by which of the three bands the reader is in — and never use red for "newly qualified".
- Do not print the derived "marks per percentile point" column without tinting it and saying it is the page's own arithmetic. It is not a published figure.
- Do not use the amber for anything other than "this is our arithmetic". If it also means "warning", the honesty note stops reading as a note.
- Do not interpolate a percentile for a reader below the line and present it as NBEMS's number. The straight-line reading is stated as an approximation, and only across the 10-point band the board itself published.
- Do not add a second texture. The 56px form grid is the only one; a shadow or a gradient turns a form into a brochure.
- Do not ship without the self-test strip. On a page whose entire value is one division, the printed assertions are the proof.
- Do not use this look for a page with no threshold in it. A mark sheet with nothing to mark is a prop.
