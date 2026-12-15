# Design — manila form, rubber stamp

**Source build:** `builds/tools/delhi-service-deadline-clock/index.html`
**Captured:** 15 December 2026
**Files:** `preview.html` (the whole page), `theme.css` (the extracted style block)

## The idea in one line

The page is the acknowledgement slip you should have been handed at the counter: manila stock, a pre-printed form strip at the top, a rubber stamp for the verdict, and a ruled working block where the arithmetic is shown because a form that shows its arithmetic is a form you can argue with.

The subject is a statutory clock, so the page behaves like government stationery that has been filled in by hand — not like a dashboard that happens to mention a law.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--manila` | `#eee4cd` | `#12161a` | page ground, warm manila stock |
| `--paper` | `#fbf6e9` | `#1a1f24` | panels, answer band, tables |
| `--paper-2` | `#f5eeda` | `#20262c` | form strip, inputs, recessed working block |
| `--ink` | `#1b2a39` | `#ece3ce` | headings, figures, the 2px rule under the masthead |
| `--ink-2` | `#41566a` | `#b3ab97` | body prose, standfirst |
| `--dim` | `#7c7361` | `#8b8474` | labels, dateline, small print |
| `--rule` | `#d5c7a7` | `#2f373e` | dotted row separators, hairlines |
| `--rule-2` | `#c3b291` | `#3d464e` | panel borders, table edges |
| `--stamp` | `#a3271b` | `#e2705e` | the accent: the deadline, the stamp, the penalty, every computed result |
| `--stamp-soft` | `#f1dbd4` | `#37211d` | stamp wash, preset buttons |
| `--green` | `#2d5c39` | `#8fbc95` | "within time", the meter when nothing has accrued |
| `--green-soft` | `#dee7d6` | `#1e2a20` | success wash |
| `--amber` | `#9c6f14` | `#d9a94a` | the one callout — what the page will not do |
| `--amber-soft` | `#f2e6c9` | `#2e2617` | callout ground |

Ink-blue rather than black, because the Act's own stationery is printed in a dark blue-black and pure black reads as a blog. Red is the only accent with a job beyond decoration: it is *the number the citizen came for* and *the default*. Green appears exactly twice — the "within time" stamp and the empty penalty meter — and never as a recommendation.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (H1, H2, deadline) | `"Bookman Old Style", Bookman, "URW Bookman L", Georgia, serif` | A heavy, wide, slightly old-fashioned book face. It is what a government form's title block looks like when it is set in type rather than in Arial. Distinct from the Palatino/Iowan and Optima/Gill pairings already in this library. |
| Prose | `Georgia, "Iowan Old Style", "Palatino Linotype", Palatino, serif` | Georgia at 16px/1.62 is legible on manila, has real numerals, and is present on every desktop and most phones. |
| Figures, labels, dates | `ui-monospace, "DejaVu Sans Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | Every rupee figure, every date, every section reference, every tracked label. `font-variant-numeric: tabular-nums` so the KPI column stays a column when the numbers change. |
| No webfont | — | The page opens offline with zero external requests. Both stacks are local-first with real fallbacks, so nothing shifts on load and nothing 404s in a sandbox. |

Scale: H1 `clamp(1.72rem, 4.6vw, 2.9rem)` at `letter-spacing:-.021em` and `text-wrap:balance`; the deadline `clamp(1.5rem, 3.6vw, 2.15rem)`; standfirst 1.04rem; body 16px/1.62; mono labels at 9–9.5px with `.14em–.19em` tracking and uppercase. The hierarchy comes from the 9px-to-46px gap, not from weight.

## Structure that worked

1. **A form strip above the H1, not below it.** Three mono cells — `Form T-99 · statutory clock`, `Delhi Act No. 10 of 2026`, `Notified 14 December 2026` — with the bottom border removed so it welds to the headline block. It tells the reader what kind of document they are holding before the headline makes a claim.
2. **The answer band above the controls, with a rubber stamp.** A rotated, double-ruled stamp reading `OVER BY 7 DAYS` or `WITHIN TIME · 68 DAYS LEFT`. The rotation is 1.4 degrees and the border is 2px — enough to read as ink, not enough to look like a sticker. The band's left edge switches red-to-green with the verdict, so the page's state is visible before any number is read.
3. **Five KPIs as a dotted-rule ledger, not cards.** Days since receipt, days left, days over, penalty accrued, appeal deemed filed. Dotted separators and right-aligned tabular figures make it read as a form's summary block. Cards would have made it a dashboard.
4. **The penalty meter with the cap drawn as a hard line.** One bar from ₹0 to ₹5,000 with a 2px ink marker at the right edge labelled `₹5,000 cap · day 20`, and a three-stop legend underneath. The single most quotable element on the page: the reader can see that day 20 and day 200 look identical.
5. **Six presets, not a 99-row dropdown.** The presets are the services whose day-count is actually published. A dropdown of 99 items would imply the page knows 99 day-counts. It knows six, and the button row says so.
6. **The working block, red left edge, every substitution.** `P = min(₹250 × O, ₹5,000) = min(250 × 7, 5000) = min(1750, 5000) = ₹1,750`. The page can never display a number it cannot derive, and the reader can catch it if it ever does.
7. **The spread table as the argument.** Five limits against one application date. The 81-day gap between 1 day and 82 days is the story the headline hides, and a table says it faster than a paragraph.
8. **`not stated per service` as a deliberate cell value.** The department table prints the gap rather than filling it. An honest blank is a credibility asset; a plausible-looking invented day-count is a liability the moment the schedule publishes.
9. **Four numbered steps for the Act's own clock.** Day 0, the notified limit, +1 day, 30 days — each with its section number, in a four-cell strip that reads left to right like a timeline without needing a drawn timeline.
10. **Sources as a two-column grid, date right-aligned in mono.** Six rows. The date column is the point: a list of links is a bibliography, a list of links with dates is evidence.

## What not to do

- **Don't put the inputs first.** A form before an answer reads as homework. The answer band earns the scroll to the controls.
- **Don't drop the stamp for a coloured pill.** The rotated double-ruled stamp is the page's whole conceit; a rounded pill in the same red is the generic version of the same idea and loses the joke.
- **Don't let the meter animate on scroll.** It animates once, on input, over 450ms. A penalty meter that pulses is a marketing page.
- **Don't add a 99-row table.** It would be the notification, not the tool. The 99 belong in a department roll-up; the individual service is what the reader types in.
- **Don't use a working-day assumption.** The statute is silent; a "business days" toggle would look helpful and be wrong. Count calendar days and print the caveat.
- **Don't put the serif near the figures.** Bookman digits at small sizes break every column. Mono and tabular only.
- **Don't dark-mode by filter.** The dark palette drops the manila to near-black and lifts the ink to warm cream; the stamp red lightens to `#e2705e` so it still reads as ink on a dark ground. It is a separate token set, not an inversion.
- **Don't colour the deadline date itself.** One red element per band. The stamp carries the verdict; the date stays ink so it remains readable in a screenshot.

## Reuse

`theme.css` is drop-in for any build whose argument is *a legal or published clock the reader is personally inside*: a filing deadline, a warranty, a notice period, a refund window, a statutory response time. The transferable components are the welded form strip, the rotated rubber stamp, the dotted-rule KPI ledger, the capped linear meter with a hard marker, and the red-edge working block. Change the `:root` accents and the four clock cells; keep the structure.
