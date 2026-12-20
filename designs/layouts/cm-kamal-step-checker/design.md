# Counterfoil — a government form pad, a six-segment weight bar, and a verdict that prints its own arithmetic

Frozen reference copy of the design used in the CM-KAMAL step checker. Kept so the look survives after the build moves to digipincode-india.

- **Source build:** `builds/tools/cm-kamal-step-checker/index.html` (built 2026-12-20)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **which step of a procedure you are stuck at**. The reader has already started; they are not browsing, they are trying to get unstuck before a date. Use it when the output is a position in a sequence plus a deadline plus an amount of money, and when the authority behind the sequence is a government portal rather than an opinion.

Sibling of `aadhaar-document-rule-checker` (a list to carry) and `fee-clock-ledger` (a number owed), but it does a different job: those lead with a checklist or a figure, this one leads with **a position in a queue**. The score is a by-product of the position, not the point of the page.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#e9efe8` | `#0e1512` | page background; a 80px vertical rule in 5.5% teal gives it the feel of a ruled application pad |
| `--surface` | `#fbfdf9` | `#141d18` | the form column, tables, KPI cells |
| `--surface-2` | `#dfe8dd` | `#1b2620` | the "do this next" strip and table headers — the tinted surface marks the output side |
| `--surface-3` | `#cfdbcd` | `#243129` | the unfilled part of the weight bar |
| `--ink` | `#13211b` | `#e8efe6` | body text; a green-black, not a pure black |
| `--dim` | `#5a6b60` | `#96a79b` | labels, sources, secondary text |
| `--rule` / `--rule-2` | `#c6d2c3` / `#a7b8a3` | `#2a362e` / `#3b4a41` | dotted hairlines, then the solid rule for borders and inputs |
| `--teal` | `#0d5445` | `#6cc0a4` | the single structural accent: the filled segments, the next-step strip, links, the italic clause in the H1 |
| `--clay` | `#a8341a` | `#ec8a6d` | a hard stop, the "Blocked" badge, the staging stamp |
| `--amber` | `#8a5a05` | `#d9ab55` | "in progress", and the today row in a dated table |

Three rules that make the palette work. **Teal is progress, clay is a wall, amber is time** — never swap them. **Clay appears only when a hard stop is open or the badge says Blocked**, so a page with no clay is a page with no wall. **The masthead is a 2px solid ink rule, not a coloured band**; the only filled colour block on the page is the weight bar.

## Type

- **Display:** Iowan Old Style, falling back to Palatino, Book Antiqua, Georgia. H1 at `clamp(1.7rem,4.4vw,2.6rem)`, line-height `1.05`, one italic clause in teal — the italic is where the page's attitude lives ("*stuck at*").
- **Body:** Gill Sans, falling back to Candara, Segoe UI, system-ui. Humanist, not geometric — it reads like a printed form, which is what this page is imitating.
- **Data, labels, weights, dates:** ui-monospace with `font-variant-numeric: tabular-nums` on every figure. Kickers and section labels at 10–11px, letter-spaced 0.12–0.19em, uppercase.
- **Zero webfonts.** The stack degrades to Georgia and the system mono, so the preview opens offline and matches `external_requests: []`.

## Structure that worked

1. **A two-column instrument, 360px form left and result right**, collapsing to one column under 860px. The form is shorter than the result, which is correct: the answer is longer than the question.
2. **The weight bar is six segments, not one bar.** Each segment's `flex-grow` is its own weight (`--w:25`), so the bar's proportions *are* the model. A reader can see that Aadhaar is a quarter of the total without reading a table.
3. **The score is the largest thing on the page** — `clamp(2.6rem,7vw,3.6rem)` in mono — with the denominator set small beside it. One number, no gauge.
4. **Hard stops get their own box above the verdict headline**, in clay, and the verdict text says plainly that the score does not change the outcome while one is open. That sentence is the design decision: without it a 100/100 "Blocked" reads as a bug.
5. **Three KPI cells pinned under the result** (days left, window, money at stake) so the clock stays visible while the reader fixes the form.
6. **The formula is printed as a mono block**, weights and all, with a paragraph that says the weights are a judgement. A page that shows its arithmetic gets quoted; one that hides it gets argued with.
7. **A dated-facts table with the today row tinted amber and past rows dimmed to 62%**, so the table reads as a clock rather than a reference.
8. **A near-black self-test block** that re-runs eight checks through the page's own `compute()` on load and prints PASS or FAIL. It is the cheapest possible proof that the page is not decorative.

## What not to do

- **Do not put the tool behind a form or an email gate.** The reader is on a government deadline; a gate loses the link and the trust.
- **Do not colour the verdict headline.** The headline is ink; only the badge and the hard-stop box carry clay. Colouring the H3 makes the page look like an alert rather than an instrument.
- **Do not add a sixth or seventh KPI cell.** Three fits one row at every width; four wraps and the clock stops being the first thing seen.
- **Do not let a hard stop subtract from the score.** Override, do not deduct — the score measures the form, the hard stop measures eligibility, and mixing them produces a number nobody can explain.
- **Do not use a spinner, a progress circle or a traffic-light trio.** The segmented bar already encodes the weights; a second visual language for the same data is noise.
- **Do not print a payment date as fact.** Every date in the table carries its publication and its date, and the amber row is the only one that says "reported".
