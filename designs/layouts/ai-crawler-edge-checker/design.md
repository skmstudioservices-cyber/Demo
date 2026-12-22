# Design — paper ledger, one conflict, one number (`ai-crawler-edge-checker`)

**Source build:** `builds/tools/ai-crawler-edge-checker/index.html` · built 22 December 2026
**Live preview:** `designs/layouts/ai-crawler-edge-checker/preview.html` · **Style block:** `theme.css`

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--bg` | `#f7f4ed` | `#14130f` | Warm cream paper. Never pure white — this page is a worksheet, not a dashboard. |
| `--surface` | `#fffdf8` | `#1c1a16` | Panels. One step lighter than the ground, nothing more. |
| `--surface-2` | `#f1ece1` | `#232019` | Recessed: table heads, select fields, the formula block. |
| `--ink` | `#1e1d1a` | `#f0eade` | Near-black with warmth. |
| `--dim` | `#6b655b` | `#a49a89` | Secondary prose and every label. |
| `--accent` | `#b4441f` | `#e0703f` | Terracotta. **Only ever the reader's own number** — the score, the active dot, the primary button, the `em` in the H1. |
| `--ok` | `#4b6b3a` | `#93b97a` | Sage. A surface that is reachable. |
| `--bad` | `#8f2233` | `#e2879a` | Oxblood. A surface refused, and every contradiction strip. |
| `--warn` | `#9a6b12` | `#d8a544` | Amber. Partial, uncertain, "not tested". |
| `--slate` | `#2f4858` | `#9fb8c4` | Structural only — the left rule on the formula block, the background grid. |
| `--grid` | `rgba(47,72,88,.055)` | `rgba(159,184,196,.05)` | A 34px graph-paper grid under everything, so the page reads as an instrument sheet. |

Four semantic colours, four meanings, no colour used for decoration. A reader learns the legend in one scroll without a key.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display, body | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | Zero webfonts, so the page opens offline and still looks like a printed report. The serif carries the H1 and the body, which stops the page reading as an admin panel. |
| Data, labels | `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` with `font-variant-numeric:tabular-nums` | Every number that can be audited, every uppercase label, every table figure. Tabular figures are non-negotiable when the point of the page is that a column adds up. |

Size ladder: H1 `clamp(1.85rem,4.4vw,3rem)` at `-0.022em` tracking; score `4.4rem` at `-0.045em`; section labels `10px` at `.2em` uppercase; table heads `9.5px` at `.12em`.

## Structure that worked

1. **A conflict in the H1, not a feature.** "Cloudflare says ChatGPT is blocked. Your robots.txt says *it isn't.*" — the italic half is the only accent-coloured text on the page. It sets up the contradiction list as the payoff before the reader has touched a control.
2. **Three-fact strip as a printed band.** Three cells divided by 1px rules rather than gaps, numbers at `1.6rem` mono. It reads as one ruled band, not three cards, so a journalist can lift a cell without the layout collapsing.
3. **Input left, evidence right; answer below.** The instrument panel and the optional `curl` table sit side by side, and the score arrives *under* them. The reader's eye goes input → evidence → verdict in reading order, and on mobile the same order survives the single-column collapse.
4. **Bars that print their own arithmetic.** Each bar's right label is `weight × status`, and the right column is the points. No legend needed: the multiplication is on the page.
5. **Two panels that deliberately disagree.** Score on the left, training opt-out and contradictions on the right. The page's argument is that these are different questions, so they never share a panel.
6. **Fix ladder attributed to the first failing fetcher.** Prevents double-counting and turns the table into a decision, not a list.
7. **Evidence table before the method.** Sixteen rows of what/numbers/source/date come *before* the formula, because the reader's first objection is "where did these numbers come from", not "what is your model".
8. **Sticky table heads inside `overflow-x:auto` wrappers.** Every wide table scrolls on its own without breaking the page gutter, and the head stays put on a long scan.

## What not to do

- **Do not add a webfont.** The offline guarantee is part of the product claim ("it sends nothing anywhere"). Iowan/Palatino/Georgia degrade cleanly; a Google Fonts link would silently break the promise and the page's own footer.
- **Do not give the score a gradient or a glow.** The number is the product. Terracotta flat, no `background-clip:text`, no animated shadow — the whole page loses credibility the moment the number looks like a landing-page metric.
- **Do not colour a surface green because the policy says Allow.** Only the resolved status gets a colour. Colouring the input would let the page agree with itself.
- **Do not put the fix ladder above the score.** The ladder is the payoff; shown first it becomes an upsell.
- **Do not let the training panel take a side.** Both "Opted out" and "Not opted out" must read as states, not as failures. The moment one is red the page is giving advice.
- **Do not use the grid on panels.** The 34px grid belongs to the page background only. Panels are flat `--surface` with a 1px `--rule` border; a grid inside a card turns the whole thing into noise.
- **Do not exceed six selects above the fold.** The temptation is a per-crawler matrix. Eight rows of optional observation is the ceiling; past that the tool becomes a form and the score stops being the first thing seen.

## Reuse

The band-plus-grid ground, the four-colour semantic legend and the "bars print their own multiplication" pattern transplant directly onto any scoring tool — a consent audit, a readiness index, a readiness/risk matrix. The conflict-H1 device is the reusable part: name the disagreement between two systems the reader owns, then hand them the instrument that resolves it.
