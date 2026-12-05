# Correction slip — a newsprint scoreboard that grades published claims

**Source build:** `builds/trackers/repo-rate-forecaster-scoreboard/index.html` (5 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page whose job is to grade a published claim against a dated outcome — forecast scoreboards, poll-vs-result tables, promises-vs-delivery trackers, "what they said then" records, audit results with named subjects.

## What it is

A newspaper corrections page, borrowed as an interface. Warm newsprint ground with a 34px ruled line, a double rule under the masthead, one serif headline that states the finding rather than the topic, and monospace everywhere a number, a date or a name appears. Red is the miss, green is the hit, and the two colours never appear anywhere else.

It looks like something printed and then annotated, which is exactly the tone a scoreboard of other people's forecasts needs: dry, dated, and unarguable.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--paper` | `#f4f0e5` | `#14130f` | the sheet; 34px ruled gradient over it |
| `--paper-2` | `#ece7d8` | `#1b1a15` | table head, input wells, formula block |
| `--surface` | `#fbf8ef` | `#1e1c16` | panels and table bodies |
| `--ink` | `#17150f` | `#efe9da` | text, and the section-number chip |
| `--dim` | `#6a6255` | `#a49a86` | labels, captions, notes |
| `--rule` / `--rule-strong` | `#d5cdb9` / `#b3a98f` | `#332f26` / `#4a4436` | hairlines; the double rule under the masthead |
| `--right` | `#1d5c3c` | `#7bc79b` | the correct call, the 50 bps marker |
| `--wrong` | `#a3231b` | `#e8847a` | the miss, the wrong share bar, the EMI gap |
| `--stamp` | `#8a6a1f` | `#d9b45f` | the one bordered stamp in the masthead, and the `+` on each FAQ row |

Two semantic colours, used once each per idea: green marks where the decision landed, red marks how far the expectation was from it. Gold appears only on the stamp — a scoreboard that decorated itself would look like it had a stake in the answer.

## Type

- **Headline:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` at weight 600, letter-spacing `-0.022em`, line-height `1.02`, capped at `22ch`. The cap is what makes it break into two or three stacked statements instead of a banner.
- **Numbers and labels:** `ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace`, always with `font-variant-numeric: tabular-nums`. Every date, every percentage, every rupee figure, every uppercase section label.
- **Body:** `"Avenir Next","Segoe UI",system-ui` — deliberately quiet, so the serif and the mono carry the page.
- **No webfonts.** The build must open offline and look identical; the character comes from the serif/mono split, not from a download.

## Structure that worked

1. **The double rule under the masthead** (`border-bottom:3px double`) — one declaration, and the page stops looking like a dashboard and starts looking like a paper.
2. **A four-cell hero with a hairline between cells** — four numbers, no paragraph. Each cell is a label in 9.5px mono over a serif figure, with the caveat in a `small` under it. It answers "what happened" before the reader scrolls.
3. **The bar with a marker at the outcome end** — each poll's share of 25 bps drawn as a red fill, with a 2px green mark pinned to the right edge. The gap between fill and marker *is* the story, and it reads without a caption.
4. **The formula block set on `--paper-2` with inline grey comments** — printing the arithmetic is what makes the page quotable, and the comments (`// weight of each poll = 1/6`) let a reader audit the weights without a second section.
5. **Two panels of the same width for "move the input / read the output"** — inputs left, the big recomputed number right, key-value lines under it. The same shape works for the EMI panel, so the page teaches its own interaction once.

## What not to do

- **Do not add a third accent.** A scoreboard that also uses blue for "neutral" or amber for "warning" loses the only contrast that carries meaning.
- **Do not put the FAQ in cards.** `details` with a hairline and a mono `+` keeps the printed-page illusion; rounded cards break it instantly.
- **Do not colour the headline.** The serif at that size is already the loudest thing on the page; a coloured headline reads as editorialising about people you are grading.
- **Do not use this palette for a product page.** Newsprint plus a red miss colour implies a verdict. On a sales page it reads as an accusation.
- **Do not let the hero numbers wrap.** Four cells at `1fr` break to two columns under 820px and one under 430px; any fixed width above that clips the rupee figures.
