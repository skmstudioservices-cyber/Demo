# Design — the admit-card deadline board

**Source build:** `builds/tools/my-nta-profile-deadline-clock/index.html`
**Slug:** `my-nta-profile-deadline-clock`
**Live preview:** `/designs/layouts/my-nta-profile-deadline-clock/preview.html`
**Captured:** 2026-12-27

## What this design is for

A deadline that a form gates: NTA's My NTA Profile notice and the CUET-PG 2027 application deadline it sits in front of. The page is a hall ticket for one reader's paperwork — a clock strip that answers "how many days do I have" before anything else, a two-column is / is-not panel that kills the one wrong belief (profile = application), and a five-item readiness score that prints its own weights. The reader arrives from a news story about one registration and leaves with a dated schedule and a score.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f5f2ea` | `#121417` | Page ground (with a 22 px dotted grid), input fields |
| `--surface` | `#fffdf7` | `#1b1e22` | Panels, tables, checklist, score box |
| `--surface-2` | `#ece7d9` | `#23272c` | Table header, code chips, score-bar track |
| `--ink` | `#16181c` | `#efeae0` | Body text, headings |
| `--dim` | `#5f6470` | `#9aa0a8` | Labels, ledes, sub-lines, sources |
| `--rule` / `--rule-2` | `#dcd6c6` / `#c6beaa` | `#2c3138` / `#3a4048` | Hairlines, field and table borders |
| `--signal` | `#c2410c` | `#e0703f` | Kicker, the countdown that runs out, the score bar, the "is not" top rule, the next-milestone row |
| `--signal-soft` | `#f7e3d7` | `#33221a` | Staging bar, late-window band, highlighted schedule row |
| `--teal` | `#0f6b6b` | `#5fb8b0` | The "is" top rule, an on-time band, a PASS in the self-check |
| `--teal-soft` | `#dcecea` | `#16302f` | The on-time band, positive verdict colour |

Two accents, one job each: **signal orange = the deadline and the thing that is not true**; **teal = what is true and on time**. Orange never marks a passed check, teal never marks a late fee.

## Type pairing

- **Display:** Iowan Old Style → Palatino Linotype → Palatino → Georgia, serif. H1 and H2 only.
- **Body:** system sans (`"Segoe UI", Candara, Optima, system-ui`) for all reading text.
- **Numerals / labels:** `ui-monospace` with `font-variant-numeric: tabular-nums` for the clock, the score, the weights, the days-left column, the formula block and the self-check.
- No webfont, no external request — the page opens offline.

## Structure that worked

1. **A five-fact dated stamp row under the lede** — notice date, opened, deadline, late fee, exam start. The news hook with no news lede.
2. **The clock strip first, above the fold** — three cells welded with rules: days to deadline, days to the 7-day dashboard flag, days to exam start. A "read as of" date input re-computes all three and the whole schedule.
3. **The is / is-not two-column panel** — the "is not" side carries the one correction the whole story turns on.
4. **A weighted readiness score** — five checkboxes, a big tabular number out of 100, a score bar, a sentence band, and the breakdown line re-printing the addition (`R = 30 + 15 + 15 = 60 / 100`).
5. **A dated schedule table** with a computed days-left column, dimmed past rows and the next row in signal-soft.
6. **A formula block that re-prints the arithmetic**, and a weights table that totals 100 and says the weights are a heuristic, not an NTA score.
7. **Nine PASS/FAIL self-check cases** printed in the page.
8. **FAQ as `<details>`** — six questions, each answer a standalone quotable sentence.

## What not to do

- Do not merge the profile and the application. The whole page exists because "profile done" is not "applied"; any line that implies otherwise breaks the premise.
- Do not print a date NTA has not published. Every row names the notice it came from and says "tentative" where NTA does.
- Do not turn the weights into an "NTA score". Label them our checklist heuristic, every time.
- Do not colour a passed check orange or a late fee teal.
- Do not add a second accent or a third colour; two accents only.
- Do not let the clock depend on the server date alone — the "read as of" input is what makes the arithmetic auditable and testable.
- Do not put the sources inside a collapsed `<details>`; they stay visible and dated.

## Source build

`builds/tools/my-nta-profile-deadline-clock/index.html` — prototype, spec (`spec.md`) and draft (`draft.md`) in the same folder. Design frozen 27 December 2026, before promotion.
