# Design — "Blueprint ledger" (jee-main-2027-session-2-last-date-calculator)

Captured 2027-01-02 from `builds/tools/jee-main-2027-session-2-last-date-calculator/index.html`.
Files: `preview.html` (whole page), `theme.css` (the extracted style block), this note.

## What it is

A technical drawing of a deadline: cool blueprint paper under a 26px two-direction grid, a 2px ink dateline band in three cells, a condensed all-caps headline, a four-cell date strip, and a board of inputs beside a hard-bordered result panel. The result is a giant condensed days number with a phase pill, a left-ruled verdict sentence, four fact cells and a numbered arithmetic block printed in mono. Below it a milestone table that recomputes on every input change, two full fee tables, a weights table, a says / does not say block and a self-test strip.

It is deliberately not the tear-off ticket (jee-main-2027-exam-city-travel-board): no warm paper, no serif clock, no dot grid. This one is cold blue-grey with one navy accent and status colours that only appear on pills and table rows.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#e9eff5` | `#0a141d` | Blueprint paper, behind a 26px grid |
| `--bg-2` | `#dfe8f0` | `#0e1c28` | Recessed blocks: arithmetic block |
| `--surface` | `#fbfdff` | `#122230` | Panels, result box, tables |
| `--surface-2` | `#edf3f8` | `#16293a` | Table headers, zebra rows, fact cells |
| `--ink` | `#0d2233` | `#dbe7f1` | Body text, 2px dateline rule, result border |
| `--dim` | `#4d6379` | `#8ba3b8` | Labels, captions, sources |
| `--rule` | `#c2d0dc` | `#22384b` | Hairlines, grid lines |
| `--rule-2` | `#93a9be` | `#34506a` | Panel borders, dashed dividers |
| `--blue` | `#0b4f7a` | `#6fb2de` | The one accent: kicker, section numbers, links, "upcoming" state |
| `--blue-soft` | `#d6e6f2` | `#163247` | Neutral pill background |
| `--green` / `--green-soft` | `#1c6b45` / `#d6ecdf` | `#7cc79f` / `#14301f` | "Open" pill and the live table row |
| `--amber` / `--amber-soft` | `#8a5800` / `#f6e7c6` | `#e0b25c` / `#2d2614` | "Late window" pill and verdict rule |
| `--red` / `--red-soft` | `#96281a` / `#f4dcd6` | `#e48d77` / `#341b16` | "Closed" pill and verdict rule |

Navy is the only decorative accent. Green, amber and red exist only to say what phase the date is in — they are a result, never a decoration.

## Type pairing

- **Display:** `"Bahnschrift","DIN Alternate","Franklin Gothic Medium","Arial Narrow",Arial,sans-serif` — a condensed technical grotesque, uppercase for the H1 and section heads. It reads like a drawing title block.
- **Body:** `"Segoe UI",Candara,"Gill Sans",Optima,system-ui,sans-serif` — screen-safe sans for the lede, tables and FAQ.
- **Mono:** `ui-monospace,"SFMono-Regular","SF Mono",Menlo,Consolas,"Liberation Mono",monospace` — every label, date, number, the arithmetic block and the self-test.

All three are local font stacks. The page makes **zero external requests** and opens offline.

## Structure that worked

1. **Dateline band** — three cells (NTA · Session 2 / Bulletin 24 Oct 2026 / Ledger built 2 Jan 2027) over a 2px ink rule. Every claim on the page is dated before the headline.
2. **Four-cell date strip** under the H1 — 5 Jan, 3 Feb, ₹500, 2–7 Apr — each with its bulletin page reference in the label, so the source travels with the number.
3. **Board: inputs left (300px), result right.** Inputs are one date field and four selects; nothing else to explain.
4. **Result as four depths of the same fact:** giant days number → phase pill → left-ruled verdict sentence → numbered arithmetic block. A reader can stop at any depth.
5. **A real HTML table that recomputes on every input change** — the milestone calendar, with the live row tinted green and passed rows dimmed.
6. **Two full fee tables printed exactly as the bulletin does**, then a weights table that names each input's weight and its evidence.
7. **"Says / does not say" two-column block** — the linkable content for an exam-news story.
8. **Numbered sources (01–07)** each with a date and a link; a 30-assertion self-test strip above the footer.
9. **No accordion on the calculator.** The board is always open; `<details>` is used only for the FAQ.

## What not to do

- **Do not add a ticking countdown.** The days number is a date subtraction against the as-of date; a live clock turns it into a gimmick and breaks the printed arithmetic.
- **Do not flatten the phase colours.** Green / amber / red on the pill and the verdict rule are the only colour-coded result on the page.
- **Do not colour the verdict text itself.** It is ink with a coloured left rule; colour belongs to the rule only.
- **Do not replace the condensed display face with a serif.** The blueprint read depends on the title-block grotesque; a serif makes it the tear-off ticket's twin.
- **Do not add a gauge, chart or progress bar.** The days and the fee are numbers; anything else is decoration.
- **Do not put a fee figure on the page without its bulletin page reference.** Every rupee traces to p.6 (fee) or p.5 (late fee).
- **Do not widen the input panel.** The 300px column beside the result is what makes it read as form → answer.

## Reuse

Best fit for: any dated deadline with a table of amounts behind it — exam application windows with category fees, scheme registration windows, tax or filing deadlines with slab tables. Reusable pieces: the dateline band, the four-cell date strip, the days-number result panel, the recomputing milestone table, and the weights table.

Source build: `builds/tools/jee-main-2027-session-2-last-date-calculator/index.html`
