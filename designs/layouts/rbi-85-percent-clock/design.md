# Design — The 85% clock

**Source build:** `builds/tools/rbi-85-percent-clock/` · live at `/builds/tools/rbi-85-percent-clock/`
**Captured:** 29 December 2026 · **Files:** `preview.html` (the whole page), `theme.css` (the extracted style block)

A night-watch ledger for a countdown: a bone-coloured ground with one radial crimson wash in the top-right corner, a deep navy ink, serif display for anything a person says out loud, monospace for anything a machine computed. The page's one job is to make a five-day clock visible, so the accent colour is the clock's — crimson for "closed / gone", green for "days still yours". It reads like a form that fills itself in, not a dashboard.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--ground` | `#f2eee5` | `#111417` | Page ground — bone, never white |
| `--sheet` | `#fffdf7` | `#181d21` | Inputs panel, verdict card, tables |
| `--sheet-2` | `#eae4d6` | `#1f262b` | Outputs panel, the 5px offset shadow under the calculator |
| `--sheet-3` | `#e0d8c6` | `#28313a` | Input fields, table heads, used clock cells |
| `--ink` | `#16202a` | `#ece7db` | Headlines, body, hero number |
| `--dim` | `#5f6a72` | `#98a2aa` | Labels, captions, mono kickers |
| `--rule` | `#cdc4b0` | `#2c353c` | Hairlines |
| `--rule-strong` | `#a99d85` | `#414e58` | Panel borders, table borders |
| `--clock` | `#9b1c2c` | `#e88592` | The accent: the kicker, the H1's emphasis, the failing gate, the deadline cell, the datestamp's right rule |
| `--clock-soft` | `#f3dde0` | `#34191d` | The reporting-day cell, row hover |
| `--paid` | `#1f6b4a` | `#7fc9a3` | Passing gates, days left, the hero figure when it is payable |
| `--paid-soft` | `#dbe9df` | `#12271d` | Days-left cells |
| `--warn` / `--warn-soft` | `#8a5a0f` / `#f2e5cd` | `#dcae5e` / `#2b2313` | The `?` gate row and the caveat box |

## Type pairing

- **Display** — `"Charter", "Bitstream Charter", "Sitka Text", Cambria, Georgia, serif`. Used for the H1 (700, `clamp(2.2rem, 6.2vw, 3.9rem)`, line-height 0.98, `-0.025em`), H2, H3, and the FAQ questions. No webfont request: the page must open offline.
- **Body** — `"Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif`, 16px/1.62.
- **Mono** — `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace`. Everything a machine computed: the hero number, the working block, the gate list, the table heads, the kickers, the datestamp. `font-variant-numeric: tabular-nums` everywhere a number moves.
- No font is loaded from a CDN. `external_requests` is `[]` and the page must stay that way.

## Structure that worked

1. **Masthead first, calculator second.** Kicker, H1 with the accent-coloured phrase, standfirst carrying all four numbers, a datestamp block pinned right by a 3px `--clock` rule, then four stamps. The whole rule is legible before any scrolling.
2. **The four-cell fact strip** (`.facts`) — borderless grid, hairline dividers, mono figures at 1.65rem, a caption under each. It costs one screen of height and gives a journalist four quotable numbers.
3. **The two-panel calculator** (`.calc`), inputs on `--sheet`, outputs on `--sheet-2`, a hard 5px offset shadow in `--sheet-2` and no blur. The shadow is the only "depth" on the page — it makes the panel read as a printed card, not a floating glass one.
4. **The five-day strip** (`.clockstrip`) — six cells, loss day plus day 1 to day 5, each carrying its date. Four states by class: `.used` (dashed, dim), `.here` (crimson, the day you reported), `.left` (green, days still yours), `.out` (faded). This is the element a screenshot carries, and it is the whole idea of the page in one row.
5. **The gate list** (`.gates`) — a `ul` with a mono marker column: `✓` green, `✕` crimson, and a deliberate `?` in amber for "the bank decides". The `?` row is the design's ethics: a calculator that cannot answer something says so.
6. **The working block** (`.work`) — dashed border, mono, `overflow-wrap: anywhere`, one line per step, each labelled with a dim `.k` span. The reader can check every step by hand.
7. **Tables** — sticky `thead` on `--sheet-3`, uppercase mono heads at 9.5px, hairline body rows, `td.r` right-aligned and `tabular-nums`, `.src` spans carrying the publication date under the source. Never a card grid pretending to be a table.
8. **Timeline** (`.tl`) — a 2px left rule, dots via `::before`, the key dates (day 0, day 5) filled crimson. Used for the five dates that decide the claim.
9. **FAQ** — `details`/`summary`, the marker replaced by a mono `+`/`–` in the accent, first item `open`. No JS.

## What not to do

- Do not add a second accent. Crimson is the clock and the failure state; green is days left and a passing gate. Amber appears once, on the `?` row and in the caveat box, and nowhere else.
- Do not use a rounded-corner card grid for the facts. The `.facts` strip is deliberately square (2–3px radius) and edge-to-edge.
- Do not animate the hero number or the strip. The only motion is a single `fadeUp` on the sections, inside `prefers-reduced-motion: no-preference`.
- Do not put the calculator below an FAQ or an intro paragraph. Nothing sits above it but the rule.
- Do not set a number in the body font. Any figure a reader might quote goes in the mono stack with `tabular-nums`.
- Do not colour a number green just because it is big. `--paid` means *payable*; a zero is crimson, not neutral.
- Do not use an emoji as a gate marker, a section icon or a bullet. The `✓` / `✕` / `?` are text glyphs in a fixed-width column.
- Do not darken the ground into a dark theme by default. The page is light-first; the dark theme is a `prefers-color-scheme` block and every token has a dark value.
- Do not add a webfont. The look is built from system serif and system mono on purpose, so the page opens offline and survives a CDN failure.
- Do not let the `?` row be removed on promotion. It is the line that keeps the page out of advice territory.

## Reuse

The `.calc` / `.outputs` / `.work` / `.gates` quartet is reusable for any **rule-with-a-deadline** page: enter an amount and two dates, print a capped figure and a countdown, list the gates. `.clockstrip` is reusable for any five- or seven-step window (a TAT table, a reporting window, a leave-by clock). Swap the palette, keep the structure.
