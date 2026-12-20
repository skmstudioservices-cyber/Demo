# Design — Ghat Ledger (dated-calendar planner)

**Slug:** `haridwar-kumbh-snan-board` · **Source build:** `builds/trackers/haridwar-kumbh-snan-board/index.html`
**Live preview:** `/designs/layouts/haridwar-kumbh-snan-board/preview.html`
**Frozen:** 2026-12-20 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A printed pilgrim's almanac, not a travel site: warm cream stock with a faint 46px rule, a river-blue serif for the place names, and saffron used for exactly one thing — the next date and the depart-by hour.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#faf7f2` | `#14161a` | Page ground — warm cream with a 46px horizontal rule at 12% ink |
| `--surface` | `#ffffff` | `#1b1e23` | Panels, table body, planner body |
| `--surface-2` | `#f3ede4` | `#23272d` | Planner header, table head, hover rows, formula block |
| `--ink` | `#22201d` | `#eee9e1` | Body type — warm near-black, never pure `#000` |
| `--ink-dim` | `#6b635a` | `#a09889` | Captions, labels, secondary lines |
| `--line` | `rgba(34,32,29,.12)` | `rgba(255,255,255,.10)` | Hairlines, table dividers, the page ruling |
| `--line-strong` | `rgba(34,32,29,.24)` | `rgba(255,255,255,.20)` | Panel borders, inputs, table head rule |
| `--river` | `#1e3a5f` | `#8fb3d9` | The river blue — the italic in the H1, method rule, links |
| `--river-dim` | `#e6ebf2` | `#1f2a36` | Verdict pill fill |
| `--saffron` | `#c2410c` | `#e8763f` | Terracotta-saffron — the countdown number, depart-by hour, the one accent |
| `--saffron-dim` | `#fbe9e0` | `#2e1f18` | Next-row tint, covered-snan chips |
| `--gold` | `#8a6413` | `#d4a73a` | Amrit Snan only — the tag and the chips |
| `--gold-dim` | `#f7efdc` | `#2a2418` | Amrit Snan tag fill, provisional warning block |

**Rule:** saffron means *time pressure* and nothing else — the countdown, the depart-by hour, the next row. Gold means *Amrit Snan* and nothing else. River blue is structure. If a colour appears outside its job, the page starts to look like a dashboard.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2`, countdown, depart-by hour) | `'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif` | A book face with real italic, so `Haridwar Kumbh 2027` can be set in italic river blue inside the H1. The whole identity is this italic. |
| Body | `ui-sans-serif,-apple-system,'Segoe UI','Helvetica Neue',Arial,sans-serif` | Neutral and quiet, so the serif display carries the page |
| Data / labels | `ui-monospace,'SF Mono','JetBrains Mono',Menlo,Consolas,monospace`, `tabular-nums` | Dates, day counts, the depart-by clock, every form label in uppercase with `.12em` tracking. Figures align because they are mono |

The serif-display / sans-body inversion is the identity. Do not flip it.

## Structure that worked

1. **The H1 names the place, and the place is the italic.** `The eleven bathing days of *Haridwar Kumbh 2027*`. One italic, one colour, no gradient.
2. **Countdown left, four KPI cells right.** The countdown is a single serif numeral at 3.2–4.6rem with a saffron left rule; the KPI cells are a 2×2 hairline grid. Three of the four cells are computed, not typed, and each carries its source in 11px dim text underneath.
3. **The planner is the page.** Inputs left, outputs right, split by a hairline. The depart-by hour is set at display size in mono — the largest thing on the page after the H1 — because it is the answer.
4. **The table is the reference, not the hero.** Six columns, sticky head, next row tinted saffron, past rows dimmed to 45%. Filters are chips in mono uppercase, not a dropdown.
5. **Method before sources.** A river-blue left rule, a mono formula block, then the plain sentence naming the buffer as the only judgement in the model. A page that prints its arithmetic is the page that gets cited.
6. **FAQ as `<details>` rows with a mono +/− marker.** Ten of them, no accordion JavaScript.

## What not to do

- **Do not add a photograph of the ghat.** The page's authority is the arithmetic; a stock river photo makes it a travel blog. If a real photo is added later, it goes below the planner, never above it.
- **Do not use saffron for the Amrit Snan tag.** Gold is the Amrit Snan colour. Saffron on both destroys the one distinction the page is built on.
- **Do not put the countdown and the planner side by side.** They compete. Countdown is a two-second read; the planner is a two-minute one.
- **Do not drop the 46px page ruling** (`background-image: linear-gradient(var(--line) 1px, transparent 1px); background-size: 100% 46px`). Without it the page becomes a generic card layout.
- **Do not load a webfont.** The offline guarantee is part of the build and matches `external_requests: []` in `meta.json`. The Instrument Serif in the earlier draft of this page was replaced by a Palatino/Georgia stack for exactly this reason.
- **Do not state a crowd number anywhere.** The palette and the type can carry a big numeral; the content must not, because crowd figures belong to the mela administration.
- **Do not print a start time in the schema or the copy.** 05:00 is a planning target and must stay labelled as one.

## Reuse

This layout is the template for any **dated-calendar planner**: a festival calendar, an exam-date sheet, a mela or yatra board, a fare-increase calendar, a court-holiday board. What transfers unchanged is the countdown-plus-KPI hero, the input/output planner split, the tinted next row, and the mono formula block. What must change is the accent semantics (keep one colour for time pressure and one for the special category) and the third input — here it is nights, but it could be load, distance or people.
