# Control room (dark ops)

Frozen reference copy of a design used in a build.

- **Source:** `builds/redesigns/cms-dashboard-redesign/index.html`
- **Preview:** `preview.html`
- **Tokens:** `theme.css`

## When to use it

An internal tool where the reader is checking state, not browsing. Status colours carry the meaning; everything else is quiet.

## Palette

Near-black slate (`#0e1116`) with a single amber accent (`#d9a441`) and three status colours used only for status: green `#6fbf8b`, amber, red `#cf6f60`. Light mode is a first-class variant, not an afterthought.

## Type

IBM Plex Sans for prose, IBM Plex Mono for every number, label and path. Tabular numerals throughout so columns align.

## Structure that worked

1. Left rail with a coloured dot per section — the nav itself reports health.
2. A weighted readiness number as the hero, with a sentence that says what to do about it.
3. A filter bar: state segments plus a "blockers only" checkbox.
4. A table where every row carries its own source and its own reason.

## Do not

- Use a status colour for decoration. Red must always mean broken.
- Show a metric without an age. Stale data that looks live is worse than no data.
