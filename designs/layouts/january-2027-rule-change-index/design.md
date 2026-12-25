# Gazette rule index — a dated register of rules, a countdown figure, and a tick-and-count checker

A design for pages that **list dated things and count down to them**: rule-change indexes, deadline boards, notification ledgers — anything where the page's job is to hold a date and prove its arithmetic.

- **Source build:** `builds/trackers/january-2027-rule-change-index/index.html` (live at `/builds/trackers/january-2027-rule-change-index/`)
- **Frozen:** 2026-12-26
- **Files:** `preview.html` (the whole page, working), `theme.css` (the extracted style block)

## When to use it

Use this when the page's spine is a **dated list** and a **running countdown** — an index of changes, a deadline board, a rule ledger. The tell: the page needs a *days-left* column beside every row. Not for a single-answer calculator (use a tool layout) and not for a narrative explainer (use a guide layout).

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--paper` | `#f3efe4` | `#12120f` | page ground, warm cream with a faint 32px ruling |
| `--paper-2` | `#ece6d6` | `#191813` | recessed blocks (formula box, table head) |
| `--sheet` | `#fffdf6` | `#1b1a15` | cards and tables |
| `--ink` | `#181712` | `#ece7da` | headlines, 2px rules |
| `--ink-2` | `#3c382f` | `#c7c2b4` | body copy |
| `--dim` | `#6b6455` | `#9a9384` | captions, source dates, labels |
| `--rule` | `#d6cdb8` | `#2e2b24` | hairline rules |
| `--rule-2` | `#b9ad94` | `#3f3a30` | the heavier frame |
| `--accent` | `#a63d1b` | `#e07a52` | gazette vermilion — the one accent: the big countdown, links, the formula border |
| `--ok` | `#2f5d3a` | `#7fb597` | the “official” status badge only |
| `--warn` | `#8a6a17` | `#d9b45e` | the “reported” status badge only |

One accent (vermilion) does the pointing: the countdown figure, links, the formula's left border. Green and amber are reserved for the two **status** badges and nothing else, so a badge always means the same thing.

## Type pairing

- **Headlines:** `Iowan Old Style → Palatino Linotype → Palatino → Book Antiqua → Georgia, serif` at `-0.012em`. Reads as a printed gazette heading, no webfont.
- **Body:** `Avenir Next → Segoe UI → system-ui → -apple-system → Helvetica Neue → Arial, sans`. Neutral, narrow enough for long table rows.
- **Figures, dates, labels:** `ui-monospace → SFMono-Regular → SF Mono → Menlo → Consolas`, always `font-variant-numeric: tabular-nums` so the days column and the countdown align.

No webfonts, no CDN, no external request — the page opens offline with zero requests.

## Structure that worked

1. **Masthead as a dated document** — kicker on the left, `updated 26 Dec 2026 · 4 min read` on the right, 2px ink rule beneath. It admits the page has a date.
2. **Hero countdown, naked on the sheet** — a giant tabular `D` at `clamp(64px,12vw,120px)` in mono, with the caption `today 26 Dec 2026 (IST) · computed from your device clock`, then a four-cell fact strip welded with rules (rows, dates, official/reported, action-by). The big number is the thesis; the cells carry the context it cannot.
3. **Tick-and-count checker** — eleven checkbox facts, each labelled with its weight (`×4`, `×1`); a sticky output panel on the right prints `A` of 17, the next effective date and the action deadlines. This is the component worth lifting: a *count, not an essay*.
4. **The index table** — 7 columns, sticky `<thead>`, `2px solid var(--ink)` top and bottom rule, hairlines between; the `days` column is computed live; the source cell carries the publication name in bold and the date in mono. Filters: all / only what applies to me / official only.
5. **Formula block** — recessed `--paper-2` with a 3px vermilion left border, mono, `pre-wrap`, one equation per line. Print the arithmetic.
6. **Weights table** — the honesty device: each input, the rules it unlocks, its weight, and a total row that equals the row count.
7. **Status badges** — `official` green, `reported` amber, `routine` vermilion wash; a one-line legend above the table.
8. **FAQ as `<details>`** with `+`/`–` in mono, rules only, no card chrome.
9. **Self-check line** in the footer that turns red if any count drifts (17 rows · weights 17 · 16 on 1 Jan · 9 official · sample A = 9).
10. **Dark mode via `prefers-color-scheme` only** — no toggle, no flash.

## What not to do

- **Do not turn the countdown into a glowing card.** The number is the hero; it sits on the paper ground, naked, above the fold.
- **Do not add a third typeface for labels.** Mono already does labels, figures, dates and code.
- **Do not colour the status badge by mood.** Green means *anchored to a gazette / PIB / regulator source*; amber means *a single news report only*; vermilion means *routine, not a rule*. A badge is a claim about sourcing, not a verdict.
- **Do not hide the disagreement.** If two publications count the same day differently, print both counts and say which rows are yours.
- **Do not animate the number counting down.** It is a settled date with a device clock attached; a count-up implies live data.
- **Do not let the table be an image or a JS-only render on the real site.** The prototype renders it from an array; server-render it when promoted so a crawler and an AI answer can read it.
- **Do not round the days.** “in 6 days” is the whole point; “about a week” loses it.

## Reuse

Copy `theme.css`, change `--accent` to the new site's colour, and keep everything else. The two components worth lifting on their own:

- **`.hero` + `.big`** — the countdown figure with its four-cell fact strip, for any dated page.
- **`.ticks` / `.out`** — the tick-and-count checker, for any “does this apply to me” list.

Pairs badly with: consumer-facing map pages (too editorial), anything needing photography (the palette is paper, not light).
