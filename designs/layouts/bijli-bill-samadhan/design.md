# Meter panel

Frozen reference copy of the design used in the Bijli Bill Samadhan calculator build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/bijli-bill-samadhan/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page where a published rate **decays by phase** and the reader's own number has to be run through each phase. A waiver that falls 100 → 50 → 25 → 0, a deadline that tightens, a fee that steps up, a window that closes. The look is a **meter panel**: a dark-first slate cabinet under a faint 48px vertical grille, one copper accent for the thing being taken away, and a four-rung ladder where the bar length *is* the rate.

It is the cool, dark-first sibling of the lot slip and the challan slip, which are both warm and light. Use this one when the story is "it shrinks each month", not "it changed from one number to another".

## Palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--ground` | `#0e1317` | `#eef1f2` | page ground; a repeating 48px vertical hairline at 4% ink gives the grille with no image |
| `--panel` | `#161d22` | `#ffffff` | the input pane, tables, FAQ rows, fact strip |
| `--panel-2` | `#1c262c` | `#f5f7f7` | the output pane and table heads — the answer pane sits one step up |
| `--panel-3` | `#222e35` | `#e6ebec` | every form control and the workline, so a field reads as a field before focus |
| `--ink` | `#e8eef1` | `#12191d` | body text |
| `--dim` | `#8fa1ab` | `#5d6b73` | labels, hints, the freshness stamp, the "after 31 March" row |
| `--rule` / `--rule-strong` | `#2a363d` / `#3d4d57` | `#d3dcde` / `#a8b7bd` | hairlines, then the heavier rule that outlines a panel |
| `--accent` | `#e0893c` | `#a3520f` | copper — the kicker, the section dot, the status bar, the `+` on a FAQ summary, the CTA outline. Never carries a number |
| `--jan` | `#f0a94a` | `#b26a0d` | phase 1 — the hero waiver, the 100% rung, the "new" column in the rule table |
| `--feb` | `#c8813a` | `#9c5f1c` | phase 2 — the 50% rung |
| `--mar` | `#8d5b2c` | `#7a4c1d` | phase 3 — the 25% rung |
| `--zero` | `#5d707c` | `#6c7d87` | the closed phase — the 0% rung and the "after" row |
| `--ok` | `#4fb783` | `#1f7a52` | the waiver figure in the ledger, the eligible verdict, the self-check when it passes |
| `--bad` | `#d2685c` | `#a02f24` | the not-eligible verdict and a failed self-check |

Three rules make it work. **The four phase colours are one hue stepped down** — bright amber, amber, rust, slate — so the ladder reads as a decay even in greyscale; never swap in a red/green pair here, because nothing about a shrinking waiver is a binary. **Copper points, it never judges** — it is the kicker, the dot, the border, the CTA outline and nothing that carries a rupee. **Green means "this is the good number"** — the waiver column and the eligible verdict only; if a future build uses this look for something that costs the reader money, flip that column to `--bad`.

## Type

- **Display, headline and every big figure:** Optima falling back to Candara, Gill Sans, Trebuchet MS. A flared humanist sans on a dark panel reads as an instrument face rather than a document.
- **Body:** the same stack at 17px. One family, no pairing — the contrast comes from size and from the mono, not from a second face.
- **Every measurement, label, hint, workline, verdict tag and table figure:** ui-monospace, uppercase, letter-spaced 0.08–0.20em at 9.5–11px, with `font-variant-numeric: tabular-nums` on every figure so the ledger does not jitter while a field is being typed.
- **No web fonts are loaded.** The stack degrades to the system sans and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

- **A status bar above the fold, in copper, not a footnote.** "Not open yet" is the second thing on the page after the H1, because the scheme was announced on 24 December and opens on 1 January — a reader who arrives early must be told, and the "month in which the *entire* outstanding is cleared, not the month you register" condition belongs in the same bar.
- **A four-cell fact strip welded with rules** — consumers in scope, total arrears, load ceilings, the ₹2,000 deposit. It answers the story before the calculator and every cell carries its own attribution.
- **A 1 : 1.12 input/output split with the answer pane wider than the question pane**, filled in this order: hero waiver → the waivable pot → the ladder → the ledger → the printed workline → the three cost-of-waiting tags.
- **The ladder is the chart.** Four `.rung` rows, each `label | bar | rupee figure`, with the bar width set to `rate × 100%` by the same code that sets the ledger. It is the only visual on the page and it is computed, not decorative.
- **The workline is `white-space: pre-wrap` monospace, one line per operation**, so a reader can check the arithmetic aloud — and it prints the formula symbolically (`pay P + W x 0.50`) next to the numbers.
- **Every input carries its own hint saying what one unit of it does** — "every ₹1 you add here adds ₹1 to all four months" under the principal, "weight 0 in January, 0.50 in February, 0.75 in March, 1.00 from 1 April" under the interest. That is where the weight of an input belongs.
- **Sample chips as the fastest demo**, one of them the published worked example so the page can be checked against the newspaper in one click.
- **A three-field gate under the calculator** that prints the *reason* when it fails, not just the verdict. A red box that says why is the difference between a tool and a rejection.
- **Old vs new as a three-column table** with last year's values in dim mono and this year's in amber mono, so "the principal rebate is gone" is scannable without reading the words.
- **A self-check line that runs on load** — five arithmetic cases, six gate boundaries, the row count, the FAQ count and the source count — and turns red if any of them drifts.

## What not to do

- **Do not put the waiver and the payable in the same colour.** They move in opposite directions; the waiver is `--ok`, the payable is `--ink`.
- **Do not make the ladder decorative.** If the bar width is not `rate × 100%` from the same object the ledger reads, it is lying.
- **Do not drop the "not open yet" bar** to fit more above the fold. It is the single most load-bearing element on the page.
- **Do not add a newsletter box.** This is a hub prototype for a page that answers in one screen.
- **Do not add a fifth phase or an "instalment" row.** The scheme has four states and the page must not imply a fifth.
- **Do not soften the load ceilings into "around 4 kW".** They are 4 kW and 2 kW, published, and the gate tests them exactly.
