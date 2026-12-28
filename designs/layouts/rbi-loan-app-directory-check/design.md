# The blueprint lookup — a pale blue drafting ground under a 28px grid, a white board, navy for structure and gold for every label

Frozen reference copy of the design used in the RBI loan app directory check. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/rbi-loan-app-directory-check/index.html` (built 2026-12-29)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a lookup against an official list plus a score the reader earns**. The reader arrives holding one app name and one doubt. Use it when the authority behind the answer is a regulator's own register, when the honest answer has a caveat ("listed is not the same as safe"), and when the page must print the date of the data it is reading.

Its siblings in the library — the sage ration-card board and the cream chalkboard notice — both lead with a rule change. This one leads with a **search box**; the rule table is the second half, not the point.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#e7edf5` | `#0b1521` | page background; a 28px drafting grid in `--rule` at 1px, offset −1px, gives it the feel of a plan sheet |
| `--surface` | `#ffffff` | `#101d2c` | the board's input half, tables, the door-check panel, the self-check |
| `--surface-2` | `#dbe4ef` | `#162536` | the board's **output** half — the tinted surface is what tells the eye which side is the answer |
| `--ink` | `#12203a` | `#e8eef7` | body text; a navy-black, not pure black |
| `--dim` | `#5a6b82` | `#93a3b8` | labels, notes, secondary text |
| `--rule` / `--rule-2` | `#c8d4e2` / `#a8bacd` | `#22344a` / `#33495f` | hairlines, then the heavier rule for borders and inputs |
| `--navy` (+ `--navy-soft`) | `#1e3a5f` (`#dce6f2`) | `#8fb4dc` (`#16273a`) | the single structural accent: links, the section dot, the "where to complain" column, the checkbox fill |
| `--gold` (+ `--gold-soft`) | `#8a6710` (`#f3ead2`) | `#d5b061` (`#2b2413`) | the kicker, the weight tags, the clock's rules cell, the disclaimer's left rule — a label colour, never a status |
| `--ok` (+ `--ok-soft`) | `#17694a` (`#dcefe4`) | `#6fc79c` (`#12301f`) | "Checks clear" band, the "It proves" column top rule, PASS lines |
| `--bad` (+ `--bad-soft`) | `#8f2b1c` (`#f7e0db`) | `#e69281` (`#331a15`) | "Red flags" band, FAIL lines |
| `--warn` (+ `--warn-soft`) | `#9a5600` (`#f7e7cd`) | `#e2a44a` (`#33240f`) | "One check missing" band, the staging bar, the "It does not prove" column top rule |

Three rules that make the palette work. **Navy is structure, gold is a label, and the three status colours are only ever a band or a rule.** **Green never appears on a score below 85** — a green page is a page that cleared. **The grid is the only decorative element**; nothing else on the page is ornament.

## Type

- **Display and headings:** Iowan Old Style, falling back to Palatino Linotype and Georgia. H1 at `clamp(1.9rem,4.6vw,2.9rem)` with a `1.07` line-height and one italic navy clause ("*rest of the check*") — the italic is where the page's attitude lives.
- **Body:** IBM Plex Sans, falling back to Segoe UI and Candara.
- **Every number, label, tag and weight:** IBM Plex Mono, uppercase, letter-spaced 0.09–0.2em at 9–11px. All figures `tabular-nums`.
- **No web fonts are required.** Both stacks degrade to Georgia and the system mono, so the page keeps its character offline and in print. `external_requests` is empty.

## Structure that worked

1. **Four dated stamps directly under the lede.** 3,207 entries · 674 blocked · 1 Jan 2027 · 24 sample rows. The sample-row stamp is the honesty device: it stops a screenshot of the tool from being read as the live directory.
2. **A three-cell clock with an editable "read as of" date.** Two numbers age in front of the reader; the third cell is the input that moves them. It makes the date of the data the subject of the page instead of a footnote.
3. **The board is 1 : 1.12, inputs left on white, output right on the tinted surface.** The arithmetic is printed as a three-line block under the score, so the reader can check 45 + 20 + 0 + 15 = 80 without trusting the machine.
4. **The weight of every checkbox is printed in the label** ("+20 if yes"). A score with no visible weights is a black box.
5. **The two-answer rule.** The verdict line is one of two sentences, never a third: found, or not found as on the pull date. A middle verdict is where a lookup tool starts giving advice.
6. **Three columns welded together — proves / does not prove / where to complain —** each with a 3px top rule in its own colour. This is the section a journalist screenshots, and it is the page's own caveat.
7. **The reference tables come after the tool**, each behind a mono section label with a navy dot and a serif H2. Anyone who wants the whole rule table scrolls; anyone who wants their answer never sees it.
8. **The self-check is printed in the open**, 21 lines of PASS in the page itself. It is the cheapest proof the page is a working tool and not a mock-up.
9. **`<details>` for the FAQ**, first item open.

## What not to do

- **Do not put the audit CTA, an ad or a login above the checker.** The free answer is the trust event; this page's whole value is that it answers before it asks.
- **Do not call an app safe, and do not call an app fraudulent.** The bands are "checks clear", "one check missing", "not confirmed", "red flags" — never a verdict on the app.
- **Do not colour the score green below 85.** Green means the checks cleared. A green 55 is a lie the palette tells.
- **Do not print a sample row without the SAMPLE label in the same viewport.** A screenshot of the lookup with no label is a fabricated directory.
- **Do not let the search box match on a two-letter query.** `matchLevel` requires 4+ characters for a substring hit; below that, only exact or word-set matches count.
- **Do not animate the score.** It is a count, not a gauge.
- **Do not ship without the disclaimer block above the sources** and the sample-data note under it.
- **Do not replace the sample rows with a third-party parse of the directory.** Reproduce the RBI's own list, with the pull date printed beside every answer.
- **Do not let the three-column block collapse to one column above 820px.** Three across is the point of the section.
